import mongoose from 'mongoose';

const vegetalSchema = new mongoose.Schema(
    {
        idPaciente: {
            type: mongoose.Schema.ObjectId,
            ref: 'Pacientes',
            required: [true, "O vegetal deve pertencer a um paciente!"]
        },
        nome: {
            type: String,
            required: [true, "O vegetal deve ter um nome!"],
            maxLength: 200,
            trim: true
        },
        descricao: {
            type: String,
            maxLength: 500,
            trim: true,
            default: ''
        },
        cor: {
            type: String,
            maxLength: 100,
            trim: true,
            default: ''
        },
        beneficios: {
            type: String,
            maxLength: 1000,
            trim: true,
            default: ''
        },
        criadoEm: {
            type: Date,
            default: new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }),
            immutable: true
        }
    },
    { collection: 'Vegetais' }
);

const Vegetal = mongoose.model('Vegetal', vegetalSchema);

export default Vegetal;
