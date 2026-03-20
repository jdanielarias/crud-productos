# CRUD de Productos

Proyecto full-stack hecho con Node.js + Express + TypeScript en el backend y Angular en el frontend. La base de datos es MongoDB Atlas.

---

## ¿Qué necesito tener instalado?

- Node.js (v18 o más reciente)
- npm
- Una cuenta en MongoDB Atlas (o MongoDB local)

---

## Cómo correr el proyecto

### 1. Clonar el repo

```bash
git clone <url-del-repositorio>
cd ProyectoArquitectura
```

### 2. Levantar el backend

```bash
cd backend
```

Crea un archivo `.env` copiando el ejemplo:

```bash
cp .env.example .env
```

Abre el `.env` y pega tu cadena de conexión de MongoDB:

```
MONGODB_URI=tu_cadena_de_conexion_aqui
PORT=3000
```

Luego instala las dependencias y arranca:

```bash
npm install
npm run dev
```

El backend queda en `http://localhost:3000`

### 3. Levantar el frontend

Abre otra terminal:

```bash
cd frontend
npm install
npx ng serve
```

La app queda en `http://localhost:4200`

---

## Rutas de la API

| Método | Ruta | Qué hace |
|--------|------|----------|
| GET | `/api/productos` | trae todos los productos |
| GET | `/api/productos/:id` | trae uno por id |
| POST | `/api/productos` | crea un producto |
| PUT | `/api/productos/:id` | actualiza un producto |
| DELETE | `/api/productos/:id` | elimina un producto |

---

## Tecnologías usadas

- Backend: Node.js, Express, TypeScript, Mongoose
- Frontend: Angular 19
- Base de datos: MongoDB Atlas
