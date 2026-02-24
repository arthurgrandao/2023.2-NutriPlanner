import mongoose from 'mongoose';

const dietaSchema = new mongoose.Schema(
    {
        idPaciente: {
            type: mongoose.Schema.ObjectId,
            ref: 'Pacientes',
            required: [true, "A dieta deve pertencer a um paciente!"]
        },
        dtEmissao: {
            type: Date,
            default: new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }),
            immutable: true
        },
        titulo: {
            type: String,
            maxLength: 200,
            trim: true,
            default: 'Plano Alimentar'
        },
        observacoes: {
            type: String,
            maxLength: 2000,
            trim: true,
            default: ''
        },
        consumoAgua: {
            type: Number,
            required: [true, "O consumo de água devem ser informado!"],
            min: [0, 'O consumo de água não pode ser negativo!'],
            max: [30, 'O consumo de água máximo é 30 litros!'],
            default: 0
        },
        consumoChas: {
            type: Number,
            required: [true, "O consumo de chás devem ser informado!"],
            min: [0, 'O consumo de chás não pode ser negativo!'],
            max: [30, 'O consumo de chás máximo é 30 litros!'],
            default: 0
        },
        vegetaisSugeridos: {
            type: [
                {
                    type: mongoose.Schema.ObjectId,
                    ref: 'Vegetal'
                }
            ],
            default: []
        },
        suplementacao: {
            type: [
                {
                    idSuplemento: {
                        type: mongoose.Schema.ObjectId,
                        ref: 'Suplemento',
                        required: [true, "O suplemento deve ser informado!"]
                    },
                    quantidade: {
                        type: Number,
                        required: [true, "A quantidade deve ser informada!"],
                        min: [0, 'A quantidade não pode ser negativa!'],
                        max: [10000, 'A quantidade máxima é 10000!']
                    },
                    unidade: {
                        type: String,
                        required: [true, "A unidade deve ser informada!"],
                        enum: ["g", "mg", "kg", "ml", "L", "unidade", "comprimido", "cápsula", "colher de sopa", "colher de chá"],
                        default: "unidade"
                    },
                    observacoes: {
                        type: String,
                        maxLength: 500,
                        trim: true,
                        default: ''
                    }
                }
            ],
            default: []
        },
        refeicoes: {
            type: [
                {
                    nome: {
                        type: String,
                        required: [true, "A refeicao deve ter um nome!"],
                        maxLength: 100,
                        trim: true
                    },
                    horario: {
                        type: String,
                        validate: {
                            validator: function (value) {
                                return /^([01]\d|2[0-3]):([0-5]\d)$/.test(value);
                            },
                            message: props => `${props.value} não é um formato de horário válido (HH:mm)!`
                        },
                        required: [true, "A refeicao deve ter um horario!"]
                    },
                    alimentos: {
                        type: [
                            {
                                idAlimento: {
                                    type: mongoose.Schema.ObjectId,
                                    ref: 'Alimento',
                                    required: [true, "O alimento deve ser informado!"]
                                },
                                quantidade: {
                                    type: Number,
                                    required: [true, "A quantidade deve ser informada!"],
                                    min: [0, 'A quantidade não pode ser negativa!'],
                                    max: [10000, 'A quantidade máxima é 10000!']
                                },
                                unidade: {
                                    type: String,
                                    required: [true, "A unidade deve ser informada!"],
                                    enum: ["g", "mg", "kg", "ml", "L", "unidade", "colher de sopa", "colher de chá", "xícara", "fatia", "porção"],
                                    default: "g"
                                },
                                observacoes: {
                                    type: String,
                                    maxLength: 500,
                                    trim: true,
                                    default: ''
                                }
                            }
                        ],
                        default: []
                    }
                }
            ],
            default: []
        }
    }
);

const Dieta = mongoose.model('Dieta', dietaSchema, 'Dietas');

export default Dieta;
