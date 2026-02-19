import express from 'express';
import * as dietas from './../controllers/dietaController.js';

const routes = express.Router();

routes.route('/:idPaciente')
    .post(dietas.criaDieta)
    .get(dietas.getDietas);

routes.route('/:idPaciente/:idDieta')
    .get(dietas.getDieta)
    .patch(dietas.editarDieta);

export default routes;
