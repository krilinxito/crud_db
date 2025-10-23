const {
  obtenerTodasLasPersonas,
  obtenerPersonaPorCi,
  crearPersona,
  actualizarPersona,
  eliminarPersona,
} = require('../models/persona.model');

const obtenerPersonas = async (req, res) => {
  try {
    const personas = await obtenerTodasLasPersonas();
    res.json(personas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las personas' });
  }
};

const obtenerPersona = async (req, res) => {
  try {
    const persona = await obtenerPersonaPorCi(req.params.ci);
    if (!persona) {
      return res.status(404).json({ error: 'Persona no encontrada' });
    }
    res.json(persona);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener la persona' });
  }
};

const crearPersonaController = async (req, res) => {
  try {
    const persona = await crearPersona(req.body);
    res.status(201).json(persona);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear la persona' });
  }
};

const actualizarPersonaController = async (req, res) => {
  try {
    const personaActualizada = await actualizarPersona(req.params.ci, req.body);
    if (!personaActualizada) {
      return res.status(404).json({ error: 'Persona no encontrada' });
    }
    res.json(personaActualizada);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar la persona' });
  }
};

const eliminarPersonaController = async (req, res) => {
  try {
    const eliminada = await eliminarPersona(req.params.ci);
    if (!eliminada) {
      return res.status(404).json({ error: 'Persona no encontrada' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar la persona' });
  }
};

module.exports = {
  obtenerPersonas,
  obtenerPersona,
  crearPersonaController,
  actualizarPersonaController,
  eliminarPersonaController,
};
