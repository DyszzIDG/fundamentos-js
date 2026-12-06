# 👨‍💻 Talent Manager — Full Stack App

Aplicación web Full Stack para la gestión y seguimiento de candidatos técnicos en tiempo real, construida con arquitectura desacoplada (Frontend SPA + API RESTful).

## 🚀 Tecnologías

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **Backend:** Node.js, Express, Prisma ORM
- **Base de datos:** PostgreSQL corriendo en contenedor Docker
- **Herramientas:** Git, GitHub, REST Client

## ✨ Funcionalidades

- **CRUD completo:** Creación, lectura y eliminación de desarrolladores.
- **Persistencia real:** Datos alojados en PostgreSQL mediante Prisma.
- **Búsqueda reactiva:** Filtro en tiempo real por nombre y rol sin peticiones adicionales al servidor.
- **UI Responsiva:** Diseñada con Tailwind CSS (mobile-first).

## 🛠️ Cómo ejecutar el proyecto localmente

### 1. Base de datos (Docker)
```bash
docker run --name postgres-dev -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=ivan1234 -e POSTGRES_DB=mi_app_dev -p 5433:5432 -d postgres
