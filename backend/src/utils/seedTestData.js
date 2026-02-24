import { conectarBancoDados, desconectarBancoDados } from '#config/db.js';
import Exercicio from '#models/exercicios.js';
import Alimento from '#models/alimentos.js';
import Vegetal from '#models/vegetais.js';
import Suplemento from '#models/suplementos.js';
import Paciente from '#models/pacientes.js';
import Dieta from '#models/dietas.js';
import Treino from '#models/treinos.js';
import Medida from '#models/medidas.js';

// Script para popular o banco com dados de teste realistas para facilitar o desenvolvimento
// Executar: npm run seed-test ou node ./src/utils/seedTestData.js
// Cria pacientes, exercícios, alimentos, vegetais, suplementos, dietas, treinos e medidas

const exercicios = [
    { nome: 'Supino reto com barra' },
    { nome: 'Agachamento livre com barra' },
    { nome: 'Levantamento terra convencional' },
    { nome: 'Puxada frontal aberta' },
    { nome: 'Desenvolvimento militar com barra' },
    { nome: 'Rosca direta com barra W' },
    { nome: 'Tríceps pulley com corda' },
    { nome: 'Leg press 45°' },
    { nome: 'Cadeira extensora' },
    { nome: 'Mesa flexora' },
    { nome: 'Elevação lateral com halteres' },
    { nome: 'Remada curvada com barra pronada' },
    { nome: 'Crucifixo reto com halteres' },
    { nome: 'Panturrilha em pé na máquina' },
    { nome: 'Abdominal crunch na máquina' },
];

const pacientes = [
    {
        nome: 'Maria Clara Silva',
        dtNascimento: new Date('1995-03-15'),
        sexo: 'Feminino',
        email: 'maria.clara@email.com',
        telefone: '11987654321',
        endereco: 'Rua das Flores, 123 - São Paulo, SP',
        questionario: {
            objetivosPaciente: 'Emagrecimento saudável com ganho de massa muscular. Deseja perder 8kg mantendo força.',
            problemasSaudeIndividual: 'Hipotireoidismo controlado com Puran T4.',
            problemasSaudeFamiliares: 'Mãe com diabetes tipo 2, pai com hipertensão.',
            medicamentosIngeridos: [
                { nome: 'Puran T4 75mcg', horario: '06:00', tipo: 'Contínuo' }
            ],
            alergiasAlimentares: 'Intolerância à lactose.',
            alteracoes: 'Inchaço abdominal frequente após refeições.',
            cirurgias: 'Nunca passou.',
            lesoes: 'Não possui.',
            restricoesMedicas: 'Evitar excesso de soja (interfere na tireoide).',
            habitosGeraisAlimentares: 'Prefere comida caseira. Almoça fora 2x por semana. Come pouca verdura.'
        },
        gastoEnergeticoDiario: 1900,
        metabolismoBasal: 1350,
        valorCaloricoPlano: 1600,
        conclusoes: 'Paciente com hipotireoidismo controlado. Foco em alimentação anti-inflamatória com déficit calórico moderado.'
    },
    {
        nome: 'João Pedro Santos',
        dtNascimento: new Date('1998-07-22'),
        sexo: 'Masculino',
        email: 'joao.pedro@email.com',
        telefone: '21976543210',
        endereco: 'Av. Atlântica, 456 - Rio de Janeiro, RJ',
        questionario: {
            objetivosPaciente: 'Hipertrofia muscular. Quer aumentar 5kg de massa magra em foco no treino de musculação.',
            problemasSaudeIndividual: 'Não possui.',
            problemasSaudeFamiliares: 'Avô paterno com doença cardíaca.',
            medicamentosIngeridos: [],
            alergiasAlimentares: 'Não possui.',
            alteracoes: 'Nunca sentiu.',
            cirurgias: 'Cirurgia de menisco no joelho direito em 2020.',
            lesoes: 'Leve instabilidade no joelho direito pós-cirurgia.',
            restricoesMedicas: 'Evitar impacto excessivo no joelho direito.',
            habitosGeraisAlimentares: 'Come bastante, gosta de arroz e feijão. Treina 5x por semana. Consome whey diariamente.'
        },
        gastoEnergeticoDiario: 2800,
        metabolismoBasal: 1900,
        valorCaloricoPlano: 3100,
        conclusoes: 'Paciente jovem com bom perfil para ganho de massa. Atenção ao joelho direito para prescrição de treino.'
    },
    {
        nome: 'Ana Beatriz Oliveira',
        dtNascimento: new Date('1988-11-08'),
        sexo: 'Feminino',
        email: 'ana.beatriz@email.com',
        telefone: '31998765432',
        endereco: 'Rua Pampulha, 789 - Belo Horizonte, MG',
        questionario: {
            objetivosPaciente: 'Melhora da composição corporal e saúde geral. Preparação para gestação nos próximos 2 anos.',
            problemasSaudeIndividual: 'SOP (Síndrome dos Ovários Policísticos) em tratamento.',
            problemasSaudeFamiliares: 'Mãe com osteoporose, irmã com SOP.',
            medicamentosIngeridos: [
                { nome: 'Metformina 500mg', horario: '20:00', tipo: 'Contínuo' },
                { nome: 'Ácido fólico 5mg', horario: '08:00', tipo: 'Contínuo' }
            ],
            alergiasAlimentares: 'Alergia a camarão e frutos do mar.',
            alteracoes: 'Acne hormonal frequente, ciclo menstrual irregular.',
            cirurgias: 'Nunca passou.',
            lesoes: 'Não possui.',
            restricoesMedicas: 'Evitar excesso de carboidratos refinados (resistência à insulina).',
            habitosGeraisAlimentares: 'Gosta de cozinhar. Prefere alimentos orgânicos. Consome pouca proteína animal.'
        },
        gastoEnergeticoDiario: 2100,
        metabolismoBasal: 1450,
        valorCaloricoPlano: 1850,
        conclusoes: 'Paciente com SOP. Priorizar dieta anti-inflamatória, low glycemic index, rica em ômega 3 e fibras.'
    }
];

const criarAlimentosTeste = (idPaciente) => [
    { idPaciente, nome: 'Peito de frango grelhado', descricao: 'Peito de frango sem pele, grelhado', unidadePadrao: 'g', calorias: 165, proteina: 31, carboidrato: 0, gordura: 3.6 },
    { idPaciente, nome: 'Arroz branco cozido', descricao: 'Arroz branco tipo 1 cozido', unidadePadrao: 'g', calorias: 130, proteina: 2.7, carboidrato: 28.2, gordura: 0.3 },
    { idPaciente, nome: 'Feijão carioca cozido', descricao: 'Feijão carioca cozido', unidadePadrao: 'g', calorias: 76, proteina: 4.8, carboidrato: 13.6, gordura: 0.5 },
    { idPaciente, nome: 'Batata doce cozida', descricao: 'Batata doce cozida', unidadePadrao: 'g', calorias: 77, proteina: 0.6, carboidrato: 18.4, gordura: 0.1 },
    { idPaciente, nome: 'Ovo inteiro cozido', descricao: 'Ovo de galinha cozido', unidadePadrao: 'unidade', calorias: 78, proteina: 6.3, carboidrato: 0.6, gordura: 5.3 },
    { idPaciente, nome: 'Banana prata', descricao: 'Banana prata média', unidadePadrao: 'unidade', calorias: 98, proteina: 1.3, carboidrato: 26, gordura: 0.1 },
    { idPaciente, nome: 'Aveia em flocos', descricao: 'Aveia em flocos finos', unidadePadrao: 'colher de sopa', calorias: 40, proteina: 1.4, carboidrato: 6.6, gordura: 0.8 },
    { idPaciente, nome: 'Pão integral', descricao: 'Pão integral fatiado', unidadePadrao: 'fatia', calorias: 62, proteina: 2.5, carboidrato: 11.3, gordura: 0.9 },
    { idPaciente, nome: 'Azeite de oliva extra virgem', descricao: 'Azeite extra virgem', unidadePadrao: 'colher de sopa', calorias: 119, proteina: 0, carboidrato: 0, gordura: 13.5 },
    { idPaciente, nome: 'Iogurte natural desnatado', descricao: 'Iogurte natural desnatado', unidadePadrao: 'ml', calorias: 42, proteina: 3.8, carboidrato: 5.8, gordura: 0.2 },
    { idPaciente, nome: 'Salmão grelhado', descricao: 'Filé de salmão grelhado', unidadePadrao: 'g', calorias: 208, proteina: 20, carboidrato: 0, gordura: 13.4 },
    { idPaciente, nome: 'Queijo minas frescal', descricao: 'Queijo minas frescal', unidadePadrao: 'g', calorias: 264, proteina: 17.4, carboidrato: 3.2, gordura: 20.2 },
    { idPaciente, nome: 'Maçã fuji', descricao: 'Maçã fuji com casca', unidadePadrao: 'unidade', calorias: 56, proteina: 0.3, carboidrato: 15.2, gordura: 0.1 },
    { idPaciente, nome: 'Pasta de amendoim integral', descricao: 'Pasta de amendoim sem açúcar', unidadePadrao: 'colher de sopa', calorias: 94, proteina: 4, carboidrato: 3.1, gordura: 8 },
    { idPaciente, nome: 'Café sem açúcar', descricao: 'Café coado sem açúcar', unidadePadrao: 'xícara', calorias: 2, proteina: 0.3, carboidrato: 0, gordura: 0 },
];

const criarVegetaisTeste = (idPaciente) => [
    { idPaciente, nome: 'Brócolis', descricao: 'Brócolis cozido no vapor', cor: 'Verde escuro', beneficios: 'Rico em vitamina C, sulforafano, fibras e ácido fólico. Ação anti-inflamatória.' },
    { idPaciente, nome: 'Espinafre', descricao: 'Folhas de espinafre', cor: 'Verde escuro', beneficios: 'Rico em ferro, cálcio, vitamina K e ácido fólico.' },
    { idPaciente, nome: 'Cenoura', descricao: 'Cenoura crua ou cozida', cor: 'Laranja', beneficios: 'Excelente fonte de betacaroteno (vitamina A). Protege a visão e o sistema imunológico.' },
    { idPaciente, nome: 'Tomate', descricao: 'Tomate italiano', cor: 'Vermelho', beneficios: 'Rico em licopeno, vitamina C e potássio. Protege contra doenças cardiovasculares.' },
    { idPaciente, nome: 'Couve manteiga', descricao: 'Couve refogada com alho', cor: 'Verde escuro', beneficios: 'Fonte de vitamina C, cálcio, ferro e fibras. Ação desintoxicante.' },
    { idPaciente, nome: 'Beterraba', descricao: 'Beterraba crua ou cozida', cor: 'Vermelho', beneficios: 'Rica em nitratos, ferro e antioxidantes. Melhora a oxigenação muscular.' },
    { idPaciente, nome: 'Abobrinha italiana', descricao: 'Abobrinha grelhada ou refogada', cor: 'Verde claro', beneficios: 'Rica em vitamina A, C e potássio. Baixa em calorias.' },
    { idPaciente, nome: 'Pimentão vermelho', descricao: 'Pimentão vermelho cru ou assado', cor: 'Vermelho', beneficios: 'Muito rico em vitamina C e betacaroteno. Potente antioxidante.' },
    { idPaciente, nome: 'Rúcula', descricao: 'Folhas de rúcula fresca', cor: 'Verde escuro', beneficios: 'Rica em vitamina A, C e K. Auxilia na digestão.' },
    { idPaciente, nome: 'Berinjela', descricao: 'Berinjela grelhada', cor: 'Roxo', beneficios: 'Rica em fibras e antocianinas. Auxilia na redução do colesterol.' },
    { idPaciente, nome: 'Cebola roxa', descricao: 'Cebola roxa crua ou refogada', cor: 'Roxo', beneficios: 'Rica em antocianinas e quercetina. Potente antioxidante.' },
    { idPaciente, nome: 'Alho', descricao: 'Alho cru ou cozido', cor: 'Branco', beneficios: 'Rico em alicina. Auxilia na imunidade e saúde cardiovascular.' },
];

const criarSuplementosTeste = (idPaciente) => [
    { idPaciente, nome: 'Whey Protein Concentrado', descricao: 'Proteína do soro do leite 80%', tipo: 'Proteína', dosagem: '30g (1 scoop)', beneficios: 'Auxilia na recuperação e hipertrofia muscular.' },
    { idPaciente, nome: 'Creatina monohidratada', descricao: 'Creatina micronizada', tipo: 'Aminoácido', dosagem: '5g/dia', beneficios: 'Aumenta força, potência e resistência muscular.' },
    { idPaciente, nome: 'Vitamina D3 2000UI', descricao: 'Colecalciferol', tipo: 'Vitamina', dosagem: '2000UI (1 cápsula/dia)', beneficios: 'Saúde óssea, imunidade e regulação hormonal.' },
    { idPaciente, nome: 'Ômega 3 (EPA/DHA)', descricao: 'Óleo de peixe concentrado', tipo: 'Ácido graxo', dosagem: '1g (2 cápsulas/dia)', beneficios: 'Anti-inflamatório, saúde cardiovascular e cerebral.' },
    { idPaciente, nome: 'Multivitamínico', descricao: 'Complexo multivitamínico e mineral', tipo: 'Vitamina/Mineral', dosagem: '1 cápsula/dia', beneficios: 'Supre deficiências de micronutrientes.' },
    { idPaciente, nome: 'BCAA 2:1:1', descricao: 'Leucina, isoleucina e valina', tipo: 'Aminoácido', dosagem: '5g', beneficios: 'Reduz fadiga muscular e auxilia na recuperação.' },
    { idPaciente, nome: 'Cafeína 200mg', descricao: 'Cafeína anidra em cápsulas', tipo: 'Estimulante', dosagem: '200mg (1 cápsula)', beneficios: 'Aumenta alerta, foco e performance no treino.' },
    { idPaciente, nome: 'Magnésio dimalato', descricao: 'Magnésio quelado', tipo: 'Mineral', dosagem: '300mg (1 cápsula/dia)', beneficios: 'Auxilia no sono, relaxamento e contração muscular.' },
    { idPaciente, nome: 'Colágeno hidrolisado', descricao: 'Peptídeos de colágeno tipo I e III', tipo: 'Proteína', dosagem: '10g/dia', beneficios: 'Melhora pele, cabelos, unhas e articulações.' },
    { idPaciente, nome: 'Glutamina', descricao: 'L-Glutamina pura', tipo: 'Aminoácido', dosagem: '5g/dia', beneficios: 'Recuperação muscular e saúde intestinal.' },
    { idPaciente, nome: 'Zinco quelado', descricao: 'Zinco bisglicinato', tipo: 'Mineral', dosagem: '30mg (1 cápsula/dia)', beneficios: 'Imunidade, produção de testosterona e cicatrização.' },
    { idPaciente, nome: 'Melatonina 3mg', descricao: 'Melatonina sublingual', tipo: 'Hormônio', dosagem: '3mg antes de dormir', beneficios: 'Regula o sono e o ciclo circadiano.' },
];

const seedTestData = async () => {
    try {
        await conectarBancoDados();
        console.log('Iniciando seed de dados de teste...\n');

        // Verificar se dados de teste já existem
        const pacienteTeste = await Paciente.findOne({ email: 'maria.clara@email.com' });
        if (pacienteTeste) {
            console.log('Dados de teste já existem no banco. Para reinserir, remova os dados existentes primeiro.');
            await desconectarBancoDados();
            process.exit(0);
        }

        // 1. Criar exercícios
        const exerciciosExistentes = await Exercicio.countDocuments();
        let exerciciosCriados;
        if (exerciciosExistentes === 0) {
            exerciciosCriados = await Exercicio.insertMany(exercicios);
            console.log(`${exerciciosCriados.length} exercícios criados.`);
        } else {
            exerciciosCriados = await Exercicio.find().limit(15);
            console.log(`Exercícios já existem (${exerciciosExistentes}). Usando os existentes.`);
        }

        // 2. Criar pacientes
        const pacientesCriados = await Paciente.insertMany(pacientes);
        console.log(`${pacientesCriados.length} pacientes criados.`);

        // 3. Para cada paciente, criar alimentos, vegetais e suplementos
        for (const paciente of pacientesCriados) {
            const alimentosCriados = await Alimento.insertMany(criarAlimentosTeste(paciente._id));
            console.log(`  ${paciente.nome}: ${alimentosCriados.length} alimentos criados.`);

            const vegetaisCriados = await Vegetal.insertMany(criarVegetaisTeste(paciente._id));
            console.log(`  ${paciente.nome}: ${vegetaisCriados.length} vegetais criados.`);

            const suplementosCriados = await Suplemento.insertMany(criarSuplementosTeste(paciente._id));
            console.log(`  ${paciente.nome}: ${suplementosCriados.length} suplementos criados.`);

            // 4. Criar medida corporal para cada paciente
            const medidaData = paciente.sexo === 'Masculino' ? {
                idPaciente: paciente._id,
                altura: 1.78,
                pesoJejum: 82.5,
                pesoObjetivo: 87,
                imc: 26.04,
                circunferencia: [{
                    bracoEsquerdo: 34,
                    bracoDireito: 35,
                    antebracoEsquerdo: 28,
                    antebracoDireito: 29,
                    abdomen: 84,
                    cintura: 80,
                    peitoral: 100,
                    ombros: 115,
                    coxaEsquerda: 58,
                    coxaDireita: 59,
                    panturrilhaEsquerda: 38,
                    panturrilhaDireita: 38,
                    quadril: 98,
                    pescoco: 39
                }],
                dobrasCutaneas: {
                    subscapular: 14,
                    axilarMedia: 10,
                    coxa: 16,
                    tricipetal: 12,
                    suprailiaca: 18,
                    peitoral: 8,
                    abdominal: 22
                }
            } : {
                idPaciente: paciente._id,
                altura: 1.65,
                pesoJejum: 65.0,
                pesoObjetivo: 58,
                imc: 23.88,
                circunferencia: [{
                    bracoEsquerdo: 27,
                    bracoDireito: 27,
                    antebracoEsquerdo: 22,
                    antebracoDireito: 22,
                    abdomen: 75,
                    cintura: 70,
                    peitoral: 88,
                    ombros: 95,
                    coxaEsquerda: 55,
                    coxaDireita: 55,
                    panturrilhaEsquerda: 35,
                    panturrilhaDireita: 35,
                    quadril: 98,
                    pescoco: 32
                }],
                dobrasCutaneas: {
                    subscapular: 18,
                    axilarMedia: 12,
                    coxa: 28,
                    tricipetal: 20,
                    suprailiaca: 22,
                    peitoral: 10,
                    abdominal: 24
                }
            };
            await Medida.create(medidaData);
            console.log(`  ${paciente.nome}: medida corporal criada.`);

            // 5. Criar dieta para cada paciente
            const alimentosDoPaciente = await Alimento.find({ idPaciente: paciente._id });
            const suplementosDoPaciente = await Suplemento.find({ idPaciente: paciente._id });
            const vegetaisDoPaciente = await Vegetal.find({ idPaciente: paciente._id });

            const dieta = {
                idPaciente: paciente._id,
                titulo: `Plano Alimentar - ${paciente.nome.split(' ')[0]}`,
                observacoes: 'Plano alimentar personalizado. Realizar as refeições nos horários indicados. Beber água entre as refeições.',
                consumoAgua: paciente.sexo === 'Masculino' ? 3.5 : 2.5,
                consumoChas: 0.5,
                vegetaisSugeridos: vegetaisDoPaciente.slice(0, 5).map(v => v._id),
                suplementacao: [
                    {
                        idSuplemento: suplementosDoPaciente[0]._id,
                        quantidade: 30,
                        unidade: 'g',
                        observacoes: 'Tomar após o treino com água ou leite'
                    },
                    {
                        idSuplemento: suplementosDoPaciente[1]._id,
                        quantidade: 5,
                        unidade: 'g',
                        observacoes: 'Tomar diariamente, de preferência junto com uma refeição'
                    }
                ],
                refeicoes: [
                    {
                        nome: 'Café da manhã',
                        horario: '07:00',
                        alimentos: [
                            { idAlimento: alimentosDoPaciente[6]._id, quantidade: 3, unidade: 'colher de sopa', observacoes: 'Aveia com frutas' },
                            { idAlimento: alimentosDoPaciente[5]._id, quantidade: 1, unidade: 'unidade', observacoes: '' },
                            { idAlimento: alimentosDoPaciente[14]._id, quantidade: 1, unidade: 'xícara', observacoes: 'Sem açúcar' },
                        ]
                    },
                    {
                        nome: 'Lanche da manhã',
                        horario: '10:00',
                        alimentos: [
                            { idAlimento: alimentosDoPaciente[12]._id, quantidade: 1, unidade: 'unidade', observacoes: '' },
                            { idAlimento: alimentosDoPaciente[13]._id, quantidade: 1, unidade: 'colher de sopa', observacoes: '' },
                        ]
                    },
                    {
                        nome: 'Almoço',
                        horario: '12:30',
                        alimentos: [
                            { idAlimento: alimentosDoPaciente[1]._id, quantidade: 150, unidade: 'g', observacoes: '' },
                            { idAlimento: alimentosDoPaciente[2]._id, quantidade: 100, unidade: 'g', observacoes: '' },
                            { idAlimento: alimentosDoPaciente[0]._id, quantidade: 150, unidade: 'g', observacoes: 'Grelhado com temperos naturais' },
                            { idAlimento: alimentosDoPaciente[8]._id, quantidade: 1, unidade: 'colher de sopa', observacoes: 'Para temperar a salada' },
                        ]
                    },
                    {
                        nome: 'Lanche da tarde',
                        horario: '15:30',
                        alimentos: [
                            { idAlimento: alimentosDoPaciente[7]._id, quantidade: 2, unidade: 'fatia', observacoes: '' },
                            { idAlimento: alimentosDoPaciente[11]._id, quantidade: 30, unidade: 'g', observacoes: '' },
                        ]
                    },
                    {
                        nome: 'Jantar',
                        horario: '19:00',
                        alimentos: [
                            { idAlimento: alimentosDoPaciente[3]._id, quantidade: 200, unidade: 'g', observacoes: '' },
                            { idAlimento: alimentosDoPaciente[10]._id, quantidade: 150, unidade: 'g', observacoes: 'Com ervas e limão' },
                            { idAlimento: alimentosDoPaciente[8]._id, quantidade: 1, unidade: 'colher de sopa', observacoes: '' },
                        ]
                    },
                    {
                        nome: 'Ceia',
                        horario: '21:00',
                        alimentos: [
                            { idAlimento: alimentosDoPaciente[9]._id, quantidade: 200, unidade: 'ml', observacoes: '' },
                        ]
                    }
                ]
            };
            await Dieta.create(dieta);
            console.log(`  ${paciente.nome}: dieta criada.`);

            // 6. Criar treino para cada paciente
            const treino = {
                idPaciente: paciente._id,
                sessoes: [
                    {
                        codigo: 'A',
                        dia: 'Segunda-Feira',
                        regiaoFocal: 'Peito e Tríceps',
                        duracaoAerobico: 20,
                        tempoDescanso: 60,
                        exercicios: [
                            { idExercicio: exerciciosCriados[0]._id, series: 4, repeticoes: 10, carga: paciente.sexo === 'Masculino' ? 80 : 30, tecnicaAvancada: '' },
                            { idExercicio: exerciciosCriados[12]._id, series: 3, repeticoes: 12, carga: paciente.sexo === 'Masculino' ? 18 : 8, tecnicaAvancada: '' },
                            { idExercicio: exerciciosCriados[6]._id, series: 3, repeticoes: 12, carga: paciente.sexo === 'Masculino' ? 25 : 12, tecnicaAvancada: 'Drop set na última série' },
                        ]
                    },
                    {
                        codigo: 'B',
                        dia: 'Terça-Feira',
                        regiaoFocal: 'Costas e Bíceps',
                        duracaoAerobico: 20,
                        tempoDescanso: 60,
                        exercicios: [
                            { idExercicio: exerciciosCriados[3]._id, series: 4, repeticoes: 10, carga: paciente.sexo === 'Masculino' ? 70 : 30, tecnicaAvancada: '' },
                            { idExercicio: exerciciosCriados[11]._id, series: 4, repeticoes: 10, carga: paciente.sexo === 'Masculino' ? 60 : 25, tecnicaAvancada: '' },
                            { idExercicio: exerciciosCriados[5]._id, series: 3, repeticoes: 12, carga: paciente.sexo === 'Masculino' ? 30 : 12, tecnicaAvancada: '' },
                        ]
                    },
                    {
                        codigo: 'C',
                        dia: 'Quarta-Feira',
                        regiaoFocal: 'Pernas e Glúteos',
                        duracaoAerobico: 15,
                        tempoDescanso: 90,
                        exercicios: [
                            { idExercicio: exerciciosCriados[1]._id, series: 4, repeticoes: 8, carga: paciente.sexo === 'Masculino' ? 100 : 40, tecnicaAvancada: '' },
                            { idExercicio: exerciciosCriados[7]._id, series: 4, repeticoes: 12, carga: paciente.sexo === 'Masculino' ? 200 : 100, tecnicaAvancada: '' },
                            { idExercicio: exerciciosCriados[8]._id, series: 3, repeticoes: 15, carga: paciente.sexo === 'Masculino' ? 50 : 25, tecnicaAvancada: '' },
                            { idExercicio: exerciciosCriados[9]._id, series: 3, repeticoes: 12, carga: paciente.sexo === 'Masculino' ? 40 : 20, tecnicaAvancada: '' },
                            { idExercicio: exerciciosCriados[13]._id, series: 4, repeticoes: 15, carga: paciente.sexo === 'Masculino' ? 80 : 40, tecnicaAvancada: '' },
                        ]
                    },
                    {
                        codigo: 'D',
                        dia: 'Quinta-Feira',
                        regiaoFocal: 'Ombros e Abdômen',
                        duracaoAerobico: 20,
                        tempoDescanso: 60,
                        exercicios: [
                            { idExercicio: exerciciosCriados[4]._id, series: 4, repeticoes: 10, carga: paciente.sexo === 'Masculino' ? 50 : 20, tecnicaAvancada: '' },
                            { idExercicio: exerciciosCriados[10]._id, series: 4, repeticoes: 12, carga: paciente.sexo === 'Masculino' ? 14 : 6, tecnicaAvancada: '' },
                            { idExercicio: exerciciosCriados[14]._id, series: 3, repeticoes: 20, carga: paciente.sexo === 'Masculino' ? 40 : 20, tecnicaAvancada: '' },
                        ]
                    },
                    {
                        codigo: 'E',
                        dia: 'Sexta-Feira',
                        regiaoFocal: 'Full Body',
                        duracaoAerobico: 30,
                        tempoDescanso: 60,
                        exercicios: [
                            { idExercicio: exerciciosCriados[2]._id, series: 4, repeticoes: 6, carga: paciente.sexo === 'Masculino' ? 120 : 50, tecnicaAvancada: '' },
                            { idExercicio: exerciciosCriados[0]._id, series: 3, repeticoes: 10, carga: paciente.sexo === 'Masculino' ? 70 : 25, tecnicaAvancada: '' },
                            { idExercicio: exerciciosCriados[1]._id, series: 3, repeticoes: 10, carga: paciente.sexo === 'Masculino' ? 80 : 35, tecnicaAvancada: '' },
                            { idExercicio: exerciciosCriados[3]._id, series: 3, repeticoes: 10, carga: paciente.sexo === 'Masculino' ? 60 : 25, tecnicaAvancada: '' },
                        ]
                    }
                ]
            };
            await Treino.create(treino);
            console.log(`  ${paciente.nome}: treino criado.`);
        }

        console.log('\n=== Resumo dos dados de teste ===');
        console.log(`Pacientes: ${pacientesCriados.length}`);
        console.log(`Exercícios: ${exerciciosCriados.length}`);
        console.log(`Alimentos: ${criarAlimentosTeste('x').length} por paciente (${criarAlimentosTeste('x').length * pacientesCriados.length} total)`);
        console.log(`Vegetais: ${criarVegetaisTeste('x').length} por paciente (${criarVegetaisTeste('x').length * pacientesCriados.length} total)`);
        console.log(`Suplementos: ${criarSuplementosTeste('x').length} por paciente (${criarSuplementosTeste('x').length * pacientesCriados.length} total)`);
        console.log(`Medidas: 1 por paciente (${pacientesCriados.length} total)`);
        console.log(`Dietas: 1 por paciente (${pacientesCriados.length} total)`);
        console.log(`Treinos: 1 por paciente (${pacientesCriados.length} total)`);
        console.log('\nSeed de dados de teste concluído com sucesso!');

        await desconectarBancoDados();
        process.exit(0);
    } catch (erro) {
        console.error('Erro ao popular dados de teste:', erro.message);
        await desconectarBancoDados().catch(() => {});
        process.exit(1);
    }
};

seedTestData();
