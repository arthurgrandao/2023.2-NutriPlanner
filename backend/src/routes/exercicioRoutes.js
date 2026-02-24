import express from 'express';
import { criarExercicio, getExercicios, getExercicio, editarExercicio, deletarExercicio } from '#controllers/exercicioControllers.js';

const router = express.Router();

router.post('/', criarExercicio);
router.get('/', getExercicios);
router.get('/:idExercicio', getExercicio);
router.patch('/:idExercicio', editarExercicio);
router.delete('/:idExercicio', deletarExercicio);

export default router;
