const express = require('express');
const router = express.Router();

const {
  obtenerSectoresController,
  obtenerSectorController,
  crearSectorController,
  actualizarSectorController,
  eliminarSectorController,
  obtenerPuestosPorSectorController,
} = require('../controllers/sector.controller');

router.get('/', obtenerSectoresController);
router.post('/', crearSectorController);
router.get('/:cod_sector/puestos', obtenerPuestosPorSectorController);
router.get('/:cod_sector', obtenerSectorController);
router.put('/:cod_sector', actualizarSectorController);
router.delete('/:cod_sector', eliminarSectorController);

module.exports = router;
