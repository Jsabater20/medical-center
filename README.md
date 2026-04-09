# Centro Médico Brigadier López — Sistema de Turnos

Aplicación fullstack desarrollada como proyecto integrador del Módulo 3 de Henry Bootcamp. Permite a los pacientes registrarse, iniciar sesión y gestionar sus turnos médicos en el **Centro Médico Brigadier López - Salud y Bienestar**.

---

## Descripción general

La plataforma conecta a los pacientes con los profesionales del centro médico, ofreciendo un sistema de agendamiento de citas online por especialidad. El sistema incluye autenticación con verificación por email, administración de turnos y una interfaz moderna e intuitiva.

---

## Tecnologías utilizadas

### Backend
- **Node.js** + **Express** — servidor HTTP y gestión de rutas
- **TypeScript** — tipado estático
- **TypeORM** — ORM para la gestión de la base de datos
- **PostgreSQL** — base de datos relacional
- **bcrypt** — hasheo seguro de contraseñas
- **Nodemailer** — envío de emails de confirmación y recuperación de contraseña
- **dotenv** — gestión de variables de entorno

### Frontend
- **React** — librería de interfaz de usuario
- **Vite** — entorno de desarrollo rápido
- **React Router DOM** — navegación entre páginas
- **Axios** — peticiones HTTP
- **JavaScript (JSX)** — lógica de componentes

---

## Funcionalidades principales

- **Página de inicio (Home)** con hero banner y cards de navegación
- **Registro de usuarios** con validación de datos y confirmación por email
- **Inicio de sesión** con autenticación segura (contraseñas hasheadas con bcrypt)
- **Restablecimiento de contraseña** via email
- **Especialidades** — página con cards expandibles por especialidad, descripción del servicio y listado de profesionales con título correcto (Dr/a. o Lic.)
- **Agendamiento de turnos** por especialidad, profesional, fecha y hora
- **Mis turnos** — listado de turnos del usuario con estado
- **Cancelación de turnos** (hasta 24hs antes)
- **Página de contacto**

---

## Especialidades disponibles

| Especialidad     | Profesionales |
|-----------------|---------------|
| Cardiología     | Dr/a.         |
| Traumatología   | Dr/a.         |
| Neumonología    | Dr/a.         |
| Psicología      | Lic.          |
| Kinesiología    | Lic.          |
| Nutrición       | Lic.          |

---

## Estructura del proyecto

```
PM3-Jsabater20/
├── back/              # API REST — Node.js + Express + TypeScript
│   └── src/
│       ├── config/        # Configuración de base de datos y variables de entorno
│       ├── controllers/   # Controladores (users, appointments)
│       ├── entities/      # Entidades TypeORM (User, Credential, Appointment)
│       ├── middlewares/   # Validación de datos de entrada
│       ├── repositories/  # Capa de acceso a datos
│       ├── routes/        # Definición de rutas de la API
│       └── services/      # Lógica de negocio, servidor Express y email
│
└── front/             # SPA — React + Vite
    └── src/
        ├── components/    # Navbar, Footer, TurnCard, Logo
        ├── views/
        │   ├── especialidades/  # Página de especialidades y profesionales
        │   ├── turnos/          # MisTurnos, ScheduleTurn, TurnDetail
        │   └── contacto/        # Página de contacto
        ├── landing/       # Login, Register, ResetPassword
        ├── home/          # Home con hero banner y cards de navegación
        ├── layouts/       # Layout principal
        └── helper/        # Utilidades y validaciones
```

---

## Endpoints de la API

### Usuarios — `/api/users`
| Método | Ruta                    | Descripción                    |
|--------|-------------------------|--------------------------------|
| GET    | `/api/users`            | Listar todos los usuarios      |
| GET    | `/api/users/:id`        | Obtener usuario por ID         |
| GET    | `/api/users/confirm`    | Confirmar cuenta por email     |
| POST   | `/api/users/register`   | Registrar nuevo usuario        |
| POST   | `/api/users/login`      | Iniciar sesión                 |

### Turnos — `/api/appointments`
| Método | Ruta                              | Descripción               |
|--------|-----------------------------------|---------------------------|
| GET    | `/api/appointments`               | Listar todos los turnos   |
| GET    | `/api/appointments/detail/:id`    | Obtener turno por ID      |
| POST   | `/api/appointments/schedule`      | Crear nuevo turno         |
| PUT    | `/api/appointments/cancel`        | Cancelar un turno         |

### Profesionales — `/api/professionals`
| Método | Ruta                    | Descripción                              |
|--------|-------------------------|------------------------------------------|
| GET    | `/api/professionals`    | Listar profesionales por especialidad    |

---

## Instalación y configuración

### Requisitos previos
- Node.js >= 18
- PostgreSQL

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/PM3-Jsabater20.git
cd PM3-Jsabater20
```

### 2. Configurar el Backend
```bash
cd back
npm install
```
Crear el archivo `.env` basándose en `.env.example`:
```
PORT=3001
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nombre_db
DB_USER=usuario
DB_PASSWORD=contraseña
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu_email@gmail.com
SMTP_PASS=tu_contraseña_de_aplicación
```
Iniciar el servidor:
```bash
npm run dev
```

### 3. Configurar el Frontend
```bash
cd front
npm install
```
Crear el archivo `.env` basándose en `.env.example`:
```
VITE_API_URL=http://localhost:3001
```
Iniciar el cliente:
```bash
npm run dev
```

---

## Seguridad implementada

- Contraseñas hasheadas con **bcrypt** (salt rounds: 10)
- Variables de entorno para datos sensibles (nunca en el código)
- Validación de datos en middlewares antes de llegar a los controladores
- Turnos en fines de semana rechazados en backend y frontend

---

## Autor

**Jsabater20** — Proyecto integrador Módulo 3 — Henry Bootcamp


---

## Tecnologías utilizadas

### Backend
- **Node.js** + **Express** — servidor HTTP y gestión de rutas
- **TypeScript** — tipado estático
- **TypeORM** — ORM para la gestión de la base de datos
- **PostgreSQL** — base de datos relacional
- **Nodemailer** — envío de emails de confirmación y recuperación de contraseña
- **dotenv** — gestión de variables de entorno

### Frontend
- **React** — librería de interfaz de usuario
- **Vite** — entorno de desarrollo rápido
- **JavaScript (JSX)** — lógica de componentes

---

## Funcionalidades principales

- **Registro de usuarios** con validación de datos y confirmación por email
- **Inicio de sesión** con autenticación segura
- **Restablecimiento de contraseña** via email
- **Agendamiento de turnos** por especialidad y profesional
- **Visualización de mis turnos** con detalle de fecha, hora y estado
- **Cancelación de turnos**
- **Listado de profesionales** por especialidad

---

## Especialidades disponibles

| Especialidad     | 
|-----------------|
| Cardiología     |
| Traumatología   |
| Neumonología    |
| Psicología      |
| Kinesiología    |
| Nutrición       |

---

## Estructura del proyecto

```
PM3-Jsabater20/
├── back/              # API REST — Node.js + Express + TypeScript
│   └── src/
│       ├── config/        # Configuración de base de datos y variables de entorno
│       ├── controllers/   # Lógica de controladores (users, appointments)
│       ├── entities/      # Entidades TypeORM (User, Credential, Appointment)
│       ├── middlewares/   # Validación de datos de entrada
│       ├── repositories/  # Capa de acceso a datos
│       ├── routes/        # Definición de rutas de la API
│       └── services/      # Lógica de negocio y servidor Express
│
└── front/             # SPA — React + Vite
    └── src/
        ├── components/    # Componentes reutilizables (Navbar, Footer, TurnCard...)
        ├── views/         # Vistas principales (MisTurnos, ScheduleTurn, Contacto...)
        ├── landing/       # Páginas de Login y Registro
        ├── helper/        # Utilidades y validaciones
        └── layouts/       # Layout principal de la aplicación
```

---

## Endpoints de la API

### Usuarios — `/users`
| Método | Ruta              | Descripción                    |
|--------|-------------------|--------------------------------|
| GET    | `/users`          | Listar todos los usuarios      |
| GET    | `/users/:id`      | Obtener usuario por ID         |
| POST   | `/users/register` | Registrar nuevo usuario        |
| POST   | `/users/login`    | Iniciar sesión                 |

### Turnos — `/appointments`
| Método | Ruta                       | Descripción                    |
|--------|----------------------------|--------------------------------|
| GET    | `/appointments`            | Listar todos los turnos        |
| GET    | `/appointments/detail/:id` | Obtener turno por ID           |
| POST   | `/appointments/schedule`   | Crear nuevo turno              |
| PUT    | `/appointments/cancel`     | Cancelar un turno              |

---

## Instalación y configuración

### Requisitos previos
- Node.js >= 18
- PostgreSQL

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/PM3-Jsabater20.git
cd PM3-Jsabater20
```

### 2. Configurar el Backend
```bash
cd back
npm install
```
Crear el archivo `.env` basándose en `.env.example` y completar las variables:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nombre_db
DB_USER=usuario
DB_PASSWORD=contraseña
PORT=3000
EMAIL_USER=tu_email
EMAIL_PASS=tu_contraseña_email
```
Iniciar el servidor:
```bash
npm run dev
```

### 3. Configurar el Frontend
```bash
cd front
npm install
npm run dev
```

---

## Autor

**Jsabater20** — Proyecto integrador Módulo 3 — Henry Bootcamp
