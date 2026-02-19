import mongoose from 'mongoose';

const alimentoSchema = new mongoose.Schema(
    {
        idPaciente: {
            type: mongoose.Schema.ObjectId,
            ref: 'Pacientes',
            required: [true, "O alimento deve pertencer a um paciente!"]
        },
        nome: {
            type: String,
            required: [true, "O alimento deve ter um nome!"],
            maxLength: 200,
            trim: true
        },
        descricao: {
            type: String,
            maxLength: 500,
            trim: true,
            default: ''
        },
        unidadePadrao: {
            type: String,
            required: [true, "O alimento deve ter uma unidade padrão!"],
            enum: ["g", "mg", "kg", "ml", "L", "unidade", "colher de sopa", "colher de chá", "xícara", "fatia", "porção"],
            default: "g"
        },
        calorias: {
            type: Number,
            min: 0,
            default: 0
        },
        proteina: {
            type: Number,
            min: 0,
            default: 0
        },
        carboidrato: {
            type: Number,
            min: 0,
            default: 0
        },
        gordura: {
            type: Number,
            min: 0,
            default: 0
        },
        criadoEm: {
            type: Date,
            default: new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }),
            immutable: true
        }
    },
    { collection: 'Alimentos' }
);

const Alimento = mongoose.model('Alimento', alimentoSchema);

export default Alimento;
