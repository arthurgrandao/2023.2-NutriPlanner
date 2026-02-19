import bcrypt from 'bcryptjs';
import Usuario from '@/models/usuarios.js';
import { gerarToken } from '@/config/jwt.js';

export class LoginUseCase {
    async execute(email, senha) {
        // Validar entrada
        if (!email || !senha) {
            const error = new Error('Email e senha são obrigatórios');
            error.statusCode = 400;
            throw error;
        }

        // Buscar usuário no banco de dados
        const usuario = await Usuario.findOne({ email: email });

        if (!usuario) {
            const error = new Error('Email ou senha incorretos');
            error.statusCode = 401;
            throw error;
        }

        // Verificar senha
        const senhaValida = await bcrypt.compare(senha, usuario.senha);

        if (!senhaValida) {
            const error = new Error('Email ou senha incorretos');
            error.statusCode = 401;
            throw error;
        }

        // Gerar token JWT
        const token = gerarToken(usuario._id, usuario.email);

        return {
            token: token,
            usuario: {
                id: usuario._id,
                email: usuario.email
            }
        };
    }
}
