const {
  obtenerEmplea,
  obtenerEmpleaPorIds,
  crearEmplea,
  actualizarEmplea,
  eliminarEmplea,
} = require('../models/emplea.model');

const obtenerEmpleaController = async (req, res) => {
  try {
    const registros = await obtenerEmplea();
    res.json(registros);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los registros de emplea' });
  }
};

const obtenerEmpleaPorIdController = async (req, res) => {
  const { ci_propietario, ci_empleado } = req.params;
  try {
    const registro = await obtenerEmpleaPorIds(ci_propietario, ci_empleado);
    if (!registro) {
      return res.status(404).json({ error: 'Registro emplea no encontrado' });
    }
    res.json(registro);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el registro emplea' });
  }
};

const crearEmpleaController = async (req, res) => {
  try {
    const registro = await crearEmplea(req.body);
    res.status(201).json(registro);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el registro emplea' });
  }
};

const actualizarEmpleaController = async (req, res) => {
  const { ci_propietario, ci_empleado } = req.params;
  try {
    const registro = await actualizarEmplea(ci_propietario, ci_empleado, req.body);
    if (!registro) {
      return res.status(404).json({ error: 'Registro emplea no encontrado' });
    }
    res.json(registro);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el registro emplea' });
  }
};

const eliminarEmpleaController = async (req, res) => {
  const { ci_propietario, ci_empleado } = req.params;
  try {
    const eliminado = await eliminarEmplea(ci_propietario, ci_empleado);
    if (!eliminado) {
      return res.status(404).json({ error: 'Registro emplea no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el registro emplea' });
  }
};

module.exports = {
  obtenerEmpleaController,
  obtenerEmpleaPorIdController,
  crearEmpleaController,
  actualizarEmpleaController,
  eliminarEmpleaController,
};
