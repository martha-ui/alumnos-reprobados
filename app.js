import mongoose from "mongoose"; //Es una libreria para conexion de bases de datos
import express from "express";// Es una libreria para crear servidores
import cors from "cors";//Es una libreria para darle seguirdad al servidor
import dotenv from "dotenv";//Es una libreria para configurar el documento .env
import { test } from "./backend/controllers/Alumnos.controller.js";

dotenv.config();

mongoose.connect(process.env.url)

.then(() => console.log("Todo jala chido en la base de datos"))
.catch((error) => console.log("no jalo "))
//conexion a la base de datos
const app = express();


app.use(cors());
app.listen(4000, () => console.log("Esta jalando , no escucha borroso"))
test();

