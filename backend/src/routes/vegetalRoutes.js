import express from 'express';
import { criarVegetal, getVegetais, getVegetal, editarVegetal, deletarVegetal } from '@/controllers/vegetalController.js';
import authMiddleware from '@/middlewares/authMiddleware.js';

const router = express.Router();

router.post('/vegetais/:idPaciente', authMiddleware, criarVegetal);
router.get('/vegetais/:idPaciente', authMiddleware, getVegetais);
router.get('/vegetais/:idPaciente/:idVegetal', authMiddleware, getVegetal);
router.patch('/vegetais/:idPaciente/:idVegetal', authMiddleware, editarVegetal);
router.delete('/vegetais/:idPaciente/:idVegetal', authMiddleware, deletarVegetal);

export default router;
