const {
  obtenerSectores,
  obtenerSectorPorCodigo,
  crearSector,
  actualizarSector,
  eliminarSector,
  obtenerPuestosPorSector,
} = require('../models/sector.model');

const obtenerSectoresController = async (req, res) => {
  try {
    const sectores = await obtenerSectores();
    res.json(sectores);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los sectores' });
  }
};

const obtenerSectorController = async (req, res) => {
  try {
    const sector = await obtenerSectorPorCodigo(req.params.cod_sector);
    if (!sector) {
      return res.status(404).json({ error: 'Sector no encontrado' });
    }
    res.json(sector);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el sector' });
  }
};

const crearSectorController = async (req, res) => {
  try {
    const sector = await crearSector(req.body);
    res.status(201).json(sector);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el sector' });
  }
};

const actualizarSectorController = async (req, res) => {
  try {
    const sector = await actualizarSector(req.params.cod_sector, req.body);
    if (!sector) {
      return res.status(404).json({ error: 'Sector no encontrado' });
    }
    res.json(sector);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el sector' });
  }
};

const eliminarSectorController = async (req, res) => {
  try {
    const eliminado = await eliminarSector(req.params.cod_sector);
    if (!eliminado) {
      return res.status(404).json({ error: 'Sector no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el sector' });
  }
};

const obtenerPuestosPorSectorController = async (req, res) => {
  try {
    const puestos = await obtenerPuestosPorSector(req.params.cod_sector);
    res.json(puestos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los puestos del sector' });
  }
};

module.exports = {
  obtenerSectoresController,
  obtenerSectorController,
  crearSectorController,
  actualizarSectorController,
  eliminarSectorController,
  obtenerPuestosPorSectorController,
};
