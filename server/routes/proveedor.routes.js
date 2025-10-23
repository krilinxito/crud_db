const express = require('express');
const router = express.Router();

const {
  obtenerProveedoresController,
  obtenerProveedorController,
  crearProveedorController,
  actualizarProveedorController,
  eliminarProveedorController,
  obtenerProductosPorProveedorController,
} = require('../controllers/proveedor.controller');

router.get('/', obtenerProveedoresController);
router.post('/', crearProveedorController);
router.get('/:ci_proveedor/productos', obtenerProductosPorProveedorController);
router.get('/:ci_proveedor', obtenerProveedorController);
router.put('/:ci_proveedor', actualizarProveedorController);
router.delete('/:ci_proveedor', eliminarProveedorController);

module.exports = router;
