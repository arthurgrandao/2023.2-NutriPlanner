import { CriarMedidaUseCase } from '#useCases/medida/CriarMedidaUseCase.js';
import { ObterMedidasPacienteUseCase } from '#useCases/medida/ObterMedidasPacienteUseCase.js';
import { ObterMedidaUseCase } from '#useCases/medida/ObterMedidaUseCase.js';
import { AtualizarMedidaUseCase } from '#useCases/medida/AtualizarMedidaUseCase.js';
import { DeletarMedidaUseCase } from '#useCases/medida/DeletarMedidaUseCase.js';

const criarMedidaUseCase = new CriarMedidaUseCase();
const obterMedidasPacienteUseCase = new ObterMedidasPacienteUseCase();
const obterMedidaUseCase = new ObterMedidaUseCase();
const atualizarMedidaUseCase = new AtualizarMedidaUseCase();
const deletarMedidaUseCase = new DeletarMedidaUseCase();

// Criar uma nova medida para um paciente
export const criarMedida = async (req, res) => {
    try {
        const { idPaciente } = req.params;
        const data = await criarMedidaUseCase.execute(idPaciente, req.body);

        return res.status(201).json({
            status: "sucesso",
            message: "Medida criada com sucesso",
            data
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        return res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
};

// Obter todas as medidas de um paciente
export const obterMedidasPaciente = async (req, res) => {
    try {
        const { idPaciente } = req.params;
        const data = await obterMedidasPacienteUseCase.execute(idPaciente);

        return res.status(200).json({
            status: "sucesso",
            data
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        return res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
};

// Obter uma medida específica
export const obterMedida = async (req, res) => {
    try {
        const { idMedida } = req.params;
        const data = await obterMedidaUseCase.execute(idMedida);

        return res.status(200).json({
            status: "sucesso",
            data
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        return res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
};

// Atualizar uma medida
export const atualizarMedida = async (req, res) => {
    try {
        const { idMedida } = req.params;
        const data = await atualizarMedidaUseCase.execute(idMedida, req.body);

        return res.status(200).json({
            status: "sucesso",
            message: "Medida atualizada com sucesso",
            data
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        return res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
};

// Deletar uma medida
export const deletarMedida = async (req, res) => {
    try {
        const { idMedida } = req.params;
        const data = await deletarMedidaUseCase.execute(idMedida);

        return res.status(200).json({
            status: "sucesso",
            message: "Medida deletada com sucesso",
            data
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        return res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
};
