import express from 'express';
import * as email from './../controllers/emailController.js';

const routes = express.Router();

routes.route('/aviso')
    .post(email.enviarAviso);

routes.route('/treino/:idPaciente/:idTreino')
    .post(email.enviarTreino);

routes.route('/dieta/:idPaciente/:idDieta')
    .post(email.enviarDieta);

export default routes;
