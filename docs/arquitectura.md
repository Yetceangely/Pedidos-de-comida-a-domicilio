# Arquitectura - Screaming architecture (DeliGo)

Este proyecto usa **screaming architecture**: al abrir `src/` se entiende **de que trata la plataforma de delivery DeliGo**.

## Estructura de DeliGo

- `src/orders/`: Gestion de pedidos y cola de prioridad (model, repository, routes, api)
- `src/restaurants/`: Gestion de restaurantes aliados (restaurant.model.ts)
- `src/products/`: Catalogo de platos y precios (product.model.ts)
- `src/deliveries/`: Asignacion de repartidores y seguimiento SSE (delivery.model.ts)
- `src/users/`: Clientes, repartidores y administradores (user.model.ts)
- `src/shared/`: Configuracion, DB, logger (DEBUG), estructuras y algoritmos
- `src/app/`: Arranque de Express, montaje de rutas y frontend Vite
