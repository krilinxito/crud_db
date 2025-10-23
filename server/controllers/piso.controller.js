const {
  obtenerPisos,
  obtenerPisoPorNumero,
  crearPiso,
  actualizarPiso,
  eliminarPiso,
  obtenerSectoresPorPiso,
} = require('../models/piso.model');

const obtenerPisosController = async (req, res) => {
  try {
    const pisos = await obtenerPisos();
    res.json(pisos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los pisos' });
  }
};

const obtenerPisoController = async (req, res) => {
  try {
    const piso = await obtenerPisoPorNumero(req.params.nro_piso);
    if (!piso) {
      return res.status(404).json({ error: 'Piso no encontrado' });
    }
    res.json(piso);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el piso' });
  }
};

const crearPisoController = async (req, res) => {
  try {
    const piso = await crearPiso(req.body);
    res.status(201).json(piso);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el piso' });
  }
};

const actualizarPisoController = async (req, res) => {
  try {
    const piso = await actualizarPiso(req.params.nro_piso, req.body);
    if (!piso) {
      return res.status(404).json({ error: 'Piso no encontrado' });
    }
    res.json(piso);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el piso' });
  }
};

const eliminarPisoController = async (req, res) => {
  try {
    const eliminado = await eliminarPiso(req.params.nro_piso);
    if (!eliminado) {
      return res.status(404).json({ error: 'Piso no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el piso' });
  }
};

const obtenerSectoresPorPisoController = async (req, res) => {
  try {
    const sectores = await obtenerSectoresPorPiso(req.params.nro_piso);
    res.json(sectores);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los sectores del piso' });
  }
};

module.exports = {
  obtenerPisosController,
  obtenerPisoController,
  crearPisoController,
  actualizarPisoController,
  eliminarPisoController,
  obtenerSectoresPorPisoController,
};
