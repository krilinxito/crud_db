const {
  obtenerProvee,
  obtenerProveePorIds,
  crearProvee,
  actualizarProvee,
  eliminarProvee,
} = require('../models/provee.model');

const obtenerProveeController = async (req, res) => {
  try {
    const registros = await obtenerProvee();
    res.json(registros);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los registros de provee' });
  }
};

const obtenerProveePorIdController = async (req, res) => {
  const { cod_producto, ci_proveedor } = req.params;
  try {
    const registro = await obtenerProveePorIds(cod_producto, ci_proveedor);
    if (!registro) {
      return res.status(404).json({ error: 'Registro provee no encontrado' });
    }
    res.json(registro);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el registro provee' });
  }
};

const crearProveeController = async (req, res) => {
  try {
    const registro = await crearProvee(req.body);
    res.status(201).json(registro);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el registro provee' });
  }
};

const actualizarProveeController = async (req, res) => {
  const { cod_producto, ci_proveedor } = req.params;
  try {
    const registro = await actualizarProvee(cod_producto, ci_proveedor, req.body);
    if (!registro) {
      return res.status(404).json({ error: 'Registro provee no encontrado' });
    }
    res.json(registro);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el registro provee' });
  }
};

const eliminarProveeController = async (req, res) => {
  const { cod_producto, ci_proveedor } = req.params;
  try {
    const eliminado = await eliminarProvee(cod_producto, ci_proveedor);
    if (!eliminado) {
      return res.status(404).json({ error: 'Registro provee no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el registro provee' });
  }
};

module.exports = {
  obtenerProveeController,
  obtenerProveePorIdController,
  crearProveeController,
  actualizarProveeController,
  eliminarProveeController,
};
