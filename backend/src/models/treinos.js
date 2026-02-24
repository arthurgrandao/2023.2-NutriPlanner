import mongoose from 'mongoose';

const treinoSchema = new mongoose.Schema(
    {
        idPaciente: {
            type: mongoose.Schema.ObjectId,
            ref: 'Pacientes',
            required: [true, "O exercício deve pertencer a um paciente!"]
        },
        dtEmissao: {
            type: Date,
            default: new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }),
            immutable: true
        },
        sessoes: {
            type: [{
                codigo: {
                    type: String,
                    maxLength: 2,
                    minLength: 1,
                    uppercase: true,
                    required: [true, "A sessao de treino deve conter código!"]
                },
                dia: {
                    type: String,
                    enum: ["Domingo", "Segunda-Feira", "Terça-Feira", "Quarta-Feira", "Quinta-Feira", "Sexta-Feira", "Sábado"],
                    required: [true, "A sessao de treino deve conter dia de realização!"]
                },
                regiaoFocal: {
                    type: String,
                    maxLength: 100,
                    required: [true, "A sessao de treino deve conter região focal!"]
                },
                duracaoAerobico: {
                    type: Number,
                    min: [0, 'A duração do aeróbico não pode ser negativa!'],
                    max: 1000, // min,
                    default: 0
                },
                tempoDescanso: {
                    type: Number,
                    min: [0, 'O tempo de descanso não pode ser negativo!'],
                    max: 600, // seg,
                    default: 30
                },
                exercicios: {
                    type: [{
                        idExercicio: {
                            type: mongoose.Schema.ObjectId,
                            ref: 'Exercicio',
                            required: [true, "O exercício deve ter referência!"]
                        },
                        series: {
                            type: Number,
                            min: [1, 'O número de séries deve ser no mínimo 1!'],
                            max: 10,
                            required: [true, "O exercício deve ter número de series definido!"]
                        },
                        repeticoes: {
                            type: Number,
                            min: [1, 'O número de repetições deve ser no mínimo 1!'],
                            max: 200,
                            required: [true, "O exercício deve ter número de repetições definido!"]
                        },
                        carga: {
                            type: Number,
                            min: [0, 'A carga não pode ser negativa!'],
                            max: 500, // kg
                            default: 0
                        },
                        tecnicaAvancada: {
                            type: String,
                            maxLength: 100,
                            default: ""
                        },
                    }],
                    validate: [
                        { validator: (v) => v.length >= 1, message: 'A sessão deve conter pelo menos 1 exercício!' },
                        { validator: (v) => v.length <= 30, message: 'A sessão pode conter no máximo 30 exercícios!' }
                    ]
                },

            }],
            validate: [
                { validator: (v) => v.length >= 1, message: 'O treino deve conter pelo menos 1 sessão!' },
                { validator: (v) => v.length <= 7, message: 'O treino pode conter no máximo 7 sessões!' }
            ]
        }
    }
);

const Treino = mongoose.model('Treino', treinoSchema, 'Treinos');

export default Treino;