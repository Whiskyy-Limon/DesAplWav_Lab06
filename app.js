import express from "express";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import path from "path";

import connectDB from "./src/db/database.js";
import homeRoutes from "./src/routes/home.routes.js";
import postRoutes from "./src/routes/post.routes.js";
import userRepository from "./src/repositories/userRepository.js";

dotenv.config();
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Motor de vistas
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conexión DB
await connectDB();

// Usuario demo automático
app.use(async (req, res, next) => {
  const email = "demo@socialmedia.com";
  let user = await userRepository.findByEmail(email);
  if (!user) {
    user = await userRepository.create({
      name: "Demo",
      lastName: "User",
      email,
      age: 20,
      phoneNumber: "999999999",
      password: "demopass123"
    });
    console.log("👤 Usuario demo creado:", user.email);
  }
  res.locals.demoUserId = user._id.toString();
  next();
});

// Rutas
app.use("/", homeRoutes);
app.use("/posts", postRoutes);

// Arranque
const PORT = process.env.PORT || 3001;
app.listen(PORT, () =>
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`)
);
