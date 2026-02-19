import mongoose from 'mongoose';

const suplementoSchema = new mongoose.Schema(
    {
        idPaciente: {
            type: mongoose.Schema.ObjectId,
            ref: 'Pacientes',
            required: [true, "O suplemento deve pertencer a um paciente!"]
        },
        nome: {
            type: String,
            required: [true, "O suplemento deve ter um nome!"],
            maxLength: 200,
            trim: true
        },
        descricao: {
            type: String,
            maxLength: 500,
            trim: true,
            default: ''
        },
        tipo: {
            type: String,
            maxLength: 100,
            trim: true,
            default: ''
        },
        dosagem: {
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
    { collection: 'Suplementos' }
);

const Suplemento = mongoose.model('Suplemento', suplementoSchema);

export default Suplemento;
