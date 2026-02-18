import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

const DB_USER = process.env.DB_USER;
const DB_PASSWORD = process.env.DB_PASSWORD;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Validar variáveis de ambiente obrigatórias
if (NODE_ENV === 'production' && (!DB_USER || !DB_PASSWORD)) {
    console.error('Erro: DB_USER e DB_PASSWORD são obrigatórios em produção');
    process.exit(1);
}

const MONGODB_URI = NODE_ENV === 'development'
    ? 'mongodb://mongodb:27017/NutriPlanner'
    : `mongodb+srv://${DB_USER}:${DB_PASSWORD}@nutriplanner.uja7pbr.mongodb.net/NutriPlanner?retryWrites=true&w=majority`;

// Configurações de conexão com retry automático
const connectOptions = {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    retryWrites: true,
};

let isConnected = false;

export const conectarBancoDados = async () => {
    if (isConnected) {
        console.log('Já conectado ao MongoDB');
        return;
    }

    try {
        await mongoose.connect(MONGODB_URI, connectOptions);
        isConnected = true;
        console.log('Conectado ao MongoDB com sucesso!');
    } catch (erro) {
        console.error('Erro ao conectar ao MongoDB:', erro.message);
        throw erro;
    }
};

export const desconectarBancoDados = async () => {
    try {
        await mongoose.disconnect();
        isConnected = false;
        console.log('Desconectado do MongoDB');
    } catch (erro) {
        console.error('Erro ao desconectar do MongoDB:', erro.message);
    }
};

// Event listeners para monitoramento
mongoose.connection.on('connected', () => {
    isConnected = true;
    console.log('MongoDB: Conectado');
});

mongoose.connection.on('disconnected', () => {
    isConnected = false;
    console.log('MongoDB: Desconectado');
});

mongoose.connection.on('error', (erro) => {
    isConnected = false;
    console.error('Erro na conexão MongoDB:', erro.message);
});

mongoose.connection.on('reconnected', () => {
    isConnected = true;
    console.log('MongoDB: Reconectado');
});

export const verificarStatusConexao = () => isConnected;

export default mongoose;