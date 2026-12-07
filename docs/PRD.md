# PRD · Pedidos de comida a domicilio
> Documento de requisitos del producto (Product Requirements Document).
> Complétalo en el Sprint 0 (historia H0.3) y pide la aprobación del profesor en un Issue.
> Cada requisito funcional (RF) se convierte en un Issue con la plantilla "Historia de usuario".

| Campo | Valor |
| --- | --- |
| Alumno |Yetceangely| 
| Proyecto n.º |5|
| Sitio de referencia |Pedidos ya|
| Compañero revisor |dashiell |
| URL desplegada | (se completa en el Sprint 5) |

## 1. Problema

Los usuarios enfrentan demoras y falta de información al pedir comida causando una gran incertidumbre

## 2. Usuarios

- **Usuario principal:** cliente que busca rápida desde el móvil
- **Usuario secundario:** los repartidores 

## 3. Objetivo y métrica de éxito
busca completar pedidos eficientemente con actualizaciones en tiempo real

## 4. Alcance del MVP
1.registro de usuarios 
2.catalogo de restaurantes 
3.carrito de compras 
4.gestión de pedidos 
5.seguimiento real con SSE
6. historial de pedidos
7.asignación de repartidores 

### Funcionalidades → carpetas de `src/` (screaming architecture)

Cada funcionalidad del alcance será una carpeta en `src/`. Nómbralas en inglés y en plural.

| Funcionalidad | Carpeta |
| --- | --- |
| Users | src/users |
| Restaurants | src/restaurants |
| Carts | src/carts |
| Orders | src/orders |
| Tracking | src/tracking |
| Histories | src/histories |
| Deliveries | src/deliveries |


## 5. Fuera de alcance
- reseñas de restaurantes
- pasarela de pagos directa
- chat en vivo entre el cliente y el repartidor

## 6. Requisitos funcionales

| ID | Requisito | Prioridad (alta, media, baja) |
| --- | --- | --- |
| RF01 | Registro de usuarios | Alta |
| RF02 | Gestión de catálogo | Alta |

## 7. Requisitos no funcionales

- Responsive, móvil primero (375 px y 1280 px).
- Lighthouse ≥ 90 en Accesibilidad y Buenas prácticas.
- 0 errores en la consola del navegador.
- Funciona con 10.000 registros sin congelarse.

## 8. Modelo de datos

Diagrama entidad-relación y tablas PostgreSQL con tipos, claves y restricciones (mínimo 5 tablas y relación muchos a muchos entre `PEDIDO` y `PRODUCTO` resuelta mediante `DETALLE_PEDIDO`):

```mermaid
erDiagram
    USUARIO ||--o{ PEDIDO : realiza
    RESTAURANTE ||--o{ PRODUCTO : ofrece
    RESTAURANTE ||--o{ PEDIDO : recibe
    PEDIDO ||--|{ DETALLE_PEDIDO : contiene
    PRODUCTO ||--o{ DETALLE_PEDIDO : aparece_en
    USUARIO ||--o{ ENTREGA : reparte
    PEDIDO ||--|| ENTREGA : tiene

    USUARIO {
        int id PK
        varchar nombre "NOT NULL"
        varchar email UK "UNIQUE, NOT NULL"
        varchar password_hash "NOT NULL"
        varchar rol "CHECK (cliente, repartidor, admin)"
        varchar direccion
        timestamptz creado_en "DEFAULT NOW()"
    }

    RESTAURANTE {
        int id PK
        varchar nombre "NOT NULL"
        varchar categoria "NOT NULL"
        varchar direccion "NOT NULL"
        decimal calificacion "CHECK (0 a 5)"
        boolean activo "DEFAULT true"
        timestamptz creado_en "DEFAULT NOW()"
    }

    PRODUCTO {
        int id PK
        int restaurante_id FK "NOT NULL"
        varchar nombre "NOT NULL"
        text descripcion
        decimal precio "CHECK (precio > 0)"
        boolean disponible "DEFAULT true"
        timestamptz creado_en "DEFAULT NOW()"
    }

    PEDIDO {
        int id PK
        int usuario_id FK "NOT NULL"
        int restaurante_id FK "NOT NULL"
        varchar estado "CHECK (pendiente, preparando, en_camino, entregado, cancelado)"
        int prioridad "CHECK (prioridad >= 1)"
        decimal total "CHECK (total >= 0)"
        timestamptz creado_en "DEFAULT NOW()"
    }

    DETALLE_PEDIDO {
        int id PK
        int pedido_id FK "NOT NULL"
        int producto_id FK "NOT NULL"
        int cantidad "CHECK (cantidad > 0)"
        decimal subtotal "CHECK (subtotal >= 0)"
    }

    ENTREGA {
        int id PK
        int pedido_id FK "UNIQUE, NOT NULL"
        int repartidor_id FK "NOT NULL"
        varchar estado_envio "CHECK (asignado, recogido, en_ruta, entregado)"
        timestamptz actualizado_en "DEFAULT NOW()"
    }

## 9. Reto técnico distintivo

Cola de prioridad de pedidos más seguimiento en vivo con SSE,implementaré una cola con prioridad en Redis para ordenar los pedidos según su urgencia. Para el seguimiento en vivo, mantendré una conexión abierta con Server Sent Events SSE, enviando notificaciones automáticas del cambio de estado al cliente.


## 10. Riesgos y preguntas abiertas

Un riesgo principal es la desconexión de las conexiones SSE, lo que causaría pérdida de actualizaciones en tiempo real. ¿cómo manejaremos la reconexión automática sin sobrecargar el servidor?
