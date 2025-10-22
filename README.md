# 🛍️ Kids4Kids – API Backend (NestJS + TypeScript)

**API del Grupo 4 (Loopi) desarrollada con NestJS y TypeScript.**

Incluye:
- **Middleware** de UUID → expone `X-Request-Id`
- **Interceptor** global → logs de entrada/salida con `requestId`
- **Filtro** global de excepciones → respuesta estandarizada con `requestId`
- **Swagger por módulo** (rutas `/api/<Módulo>`)
- **DTOs** con `class-validator` y **coherencia** con Swagger

---

## 📑 Contenidos

1. [Requisitos Previos](#1-requisitos-previos)  
2. [Instalación](#2-instalación)  
3. [Configuración](#3-configuración)  
4. [Ejecución - Desarrollo](#4-ejecución---desarrollo)  
5. [Ejecución - Producción](#5-ejecución---producción)  
6. [Estructura del Proyecto](#6-estructura-del-proyecto)  
7. [Documentación de la API](#7-documentación-de-la-api)  
8. [Flujo de Trabajo](#8-flujo-de-trabajo)  
9. [Contacto](#9-contacto)  
10. [Licencia](#10-licencia)  
11. [Otros](#otros)  

---

## 1. Requisitos Previos

Antes de ejecutar el proyecto, asegúrate de tener instalados:

- **Node.js**: >= v18  
- **npm** (incluido con Node.js) o **yarn**  
- **NestJS CLI** (opcional):  
  ```bash
  npm i -g @nestjs/cli

## 2. Instalación

**Clona el repositorio:**

bash:

`git clone https://github.com/bootcamp-uchile-2025/grupo-4-backend.git`

**Entra en el directorio:**

bash:

`cd grupo-4-backend`

**Instala dependencias:**

bash:

`npm install`



## 3. Configuración
**El proyecto utiliza variables de entorno desde el archivo .env.example**

**Ejemplo de configuración local:**

`PORT=8080`
`HOST=127.0.0.1`

**Usa .env.example como plantilla para configurar tu entorno:**
`PORT=3002`
`HOST="3.17.27.153"`
`AMBIENTE="AWS"`


## 4. Ejecución - Desarrollo

**Ejecuta en modo desarrollo (watch):**

bash:

`npm run dev`


## 5. Ejecución - Producción
**Compila y ejecuta desde dist/:**

bash:
`npm run build`

bash:

`npm run start:prod`


## 6. Estructura del Proyecto
```
src/
|
├── app.module.ts        # Módulo raíz
├── main.ts              # Punto de entrada
|
├── ecommerce/           # Módulo Ecommerce
|    ├── ecomerce.controller.ts
|    ├── ecomerce.module.ts
|    └── ecomerce.service.ts
├── equipo/              # Módulo Equipo
|    ├── equipo.controller.ts
|    ├── equipo.module.ts
|    └── equipo.service.ts
├── home/                # Módulo Home
|    ├── home.controller.ts
|    ├── home.module.ts
|    └── home.service.ts
├── carts/               # Módulo Carritos
|    ├── carts.controller.ts
|    ├── carts.module.ts
|    └── carts.service.ts
├── products/            # Módulo Productos
|    ├── products.controller.ts
|    ├── products.module.ts
|    └── products.service.ts
├── purchases/           # Módulo Gestión de producutos
|    ├── purchases.controller.ts
|    ├── purchases.module.ts
|    └── purchases.service.ts
|
├── filter/              # Filtros de excepciones
├── interceptor/         # Interceptores
├── middleware/          # Middlewares
```

## 7. Documentación de la API


* Ecommerce → http://localhost:8080/api/ecommerce

* Equipo → http://localhost:8080/api/equipo

* Users → http://localhost:8080/api/users

* Products → http://localhost:8080/api/products

* Carts → http://localhost:8080/api/carts

* Purchases → http://localhost:8080/api/purchases

* Home → http://localhost:8080/api/home

## 8. Instalación en ambiente servidor

### Sigue las instrucciones en este link:

https://docs.google.com/document/d/1UfcKLMpRIJjSNOUA3BAfaU0yN6I3EbJqzgMqFZmqy5g/edit?tab=t.0#heading=h.hkv9pnygxleg


## 9. Flujo de Trabajo

### Rama principal: main (contiene la ultima versión estable).

### Ramas de desarrollo: se crean desde rama main.

### Nomenclatura de ramas: 
 **Se debe utilizar el prefijo "feature" para una nueva funcionalidad**
  
  bash:
 `git checkout -b feature_nombre_funcionalidad`

**Se debe utilizar el prefijo "fix" para la correción de errores:**
  
  bash:
  `git checkout -b fix_nombre_del_error`

### Pull Requests: al terminar de desarrollar una rama, se realiza un Pull Request hacia la rama main.

### Revisión: cada Pull Request debe incluir una descripción clara.

## 10. Contacto

**👥 Equipo de trabajo Backend**

* **Gabriel Jones** – https://github.com/Gabriel-jns

* **Eduardo Orellana** – https://github.com/Edwardog35

* **José Pablo Lubiano** – https://github.com/lubiano83

## 11. Licencia

Este proyecto está bajo la Licencia MIT.
Puedes usar, copiar, modificar y distribuir el código libremente, siempre que mantengas el aviso de copyright.
No se otorgan garantías de ningún tipo.

## 12. Endpoints
En esta sección se listan los Endpoints principales de la API para facilitar la consulta rápida:

# 🏠 Home

GET /home/ultimos-productos-agregados?quantity=5

GET /home/productos-destacados?outstanding=true|false

GET /home/productos-por-categoria?category=<enum>

GET /home/productos-por-estado?state=<enum>

GET /home/productos-por-genero?gender=<enum>

# 📦 Products

GET /products?category=&state=&gender=

GET /products/:id

POST /products (CreateProductDto)

PATCH /products/:id (UpdateProductDto)

PATCH /products/outstanding/:id

DELETE /products/:id

# 🛒 Carts

GET /carts

GET /carts/:id

POST /carts

DELETE /carts/:id

# 🧾 Purchases (Gestión de productos)

POST /purchases/:pid/:cid → agrega producto al carrito

DELETE /purchases/:cid/:pid → elimina/rebaja producto del carrito

# 💻 Users 

GET/users

POST/users

GET/users/:id

PUT/users/:id

POST/users/:id

DELETE/users/:id

PATCH/users/password/:id

PATCH/users/role/:id

# 👥 Equipo

GET /equipo

GET /equipo/areas

GET /equipo/integrantes?liderEquipo=&liderArea=&area=

GET /equipo/integrantes/:rut

# 🛡️ Errores

404 → Área o integrante no encontrado.

500 → Error interno del servidor.

# 📘 DTOs & Enum principales

IntegranteDTO → nombre, rut, área, liderArea, liderEquipo

EquipoDTO → nombreEquipo, áreas, integrantes

AreaDTO → integrantes agrupados por área

Enum Area → UxUi | Frontend | Backend