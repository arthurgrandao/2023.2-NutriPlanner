import { CriarDietaUseCase } from '#useCases/dieta/CriarDietaUseCase.js';
import { GetDietasUseCase } from '#useCases/dieta/GetDietasUseCase.js';
import { GetDietaUseCase } from '#useCases/dieta/GetDietaUseCase.js';
import { EditarDietaUseCase } from '#useCases/dieta/EditarDietaUseCase.js';

const criarDietaUseCase = new CriarDietaUseCase();
const getDietasUseCase = new GetDietasUseCase();
const getDietaUseCase = new GetDietaUseCase();
const editarDietaUseCase = new EditarDietaUseCase();

export const criaDieta = async (req, res) => {
    try {
        const { idPaciente } = req.params;
        const data = await criarDietaUseCase.execute(idPaciente, req.body);

        res.status(201).json({
            status: "sucesso",
            message: "Dieta criada com sucesso",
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

export const getDietas = async (req, res) => {
    try {
        const { idPaciente } = req.params;
        const data = await getDietasUseCase.execute(idPaciente);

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

export const getDieta = async (req, res) => {
    try {
        const { idPaciente, idDieta } = req.params;
        const data = await getDietaUseCase.execute(idPaciente, idDieta);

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

export const editarDieta = async (req, res) => {
    try {
        const { idPaciente, idDieta } = req.params;
        const data = await editarDietaUseCase.execute(idPaciente, idDieta, req.body);

        res.status(200).json({
            status: "sucesso",
            message: "Dieta atualizada com sucesso",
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
