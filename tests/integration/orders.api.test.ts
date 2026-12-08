import request from 'supertest';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../src/app/create-app.ts';
import { createPool } from '../../src/shared/db.ts';

try {
	process.loadEnvFile('.env');
} catch {
	// En CI no hay .env.
}

const pool = createPool(process.env.TEST_DATABASE_URL!);
const app = createApp({ pool });

beforeEach(async () => {
	await pool.query(
		'TRUNCATE entrega, detalle_pedido, pedido, producto, restaurante, usuario RESTART IDENTITY CASCADE',
	);
	await pool.query(
		`INSERT INTO usuario (nombre, email, password_hash, rol)
		 VALUES ('Cliente Test', 'cliente.test@deligo.local', 'hash_test', 'cliente')`,
	);
	await pool.query(
		`INSERT INTO restaurante (nombre, categoria, direccion)
		 VALUES ('Burger Lab Test', 'Hamburguesas', 'Av. Principal')`,
	);
});

afterAll(async () => {
	await pool.end();
});

describe('API /api/orders', () => {
	it('POST y GET /api/orders crea un pedido y lo lista', async () => {
		const created = await request(app).post('/api/orders').send({
			usuario_id: 1,
			restaurante_id: 1,
			prioridad: 2,
			total: 18.5,
		});

		expect(created.status).toBe(201);
		expect(created.body).toMatchObject({
			id: 1,
			usuarioId: 1,
			restauranteId: 1,
			estado: 'pendiente',
			prioridad: 2,
			total: 18.5,
		});

		const list = await request(app).get('/api/orders');
		expect(list.status).toBe(200);
		expect(list.body).toHaveLength(1);
	});

	it('POST /api/orders rechaza datos inválidos con 400', async () => {
		const res = await request(app).post('/api/orders').send({
			usuario_id: 1,
			restaurante_id: 1,
			prioridad: 9,
			total: -5,
		});

		expect(res.status).toBe(400);
		expect(res.body.error).toBe('Datos no válidos');
	});

	it('PATCH /api/orders/:id actualiza el estado y la prioridad del pedido', async () => {
		await request(app).post('/api/orders').send({
			usuario_id: 1,
			restaurante_id: 1,
			prioridad: 4,
			total: 22,
		});

		const updated = await request(app).patch('/api/orders/1').send({
			estado: 'preparando',
			prioridad: 1,
		});

		expect(updated.status).toBe(200);
		expect(updated.body).toMatchObject({
			id: 1,
			estado: 'preparando',
			prioridad: 1,
		});
	});

	it('DELETE /api/orders/:id elimina el pedido y devuelve 404 si no existe', async () => {
		await request(app).post('/api/orders').send({
			usuario_id: 1,
			restaurante_id: 1,
			prioridad: 3,
			total: 12,
		});

		const deleted = await request(app).delete('/api/orders/1');
		expect(deleted.status).toBe(204);

		const notFound = await request(app).patch('/api/orders/1').send({ estado: 'cancelado' });
		expect(notFound.status).toBe(404);
	});
});
