import { CriarTreinoUseCase } from '#useCases/treino/CriarTreinoUseCase.js';
import { GetTreinosUseCase } from '#useCases/treino/GetTreinosUseCase.js';
import { GetTreinoUseCase } from '#useCases/treino/GetTreinoUseCase.js';
import { EditarTreinoUseCase } from '#useCases/treino/EditarTreinoUseCase.js';

const criarTreinoUseCase = new CriarTreinoUseCase();
const getTreinosUseCase = new GetTreinosUseCase();
const getTreinoUseCase = new GetTreinoUseCase();
const editarTreinoUseCase = new EditarTreinoUseCase();

// Cria treino
export const criaTreino = async (req, res) => {
    try {
        const { idPaciente } = req.params;
        const data = await criarTreinoUseCase.execute(idPaciente, req.body);

        res.status(201).json({
            status: "sucesso",
            message: "Treino criado com sucesso",
            data
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
}

// Get treinos paciente
export const getTreinos = async (req, res) => {
    try {
        const { idPaciente } = req.params;
        const data = await getTreinosUseCase.execute(idPaciente);

        res.status(200).json({
            status: "sucesso",
            data
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
}

// Get treino especifico
export const getTreino = async (req, res) => {
    try {
        const { idPaciente, idTreino } = req.params;
        const data = await getTreinoUseCase.execute(idPaciente, idTreino);

        res.status(200).json({
            status: "sucesso",
            data
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
}

// Editar treino

export const editarTreino = async (req, res) => {
    try {
        const { idPaciente, idTreino } = req.params;
        const data = await editarTreinoUseCase.execute(idPaciente, idTreino, req.body);

        res.status(200).json({
            status: "sucesso",
            message: "Treino atualizado com sucesso",
            data
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
}
