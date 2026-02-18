import { verificarToken } from '../config/jwt.js';

export const verificarAutenticacao = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({
                mensagem: 'Token não fornecido. Acesso negado.',
                erro: true
            });
        }

        const decoded = verificarToken(token);

        if (!decoded) {
            return res.status(401).json({
                mensagem: 'Token inválido ou expirado. Acesso negado.',
                erro: true
            });
        }

        // Adicionar informações do usuário ao request
        req.usuario = decoded;
        next();
    } catch (erro) {
        console.error('Erro ao verificar autenticação:', erro.message);
        return res.status(500).json({
            mensagem: 'Erro ao verificar autenticação',
            erro: true
        });
    }
};

export default verificarAutenticacao;
