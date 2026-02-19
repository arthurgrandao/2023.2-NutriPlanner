import express from 'express';
import * as pacientes from './../controllers/pacienteController.js';

const routes = express.Router();

routes.route('/buscaQuantidades').get(pacientes.buscaQuantidade);

routes.route('/buscaAniversarios').get(pacientes.buscaAniversariantes);

routes.route('/:pacienteId').get(pacientes.getPaciente).patch(pacientes.updatePaciente);

routes.route('/:nome?')
    .post(pacientes.checkEmail, pacientes.checkTelefone, pacientes.cadastroPaciente)
    .get(pacientes.buscarPacientes);

export default routes;
