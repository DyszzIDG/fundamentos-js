require('dotenv').config(); // 👈 ESTA LÍNEA ES LA CLAVE
const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.get('/desarrolladores', async (req, res) => {
  const devs = await prisma.desarrollador.findMany({ include: { proyectos: true } });
  res.json(devs);
});

app.get('/desarrolladores/:id', async (req, res) => {
  const dev = await prisma.desarrollador.findUnique({
    where: { id: parseInt(req.params.id) },
    include: { proyectos: true }
  });
  if (!dev) return res.status(404).json({ error: 'No encontrado' });
  res.json(dev);
});

app.post('/desarrolladores', async (req, res) => {
  const { nombre, rol, experiencia } = req.body;
  if (!nombre || !rol || !experiencia) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }
  const nuevo = await prisma.desarrollador.create({
    data: { nombre, rol, experiencia, proyectos: { create: [] } }
  });
  res.status(201).json(nuevo);
});

app.put('/desarrolladores/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const { nombre, rol, experiencia } = req.body;
  try {
    const actualizado = await prisma.desarrollador.update({
      where: { id },
      data: { nombre, rol, experiencia }
    });
    res.json(actualizado);
  } catch (error) {
    res.status(404).json({ error: 'No encontrado' });
  }
});

app.delete('/desarrolladores/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    await prisma.desarrollador.delete({ where: { id } });
    res.json({ mensaje: 'Eliminado' });
  } catch (error) {
    res.status(404).json({ error: 'No encontrado' });
  }
});

app.delete('/desarrolladores/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.desarrollador.delete({
      where: { id: parseInt(id) }
    });
    res.json({ message: "Eliminado correctamente" });
  } catch (error) {
    res.status(400).json({ error: "No se pudo eliminar el registro" });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Backend corriendo en http://localhost:${PORT}`);
});