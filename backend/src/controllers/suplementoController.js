import CriarSupplementoUseCase from '#useCases/suplemento/CriarSupplementoUseCase.js';
import GetSupplementosUseCase from '#useCases/suplemento/GetSupplementosUseCase.js';
import GetSupplementoUseCase from '#useCases/suplemento/GetSupplementoUseCase.js';
import EditarSupplementoUseCase from '#useCases/suplemento/EditarSupplementoUseCase.js';
import DeletarSupplementoUseCase from '#useCases/suplemento/DeletarSupplementoUseCase.js';

const criarSupplementoUseCase = new CriarSupplementoUseCase();
const getSupplementosUseCase = new GetSupplementosUseCase();
const getSupplementoUseCase = new GetSupplementoUseCase();
const editarSupplementoUseCase = new EditarSupplementoUseCase();
const deletarSupplementoUseCase = new DeletarSupplementoUseCase();

export const criarSuplemento = async (req, res) => {
    try {
        const { idPaciente } = req.params;
        const data = await criarSupplementoUseCase.execute(idPaciente, req.body);

        res.status(201).json({
            status: "sucesso",
            message: "Suplemento criado com sucesso",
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

export const getSupplementos = async (req, res) => {
    try {
        const { idPaciente } = req.params;
        const data = await getSupplementosUseCase.execute(idPaciente);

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

export const getSuplemento = async (req, res) => {
    try {
        const { idPaciente, idSuplemento } = req.params;
        const data = await getSupplementoUseCase.execute(idPaciente, idSuplemento);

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

export const editarSuplemento = async (req, res) => {
    try {
        const { idPaciente, idSuplemento } = req.params;
        const data = await editarSupplementoUseCase.execute(idPaciente, idSuplemento, req.body);

        res.status(200).json({
            status: "sucesso",
            message: "Suplemento atualizado com sucesso",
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

export const deletarSuplemento = async (req, res) => {
    try {
        const { idPaciente, idSuplemento } = req.params;
        const data = await deletarSupplementoUseCase.execute(idPaciente, idSuplemento);

        res.status(200).json({
            status: "sucesso",
            message: "Suplemento deletado com sucesso",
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
