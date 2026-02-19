import express from 'express';
import { criarAlimento, getAlimentos, getAlimento, editarAlimento, deletarAlimento } from '@/controllers/alimentoController.js';
import authMiddleware from '@/middlewares/authMiddleware.js';

const router = express.Router();

router.post('/alimentos/:idPaciente', authMiddleware, criarAlimento);
router.get('/alimentos/:idPaciente', authMiddleware, getAlimentos);
router.get('/alimentos/:idPaciente/:idAlimento', authMiddleware, getAlimento);
router.patch('/alimentos/:idPaciente/:idAlimento', authMiddleware, editarAlimento);
router.delete('/alimentos/:idPaciente/:idAlimento', authMiddleware, deletarAlimento);

export default router;
