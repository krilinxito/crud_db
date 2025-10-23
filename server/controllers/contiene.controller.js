const {
  obtenerContiene,
  obtenerContienePorIds,
  crearContiene,
  actualizarContiene,
  eliminarContiene,
} = require('../models/contiene.model');

const obtenerContieneController = async (req, res) => {
  try {
    const registros = await obtenerContiene();
    res.json(registros);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los registros de contiene' });
  }
};

const obtenerContienePorIdController = async (req, res) => {
  const { cod_producto, cod_pedido } = req.params;
  try {
    const registro = await obtenerContienePorIds(cod_producto, cod_pedido);
    if (!registro) {
      return res.status(404).json({ error: 'Registro contiene no encontrado' });
    }
    res.json(registro);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el registro contiene' });
  }
};

const crearContieneController = async (req, res) => {
  try {
    const registro = await crearContiene(req.body);
    res.status(201).json(registro);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el registro contiene' });
  }
};

const actualizarContieneController = async (req, res) => {
  const { cod_producto, cod_pedido } = req.params;
  try {
    const registro = await actualizarContiene(cod_producto, cod_pedido, req.body);
    if (!registro) {
      return res.status(404).json({ error: 'Registro contiene no encontrado' });
    }
    res.json(registro);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el registro contiene' });
  }
};

const eliminarContieneController = async (req, res) => {
  const { cod_producto, cod_pedido } = req.params;
  try {
    const eliminado = await eliminarContiene(cod_producto, cod_pedido);
    if (!eliminado) {
      return res.status(404).json({ error: 'Registro contiene no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el registro contiene' });
  }
};

module.exports = {
  obtenerContieneController,
  obtenerContienePorIdController,
  crearContieneController,
  actualizarContieneController,
  eliminarContieneController,
};
