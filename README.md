# Taller Bootcamp Desarrollo Backend - Universidad de Chile

Este proyecto corresponde al taller práctico del **Bootcamp de Desarrollo Backend** de la Universidad de Chile.  
Fue desarrollado con **NestJS** siguiendo principios de arquitectura modular y buenas prácticas para el manejo de controladores, servicios, modelos y DTOs.

## 📌 Descripción

La aplicación implementa una API REST que expone múltiples recursos relacionados con:

- **Products**: gestión de productos y simulación de agregado al carrito.
- **Carrito de compras (Carts)**: obtener productos del carrito.
- **E-commerce (Kids4Kids)**: obtener información general del e-commerce.
- **Equipo de trabajo**: gestión de integrantes, áreas y búsqueda por RUT.

La estructura y funcionalidad del proyecto están diseñadas para ejercitar conceptos como:
- Inyección de dependencias.
- Controladores y servicios en NestJS.
- Uso de DTOs y modelos.
- Enumeraciones (`enum`) para tipificar datos.
- Manejo de excepciones (`NotFoundException`).
- Rutas con parámetros y query strings.

---

## 🛠 Tecnologías utilizadas

- [NestJS](https://nestjs.com/) - Framework Node.js para construir aplicaciones escalables.
- [TypeScript](https://www.typescriptlang.org/) - Lenguaje tipado para JavaScript.
- Node.js (v20 o superior recomendado).
- npm (v10 o superior recomendado).

---

## 📂 Endpoints disponibles

Carts
Método	Ruta	Descripción
GET	/carts	Obtiene todos los productos del carrito.

Ecommerce
Método	Ruta	Descripción
GET	/ecommerce	Obtiene la información del e-commerce.

Equipo
Método	Ruta	Descripción
GET	/equipo	Obtiene la información general del equipo.
GET	/equipo/areas	Obtiene los integrantes separados por áreas.
GET	/equipo/integrantes	Lista todos los integrantes o filtra por área (?area=)
GET	/equipo/integrantes/:rut	Busca un integrante por su RUT.

## 📖 Ejemplos de uso

Filtrar productos:
GET http://localhost:3000/products?filter=ropa

Obtener producto por ID:
GET http://localhost:3000/products/2

Agregar producto al carrito:
POST http://localhost:3000/products/2

Obtener integrantes por área:
GET http://localhost:3000/equipo/integrantes?area=Backend

Buscar integrante por RUT:
GET http://localhost:3000/equipo/integrantes/15070503-7

## 📜 Licencia

Este proyecto fue desarrollado con fines académicos como parte del Bootcamp de Desarrollo Backend de la Universidad de Chile.