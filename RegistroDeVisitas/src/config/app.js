import express from "express";
import visitaRoutes from "./entity/visita/visita.routes.js";

const app = express();

app.use(express.json({ limit: "10mb" })); // Para fotos/firma en base64
app.use("/api/visitas", visitaRoutes);

export default app;