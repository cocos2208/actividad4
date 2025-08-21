# Backend para app de pedidos

Este proyecto usa Node.js, Express y Postgres.

## Estructura inicial
- `index.js`: servidor Express
- `db.js`: conexión a Postgres
- `models/`: modelos de Productos y Pedidos
- `routes/`: rutas para productos y pedidos

## Instalación
1. Instala dependencias:
   ```bash
   npm install express pg cors
   ```
2. Configura tu base de datos en `db.js`.
3. Ejecuta el servidor:
   ```bash
   node index.js
   ```
