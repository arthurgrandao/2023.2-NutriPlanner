import bcrypt from 'bcryptjs';
import { conectarBancoDados, desconectarBancoDados } from './src/db/connection.js';
import Usuario from './src/models/usuarioModel.js';

// Script para criar um usuário padrão no banco de dados
// Executar: node createDefaultUser.js ou npm run create-user

const criarUsuarioPadrao = async () => {
    try {
        const defaultEmail = process.env.DEFAULT_USER_EMAIL;
        const defaultPassword = process.env.DEFAULT_USER_PASSWORD;

        // Validar variáveis de ambiente
        if (!defaultEmail || !defaultPassword) {
            console.error('Erro: DEFAULT_USER_EMAIL e DEFAULT_USER_PASSWORD são obrigatórios em .env');
            process.exit(1);
        }

        // Conectar ao MongoDB
        await conectarBancoDados();

        // Verificar se usuário padrão já existe
        const usuarioExistente = await Usuario.findOne({ email: defaultEmail });

        if (usuarioExistente) {
            console.log('Usuario padrão já existe!');
            await desconectarBancoDados();
            process.exit(0);
        }

        // Hash da senha
        const senhaHash = await bcrypt.hash(defaultPassword, 10);

        // Criar usuário padrão
        const usuarioPadrao = new Usuario({
            email: defaultEmail,
            senha: senhaHash
        });

        await usuarioPadrao.save();

        console.log('Usuario padrão criado com sucesso!');
        console.log('\nIMPORTANTE: Mude a senha após o primeiro login!');

        await desconectarBancoDados();
        process.exit(0);
    } catch (erro) {
        console.error('Erro ao criar usuário padrão:', erro.message);
        await desconectarBancoDados().catch(() => {});
        process.exit(1);
    }
};

criarUsuarioPadrao();
