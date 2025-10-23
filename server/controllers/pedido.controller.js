const {
  obtenerPedidos,
  obtenerPedidoPorCodigo,
  crearPedido,
  actualizarPedido,
  eliminarPedido,
  obtenerProductosPorPedido,
} = require('../models/pedido.model');

const obtenerPedidosController = async (req, res) => {
  try {
    const pedidos = await obtenerPedidos();
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los pedidos' });
  }
};

const obtenerPedidoController = async (req, res) => {
  try {
    const pedido = await obtenerPedidoPorCodigo(req.params.cod_pedido);
    if (!pedido) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }
    res.json(pedido);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el pedido' });
  }
};

const crearPedidoController = async (req, res) => {
  try {
    const pedido = await crearPedido(req.body);
    res.status(201).json(pedido);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el pedido' });
  }
};

const actualizarPedidoController = async (req, res) => {
  try {
    const pedido = await actualizarPedido(req.params.cod_pedido, req.body);
    if (!pedido) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }
    res.json(pedido);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el pedido' });
  }
};

const eliminarPedidoController = async (req, res) => {
  try {
    const eliminado = await eliminarPedido(req.params.cod_pedido);
    if (!eliminado) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el pedido' });
  }
};

const obtenerProductosPorPedidoController = async (req, res) => {
  try {
    const productos = await obtenerProductosPorPedido(req.params.cod_pedido);
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los productos del pedido' });
  }
};

module.exports = {
  obtenerPedidosController,
  obtenerPedidoController,
  crearPedidoController,
  actualizarPedidoController,
  eliminarPedidoController,
  obtenerProductosPorPedidoController,
};
