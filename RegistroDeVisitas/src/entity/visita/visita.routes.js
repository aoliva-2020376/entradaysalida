import express from "express";
import { createVisita, obtenerVisitas, actualizarSalida } from "./visita.controller.js";

const api = express.Router();

router.post("/registrar", createVisita);          
router.get("/", obtenerVisitas);                  
router.patch("/salida/:id", actualizarSalida);   
export default router;