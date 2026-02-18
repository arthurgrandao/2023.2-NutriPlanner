import mongoose from 'mongoose';

const usuarioSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, 'O usuário deve conter um e-mail!'],
        unique: true,
        trim: true,
        maxLength: 320,
    },
    senha: {
        type: String,
        required: [true, 'O usuário deve conter uma senha!'],
        minLength: 6
    },
    dtCriacao: {
        type: Date,
        default: new Date().toLocaleString("en-US", {timeZone: "America/Sao_Paulo"}),
        immutable: true
    },
    dtAtualizacao: {
        type: Date,
        default: new Date().toLocaleString("en-US", {timeZone: "America/Sao_Paulo"})
    }
});

const Usuario = mongoose.model('usuarios', usuarioSchema);

export default Usuario;
