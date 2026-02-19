import express from 'express';
import * as medidas from '@/controllers/medidaController.js';

const routes = express.Router();

// Criar uma nova medida para um paciente
routes.route('/:idPaciente').post(medidas.criarMedida);

// Obter todas as medidas de um paciente
routes.route('/paciente/:idPaciente').get(medidas.obterMedidasPaciente);

// Obter, atualizar ou deletar uma medida específica
routes.route('/:idMedida')
    .get(medidas.obterMedida)
    .patch(medidas.atualizarMedida)
    .delete(medidas.deletarMedida);

export default routes;
