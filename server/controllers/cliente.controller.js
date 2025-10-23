const {
  obtenerClientes,
  obtenerClientePorCi,
  crearCliente,
  actualizarCliente,
  eliminarCliente,
  obtenerPedidosPorCliente,
} = require('../models/cliente.model');

const obtenerClientesController = async (req, res) => {
  try {
    const clientes = await obtenerClientes();
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los clientes' });
  }
};

const obtenerClienteController = async (req, res) => {
  try {
    const cliente = await obtenerClientePorCi(req.params.ci_cliente);
    if (!cliente) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    res.json(cliente);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el cliente' });
  }
};

const crearClienteController = async (req, res) => {
  try {
    const nuevoCliente = await crearCliente(req.body);
    res.status(201).json(nuevoCliente);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el cliente' });
  }
};

const actualizarClienteController = async (req, res) => {
  try {
    const clienteActualizado = await actualizarCliente(req.params.ci_cliente, req.body);
    if (!clienteActualizado) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    res.json(clienteActualizado);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el cliente' });
  }
};

const eliminarClienteController = async (req, res) => {
  try {
    const eliminado = await eliminarCliente(req.params.ci_cliente);
    if (!eliminado) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el cliente' });
  }
};

const obtenerPedidosPorClienteController = async (req, res) => {
  try {
    const pedidos = await obtenerPedidosPorCliente(req.params.ci_cliente);
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los pedidos del cliente' });
  }
};

module.exports = {
  obtenerClientesController,
  obtenerClienteController,
  crearClienteController,
  actualizarClienteController,
  eliminarClienteController,
  obtenerPedidosPorClienteController,
};
