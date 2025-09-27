# 📌 Laboratorio 06 - MongoDB + Node.js + Express + EJS

Este proyecto es parte del laboratorio del curso **Desarrollo de Aplicaciones Web Avanzadas**.  
Implementa un CRUD de publicaciones (Posts) con un usuario demo y conexión a MongoDB.

---

## 🚀 Tecnologías usadas
- [Node.js](https://nodejs.org/)  
- [Express](https://expressjs.com/)  
- [MongoDB](https://www.mongodb.com/) con [Mongoose](https://mongoosejs.com/)  
- [EJS](https://ejs.co/) como motor de vistas  
- [MaterializeCSS](https://materializecss.com/) para estilos  

---

## 📂 Estructura del proyecto
mongo-node/
│── src/
│ ├── db/ # Conexión a Mongo
│ ├── models/ # Modelos (User, Post)
│ ├── repositories/ # Acceso a la base de datos
│ ├── services/ # Lógica de negocio
│ ├── controllers/ # Controladores
│ ├── routes/ # Rutas de Express
│ └── views/ # Vistas EJS
│── app.js # Servidor principal
│── package.json # Dependencias y scripts

## ⚙️ Instalación

### 1. Clonar el repositorio
bash
git clone https://github.com/Whiskyy-Limon/DesAplWav_Lab06.git
cd DesAplWav_Lab06

2. Instalar dependencias
npm install

3. Configurar variables de entorno

MONGO_URI=mongodb://localhost:27017/socialmedia
PORT=3001

4. Ejecutar el servidor
npm run dev
