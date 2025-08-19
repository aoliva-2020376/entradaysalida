// src/entity/visita/visita.model.js
import mongoose from "mongoose";

const { Schema, model, Types } = mongoose;

const VisitaSchema = new Schema(
  {
    no: {
      type: Number,
      required: true,
    },
    fecha: {
      type: Date,
      default: Date.now,
    },
    horaEntrada: {
      type: date, 
      default: () => new Date().toLocaleTimeString(),
    },
    horaSalida: {
      type: String,
      default: null,
    },
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    dpi: {
      type: String,
      required: true,
      trim: true,
    },
    fotoDPI: {
      type: String, // base64 o URL del archivo
      required: true,
    },
    motivo: {
      type: String,
      required: true,
    },
    empresa: {
      type: String,
      required: true,
    },
    firmaDigital: {
      type: String, // base64
      required: true,
    },
  },
  {
    timestamps: true, // agrega createdAt y updatedAt automáticamente
  }
);

// Exportar modelo
export default model("Visita", VisitaSchema);
