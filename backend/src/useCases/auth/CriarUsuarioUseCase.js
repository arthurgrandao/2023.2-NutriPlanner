import bcrypt from 'bcryptjs';
import Usuario from '@/models/usuarios.js';

export class CriarUsuarioUseCase {
    async execute(email, senha) {
        // Validar entrada
        if (!email || !senha) {
            const error = new Error('Email e senha são obrigatórios');
            error.statusCode = 400;
            throw error;
        }

        // Verificar se usuário já existe
        const usuarioExistente = await Usuario.findOne({ email: email });

        if (usuarioExistente) {
            const error = new Error('Email já cadastrado');
            error.statusCode = 409;
            throw error;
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

        return {
            usuario: {
                id: novoUsuario._id,
                email: novoUsuario.email
            }
        };
    }
}
