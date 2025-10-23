const {
  obtenerEmpleados,
  obtenerEmpleadoPorCi,
  crearEmpleado,
  actualizarEmpleado,
  eliminarEmpleado,
  obtenerPuestosPorEmpleado,
  obtenerPropietariosPorEmpleado,
} = require('../models/empleado.model');

const obtenerEmpleadosController = async (req, res) => {
  try {
    const empleados = await obtenerEmpleados();
    res.json(empleados);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los empleados' });
  }
};

const obtenerEmpleadoController = async (req, res) => {
  try {
    const empleado = await obtenerEmpleadoPorCi(req.params.ci_empleado);
    if (!empleado) {
      return res.status(404).json({ error: 'Empleado no encontrado' });
    }
    res.json(empleado);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el empleado' });
  }
};

const crearEmpleadoController = async (req, res) => {
  try {
    const empleado = await crearEmpleado(req.body);
    res.status(201).json(empleado);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el empleado' });
  }
};

const actualizarEmpleadoController = async (req, res) => {
  try {
    const empleado = await actualizarEmpleado(req.params.ci_empleado, req.body);
    if (!empleado) {
      return res.status(404).json({ error: 'Empleado no encontrado' });
    }
    res.json(empleado);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el empleado' });
  }
};

const eliminarEmpleadoController = async (req, res) => {
  try {
    const eliminado = await eliminarEmpleado(req.params.ci_empleado);
    if (!eliminado) {
      return res.status(404).json({ error: 'Empleado no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el empleado' });
  }
};

const obtenerPuestosPorEmpleadoController = async (req, res) => {
  try {
    const puestos = await obtenerPuestosPorEmpleado(req.params.ci_empleado);
    res.json(puestos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los puestos del empleado' });
  }
};

const obtenerPropietariosPorEmpleadoController = async (req, res) => {
  try {
    const propietarios = await obtenerPropietariosPorEmpleado(req.params.ci_empleado);
    res.json(propietarios);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los propietarios asociados' });
  }
};

module.exports = {
  obtenerEmpleadosController,
  obtenerEmpleadoController,
  crearEmpleadoController,
  actualizarEmpleadoController,
  eliminarEmpleadoController,
  obtenerPuestosPorEmpleadoController,
  obtenerPropietariosPorEmpleadoController,
};
