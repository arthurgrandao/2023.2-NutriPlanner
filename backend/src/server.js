import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
// import routes from './routes.js';

import authRoutes from '#routes/authRoutes.js';
import pacienteRoutes from '#routes/pacienteRoutes.js';
import medidaRoutes from '#routes/medidaRoutes.js';
import consultaRoutes from '#routes/consultaRoutes.js';
import treinoRoutes from '#routes/treinoRoutes.js';
import dietaRoutes from '#routes/dietaRoutes.js';
import alimentoRoutes from '#routes/alimentoRoutes.js';
import vegetalRoutes from '#routes/vegetalRoutes.js';
import suplementoRoutes from '#routes/suplementoRoutes.js';
import emailRoutes from '#routes/emailRoutes.js';
import pdfRoutes from '#routes/pdfRoutes.js';
import exercicioRoutes from '#routes/exercicioRoutes.js';
import verificarAutenticacao from '#middlewares/authMiddleware.js';
import { conectarBancoDados } from '#config/db.js';
import { inicializarScheduler } from '#scheduler/index.js';

// ==================== CONFIGURAÇÕES INICIAIS ====================

dotenv.config();

const app = express();

// forma de ler JSON
app.use(
    express.urlencoded({
        extended: true,
    }),
);

app.use(express.json());
app.use(cors());

const port = process.env.PORT || 3000;

const iniciarServidor = async () => {
    try {
        await conectarBancoDados();
        inicializarScheduler();
        app.listen(port, () => {
            console.log(`Servidor rodando na porta ${port}`);
        });
    } catch (erro) {
        console.error('Erro ao iniciar servidor:', erro.message);
        process.exit(1);
    }
};

iniciarServidor();

// =========================== ROTAS ==============================

app.use('/auth', authRoutes);
app.use('/pacientes', verificarAutenticacao, pacienteRoutes);
app.use('/medidas', verificarAutenticacao, medidaRoutes);
app.use('/consultas', verificarAutenticacao, consultaRoutes);
app.use('/treinos', verificarAutenticacao, treinoRoutes);
app.use('/dietas', verificarAutenticacao, dietaRoutes);
app.use('/alimentos', verificarAutenticacao, alimentoRoutes);
app.use('/vegetais', verificarAutenticacao, vegetalRoutes);
app.use('/suplementos', verificarAutenticacao, suplementoRoutes);
app.use('/email', verificarAutenticacao, emailRoutes);
app.use('/pdf', verificarAutenticacao, pdfRoutes);
app.use('/exercicios', verificarAutenticacao, exercicioRoutes);

// LEMBRAR: retirar rotas públicas para teste
// app.use('/pacientes', pacienteRoutes);
// app.use('/medidas', medidaRoutes);
// app.use('/consultas', consultaRoutes);
// app.use('/treinos', treinoRoutes);
// app.use('/dietas', dietaRoutes);
// app.use('/alimentos', alimentoRoutes);
// app.use('/vegetais', vegetalRoutes);
// app.use('/suplementos', suplementoRoutes);
// app.use('/email', emailRoutes);
// app.use('/pdf', pdfRoutes);

// ==================== MIDDLEWARE DE ERRO ====================

// Rota não encontrada (404)
app.use((req, res) => {
    res.status(404).json({
        mensagem: 'Rota inválida.',
        metodo: req.method,
        caminho: req.path,
        erro: true
    });
});

// Middleware de erro global
app.use((err, req, res, next) => {
    console.error('Erro:', err);
    res.status(err.status || 500).json({
        mensagem: err.message || 'Erro interno do servidor',
        erro: true
    });
});
