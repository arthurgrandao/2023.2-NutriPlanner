import CriarAlimentoUseCase from '#useCases/alimento/CriarAlimentoUseCase.js';
import GetAlimentosUseCase from '#useCases/alimento/GetAlimentosUseCase.js';
import GetAlimentoUseCase from '#useCases/alimento/GetAlimentoUseCase.js';
import EditarAlimentoUseCase from '#useCases/alimento/EditarAlimentoUseCase.js';
import DeletarAlimentoUseCase from '#useCases/alimento/DeletarAlimentoUseCase.js';

const criarAlimentoUseCase = new CriarAlimentoUseCase();
const getAlimentosUseCase = new GetAlimentosUseCase();
const getAlimentoUseCase = new GetAlimentoUseCase();
const editarAlimentoUseCase = new EditarAlimentoUseCase();
const deletarAlimentoUseCase = new DeletarAlimentoUseCase();

export const criarAlimento = async (req, res) => {
    try {
        const { idPaciente } = req.params;
        const data = await criarAlimentoUseCase.execute(idPaciente, req.body);

        res.status(201).json({
            status: "sucesso",
            message: "Alimento criado com sucesso",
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

export const getAlimentos = async (req, res) => {
    try {
        const { idPaciente } = req.params;
        const data = await getAlimentosUseCase.execute(idPaciente);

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

export const getAlimento = async (req, res) => {
    try {
        const { idPaciente, idAlimento } = req.params;
        const data = await getAlimentoUseCase.execute(idPaciente, idAlimento);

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

export const editarAlimento = async (req, res) => {
    try {
        const { idPaciente, idAlimento } = req.params;
        const data = await editarAlimentoUseCase.execute(idPaciente, idAlimento, req.body);

        res.status(200).json({
            status: "sucesso",
            message: "Alimento atualizado com sucesso",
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

export const deletarAlimento = async (req, res) => {
    try {
        const { idPaciente, idAlimento } = req.params;
        const data = await deletarAlimentoUseCase.execute(idPaciente, idAlimento);

        res.status(200).json({
            status: "sucesso",
            message: "Alimento deletado com sucesso",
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
