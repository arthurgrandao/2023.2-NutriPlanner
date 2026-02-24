import CriarVegetalUseCase from '#useCases/vegetal/CriarVegetalUseCase.js';
import GetVegetaisUseCase from '#useCases/vegetal/GetVegetaisUseCase.js';
import GetVegetalUseCase from '#useCases/vegetal/GetVegetalUseCase.js';
import EditarVegetalUseCase from '#useCases/vegetal/EditarVegetalUseCase.js';
import DeletarVegetalUseCase from '#useCases/vegetal/DeletarVegetalUseCase.js';

const criarVegetalUseCase = new CriarVegetalUseCase();
const getVegetaisUseCase = new GetVegetaisUseCase();
const getVegetalUseCase = new GetVegetalUseCase();
const editarVegetalUseCase = new EditarVegetalUseCase();
const deletarVegetalUseCase = new DeletarVegetalUseCase();

export const criarVegetal = async (req, res) => {
    try {
        const { idPaciente } = req.params;
        const data = await criarVegetalUseCase.execute(idPaciente, req.body);

        res.status(201).json({
            status: "sucesso",
            message: "Vegetal criado com sucesso",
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

export const getVegetais = async (req, res) => {
    try {
        const { idPaciente } = req.params;
        const data = await getVegetaisUseCase.execute(idPaciente);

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

export const getVegetal = async (req, res) => {
    try {
        const { idPaciente, idVegetal } = req.params;
        const data = await getVegetalUseCase.execute(idPaciente, idVegetal);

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

export const editarVegetal = async (req, res) => {
    try {
        const { idPaciente, idVegetal } = req.params;
        const data = await editarVegetalUseCase.execute(idPaciente, idVegetal, req.body);

        res.status(200).json({
            status: "sucesso",
            message: "Vegetal atualizado com sucesso",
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

export const deletarVegetal = async (req, res) => {
    try {
        const { idPaciente, idVegetal } = req.params;
        const data = await deletarVegetalUseCase.execute(idPaciente, idVegetal);

        res.status(200).json({
            status: "sucesso",
            message: "Vegetal deletado com sucesso",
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
