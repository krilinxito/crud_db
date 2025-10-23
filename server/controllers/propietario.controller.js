const {
  obtenerPropietarios,
  obtenerPropietarioPorCi,
  crearPropietario,
  actualizarPropietario,
  eliminarPropietario,
  obtenerPuestosPorPropietario,
  obtenerEmpleadosPorPropietario,
} = require('../models/propietario.model');

const obtenerPropietariosController = async (req, res) => {
  try {
    const propietarios = await obtenerPropietarios();
    res.json(propietarios);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los propietarios' });
  }
};

const obtenerPropietarioController = async (req, res) => {
  try {
    const propietario = await obtenerPropietarioPorCi(req.params.ci_propietario);
    if (!propietario) {
      return res.status(404).json({ error: 'Propietario no encontrado' });
    }
    res.json(propietario);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el propietario' });
  }
};

const crearPropietarioController = async (req, res) => {
  try {
    const propietario = await crearPropietario(req.body);
    res.status(201).json(propietario);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el propietario' });
  }
};

const actualizarPropietarioController = async (req, res) => {
  try {
    const propietario = await actualizarPropietario(req.params.ci_propietario, req.body);
    if (!propietario) {
      return res.status(404).json({ error: 'Propietario no encontrado' });
    }
    res.json(propietario);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el propietario' });
  }
};

const eliminarPropietarioController = async (req, res) => {
  try {
    const eliminado = await eliminarPropietario(req.params.ci_propietario);
    if (!eliminado) {
      return res.status(404).json({ error: 'Propietario no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el propietario' });
  }
};

const obtenerPuestosPorPropietarioController = async (req, res) => {
  try {
    const puestos = await obtenerPuestosPorPropietario(req.params.ci_propietario);
    res.json(puestos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los puestos del propietario' });
  }
};

const obtenerEmpleadosPorPropietarioController = async (req, res) => {
  try {
    const empleados = await obtenerEmpleadosPorPropietario(req.params.ci_propietario);
    res.json(empleados);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los empleados del propietario' });
  }
};

module.exports = {
  obtenerPropietariosController,
  obtenerPropietarioController,
  crearPropietarioController,
  actualizarPropietarioController,
  eliminarPropietarioController,
  obtenerPuestosPorPropietarioController,
  obtenerEmpleadosPorPropietarioController,
};
