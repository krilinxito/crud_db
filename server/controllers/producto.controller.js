const {
  obtenerTodosLosProductos,
  obtenerProductoPorCodigo,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
  obtenerPuestosQueExpendenProducto,
  obtenerPedidosConProducto,
  obtenerProveedoresDelProducto,
} = require('../models/producto.model');

const obtenerProductos = async (req, res) => {
  try {
    const productos = await obtenerTodosLosProductos();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los productos' });
  }
};

const obtenerProducto = async (req, res) => {
  try {
    const producto = await obtenerProductoPorCodigo(req.params.cod_producto);
    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json(producto);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el producto' });
  }
};

const crearProductoController = async (req, res) => {
  try {
    const nuevoProducto = await crearProducto(req.body);
    res.status(201).json(nuevoProducto);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el producto' });
  }
};

const actualizarProductoController = async (req, res) => {
  try {
    const productoActualizado = await actualizarProducto(req.params.cod_producto, req.body);
    if (!productoActualizado) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json(productoActualizado);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el producto' });
  }
};

const eliminarProductoController = async (req, res) => {
  try {
    const eliminado = await eliminarProducto(req.params.cod_producto);
    if (!eliminado) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el producto' });
  }
};

const obtenerPuestosDeProducto = async (req, res) => {
  try {
    const puestos = await obtenerPuestosQueExpendenProducto(req.params.cod_producto);
    res.json(puestos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los puestos para el producto' });
  }
};

const obtenerPedidosDeProducto = async (req, res) => {
  try {
    const pedidos = await obtenerPedidosConProducto(req.params.cod_producto);
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los pedidos del producto' });
  }
};

const obtenerProveedoresDeProducto = async (req, res) => {
  try {
    const proveedores = await obtenerProveedoresDelProducto(req.params.cod_producto);
    res.json(proveedores);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los proveedores del producto' });
  }
};

module.exports = {
  obtenerProductos,
  obtenerProducto,
  crearProductoController,
  actualizarProductoController,
  eliminarProductoController,
  obtenerPuestosDeProducto,
  obtenerPedidosDeProducto,
  obtenerProveedoresDeProducto,
};
