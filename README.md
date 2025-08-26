# 🚀 Backend con Express + MongoDB + TypeScript

Este proyecto es un **backend básico** construido con [Express](https://expressjs.com/), [TypeScript](https://www.typescriptlang.org/) y [MongoDB](https://www.mongodb.com/), utilizando [Mongoose](https://mongoosejs.com/) como ODM.  

Su objetivo es ser una **plantilla inicial** para aprender y desarrollar APIs REST de manera sencilla y organizada.

---

## 📌 Tecnologías principales
- **Node.js** – entorno de ejecución para JavaScript/TypeScript.
- **Express** – framework para crear servidores web y APIs.
- **MongoDB** – base de datos NoSQL para almacenar información.
- **Mongoose** – librería para interactuar con MongoDB usando modelos y esquemas.
- **TypeScript** – superset de JavaScript con tipado estático.

---

## 📂 Estructura del proyecto
```
src/
 ├── server.ts           # Punto de entrada del servidor
 ├── models/             # Modelos de la base de datos
 │    └── Usuario.ts
 ├── routes/             # Rutas de la API
 │    └── usuarioRoutes.ts
```

- **server.ts** → Configura el servidor, conexión a MongoDB y carga las rutas.  
- **models/** → Define cómo se estructuran los datos (ej: `Usuario`).  
- **routes/** → Define las rutas y lógica de cada endpoint.  

---

## ⚙️ Instalación y configuración

### 1. Clonar el repositorio
```bash
git clone <url-del-repo>
cd backend-ts
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar TypeScript
Ya incluye un `tsconfig.json` preparado con soporte para **ESModules**.  

Si tienes problemas con los imports, asegúrate que en `package.json` tengas:
```json
{
  "type": "module"
}
```

### 4. Arrancar el servidor
```bash
npm run dev
```

El servidor correrá en:
```
http://localhost:4000
```

---

## 📡 Endpoints disponibles

### Crear usuario
**POST** `/usuarios`

Body (JSON):
```json
{
  "nombre": "Ana",
  "email": "ana@mail.com",
  "edad": 25
}
```

### Obtener todos los usuarios
**GET** `/usuarios`

Respuesta (ejemplo):
```json
[
  {
    "_id": "64e8d9a3...",
    "nombre": "Ana",
    "email": "ana@mail.com",
    "edad": 25
  }
]
```

---

## 📖 Conceptos clave

- **Ruta (Route):** Es un endpoint de la API (`/usuarios`) que responde a peticiones HTTP.  
- **Modelo (Model):** Representa una colección de MongoDB (ejemplo: usuarios).  
- **Controlador (Controller):** Contiene la lógica que ejecuta cada ruta (en este proyecto está dentro de las rutas para mantenerlo simple).  
- **Middleware:** Funciones que procesan las peticiones antes de llegar a las rutas (ej: `express.json()`, `cors()`).

---

## 🚀 Próximos pasos
Este proyecto es la base. A partir de aquí puedes:
- Agregar **controladores** para separar la lógica de las rutas.  
- Implementar **validaciones** con librerías como `zod` o `joi`.  
- Manejar autenticación con **JWT**.  
- Conectar a MongoDB Atlas para usar base de datos en la nube.  

---

## 📝 Licencia
Este proyecto es libre para fines de **aprendizaje y experimentación**.
