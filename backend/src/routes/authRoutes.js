import express from 'express';
import * as auth from '../controllers/authController.js';
import verificarAutenticacao from '../middleware/authMiddleware.js';

const routes = express.Router();

// Rotas públicas (sem autenticação)
routes.post('/login', auth.login);
routes.post('/criar-usuario', auth.criarUsuario);

// Rotas protegidas (requer autenticação)
routes.get('/verificar', verificarAutenticacao, auth.verificarAutenticacaoStatus);

export default routes;
