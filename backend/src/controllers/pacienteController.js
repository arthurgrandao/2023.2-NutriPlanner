import validator from 'validator';
import { CadastroPacienteUseCase } from '#useCases/paciente/CadastroPacienteUseCase.js';
import { BuscarPacientesUseCase } from '#useCases/paciente/BuscarPacientesUseCase.js';
import { GetPacienteUseCase } from '#useCases/paciente/GetPacienteUseCase.js';
import { UpdatePacienteUseCase } from '#useCases/paciente/UpdatePacienteUseCase.js';
import { BuscaQuantidadeUseCase } from '#useCases/paciente/BuscaQuantidadeUseCase.js';
import { BuscaAniversariantesUseCase } from '#useCases/paciente/BuscaAniversariantesUseCase.js';

const cadastroPacienteUseCase = new CadastroPacienteUseCase();
const buscarPacientesUseCase = new BuscarPacientesUseCase();
const getPacienteUseCase = new GetPacienteUseCase();
const updatePacienteUseCase = new UpdatePacienteUseCase();
const buscaQuantidadeUseCase = new BuscaQuantidadeUseCase();
const buscaAniversariantesUseCase = new BuscaAniversariantesUseCase();

// Validadores de E-mail e Telefone

export const checkEmail = async (req, res, next) => {
    if (req.body.email && !validator.isEmail(req.body.email)) {
        return res.status(400).json({
            status: "falha",
            message: "E-mail inválido"
        })
    }
    next();
};

export const checkTelefone = async (req, res, next) => {
    if (req.body.telefone && !validator.isMobilePhone(req.body.telefone, 'pt-BR')) {
        return res.status(400).json({
            status: "falha",
            message: "Telefone inválido"
        })
    }
    next(); 
};

// Funcao de Cadastro de paciente no BD

export const cadastroPaciente = async (req, res) => {
    try {
        const data = await cadastroPacienteUseCase.execute(req.body.paciente);
        
        return res.status(201).json({
            status: "sucesso",
            message: "Paciente criado com sucesso",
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

// Buscar pacientes

export const buscarPacientes = async (req, res) => {
    try {
        const nome = req.params.nome || '';
        const data = await buscarPacientesUseCase.execute(nome);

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
}

// Método GET

export const getPaciente = async (req, res) => {
    try {
        const pacienteId = req.params.pacienteId;
        const data = await getPacienteUseCase.execute(pacienteId);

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
}

// Método UPDATE - PATCH

export const updatePaciente = async (req, res) => {
    try {
        const pacienteId = req.params.pacienteId;
        await updatePacienteUseCase.execute(pacienteId, req.body.paciente, req.body.medida);

        return res.status(200).json({
            status: "sucesso",
            message: "Paciente e medida atualizados com sucesso"
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        return res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
}

export const buscaQuantidade = async (req, res) => {
    try {
        const data = await buscaQuantidadeUseCase.execute();

        return res.status(200).json({
            status: "sucesso",
            dados: data
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        return res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
}

export const buscaAniversariantes = async (req, res) => {
    try {
        const data = await buscaAniversariantesUseCase.execute();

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
}
