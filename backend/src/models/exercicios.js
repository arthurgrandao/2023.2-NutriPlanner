import mongoose from 'mongoose';

const exerciciosSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: [true, 'O exercício deve ter um nome!'],
        trim: true
    }
});

const Exercicio = mongoose.model('Exercicio', exerciciosSchema, 'Exercicios');

export default Exercicio;

