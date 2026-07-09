const express = require('express');
const authMiddleware = require('../middleware/auth')

const router = express.Router();
const Expenses = require('../view/view');
const Usuario = require('../view/usuario')

router.post('/register', Usuario.register);
router.post('/login', Usuario.login);

router.post('/expenses', authMiddleware, Expenses.create);
router.get('/expenses', authMiddleware, Expenses.getAll)
router.get('/expenses/summary/total', authMiddleware, Expenses.summaryTotal)
router.get('/expenses/:id', authMiddleware, Expenses.getById)
router.put('/expenses/:id', authMiddleware, Expenses.update)
router.delete('/expenses/:id', authMiddleware, Expenses.delete)

module.exports = router;