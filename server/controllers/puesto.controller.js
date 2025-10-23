const {
  obtenerPuestos,
  obtenerPuestoPorNumero,
  crearPuesto,
  actualizarPuesto,
  eliminarPuesto,
  obtenerPedidosPorPuesto,
  obtenerProductosPorPuesto,
  obtenerEmpleadosPorPuesto,
} = require('../models/puesto.model');

const obtenerPuestosController = async (req, res) => {
  try {
    const puestos = await obtenerPuestos();
    res.json(puestos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los puestos' });
  }
};

const obtenerPuestoController = async (req, res) => {
  try {
    const puesto = await obtenerPuestoPorNumero(req.params.nropuesto);
    if (!puesto) {
      return res.status(404).json({ error: 'Puesto no encontrado' });
    }
    res.json(puesto);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el puesto' });
  }
};

const crearPuestoController = async (req, res) => {
  try {
    const puesto = await crearPuesto(req.body);
    res.status(201).json(puesto);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el puesto' });
  }
};

const actualizarPuestoController = async (req, res) => {
  try {
    const puesto = await actualizarPuesto(req.params.nropuesto, req.body);
    if (!puesto) {
      return res.status(404).json({ error: 'Puesto no encontrado' });
    }
    res.json(puesto);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el puesto' });
  }
};

const eliminarPuestoController = async (req, res) => {
  try {
    const eliminado = await eliminarPuesto(req.params.nropuesto);
    if (!eliminado) {
      return res.status(404).json({ error: 'Puesto no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el puesto' });
  }
};

const obtenerPedidosPorPuestoController = async (req, res) => {
  try {
    const pedidos = await obtenerPedidosPorPuesto(req.params.nropuesto);
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los pedidos del puesto' });
  }
};

const obtenerProductosPorPuestoController = async (req, res) => {
  try {
    const productos = await obtenerProductosPorPuesto(req.params.nropuesto);
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los productos del puesto' });
  }
};

const obtenerEmpleadosPorPuestoController = async (req, res) => {
  try {
    const empleados = await obtenerEmpleadosPorPuesto(req.params.nropuesto);
    res.json(empleados);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los empleados del puesto' });
  }
};

module.exports = {
  obtenerPuestosController,
  obtenerPuestoController,
  crearPuestoController,
  actualizarPuestoController,
  eliminarPuestoController,
  obtenerPedidosPorPuestoController,
  obtenerProductosPorPuestoController,
  obtenerEmpleadosPorPuestoController,
};
