const {
  obtenerExpende,
  obtenerExpendePorIds,
  crearExpende,
  actualizarExpende,
  eliminarExpende,
} = require('../models/expende.model');

const obtenerExpendeController = async (req, res) => {
  try {
    const registros = await obtenerExpende();
    res.json(registros);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los registros de expende' });
  }
};

const obtenerExpendePorIdController = async (req, res) => {
  const { nropuesto, cod_producto } = req.params;
  try {
    const registro = await obtenerExpendePorIds(nropuesto, cod_producto);
    if (!registro) {
      return res.status(404).json({ error: 'Registro expende no encontrado' });
    }
    res.json(registro);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el registro expende' });
  }
};

const crearExpendeController = async (req, res) => {
  try {
    const registro = await crearExpende(req.body);
    res.status(201).json(registro);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el registro expende' });
  }
};

const actualizarExpendeController = async (req, res) => {
  const { nropuesto, cod_producto } = req.params;
  try {
    const registro = await actualizarExpende(nropuesto, cod_producto, req.body);
    if (!registro) {
      return res.status(404).json({ error: 'Registro expende no encontrado' });
    }
    res.json(registro);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el registro expende' });
  }
};

const eliminarExpendeController = async (req, res) => {
  const { nropuesto, cod_producto } = req.params;
  try {
    const eliminado = await eliminarExpende(nropuesto, cod_producto);
    if (!eliminado) {
      return res.status(404).json({ error: 'Registro expende no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el registro expende' });
  }
};

module.exports = {
  obtenerExpendeController,
  obtenerExpendePorIdController,
  crearExpendeController,
  actualizarExpendeController,
  eliminarExpendeController,
};
