import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'sua_chave_secreta_muito_segura_aqui_2024';
const JWT_EXPIRE = process.env.JWT_EXPIRE || '24h';

export const gerarToken = (usuarioId, email) => {
    return jwt.sign(
        { id: usuarioId, email: email },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRE }
    );
};

export const verificarToken = (token) => {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (erro) {
        return null;
    }
};

export default {
    gerarToken,
    verificarToken,
    JWT_SECRET,
    JWT_EXPIRE
};
