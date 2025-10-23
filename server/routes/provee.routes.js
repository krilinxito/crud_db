const express = require('express');
const router = express.Router();

const {
  obtenerProveeController,
  obtenerProveePorIdController,
  crearProveeController,
  actualizarProveeController,
  eliminarProveeController,
} = require('../controllers/provee.controller');

router.get('/', obtenerProveeController);
router.post('/', crearProveeController);
router.get('/:cod_producto/:ci_proveedor', obtenerProveePorIdController);
router.put('/:cod_producto/:ci_proveedor', actualizarProveeController);
router.delete('/:cod_producto/:ci_proveedor', eliminarProveeController);

module.exports = router;
