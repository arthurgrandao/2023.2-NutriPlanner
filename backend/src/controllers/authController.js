import { LoginUseCase } from '#useCases/auth/LoginUseCase.js';
import { CriarUsuarioUseCase } from '#useCases/auth/CriarUsuarioUseCase.js';
import { VerificarAutenticacaoUseCase } from '#useCases/auth/VerificarAutenticacaoUseCase.js';

const loginUseCase = new LoginUseCase();
const criarUsuarioUseCase = new CriarUsuarioUseCase();
const verificarAutenticacaoUseCase = new VerificarAutenticacaoUseCase();

export const login = async (req, res) => {
    try {
        const { email, senha } = req.body;
        const resultado = await loginUseCase.execute(email, senha);
        
        return res.status(200).json({
            mensagem: 'Login realizado com sucesso',
            token: resultado.token,
            usuario: resultado.usuario,
            erro: false
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        return res.status(statusCode).json({
            mensagem: err.message,
            erro: true
        });
    }
};

export const criarUsuario = async (req, res) => {
    try {
        const { email, senha } = req.body;
        const resultado = await criarUsuarioUseCase.execute(email, senha);
        
        return res.status(201).json({
            mensagem: 'Usuário criado com sucesso',
            usuario: resultado.usuario,
            erro: false
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        return res.status(statusCode).json({
            mensagem: err.message,
            erro: true
        });
    }
};

export const verificarAutenticacaoStatus = (req, res) => {
    try {
        const resultado = verificarAutenticacaoUseCase.execute(req.usuario);
        
        return res.status(200).json({
            mensagem: 'Autenticado com sucesso',
            usuario: resultado.usuario,
            erro: false
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        return res.status(statusCode).json({
            mensagem: err.message,
            erro: true
        });
    }
};
