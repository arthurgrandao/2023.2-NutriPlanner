import express from 'express';
import * as treinos from './../controllers/treinoControllers.js';

const routes = express.Router();

routes.route('/:idPaciente')
    .post(treinos.criaTreino)
    .get(treinos.getTreinos);

routes.route('/:idPaciente/:idTreino')
    .get(treinos.getTreino)
    .patch(treinos.editarTreino);

export default routes;
