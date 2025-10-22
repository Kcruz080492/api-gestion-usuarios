# API de Gestión de Usuarios

API RESTful para gestionar usuarios con autenticación JWT y estadísticas.

##  Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución
- **Express.js** - Framework web
- **MySQL** - Base de datos
- **JWT** (JSON Web Tokens) - Autenticación
- **Bcrypt** - Encriptación de contraseñas

##  Requisitos Previos

- Node.js (v14 o superior)
- MySQL (XAMPP o instalación standalone)
- Postman o Thunder Client (para pruebas)

##  Instalación

1. Clonar el repositorio:
```bash
git clone [URL-DE-TU-REPO]
cd api-usuarios
```

2. Instalar dependencias:
```bash
npm install
```

3. Crear base de datos en MySQL:
```sql
CREATE DATABASE gestion_usuarios;
USE gestion_usuarios;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

4. Configurar variables de entorno:
Crear archivo `.env` en la raíz:
```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=gestion_usuarios
DB_PORT=3306
JWT_SECRET=tu_clave_secreta_aqui
JWT_EXPIRES_IN=1h
JWT_REFRESH_EXPIRES_IN=7d
```

5. Ejecutar el proyecto:
```bash
npm run dev
```

## Endpoints Disponibles

### Autenticación (Sin token requerido)

#### Registrar Usuario
- **POST** `/api/auth/register`
- **Body:**
```json
{
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "password": "123456"
}
```

#### Login
- **POST** `/api/auth/login`
- **Body:**
```json
{
    "email": "juan@example.com",
    "password": "123456"
}
```
- **Respuesta:** Token JWT

---

### Gestión de Usuarios (Requiere token)

**Header requerido:** `Authorization: Bearer {token}`

#### Obtener todos los usuarios
- **GET** `/api/users`

#### Obtener usuario por ID
- **GET** `/api/users/:id`

#### Actualizar usuario
- **PUT** `/api/users/:id`
- **Body:**
```json
{
    "nombre": "Nuevo Nombre",
    "email": "nuevo@example.com"
}
```

#### Eliminar usuario
- **DELETE** `/api/users/:id`

---

### Estadísticas (Requiere token)

#### Obtener estadísticas
- **GET** `/api/stats`
- **Respuesta:**
```json
{
    "total_usuarios": 5,
    "registrados_hoy": 2,
    "registrados_esta_semana": 4,
    "registrados_este_mes": 5,
    "ultimos_7_dias": [...]
}
```

## Autenticación

La API utiliza JWT (JSON Web Tokens) para autenticación:

1. Registra un usuario o inicia sesión
2. Copia el token recibido
3. Incluye el token en el header `Authorization` como: `Bearer {token}`
4. El token expira en 1 hora (configurable en `.env`)

##  Estructura del Proyecto
```
api-usuarios/
├── config/
│   └── database.js
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   └── statsController.js
├── middlewares/
│   └── authMiddleware.js
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   └── statsRoutes.js
├── .env
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## 👨 Autor

Karla Cecilia Cruz de González -
Dinora Elizabeth Sanchez de Morales

##  Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.
