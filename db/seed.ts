// Datos de prueba de DeliGo (historia H10.3). Ejecuta: npm run seed
//
// Pobla las 6 tablas del dominio dentro de una transacción reproducible:
// borra lo anterior con TRUNCATE ... RESTART IDENTITY CASCADE y deja siempre
// el mismo conjunto de datos respetando claves foráneas y restricciones CHECK.
import pg from 'pg';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('Falta DATABASE_URL. Copia .env.example a .env.');
  process.exit(1);
}

const TOTAL_PEDIDOS = 10_000;
const client = new pg.Client({ connectionString: url });
await client.connect();

try {
  await client.query('BEGIN');

  await client.query(
    'TRUNCATE entrega, detalle_pedido, pedido, producto, restaurante, usuario RESTART IDENTITY CASCADE',
  );

  // 1. Usuarios (clientes, repartidores y administrador)
  await client.query(`
    INSERT INTO usuario (nombre, email, password_hash, rol, direccion)
    VALUES
      ('Yetceangely Fernandez', 'cliente1@deligo.local', 'hash_demo_cliente_1', 'cliente', 'Av. Urdaneta, La Candelaria, Caracas'),
      ('Carlos Mendoza', 'cliente2@deligo.local', 'hash_demo_cliente_2', 'cliente', 'Av. Francisco de Miranda, Chacao, Caracas'),
      ('Ana Rojas', 'cliente3@deligo.local', 'hash_demo_cliente_3', 'cliente', 'Calle Madrid, Las Mercedes, Caracas'),
      ('Luis Herrera', 'repartidor1@deligo.local', 'hash_demo_repartidor_1', 'repartidor', 'Altamira, Caracas'),
      ('Mariana Silva', 'repartidor2@deligo.local', 'hash_demo_repartidor_2', 'repartidor', 'Sabana Grande, Caracas'),
      ('Admin DeliGo', 'admin@deligo.local', 'hash_demo_admin_1', 'admin', 'Sede Central DeliGo, Caracas')
  `);

  // 2. Restaurantes aliados
  await client.query(`
    INSERT INTO restaurante (nombre, categoria, direccion, calificacion, activo)
    VALUES
      ('Arepera El Ávila', 'Comida Criolla', 'Av. Andrés Bello, Caracas', 4.85, true),
      ('Burger Station CCS', 'Hamburguesas', 'Las Mercedes, Caracas', 4.70, true),
      ('Trattoria Bella Napoli', 'Italiana', 'Altamira Sur, Caracas', 4.90, true),
      ('Sushi Express Chuao', 'Japonesa', 'Chuao, Caracas', 4.60, true)
  `);

  // 3. Productos del catálogo (2 por restaurante = 8 productos)
  await client.query(`
    INSERT INTO producto (restaurante_id, nombre, descripcion, precio, disponible)
    VALUES
      (1, 'Arepa Reina Pepiada', 'Rellena de pollo desmechado, aguacate y mayonesa', 4.50, true),
      (1, 'Cachapa con Queso de Mano', 'Cachapa de maíz tierno con queso de mano fresco', 6.00, true),
      (2, 'Burger Clásica Doble', 'Doble carne a la parrilla, queso cheddar y salsa especial', 9.50, true),
      (2, 'Papas Rústicas con Tocineta', 'Papas fritas crujientes con tocineta y queso fundido', 5.00, true),
      (3, 'Pizza Margherita Artesanal', 'Salsa de tomate San Marzano, mozzarella y albahaca', 12.00, true),
      (3, 'Lasaña Boloñesa', 'Capas de pasta fresca con carne boloñesa y bechamel', 11.50, true),
      (4, 'Roll California (10 piezas)', 'Cangrejo, aguacate, pepino y ajonjolí tostado', 8.50, true),
      (4, 'Roll Tempura Dinamita (10 piezas)', 'Langostino empanizado con topping de dinamita', 10.50, true)
  `);

  // 4. Pedidos (10.000 registros con distintos estados y prioridades usando generate_series)
  await client.query(
    `
    INSERT INTO pedido (usuario_id, restaurante_id, estado, prioridad, total, creado_en)
    SELECT
      ((n - 1) % 3) + 1 AS usuario_id,
      ((n - 1) % 4) + 1 AS restaurante_id,
      CASE (n % 5)
        WHEN 0 THEN 'entregado'
        WHEN 1 THEN 'pendiente'
        WHEN 2 THEN 'preparando'
        WHEN 3 THEN 'en_camino'
        ELSE 'cancelado'
      END AS estado,
      ((n - 1) % 5) + 1 AS prioridad,
      ROUND((10 + ((n % 4) * 4.50))::numeric, 2) AS total,
      now() - (n || ' minutes')::interval AS creado_en
    FROM generate_series(1, $1::int) AS n
    `,
    [TOTAL_PEDIDOS],
  );

  // 5. Detalle de cada pedido (respetando UNIQUE (pedido_id, producto_id))
  await client.query(
    `
    INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, subtotal)
    SELECT
      n AS pedido_id,
      ((((n - 1) % 4) * 2) + 1) AS producto_id,
      ((n - 1) % 3) + 1 AS cantidad,
      ROUND(((((n - 1) % 3) + 1) * 6.50)::numeric, 2) AS subtotal
    FROM generate_series(1, $1::int) AS n
    `,
    [TOTAL_PEDIDOS],
  );

  // 6. Entregas asignadas a repartidores (usuario_id 4 y 5) para pedidos en curso o entregados
  await client.query(
    `
    INSERT INTO entrega (pedido_id, repartidor_id, estado_envio, actualizado_en)
    SELECT
      n AS pedido_id,
      CASE WHEN n % 2 = 0 THEN 4 ELSE 5 END AS repartidor_id,
      CASE (n % 5)
        WHEN 0 THEN 'entregado'
        WHEN 2 THEN 'asignado'
        ELSE 'en_ruta'
      END AS estado_envio,
      now() - ((n / 2) || ' minutes')::interval AS actualizado_en
    FROM generate_series(1, $1::int) AS n
    WHERE (n % 5) IN (0, 2, 3)
    `,
    [TOTAL_PEDIDOS],
  );

  await client.query('COMMIT');
  console.log(
    `Listo: ${TOTAL_PEDIDOS.toLocaleString('es-VE')} pedidos y datos base de DeliGo insertados.`,
  );
} catch (error) {
  await client.query('ROLLBACK');
  console.error('No se pudieron cargar los datos:', (error as Error).message);
  process.exitCode = 1;
} finally {
  await client.end();
}