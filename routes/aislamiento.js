import express from "express";

const router = express.Router();

// Lista simulada de aislamientos (luego se puede traer de MySQL)
const aislamientos = [
    {
        id: 1,
        tipo: "Precaución de contacto",
        descripcion: "Evita la transmisión por contacto directo o indirecto con el paciente o su entorno.",
        color: "red",
    },
    {
        id: 2,
        tipo: "Precaución por gotas",
        descripcion: "Previene la transmisión por gotas respiratorias al toser, estornudar o hablar.",
        color: "yellow",
    },
    {
        id: 3,
        tipo: "Precaución aérea",
        descripcion: "Evita la propagación de microorganismos suspendidos en el aire.",
        color: "green",
    },
    {
        id: 4,
        tipo: "Aislamiento por vectores",
        descripcion: "Se usa para prevenir la transmisión por insectos u otros organismos.",
        color: "gray",
    },
    {
        id: 5,
        tipo: "Pacientes inmunosuprimidos",
        descripcion: "Evita la exposición de pacientes vulnerables a posibles agentes infecciosos.",
        color: "blue",
    },
    {
        id: 6,
        tipo: "Contacto por Clostridium difficile",
        descripcion: "Requiere lavado de manos obligatorio con agua y jabón (no solo alcohol).",
        color: "purple",
    },
];

// Ruta para obtener todos los tipos de aislamiento
router.get("/", (req, res) => {
    res.json(aislamientos);
});

export default router;
