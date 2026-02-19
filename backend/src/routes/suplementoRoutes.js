import express from 'express';
import { criarSuplemento, getSupplementos, getSuplemento, editarSuplemento, deletarSuplemento } from '@/controllers/suplementoController.js';
import authMiddleware from '@/middlewares/authMiddleware.js';

const router = express.Router();

router.post('/suplementos/:idPaciente', authMiddleware, criarSuplemento);
router.get('/suplementos/:idPaciente', authMiddleware, getSupplementos);
router.get('/suplementos/:idPaciente/:idSuplemento', authMiddleware, getSuplemento);
router.patch('/suplementos/:idPaciente/:idSuplemento', authMiddleware, editarSuplemento);
router.delete('/suplementos/:idPaciente/:idSuplemento', authMiddleware, deletarSuplemento);

export default router;
