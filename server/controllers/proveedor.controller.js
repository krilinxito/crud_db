const {
  obtenerProveedores,
  obtenerProveedorPorCi,
  crearProveedor,
  actualizarProveedor,
  eliminarProveedor,
  obtenerProductosPorProveedor,
} = require('../models/proveedor.model');

const obtenerProveedoresController = async (req, res) => {
  try {
    const proveedores = await obtenerProveedores();
    res.json(proveedores);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los proveedores' });
  }
};

const obtenerProveedorController = async (req, res) => {
  try {
    const proveedor = await obtenerProveedorPorCi(req.params.ci_proveedor);
    if (!proveedor) {
      return res.status(404).json({ error: 'Proveedor no encontrado' });
    }
    res.json(proveedor);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el proveedor' });
  }
};

const crearProveedorController = async (req, res) => {
  try {
    const proveedor = await crearProveedor(req.body);
    res.status(201).json(proveedor);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el proveedor' });
  }
};

const actualizarProveedorController = async (req, res) => {
  try {
    const proveedor = await actualizarProveedor(req.params.ci_proveedor, req.body);
    if (!proveedor) {
      return res.status(404).json({ error: 'Proveedor no encontrado' });
    }
    res.json(proveedor);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el proveedor' });
  }
};

const eliminarProveedorController = async (req, res) => {
  try {
    const eliminado = await eliminarProveedor(req.params.ci_proveedor);
    if (!eliminado) {
      return res.status(404).json({ error: 'Proveedor no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el proveedor' });
  }
};

const obtenerProductosPorProveedorController = async (req, res) => {
  try {
    const productos = await obtenerProductosPorProveedor(req.params.ci_proveedor);
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los productos del proveedor' });
  }
};

module.exports = {
  obtenerProveedoresController,
  obtenerProveedorController,
  crearProveedorController,
  actualizarProveedorController,
  eliminarProveedorController,
  obtenerProductosPorProveedorController,
};
