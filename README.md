# Todo List - React + Node.js + MySQL

Aplicación completa de gestión de tareas (CRUD) con interfaz dinámica y profesional.

## 🚀 Tecnologías

### Frontend
- React 19
- Vite
- Axios
- CSS Modules

### Backend
- Node.js
- Express
- MySQL2
- CORS

### Base de Datos
- MySQL

## 📦 Instalación Local

### 1. Clonar el repositorio
```bash
git clone <tu-repositorio>
cd Todo-Listo-Miguel-Juan
```

### 2. Configurar Backend
```bash
cd backend
npm install

# Crear archivo .env
cp .env.example .env
# Editar .env con tus credenciales de MySQL
```

### 3. Configurar Base de Datos
```bash
# Ejecutar el script database.sql en MySQL
mysql -u root -p < database.sql
```

### 4. Configurar Frontend
```bash
cd ../frontend
npm install

# Crear archivo .env
cp .env.example .env
```

## 🏃‍♂️ Ejecutar en Desarrollo

### Terminal 1 - Backend
```bash
cd backend
npm run dev
# Servidor en http://localhost:5000
```

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
# Aplicación en http://localhost:5173
```

## 📝 Variables de Entorno

### Backend (.env)
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=todolist_db
DB_PORT=3306
PORT=5000
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## 🌐 Despliegue

### Frontend en Vercel
```bash
cd frontend
vercel --prod
```

Variables de entorno en Vercel:
- `VITE_API_URL`: URL de tu backend en Railway

### Backend + DB en Railway

1. Crear proyecto en [Railway](https://railway.app)
2. Agregar servicio MySQL
3. Agregar servicio Node.js desde GitHub
4. Configurar variables de entorno:
   - `DB_HOST`: Internal hostname de MySQL
   - `DB_USER`: Usuario de MySQL
   - `DB_PASSWORD`: Password de MySQL
   - `DB_NAME`: todolist_db
   - `DB_PORT`: Puerto de MySQL
   - `PORT`: 5000
   - `FRONTEND_URL`: URL de tu frontend en Vercel

## 📚 API Endpoints

- `GET /api/todos` - Obtener todas las tareas
- `GET /api/todos/:id` - Obtener una tarea
- `POST /api/todos` - Crear tarea
- `PUT /api/todos/:id` - Actualizar tarea
- `PATCH /api/todos/:id/toggle` - Cambiar estado
- `DELETE /api/todos/:id` - Eliminar tarea

## ✨ Características

- ✅ CRUD completo
- ✅ Checkbox para marcar completadas
- ✅ Diseño responsive
- ✅ Animaciones suaves
- ✅ Validación de datos
- ✅ Manejo de errores
- ✅ Estados de carga

## 👥 Autores

Miguel & Juan - ADSO 2926711
