const express = require('express');
const router = express.Router();
const CategoriaController = require('../controller/categoria');
const authMiddleware = require('../middleware/auth');

router.get('/categoria', authMiddleware, CategoriaController.getAll);
router.get('/categoria/:id', authMiddleware, CategoriaController.getById);
router.post('/categoria', authMiddleware, CategoriaController.create);
router.put('/categoria/:id', authMiddleware, CategoriaController.update);
router.delete('/categoria/:id', authMiddleware, CategoriaController.delete);

module.exports = router;