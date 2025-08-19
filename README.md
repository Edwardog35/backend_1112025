# 📦 API con NestJS

API desarrollada con NestJS que incluye módulos de Productos, Carrito y Equipo. Documentación disponible con Swagger.

# 🚀 Instalación y ejecución:

## Instalar dependencias

npm install

## Desarrollo

npm run start:dev

## Producción

npm run start:prod

Servidor por defecto: http://localhost:3000

Swagger Docs: http://localhost:3000/docs

# 📡 Endpoints principales:

## 🛒 Carrito

GET /carts → Todos los productos del carrito.

## 📦 Productos

GET /products → Todos los productos.

GET /products?filter=xxx → Productos filtrados.

GET /products/:id → Producto por ID.

POST /products/:id → Agregar producto al carrito.

## 👥 Equipo

GET /equipo → Datos del equipo completo.

GET /equipo/areas → Integrantes agrupados por área.

GET /equipo/integrantes?area=Backend → Integrantes por área.

GET /equipo/integrantes/:rut → Integrante por RUT.

# 🛡️ Errores

404 → Área o integrante no encontrado.

500 → Error interno del servidor.

# 📘 DTOs & Enum principales

IntegranteDTO → nombre, rut, área, liderArea, liderEquipo

EquipoDTO → nombreEquipo, áreas, integrantes

AreaDTO → integrantes agrupados por área

Enum Area → UxUi | Frontend | Backend