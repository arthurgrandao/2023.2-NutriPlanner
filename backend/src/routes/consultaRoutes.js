import express from 'express';
import * as consultas from './../controllers/consultaController.js';

const routes = express.Router();

routes.route('/:idPaciente').post(consultas.agendarConsulta);

routes.route('/:idPaciente/:idConsulta').patch(consultas.reagendarConsulta);

routes.route('/:idPaciente/:idConsulta').delete(consultas.cancelarConsulta);

export default routes;
