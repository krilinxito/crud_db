const {
  obtenerTrabaja,
  obtenerTrabajaPorIds,
  crearTrabaja,
  actualizarTrabaja,
  eliminarTrabaja,
} = require('../models/trabaja.model');

const obtenerTrabajaController = async (req, res) => {
  try {
    const registros = await obtenerTrabaja();
    res.json(registros);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los registros de trabaja' });
  }
};

const obtenerTrabajaPorIdController = async (req, res) => {
  const { nropuesto, ci_empleado } = req.params;
  try {
    const registro = await obtenerTrabajaPorIds(nropuesto, ci_empleado);
    if (!registro) {
      return res.status(404).json({ error: 'Registro trabaja no encontrado' });
    }
    res.json(registro);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el registro trabaja' });
  }
};

const crearTrabajaController = async (req, res) => {
  try {
    const registro = await crearTrabaja(req.body);
    res.status(201).json(registro);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el registro trabaja' });
  }
};

const actualizarTrabajaController = async (req, res) => {
  const { nropuesto, ci_empleado } = req.params;
  try {
    const registro = await actualizarTrabaja(nropuesto, ci_empleado, req.body);
    if (!registro) {
      return res.status(404).json({ error: 'Registro trabaja no encontrado' });
    }
    res.json(registro);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el registro trabaja' });
  }
};

const eliminarTrabajaController = async (req, res) => {
  const { nropuesto, ci_empleado } = req.params;
  try {
    const eliminado = await eliminarTrabaja(nropuesto, ci_empleado);
    if (!eliminado) {
      return res.status(404).json({ error: 'Registro trabaja no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el registro trabaja' });
  }
};

module.exports = {
  obtenerTrabajaController,
  obtenerTrabajaPorIdController,
  crearTrabajaController,
  actualizarTrabajaController,
  eliminarTrabajaController,
};
