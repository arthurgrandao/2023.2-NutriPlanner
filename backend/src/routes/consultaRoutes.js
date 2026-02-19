import express from 'express';
import * as consultas from './../controllers/consultaController.js';

const routes = express.Router();

routes.route('/:idPaciente').post(consultas.agendarConsulta);

routes.route('/:idPaciente/:idConsulta').patch(consultas.reagendarConsulta);

export default routes;
