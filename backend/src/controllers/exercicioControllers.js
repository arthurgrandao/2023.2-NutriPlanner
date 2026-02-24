import { CriarExercicioUseCase } from '#useCases/exercicio/CriarExercicioUseCase.js';
import { GetExerciciosUseCase } from '#useCases/exercicio/GetExerciciosUseCase.js';
import { GetExercicioUseCase } from '#useCases/exercicio/GetExercicioUseCase.js';
import { EditarExercicioUseCase } from '#useCases/exercicio/EditarExercicioUseCase.js';
import { DeletarExercicioUseCase } from '#useCases/exercicio/DeletarExercicioUseCase.js';

const criarExercicioUseCase = new CriarExercicioUseCase();
const getExerciciosUseCase = new GetExerciciosUseCase();
const getExercicioUseCase = new GetExercicioUseCase();
const editarExercicioUseCase = new EditarExercicioUseCase();
const deletarExercicioUseCase = new DeletarExercicioUseCase();

export const criarExercicio = async (req, res) => {
    try {
        const data = await criarExercicioUseCase.execute(req.body);

        res.status(201).json({
            status: "sucesso",
            message: "Exercício criado com sucesso",
            data
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
};

export const getExercicios = async (req, res) => {
    try {
        const data = await getExerciciosUseCase.execute();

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
};

export const getExercicio = async (req, res) => {
    try {
        const { idExercicio } = req.params;
        const data = await getExercicioUseCase.execute(idExercicio);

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
};

export const editarExercicio = async (req, res) => {
    try {
        const { idExercicio } = req.params;
        const data = await editarExercicioUseCase.execute(idExercicio, req.body);

        res.status(200).json({
            status: "sucesso",
            message: "Exercício atualizado com sucesso",
            data
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
};

export const deletarExercicio = async (req, res) => {
    try {
        const { idExercicio } = req.params;
        const data = await deletarExercicioUseCase.execute(idExercicio);

        res.status(200).json({
            status: "sucesso",
            message: "Exercício deletado com sucesso",
            data
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
};
