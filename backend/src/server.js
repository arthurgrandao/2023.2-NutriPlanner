import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes.js';
import pacienteRoutes from './routes/pacienteRoutes.js';
import consultaRoutes from './routes/consultaRoutes.js';
import treinoRoutes from './routes/treinoRoutes.js';
import './db/connection.js';
import './script.js';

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
app.use(routes);

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});

app.use('/pacientes', pacienteRoutes);
app.use('/consultas', consultaRoutes);
app.use('/treinos', treinoRoutes);
