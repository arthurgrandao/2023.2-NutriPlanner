import mongoose from 'mongoose';

const exerciciosSchema = new mongoose.Schema({
    nome: String
});

const Exercicio = mongoose.model('Exercicio', exerciciosSchema, 'Exercicios');

export default Exercicio;

