import type { Pool } from '../shared/db.ts';
import type { CreateOrderInput, Order, OrderStatus, UpdateOrderInput } from './order.model.ts';

type OrderRow = {
    id: number;
    usuario_id: number;
    restaurante_id: number;
    estado: OrderStatus;
    prioridad: number;
    total: string;
    creado_en: Date;
};

const COLUMNS = 'id, usuario_id, restaurante_id, estado, prioridad, total, creado_en';

function toOrder(row: OrderRow): Order {
    return {
        id: row.id,
        usuarioId: row.usuario_id,
        restauranteId: row.restaurante_id,
        estado: row.estado,
        prioridad: row.prioridad,
        total: Number(row.total),
        creadoEn: row.creado_en.toISOString(),
    };
}

export function createOrderRepository(pool: Pool) {
    return {
        async list(): Promise<Order[]> {
            const { rows } = await pool.query<OrderRow>(
                `SELECT ${COLUMNS} FROM pedido ORDER BY prioridad ASC, creado_en DESC, id DESC LIMIT 500`,
            );
            return rows.map(toOrder);
        },

        async findById(id: number): Promise<Order | null> {
            const { rows } = await pool.query<OrderRow>(
                `SELECT ${COLUMNS} FROM pedido WHERE id = $1`,
                [id],
            );
            const row = rows[0];
            return row ? toOrder(row) : null;
        },

        async create(input: CreateOrderInput): Promise<Order> {
            const { rows } = await pool.query<OrderRow>(
                `INSERT INTO pedido (usuario_id, restaurante_id, prioridad, total)
				 VALUES ($1, $2, $3, $4)
				 RETURNING ${COLUMNS}`,
                [input.usuario_id, input.restaurante_id, input.prioridad, input.total],
            );
            return toOrder(rows[0]!);
        },

        async update(id: number, input: UpdateOrderInput): Promise<Order | null> {
            const { rows } = await pool.query<OrderRow>(
                `UPDATE pedido
				 SET estado = COALESCE($2, estado),
						 prioridad = COALESCE($3, prioridad)
				 WHERE id = $1
				 RETURNING ${COLUMNS}`,
                [id, input.estado ?? null, input.prioridad ?? null],
            );
            const row = rows[0];
            return row ? toOrder(row) : null;
        },

        async remove(id: number): Promise<boolean> {
            const result = await pool.query('DELETE FROM pedido WHERE id = $1', [id]);
            return (result.rowCount ?? 0) > 0;
        },
    };
}

export type OrderRepository = ReturnType<typeof createOrderRepository>;
