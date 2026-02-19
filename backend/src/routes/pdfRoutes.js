import express from 'express';
import * as pdf from './../controllers/pdfController.js';

const routes = express.Router();

routes.route('/treino/:idPaciente/:idTreino')
    .get(pdf.downloadPDFTreino);

routes.route('/dieta/:idPaciente/:idDieta')
    .get(pdf.downloadPDFDieta);

export default routes;
