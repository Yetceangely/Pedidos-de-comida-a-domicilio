-- Migración 002: Esquema relacional de DeliGo (H10.2)
-- Basado en el modelo Entidad-Relación de docs/PRD.md (sección 8).

CREATE TABLE usuario (
  id            integer      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre        varchar(120) NOT NULL,
  email         varchar(255) NOT NULL UNIQUE,
  password_hash varchar(255) NOT NULL,
  rol           varchar(20)  NOT NULL DEFAULT 'cliente'
                CHECK (rol IN ('cliente', 'repartidor', 'admin')),
  direccion     varchar(255),
  creado_en     timestamptz  NOT NULL DEFAULT now()
);

CREATE TABLE restaurante (
  id           integer      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre       varchar(150) NOT NULL,
  categoria    varchar(80)  NOT NULL,
  direccion    varchar(255) NOT NULL,
  calificacion numeric(3,2) NOT NULL DEFAULT 0.00
               CHECK (calificacion >= 0 AND calificacion <= 5),
  activo       boolean      NOT NULL DEFAULT true,
  creado_en    timestamptz  NOT NULL DEFAULT now()
);

CREATE TABLE producto (
  id             integer       GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  restaurante_id integer       NOT NULL REFERENCES restaurante(id) ON DELETE CASCADE,
  nombre         varchar(150)  NOT NULL,
  descripcion    text,
  precio         numeric(10,2) NOT NULL CHECK (precio > 0),
  disponible     boolean       NOT NULL DEFAULT true,
  creado_en      timestamptz   NOT NULL DEFAULT now()
);

CREATE TABLE pedido (
  id             integer       GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  usuario_id     integer       NOT NULL REFERENCES usuario(id) ON DELETE RESTRICT,
  restaurante_id integer       NOT NULL REFERENCES restaurante(id) ON DELETE RESTRICT,
  estado         varchar(20)   NOT NULL DEFAULT 'pendiente'
                 CHECK (estado IN ('pendiente', 'preparando', 'en_camino', 'entregado', 'cancelado')),
  prioridad      integer       NOT NULL DEFAULT 1 CHECK (prioridad >= 1),
  total          numeric(10,2) NOT NULL CHECK (total >= 0),
  creado_en      timestamptz   NOT NULL DEFAULT now()
);

CREATE TABLE detalle_pedido (
  id          integer       GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  pedido_id   integer       NOT NULL REFERENCES pedido(id) ON DELETE CASCADE,
  producto_id integer       NOT NULL REFERENCES producto(id) ON DELETE RESTRICT,
  cantidad    integer       NOT NULL CHECK (cantidad > 0),
  subtotal    numeric(10,2) NOT NULL CHECK (subtotal >= 0),
  UNIQUE (pedido_id, producto_id)
);

CREATE TABLE entrega (
  id             integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  pedido_id      integer     NOT NULL UNIQUE REFERENCES pedido(id) ON DELETE CASCADE,
  repartidor_id  integer     NOT NULL REFERENCES usuario(id) ON DELETE RESTRICT,
  estado_envio   varchar(20) NOT NULL DEFAULT 'asignado'
                 CHECK (estado_envio IN ('asignado', 'recogido', 'en_ruta', 'entregado')),
  actualizado_en timestamptz NOT NULL DEFAULT now()
);

-- Índices para acelerar consultas de catálogo, cola de prioridad y seguimiento en vivo
CREATE INDEX idx_producto_restaurante ON producto (restaurante_id);
CREATE INDEX idx_pedido_estado_prioridad ON pedido (estado, prioridad DESC, creado_en ASC);
CREATE INDEX idx_pedido_usuario ON pedido (usuario_id);
CREATE INDEX idx_detalle_pedido_pedido ON detalle_pedido (pedido_id);
CREATE INDEX idx_entrega_repartidor ON entrega (repartidor_id);