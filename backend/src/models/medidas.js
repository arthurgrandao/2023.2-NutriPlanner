import mongoose from 'mongoose';

const medidasSchema = new mongoose.Schema({
    idPaciente: {
        type: mongoose.Schema.ObjectId,
        ref: 'Paciente',
        required: [true, 'A medida deve pertencer a um paciente!']
    },
    dtEmissao: {
        type: Date,
        required: [true],
        default: new Date().toLocaleString("en-US", {timeZone: "America/Sao_Paulo"}),
        immutable: true
    },
    altura: { // em metro
        type: Number,
        required: [true, 'O paciente deve conter altura!'],
        min: [0.3, 'A altura mínima é 0.3m!'],
        max: [3.0, 'A altura máxima é 3.0m!'],
    },
    pesoJejum: {
        type: Number,
        required: [true, 'O paciente deve conter peso em jejum!'],
        min: [0.5, 'O peso mínimo é 0.5kg!'],
        max: [700, 'O peso máximo é 700kg!'],
    },
    pesoObjetivo: {
        type: Number,
        required: [true, 'O paciente deve conter peso objetivo!'],
        min: [0.5, 'O peso objetivo mínimo é 0.5kg!'],
        max: [700, 'O peso objetivo máximo é 700kg!'],
    },
    imc: {
        type: Number,
        default: 0,
        min: [0, 'O IMC não pode ser negativo!'],
    },
    circunferencia: [{
        bracoEsquerdo: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [300, 'Valor máximo é 300cm!'] },
        bracoDireito: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [300, 'Valor máximo é 300cm!'] },
        antebracoEsquerdo: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [300, 'Valor máximo é 300cm!'] },
        antebracoDireito: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [300, 'Valor máximo é 300cm!'] },
        abdomen: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [300, 'Valor máximo é 300cm!'] },
        cintura: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [300, 'Valor máximo é 300cm!'] },
        peitoral: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [300, 'Valor máximo é 300cm!'] },
        ombros: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [300, 'Valor máximo é 300cm!'] },
        coxaEsquerda: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [300, 'Valor máximo é 300cm!'] },
        coxaDireita: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [300, 'Valor máximo é 300cm!'] },
        panturrilhaEsquerda: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [300, 'Valor máximo é 300cm!'] },
        panturrilhaDireita: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [300, 'Valor máximo é 300cm!'] },
        quadril: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [300, 'Valor máximo é 300cm!'] },
        pescoco: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [300, 'Valor máximo é 300cm!'] }
    }],
    dobrasCutaneas: {
        subscapular: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [200, 'Valor máximo é 200mm!'] },
        axilarMedia: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [200, 'Valor máximo é 200mm!'] },
        coxa: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [200, 'Valor máximo é 200mm!'] },
        tricipetal: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [200, 'Valor máximo é 200mm!'] },
        suprailiaca: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [200, 'Valor máximo é 200mm!'] },
        peitoral: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [200, 'Valor máximo é 200mm!'] },
        abdominal: { type: Number, min: [0, 'Valor não pode ser negativo!'], max: [200, 'Valor máximo é 200mm!'] }
    }
});

const Medida = mongoose.model('Medida', medidasSchema, 'Medidas');

export default Medida;