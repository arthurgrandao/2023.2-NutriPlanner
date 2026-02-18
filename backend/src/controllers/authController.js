import bcrypt from 'bcryptjs';
import Usuario from '../models/usuarioModel.js';
import { gerarToken } from '../config/jwt.js';

export const login = async (req, res) => {
    try {
        const { email, senha } = req.body;

        // Validar entrada
        if (!email || !senha) {
            return res.status(400).json({
                mensagem: 'Email e senha são obrigatórios',
                erro: true
            });
        }

        // Buscar usuário no banco de dados
        const usuario = await Usuario.findOne({ email: email });

        if (!usuario) {
            return res.status(401).json({
                mensagem: 'Email ou senha incorretos',
                erro: true
            });
        }

        // Verificar senha
        const senhaValida = await bcrypt.compare(senha, usuario.senha);

        if (!senhaValida) {
            return res.status(401).json({
                mensagem: 'Email ou senha incorretos',
                erro: true
            });
        }

        // Gerar token JWT
        const token = gerarToken(usuario._id, usuario.email);

        return res.status(200).json({
            mensagem: 'Login realizado com sucesso',
            token: token,
            usuario: {
                id: usuario._id,
                email: usuario.email
            },
            erro: false
        });
    } catch (erro) {
        console.error('Erro ao fazer login:', erro.message);
        return res.status(500).json({
            mensagem: 'Erro ao fazer login',
            erro: true,
            detalhes: erro.message
        });
    }
};

// Função para criar usuário (apenas para administração inicial)
export const criarUsuario = async (req, res) => {
    try {
        const { email, senha } = req.body;

        // Validar entrada
        if (!email || !senha) {
            return res.status(400).json({
                mensagem: 'Email e senha são obrigatórios',
                erro: true
            });
        }

        // Verificar se usuário já existe
        const usuarioExistente = await Usuario.findOne({ email: email });

        if (usuarioExistente) {
            return res.status(409).json({
                mensagem: 'Email já cadastrado',
                erro: true
            });
        }

        // Hash da senha
        const saltRounds = 10;
        const senhaHash = await bcrypt.hash(senha, saltRounds);

        // Criar novo usuário
        const novoUsuario = new Usuario({
            email: email,
            senha: senhaHash
        });

        await novoUsuario.save();

        return res.status(201).json({
            mensagem: 'Usuário criado com sucesso',
            usuario: {
                id: novoUsuario._id,
                email: novoUsuario.email
            },
            erro: false
        });
    } catch (erro) {
        console.error('Erro ao criar usuário:', erro.message);
        return res.status(500).json({
            mensagem: 'Erro ao criar usuário',
            erro: true,
            detalhes: erro.message
        });
    }
};

// Verificar se o token é válido
export const verificarAutenticacaoStatus = (req, res) => {
    try {
        return res.status(200).json({
            mensagem: 'Autenticado com sucesso',
            usuario: req.usuario,
            erro: false
        });
    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao verificar autenticação',
            erro: true,
            detalhes: erro.message
        });
    }
};
