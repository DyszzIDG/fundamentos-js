const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Base de datos en memoria (JSON)
let desarrolladores = [
  { id: 1, nombre: 'Tu Nombre', rol: 'Fullstack', experiencia: 1, proyectos: [] }
];

// Rutas
app.get('/desarrolladores', (req, res) => {
  res.json(desarrolladores);
});

app.post('/desarrolladores', (req, res) => {
  const { nombre, rol, experiencia } = req.body;
  const nuevo = {
    id: Date.now(),
    nombre,
    rol,
    experiencia,
    proyectos: []
  };
  desarrolladores.push(nuevo);
  res.status(201).json(nuevo);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Backend corriendo en http://localhost:${PORT}`);
});