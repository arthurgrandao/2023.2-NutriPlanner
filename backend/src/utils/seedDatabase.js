import { conectarBancoDados, desconectarBancoDados } from '#config/db.js';
import Exercicio from '#models/exercicios.js';
import Alimento from '#models/alimentos.js';
import Vegetal from '#models/vegetais.js';
import Suplemento from '#models/suplementos.js';
import Paciente from '#models/pacientes.js';

// Script para popular o banco de dados com exercícios, alimentos, vegetais e suplementos
// Executar: npm run seed ou node ./src/utils/seedDatabase.js

const exercicios = [
    // Peito
    { nome: 'Supino reto com barra' },
    { nome: 'Supino inclinado com barra' },
    { nome: 'Supino declinado com barra' },
    { nome: 'Supino reto com halteres' },
    { nome: 'Supino inclinado com halteres' },
    { nome: 'Supino declinado com halteres' },
    { nome: 'Crucifixo reto com halteres' },
    { nome: 'Crucifixo inclinado com halteres' },
    { nome: 'Crucifixo declinado com halteres' },
    { nome: 'Crossover na polia alta' },
    { nome: 'Crossover na polia baixa' },
    { nome: 'Crossover na polia média' },
    { nome: 'Peck deck (voador)' },
    { nome: 'Flexão de braços (apoio)' },
    { nome: 'Flexão de braços inclinada' },
    { nome: 'Flexão de braços declinada' },
    { nome: 'Flexão de braços diamante' },
    { nome: 'Pullover com halter' },
    { nome: 'Supino na máquina (chest press)' },
    { nome: 'Supino com cabos' },

    // Costas
    { nome: 'Puxada frontal aberta' },
    { nome: 'Puxada frontal fechada' },
    { nome: 'Puxada frontal triângulo' },
    { nome: 'Puxada atrás da nuca' },
    { nome: 'Remada curvada com barra pronada' },
    { nome: 'Remada curvada com barra supinada' },
    { nome: 'Remada curvada com halteres' },
    { nome: 'Remada unilateral com halter' },
    { nome: 'Remada cavalinho (T-bar)' },
    { nome: 'Remada baixa no cabo (sentada)' },
    { nome: 'Remada alta com barra' },
    { nome: 'Remada alta com halteres' },
    { nome: 'Barra fixa pronada' },
    { nome: 'Barra fixa supinada' },
    { nome: 'Barra fixa neutra' },
    { nome: 'Pulldown com braço reto' },
    { nome: 'Levantamento terra convencional' },
    { nome: 'Levantamento terra romeno' },
    { nome: 'Levantamento terra sumo' },
    { nome: 'Hiperextensão lombar' },
    { nome: 'Remada na máquina (seated row)' },
    { nome: 'Remada Pendlay' },
    { nome: 'Good morning' },
    { nome: 'Pullover na polia' },

    // Ombros
    { nome: 'Desenvolvimento militar com barra' },
    { nome: 'Desenvolvimento com halteres' },
    { nome: 'Desenvolvimento Arnold' },
    { nome: 'Elevação lateral com halteres' },
    { nome: 'Elevação lateral no cabo' },
    { nome: 'Elevação lateral na máquina' },
    { nome: 'Elevação frontal com halteres' },
    { nome: 'Elevação frontal com barra' },
    { nome: 'Elevação frontal no cabo' },
    { nome: 'Crucifixo inverso com halteres' },
    { nome: 'Crucifixo inverso na máquina (peck deck invertido)' },
    { nome: 'Crucifixo inverso no cabo' },
    { nome: 'Face pull no cabo' },
    { nome: 'Encolhimento com halteres' },
    { nome: 'Encolhimento com barra' },
    { nome: 'Desenvolvimento na máquina (shoulder press)' },
    { nome: 'Remada alta com barra W' },

    // Bíceps
    { nome: 'Rosca direta com barra reta' },
    { nome: 'Rosca direta com barra W' },
    { nome: 'Rosca alternada com halteres' },
    { nome: 'Rosca simultânea com halteres' },
    { nome: 'Rosca martelo com halteres' },
    { nome: 'Rosca concentrada' },
    { nome: 'Rosca Scott com barra W' },
    { nome: 'Rosca Scott com halter' },
    { nome: 'Rosca no cabo (polia baixa)' },
    { nome: 'Rosca 21 com barra W' },
    { nome: 'Rosca spider com halteres' },
    { nome: 'Rosca inversa com barra' },
    { nome: 'Rosca no banco inclinado' },

    // Tríceps
    { nome: 'Tríceps pulley com barra reta' },
    { nome: 'Tríceps pulley com corda' },
    { nome: 'Tríceps pulley com barra V' },
    { nome: 'Tríceps testa com barra W' },
    { nome: 'Tríceps testa com halteres' },
    { nome: 'Tríceps francês com halter' },
    { nome: 'Tríceps francês com barra W' },
    { nome: 'Tríceps coice com halter' },
    { nome: 'Tríceps banco (mergulho no banco)' },
    { nome: 'Mergulho nas paralelas' },
    { nome: 'Supino fechado com barra' },
    { nome: 'Tríceps corda sobre a cabeça' },
    { nome: 'Tríceps unilateral no cabo' },

    // Pernas - Quadríceps
    { nome: 'Agachamento livre com barra' },
    { nome: 'Agachamento no Smith' },
    { nome: 'Agachamento frontal' },
    { nome: 'Agachamento sumô' },
    { nome: 'Agachamento búlgaro' },
    { nome: 'Agachamento hack' },
    { nome: 'Leg press 45°' },
    { nome: 'Leg press horizontal' },
    { nome: 'Cadeira extensora' },
    { nome: 'Avanço com halteres (passada)' },
    { nome: 'Avanço no Smith' },
    { nome: 'Avanço com barra' },
    { nome: 'Afundo lateral' },
    { nome: 'Sissy squat' },
    { nome: 'Agachamento goblet' },
    { nome: 'Step up com halteres' },

    // Pernas - Posterior
    { nome: 'Mesa flexora' },
    { nome: 'Cadeira flexora' },
    { nome: 'Stiff com barra' },
    { nome: 'Stiff com halteres' },
    { nome: 'Stiff unilateral' },
    { nome: 'Leg curl deitado' },
    { nome: 'Nordic hamstring curl' },
    { nome: 'Elevação pélvica (hip thrust) com barra' },
    { nome: 'Elevação pélvica com halter' },

    // Glúteos
    { nome: 'Hip thrust na máquina' },
    { nome: 'Glúteo na polia (kickback no cabo)' },
    { nome: 'Abdução de quadril na máquina' },
    { nome: 'Abdução de quadril no cabo' },
    { nome: 'Agachamento com faixa elástica' },
    { nome: 'Ponte de glúteo no solo' },
    { nome: 'Coice na máquina (glúteo)' },
    { nome: 'Extensão de quadril no solo' },

    // Panturrilha
    { nome: 'Panturrilha em pé na máquina' },
    { nome: 'Panturrilha sentado na máquina' },
    { nome: 'Panturrilha no leg press' },
    { nome: 'Panturrilha no Smith' },
    { nome: 'Panturrilha em pé com halter' },
    { nome: 'Panturrilha unilateral em pé' },
    { nome: 'Panturrilha no hack machine' },

    // Abdômen
    { nome: 'Abdominal crunch no solo' },
    { nome: 'Abdominal crunch na máquina' },
    { nome: 'Abdominal infra na barra' },
    { nome: 'Abdominal infra no banco declinado' },
    { nome: 'Abdominal oblíquo no solo' },
    { nome: 'Prancha frontal (isométrica)' },
    { nome: 'Prancha lateral' },
    { nome: 'Abdominal na roda (ab wheel)' },
    { nome: 'Russian twist' },
    { nome: 'Elevação de pernas pendurado' },
    { nome: 'Abdominal bicicleta' },
    { nome: 'Mountain climber' },
    { nome: 'Abdominal canivete' },
    { nome: 'Abdominal com corda na polia' },
    { nome: 'Prancha com apoio nos cotovelos' },
    { nome: 'Dead bug' },
    { nome: 'Pallof press' },

    // Antebraço
    { nome: 'Rosca de punho com barra (flexão de punho)' },
    { nome: 'Rosca de punho inversa com barra' },
    { nome: 'Farmers walk (caminhada do fazendeiro)' },

    // Cardio / Aeróbicos
    { nome: 'Corrida na esteira' },
    { nome: 'Caminhada na esteira' },
    { nome: 'Bicicleta ergométrica' },
    { nome: 'Elíptico (transport)' },
    { nome: 'Remo ergométrico' },
    { nome: 'Escada (stepper)' },
    { nome: 'Pular corda' },
    { nome: 'Corrida ao ar livre' },
    { nome: 'Natação' },
    { nome: 'Spinning (ciclismo indoor)' },
    { nome: 'HIIT na esteira' },
    { nome: 'Burpee' },
    { nome: 'Jumping jack (polichinelo)' },
    { nome: 'Box jump' },
    { nome: 'Kettlebell swing' },
    { nome: 'Battle ropes (cordas navais)' },
    { nome: 'Assault bike (air bike)' },
    { nome: 'Sled push (empurrar trenó)' },

    // Funcionais / Compostos
    { nome: 'Clean and press (arremesso)' },
    { nome: 'Snatch com barra' },
    { nome: 'Clean and jerk' },
    { nome: 'Turkish get up' },
    { nome: 'Thruster com barra' },
    { nome: 'Thruster com halteres' },
    { nome: 'Wall ball' },
    { nome: 'Man maker' },
    { nome: 'Bear crawl' },
    { nome: 'Agachamento com salto' },
    { nome: 'Lunge com salto' },
    { nome: 'Pistol squat (agachamento unilateral)' },
    { nome: 'Muscle up na barra' },
    { nome: 'Handstand push up (flexão em pé)' },
    { nome: 'Rope climb (escalada na corda)' },
    { nome: 'Desenvolvimento com kettlebell' },
    { nome: 'Swing com kettlebell unilateral' },
    { nome: 'Snatch com kettlebell' },
    { nome: 'Goblet squat com kettlebell' },
    { nome: 'Remada renegada com halteres' },

    // Alongamento / Mobilidade
    { nome: 'Alongamento de isquiotibiais' },
    { nome: 'Alongamento de quadríceps' },
    { nome: 'Alongamento de peitoral' },
    { nome: 'Alongamento de dorsais' },
    { nome: 'Alongamento de ombros' },
    { nome: 'Foam roller (liberação miofascial)' },
    { nome: 'Mobilidade de quadril' },
    { nome: 'Mobilidade de tornozelo' },
    { nome: 'Cat-cow (gato-vaca)' },
    { nome: 'Rotação torácica' },
];

const criarAlimentos = (idPaciente) => [
    // Proteínas animais
    { idPaciente, nome: 'Peito de frango grelhado', descricao: 'Peito de frango sem pele, grelhado', unidadePadrao: 'g', calorias: 165, proteina: 31, carboidrato: 0, gordura: 3.6 },
    { idPaciente, nome: 'Coxa de frango assada', descricao: 'Coxa de frango com pele, assada', unidadePadrao: 'g', calorias: 209, proteina: 26, carboidrato: 0, gordura: 10.9 },
    { idPaciente, nome: 'Sobrecoxa de frango', descricao: 'Sobrecoxa de frango sem pele', unidadePadrao: 'g', calorias: 177, proteina: 24.8, carboidrato: 0, gordura: 8 },
    { idPaciente, nome: 'Filé mignon bovino', descricao: 'Filé mignon grelhado', unidadePadrao: 'g', calorias: 219, proteina: 26, carboidrato: 0, gordura: 12 },
    { idPaciente, nome: 'Patinho bovino', descricao: 'Patinho cozido', unidadePadrao: 'g', calorias: 219, proteina: 35.9, carboidrato: 0, gordura: 7.3 },
    { idPaciente, nome: 'Alcatra bovina', descricao: 'Alcatra grelhada', unidadePadrao: 'g', calorias: 235, proteina: 32.4, carboidrato: 0, gordura: 11 },
    { idPaciente, nome: 'Maminha bovina', descricao: 'Maminha assada', unidadePadrao: 'g', calorias: 153, proteina: 21.6, carboidrato: 0, gordura: 7.2 },
    { idPaciente, nome: 'Coxão mole bovino', descricao: 'Coxão mole cozido', unidadePadrao: 'g', calorias: 212, proteina: 32.4, carboidrato: 0, gordura: 8.3 },
    { idPaciente, nome: 'Lagarto bovino', descricao: 'Lagarto cozido', unidadePadrao: 'g', calorias: 200, proteina: 33.4, carboidrato: 0, gordura: 6.6 },
    { idPaciente, nome: 'Fraldinha bovina', descricao: 'Fraldinha grelhada', unidadePadrao: 'g', calorias: 190, proteina: 28, carboidrato: 0, gordura: 8.5 },
    { idPaciente, nome: 'Carne moída magra', descricao: 'Carne moída de patinho refogada', unidadePadrao: 'g', calorias: 212, proteina: 26.6, carboidrato: 0, gordura: 11.1 },
    { idPaciente, nome: 'Costela bovina', descricao: 'Costela assada', unidadePadrao: 'g', calorias: 292, proteina: 24, carboidrato: 0, gordura: 21.5 },
    { idPaciente, nome: 'Lombo suíno', descricao: 'Lombo suíno assado', unidadePadrao: 'g', calorias: 210, proteina: 29.3, carboidrato: 0, gordura: 9.5 },
    { idPaciente, nome: 'Pernil suíno', descricao: 'Pernil suíno assado', unidadePadrao: 'g', calorias: 262, proteina: 27, carboidrato: 0, gordura: 16.3 },
    { idPaciente, nome: 'Bisteca suína', descricao: 'Bisteca suína grelhada', unidadePadrao: 'g', calorias: 238, proteina: 28, carboidrato: 0, gordura: 13.4 },
    { idPaciente, nome: 'Tilápia grelhada', descricao: 'Filé de tilápia grelhado', unidadePadrao: 'g', calorias: 128, proteina: 26, carboidrato: 0, gordura: 2.7 },
    { idPaciente, nome: 'Salmão grelhado', descricao: 'Filé de salmão grelhado', unidadePadrao: 'g', calorias: 208, proteina: 20, carboidrato: 0, gordura: 13.4 },
    { idPaciente, nome: 'Atum em conserva', descricao: 'Atum enlatado em água', unidadePadrao: 'g', calorias: 116, proteina: 25.5, carboidrato: 0, gordura: 0.8 },
    { idPaciente, nome: 'Sardinha em conserva', descricao: 'Sardinha enlatada em óleo', unidadePadrao: 'g', calorias: 208, proteina: 24.6, carboidrato: 0, gordura: 11.5 },
    { idPaciente, nome: 'Camarão cozido', descricao: 'Camarão médio cozido', unidadePadrao: 'g', calorias: 99, proteina: 20.9, carboidrato: 0.2, gordura: 1.7 },
    { idPaciente, nome: 'Merluza grelhada', descricao: 'Filé de merluza grelhado', unidadePadrao: 'g', calorias: 100, proteina: 19.4, carboidrato: 0, gordura: 2.3 },
    { idPaciente, nome: 'Bacalhau dessalgado', descricao: 'Bacalhau cozido', unidadePadrao: 'g', calorias: 136, proteina: 29, carboidrato: 0, gordura: 1.5 },
    { idPaciente, nome: 'Peixe espada grelhado', descricao: 'Peixe espada grelhado', unidadePadrao: 'g', calorias: 172, proteina: 28.3, carboidrato: 0, gordura: 5.7 },
    { idPaciente, nome: 'Peru (peito)', descricao: 'Peito de peru assado', unidadePadrao: 'g', calorias: 135, proteina: 30, carboidrato: 0, gordura: 0.7 },
    { idPaciente, nome: 'Carne seca (charque)', descricao: 'Charque dessalgado e cozido', unidadePadrao: 'g', calorias: 205, proteina: 34, carboidrato: 0, gordura: 7 },

    // Ovos e laticínios
    { idPaciente, nome: 'Ovo inteiro cozido', descricao: 'Ovo de galinha cozido', unidadePadrao: 'unidade', calorias: 78, proteina: 6.3, carboidrato: 0.6, gordura: 5.3 },
    { idPaciente, nome: 'Clara de ovo', descricao: 'Clara de ovo cozida', unidadePadrao: 'unidade', calorias: 17, proteina: 3.6, carboidrato: 0.2, gordura: 0.1 },
    { idPaciente, nome: 'Ovo mexido', descricao: 'Ovo mexido com azeite', unidadePadrao: 'unidade', calorias: 91, proteina: 6.1, carboidrato: 0.7, gordura: 6.7 },
    { idPaciente, nome: 'Omelete de claras', descricao: 'Omelete feita com claras de ovo', unidadePadrao: 'unidade', calorias: 51, proteina: 10.8, carboidrato: 0.6, gordura: 0.3 },
    { idPaciente, nome: 'Queijo cottage', descricao: 'Queijo cottage natural', unidadePadrao: 'g', calorias: 98, proteina: 11.1, carboidrato: 3.4, gordura: 4.3 },
    { idPaciente, nome: 'Queijo minas frescal', descricao: 'Queijo minas frescal', unidadePadrao: 'g', calorias: 264, proteina: 17.4, carboidrato: 3.2, gordura: 20.2 },
    { idPaciente, nome: 'Queijo mussarela', descricao: 'Queijo mussarela fatiado', unidadePadrao: 'fatia', calorias: 85, proteina: 6.3, carboidrato: 0.7, gordura: 6.3 },
    { idPaciente, nome: 'Queijo prato', descricao: 'Queijo prato fatiado', unidadePadrao: 'fatia', calorias: 92, proteina: 5.8, carboidrato: 0.3, gordura: 7.6 },
    { idPaciente, nome: 'Ricota fresca', descricao: 'Ricota fresca', unidadePadrao: 'g', calorias: 174, proteina: 11.4, carboidrato: 3, gordura: 13 },
    { idPaciente, nome: 'Iogurte natural integral', descricao: 'Iogurte natural integral', unidadePadrao: 'ml', calorias: 61, proteina: 3.5, carboidrato: 4.7, gordura: 3.3 },
    { idPaciente, nome: 'Iogurte natural desnatado', descricao: 'Iogurte natural desnatado', unidadePadrao: 'ml', calorias: 42, proteina: 3.8, carboidrato: 5.8, gordura: 0.2 },
    { idPaciente, nome: 'Iogurte grego natural', descricao: 'Iogurte grego sem açúcar', unidadePadrao: 'ml', calorias: 97, proteina: 9, carboidrato: 3.6, gordura: 5 },
    { idPaciente, nome: 'Leite integral', descricao: 'Leite de vaca integral', unidadePadrao: 'ml', calorias: 61, proteina: 3.2, carboidrato: 4.8, gordura: 3.3 },
    { idPaciente, nome: 'Leite desnatado', descricao: 'Leite de vaca desnatado', unidadePadrao: 'ml', calorias: 35, proteina: 3.4, carboidrato: 5, gordura: 0.1 },
    { idPaciente, nome: 'Leite semidesnatado', descricao: 'Leite de vaca semidesnatado', unidadePadrao: 'ml', calorias: 47, proteina: 3.3, carboidrato: 4.9, gordura: 1.5 },
    { idPaciente, nome: 'Requeijão cremoso', descricao: 'Requeijão cremoso tradicional', unidadePadrao: 'colher de sopa', calorias: 66, proteina: 1.4, carboidrato: 0.4, gordura: 6.7 },
    { idPaciente, nome: 'Cream cheese', descricao: 'Cream cheese tradicional', unidadePadrao: 'colher de sopa', calorias: 51, proteina: 0.9, carboidrato: 0.8, gordura: 5 },

    // Carboidratos / Grãos / Cereais
    { idPaciente, nome: 'Arroz branco cozido', descricao: 'Arroz branco tipo 1 cozido', unidadePadrao: 'g', calorias: 130, proteina: 2.7, carboidrato: 28.2, gordura: 0.3 },
    { idPaciente, nome: 'Arroz integral cozido', descricao: 'Arroz integral cozido', unidadePadrao: 'g', calorias: 124, proteina: 2.6, carboidrato: 25.8, gordura: 1 },
    { idPaciente, nome: 'Feijão carioca cozido', descricao: 'Feijão carioca cozido', unidadePadrao: 'g', calorias: 76, proteina: 4.8, carboidrato: 13.6, gordura: 0.5 },
    { idPaciente, nome: 'Feijão preto cozido', descricao: 'Feijão preto cozido', unidadePadrao: 'g', calorias: 77, proteina: 4.5, carboidrato: 14, gordura: 0.5 },
    { idPaciente, nome: 'Lentilha cozida', descricao: 'Lentilha cozida', unidadePadrao: 'g', calorias: 93, proteina: 6.3, carboidrato: 16.3, gordura: 0.5 },
    { idPaciente, nome: 'Grão de bico cozido', descricao: 'Grão de bico cozido', unidadePadrao: 'g', calorias: 121, proteina: 6.7, carboidrato: 18.4, gordura: 2.6 },
    { idPaciente, nome: 'Ervilha cozida', descricao: 'Ervilha verde cozida', unidadePadrao: 'g', calorias: 63, proteina: 4.1, carboidrato: 11.3, gordura: 0.2 },
    { idPaciente, nome: 'Macarrão integral cozido', descricao: 'Macarrão integral cozido', unidadePadrao: 'g', calorias: 124, proteina: 5.3, carboidrato: 26.5, gordura: 0.5 },
    { idPaciente, nome: 'Macarrão branco cozido', descricao: 'Macarrão de sêmola cozido', unidadePadrao: 'g', calorias: 131, proteina: 5, carboidrato: 25.4, gordura: 1.1 },
    { idPaciente, nome: 'Pão francês', descricao: 'Pão francês (50g)', unidadePadrao: 'unidade', calorias: 150, proteina: 4.4, carboidrato: 28.8, gordura: 1.6 },
    { idPaciente, nome: 'Pão integral', descricao: 'Pão integral fatiado', unidadePadrao: 'fatia', calorias: 62, proteina: 2.5, carboidrato: 11.3, gordura: 0.9 },
    { idPaciente, nome: 'Pão de forma branco', descricao: 'Pão de forma branco', unidadePadrao: 'fatia', calorias: 75, proteina: 2.1, carboidrato: 14, gordura: 1 },
    { idPaciente, nome: 'Torrada integral', descricao: 'Torrada integral', unidadePadrao: 'unidade', calorias: 35, proteina: 1.2, carboidrato: 6.2, gordura: 0.5 },
    { idPaciente, nome: 'Batata doce cozida', descricao: 'Batata doce cozida ou assada', unidadePadrao: 'g', calorias: 77, proteina: 0.6, carboidrato: 18.4, gordura: 0.1 },
    { idPaciente, nome: 'Batata inglesa cozida', descricao: 'Batata inglesa cozida', unidadePadrao: 'g', calorias: 52, proteina: 1.2, carboidrato: 11.9, gordura: 0.1 },
    { idPaciente, nome: 'Mandioca cozida', descricao: 'Mandioca (aipim) cozida', unidadePadrao: 'g', calorias: 125, proteina: 0.6, carboidrato: 30.1, gordura: 0.3 },
    { idPaciente, nome: 'Inhame cozido', descricao: 'Inhame cozido', unidadePadrao: 'g', calorias: 97, proteina: 2, carboidrato: 23.2, gordura: 0.1 },
    { idPaciente, nome: 'Cará cozido', descricao: 'Cará cozido', unidadePadrao: 'g', calorias: 77, proteina: 1.5, carboidrato: 18.6, gordura: 0.1 },
    { idPaciente, nome: 'Milho verde cozido', descricao: 'Milho verde espiga cozida', unidadePadrao: 'unidade', calorias: 130, proteina: 4.7, carboidrato: 28.6, gordura: 1.2 },
    { idPaciente, nome: 'Aveia em flocos', descricao: 'Aveia em flocos finos', unidadePadrao: 'colher de sopa', calorias: 40, proteina: 1.4, carboidrato: 6.6, gordura: 0.8 },
    { idPaciente, nome: 'Granola sem açúcar', descricao: 'Granola caseira sem açúcar', unidadePadrao: 'g', calorias: 421, proteina: 10.5, carboidrato: 63.7, gordura: 14.6 },
    { idPaciente, nome: 'Quinoa cozida', descricao: 'Quinoa em grão cozida', unidadePadrao: 'g', calorias: 120, proteina: 4.4, carboidrato: 21.3, gordura: 1.9 },
    { idPaciente, nome: 'Cuscuz de milho', descricao: 'Cuscuz de flocos de milho', unidadePadrao: 'g', calorias: 113, proteina: 2.5, carboidrato: 24.8, gordura: 0.5 },
    { idPaciente, nome: 'Tapioca (goma)', descricao: 'Tapioca de goma hidratada', unidadePadrao: 'g', calorias: 68, proteina: 0, carboidrato: 17.1, gordura: 0 },
    { idPaciente, nome: 'Farinha de mandioca', descricao: 'Farinha de mandioca torrada', unidadePadrao: 'colher de sopa', calorias: 35, proteina: 0.2, carboidrato: 8.6, gordura: 0 },
    { idPaciente, nome: 'Farofa pronta', descricao: 'Farofa de mandioca temperada', unidadePadrao: 'colher de sopa', calorias: 54, proteina: 0.3, carboidrato: 7.5, gordura: 2.5 },

    // Frutas
    { idPaciente, nome: 'Banana prata', descricao: 'Banana prata (1 unidade média)', unidadePadrao: 'unidade', calorias: 98, proteina: 1.3, carboidrato: 26, gordura: 0.1 },
    { idPaciente, nome: 'Banana nanica', descricao: 'Banana nanica (1 unidade)', unidadePadrao: 'unidade', calorias: 92, proteina: 1.4, carboidrato: 23.8, gordura: 0.1 },
    { idPaciente, nome: 'Maçã com casca', descricao: 'Maçã fuji com casca', unidadePadrao: 'unidade', calorias: 56, proteina: 0.3, carboidrato: 15.2, gordura: 0.1 },
    { idPaciente, nome: 'Laranja pera', descricao: 'Laranja pera (1 unidade)', unidadePadrao: 'unidade', calorias: 37, proteina: 0.8, carboidrato: 8.9, gordura: 0.1 },
    { idPaciente, nome: 'Mamão papaia', descricao: 'Mamão papaia (1 fatia)', unidadePadrao: 'fatia', calorias: 45, proteina: 0.7, carboidrato: 11.6, gordura: 0.1 },
    { idPaciente, nome: 'Manga tommy', descricao: 'Manga tommy (1 unidade)', unidadePadrao: 'unidade', calorias: 148, proteina: 1, carboidrato: 36.5, gordura: 0.5 },
    { idPaciente, nome: 'Abacaxi', descricao: 'Abacaxi (1 fatia)', unidadePadrao: 'fatia', calorias: 48, proteina: 0.4, carboidrato: 12.3, gordura: 0.1 },
    { idPaciente, nome: 'Morango', descricao: 'Morangos frescos', unidadePadrao: 'g', calorias: 30, proteina: 0.9, carboidrato: 6.8, gordura: 0.3 },
    { idPaciente, nome: 'Uva roxa', descricao: 'Uva roxa com casca', unidadePadrao: 'g', calorias: 53, proteina: 0.7, carboidrato: 13.6, gordura: 0.2 },
    { idPaciente, nome: 'Melancia', descricao: 'Melancia (1 fatia)', unidadePadrao: 'fatia', calorias: 33, proteina: 0.6, carboidrato: 8.1, gordura: 0.1 },
    { idPaciente, nome: 'Melão', descricao: 'Melão (1 fatia)', unidadePadrao: 'fatia', calorias: 29, proteina: 0.7, carboidrato: 7.5, gordura: 0 },
    { idPaciente, nome: 'Abacate', descricao: 'Abacate (polpa)', unidadePadrao: 'g', calorias: 96, proteina: 1.2, carboidrato: 6, gordura: 8.4 },
    { idPaciente, nome: 'Pera', descricao: 'Pera williams (1 unidade)', unidadePadrao: 'unidade', calorias: 53, proteina: 0.6, carboidrato: 14, gordura: 0.1 },
    { idPaciente, nome: 'Kiwi', descricao: 'Kiwi (1 unidade)', unidadePadrao: 'unidade', calorias: 46, proteina: 0.9, carboidrato: 10.6, gordura: 0.3 },
    { idPaciente, nome: 'Goiaba vermelha', descricao: 'Goiaba vermelha (1 unidade)', unidadePadrao: 'unidade', calorias: 54, proteina: 1.1, carboidrato: 13, gordura: 0.4 },
    { idPaciente, nome: 'Acerola', descricao: 'Acerola (1 xícara)', unidadePadrao: 'xícara', calorias: 31, proteina: 0.4, carboidrato: 7.7, gordura: 0.2 },
    { idPaciente, nome: 'Maracujá (polpa)', descricao: 'Polpa de maracujá', unidadePadrao: 'g', calorias: 68, proteina: 2, carboidrato: 12.3, gordura: 1.6 },
    { idPaciente, nome: 'Açaí puro', descricao: 'Polpa de açaí puro sem açúcar', unidadePadrao: 'g', calorias: 58, proteina: 0.8, carboidrato: 6.2, gordura: 3.9 },
    { idPaciente, nome: 'Coco ralado fresco', descricao: 'Coco fresco ralado', unidadePadrao: 'colher de sopa', calorias: 56, proteina: 0.5, carboidrato: 2.4, gordura: 5.3 },
    { idPaciente, nome: 'Limão (suco)', descricao: 'Suco de 1 limão', unidadePadrao: 'unidade', calorias: 11, proteina: 0.2, carboidrato: 3.8, gordura: 0 },
    { idPaciente, nome: 'Tangerina (mexerica)', descricao: 'Tangerina (1 unidade)', unidadePadrao: 'unidade', calorias: 38, proteina: 0.6, carboidrato: 9.6, gordura: 0.1 },
    { idPaciente, nome: 'Ameixa fresca', descricao: 'Ameixa vermelha fresca', unidadePadrao: 'unidade', calorias: 30, proteina: 0.5, carboidrato: 7.6, gordura: 0.2 },
    { idPaciente, nome: 'Pêssego', descricao: 'Pêssego fresco (1 unidade)', unidadePadrao: 'unidade', calorias: 36, proteina: 0.8, carboidrato: 9.3, gordura: 0.1 },
    { idPaciente, nome: 'Jabuticaba', descricao: 'Jabuticaba (1 porção)', unidadePadrao: 'g', calorias: 43, proteina: 0.6, carboidrato: 10.8, gordura: 0.1 },
    { idPaciente, nome: 'Pitaya', descricao: 'Pitaya (polpa)', unidadePadrao: 'g', calorias: 50, proteina: 0.4, carboidrato: 13, gordura: 0.1 },

    // Oleaginosas e sementes
    { idPaciente, nome: 'Castanha do Pará', descricao: 'Castanha do Pará (1 unidade)', unidadePadrao: 'unidade', calorias: 33, proteina: 0.7, carboidrato: 0.6, gordura: 3.4 },
    { idPaciente, nome: 'Castanha de caju', descricao: 'Castanha de caju torrada', unidadePadrao: 'g', calorias: 570, proteina: 18.2, carboidrato: 29.1, gordura: 46.3 },
    { idPaciente, nome: 'Amendoim torrado', descricao: 'Amendoim torrado sem sal', unidadePadrao: 'g', calorias: 544, proteina: 27.2, carboidrato: 20.3, gordura: 43.9 },
    { idPaciente, nome: 'Amêndoas', descricao: 'Amêndoas cruas', unidadePadrao: 'g', calorias: 579, proteina: 21.2, carboidrato: 21.7, gordura: 49.4 },
    { idPaciente, nome: 'Nozes', descricao: 'Nozes cruas', unidadePadrao: 'g', calorias: 654, proteina: 15.2, carboidrato: 13.7, gordura: 65.2 },
    { idPaciente, nome: 'Semente de linhaça', descricao: 'Semente de linhaça dourada', unidadePadrao: 'colher de sopa', calorias: 55, proteina: 1.9, carboidrato: 3, gordura: 4.3 },
    { idPaciente, nome: 'Semente de chia', descricao: 'Semente de chia', unidadePadrao: 'colher de sopa', calorias: 58, proteina: 2.1, carboidrato: 5.1, gordura: 3.7 },
    { idPaciente, nome: 'Semente de girassol', descricao: 'Semente de girassol torrada', unidadePadrao: 'g', calorias: 570, proteina: 22.8, carboidrato: 18.8, gordura: 49.6 },
    { idPaciente, nome: 'Pasta de amendoim', descricao: 'Pasta de amendoim integral', unidadePadrao: 'colher de sopa', calorias: 94, proteina: 4, carboidrato: 3.1, gordura: 8 },

    // Gorduras e óleos
    { idPaciente, nome: 'Azeite de oliva extra virgem', descricao: 'Azeite de oliva extra virgem', unidadePadrao: 'colher de sopa', calorias: 119, proteina: 0, carboidrato: 0, gordura: 13.5 },
    { idPaciente, nome: 'Óleo de coco', descricao: 'Óleo de coco virgem', unidadePadrao: 'colher de sopa', calorias: 117, proteina: 0, carboidrato: 0, gordura: 13.6 },
    { idPaciente, nome: 'Manteiga com sal', descricao: 'Manteiga com sal', unidadePadrao: 'colher de sopa', calorias: 72, proteina: 0.1, carboidrato: 0, gordura: 8.1 },
    { idPaciente, nome: 'Manteiga sem sal', descricao: 'Manteiga sem sal', unidadePadrao: 'colher de sopa', calorias: 72, proteina: 0.1, carboidrato: 0, gordura: 8.1 },
    { idPaciente, nome: 'Manteiga ghee', descricao: 'Manteiga ghee clarificada', unidadePadrao: 'colher de sopa', calorias: 112, proteina: 0, carboidrato: 0, gordura: 12.7 },

    // Doces e outros
    { idPaciente, nome: 'Mel', descricao: 'Mel de abelha puro', unidadePadrao: 'colher de sopa', calorias: 64, proteina: 0.1, carboidrato: 17.3, gordura: 0 },
    { idPaciente, nome: 'Geleia de frutas sem açúcar', descricao: 'Geleia diet de frutas vermelhas', unidadePadrao: 'colher de sopa', calorias: 14, proteina: 0, carboidrato: 5.6, gordura: 0 },
    { idPaciente, nome: 'Chocolate amargo 70%', descricao: 'Chocolate amargo 70% cacau', unidadePadrao: 'g', calorias: 530, proteina: 7.8, carboidrato: 37, gordura: 41 },
    { idPaciente, nome: 'Whey protein (dose)', descricao: 'Whey protein concentrado (1 dose 30g)', unidadePadrao: 'porção', calorias: 120, proteina: 24, carboidrato: 3, gordura: 1.5 },
    { idPaciente, nome: 'Albumina em pó', descricao: 'Albumina em pó (1 dose 30g)', unidadePadrao: 'porção', calorias: 109, proteina: 24, carboidrato: 1.5, gordura: 0.3 },

    // Bebidas
    { idPaciente, nome: 'Café sem açúcar', descricao: 'Café coado sem açúcar', unidadePadrao: 'xícara', calorias: 2, proteina: 0.3, carboidrato: 0, gordura: 0 },
    { idPaciente, nome: 'Chá verde', descricao: 'Chá verde sem açúcar', unidadePadrao: 'xícara', calorias: 2, proteina: 0, carboidrato: 0.5, gordura: 0 },
    { idPaciente, nome: 'Suco de laranja natural', descricao: 'Suco de laranja natural', unidadePadrao: 'ml', calorias: 45, proteina: 0.7, carboidrato: 10.4, gordura: 0.2 },
    { idPaciente, nome: 'Água de coco', descricao: 'Água de coco natural', unidadePadrao: 'ml', calorias: 22, proteina: 0, carboidrato: 5.3, gordura: 0 },
    { idPaciente, nome: 'Leite de amêndoas', descricao: 'Leite de amêndoas sem açúcar', unidadePadrao: 'ml', calorias: 15, proteina: 0.6, carboidrato: 0.3, gordura: 1.1 },
    { idPaciente, nome: 'Leite de aveia', descricao: 'Leite de aveia sem açúcar', unidadePadrao: 'ml', calorias: 45, proteina: 1, carboidrato: 7, gordura: 1.5 },
];

const criarVegetais = (idPaciente) => [
    // Folhosos verde-escuro
    { idPaciente, nome: 'Espinafre', descricao: 'Folhas de espinafre cru ou refogado', cor: 'Verde escuro', beneficios: 'Rico em ferro, cálcio, vitamina K, ácido fólico. Auxilia na saúde óssea e na coagulação sanguínea.' },
    { idPaciente, nome: 'Couve manteiga', descricao: 'Folhas de couve manteiga', cor: 'Verde escuro', beneficios: 'Excelente fonte de vitamina C, cálcio, ferro e fibras. Ação desintoxicante e anti-inflamatória.' },
    { idPaciente, nome: 'Rúcula', descricao: 'Folhas de rúcula', cor: 'Verde escuro', beneficios: 'Rica em vitamina A, C e K. Possui compostos que auxiliam na digestão e possuem ação antioxidante.' },
    { idPaciente, nome: 'Agrião', descricao: 'Folhas e talos de agrião', cor: 'Verde escuro', beneficios: 'Fonte de vitamina C, ferro, cálcio e iodo. Auxilia no sistema respiratório e imunológico.' },
    { idPaciente, nome: 'Brócolis', descricao: 'Brócolis cozido no vapor', cor: 'Verde escuro', beneficios: 'Muito rico em vitamina C, sulforafano (anticancerígeno), fibras e ácido fólico. Ação anti-inflamatória.' },
    { idPaciente, nome: 'Couve-flor', descricao: 'Couve-flor cozida ou crua', cor: 'Branco', beneficios: 'Fonte de vitamina C, K e B6. Baixa em calorias, rica em fibras. Auxilia na desintoxicação do organismo.' },
    { idPaciente, nome: 'Acelga', descricao: 'Folhas de acelga', cor: 'Verde escuro', beneficios: 'Rica em vitamina A, C, K, magnésio e potássio. Auxilia no controle da pressão arterial.' },
    { idPaciente, nome: 'Escarola', descricao: 'Folhas de escarola', cor: 'Verde claro', beneficios: 'Fonte de fibras, vitamina A, C e K. Auxilia na digestão e na saúde dos olhos.' },

    // Folhosos claros
    { idPaciente, nome: 'Alface americana', descricao: 'Folhas de alface americana', cor: 'Verde claro', beneficios: 'Hidratante, rica em água e fibras. Auxilia na digestão e no sono (propriedades calmantes).' },
    { idPaciente, nome: 'Alface crespa', descricao: 'Folhas de alface crespa', cor: 'Verde claro', beneficios: 'Rica em vitamina A e K, folato e fibras. Baixíssimo valor calórico.' },
    { idPaciente, nome: 'Alface roxa', descricao: 'Folhas de alface roxa', cor: 'Roxo', beneficios: 'Rica em antocianinas (antioxidantes), vitamina A e K. Protege contra danos oxidativos.' },
    { idPaciente, nome: 'Repolho verde', descricao: 'Repolho verde cru ou cozido', cor: 'Verde claro', beneficios: 'Fonte de vitamina C, K e fibras. Propriedades anti-inflamatórias e auxilia na digestão.' },
    { idPaciente, nome: 'Repolho roxo', descricao: 'Repolho roxo cru ou cozido', cor: 'Roxo', beneficios: 'Rico em antocianinas, vitamina C e K. Potente antioxidante e anti-inflamatório.' },

    // Raízes e tubérculos (como vegetais)
    { idPaciente, nome: 'Cenoura', descricao: 'Cenoura crua ou cozida', cor: 'Laranja', beneficios: 'Excelente fonte de betacaroteno (vitamina A). Protege a visão, pele e sistema imunológico.' },
    { idPaciente, nome: 'Beterraba', descricao: 'Beterraba crua ou cozida', cor: 'Vermelho', beneficios: 'Rica em nitratos, ferro, ácido fólico e antioxidantes. Melhora a oxigenação muscular e a performance.' },
    { idPaciente, nome: 'Rabanete', descricao: 'Rabanete cru', cor: 'Vermelho', beneficios: 'Fonte de vitamina C, potássio e fibras. Propriedades digestivas e diuréticas.' },
    { idPaciente, nome: 'Nabo', descricao: 'Nabo cozido', cor: 'Branco', beneficios: 'Fonte de vitamina C, cálcio e fibras. Baixo valor calórico, auxilia na digestão.' },
    { idPaciente, nome: 'Mandioquinha (batata baroa)', descricao: 'Mandioquinha cozida', cor: 'Amarelo', beneficios: 'Fonte de vitamina A, carboidratos complexos e fibras. Fácil digestão.' },

    // Legumes e frutos
    { idPaciente, nome: 'Tomate', descricao: 'Tomate cru (salada) ou cozido', cor: 'Vermelho', beneficios: 'Rico em licopeno (antioxidante), vitamina C e potássio. Protege contra doenças cardiovasculares.' },
    { idPaciente, nome: 'Pepino', descricao: 'Pepino cru com casca', cor: 'Verde claro', beneficios: 'Hidratante, rico em água. Fonte de vitamina K e potássio. Auxilia na hidratação e digestão.' },
    { idPaciente, nome: 'Abobrinha italiana', descricao: 'Abobrinha refogada ou grelhada', cor: 'Verde claro', beneficios: 'Rica em vitamina A, C, potássio e manganês. Baixa em calorias, auxilia no controle de peso.' },
    { idPaciente, nome: 'Abóbora cabotiá', descricao: 'Abóbora cozida ou assada', cor: 'Laranja', beneficios: 'Muito rica em betacaroteno, vitamina A, C e fibras. Fortalece o sistema imunológico.' },
    { idPaciente, nome: 'Abóbora moranga', descricao: 'Abóbora moranga cozida', cor: 'Laranja', beneficios: 'Rica em vitamina A, potássio e fibras. Propriedades anti-inflamatórias e antioxidantes.' },
    { idPaciente, nome: 'Berinjela', descricao: 'Berinjela grelhada ou assada', cor: 'Roxo', beneficios: 'Rica em fibras, antocianinas e ácido clorogênico. Auxilia na redução do colesterol.' },
    { idPaciente, nome: 'Chuchu', descricao: 'Chuchu cozido', cor: 'Verde claro', beneficios: 'Baixíssimo valor calórico, rico em água e fibras. Auxilia na hidratação e na digestão.' },
    { idPaciente, nome: 'Quiabo', descricao: 'Quiabo cozido ou refogado', cor: 'Verde', beneficios: 'Fonte de fibras solúveis, vitamina C, K e ácido fólico. Auxilia no controle glicêmico.' },
    { idPaciente, nome: 'Jiló', descricao: 'Jiló refogado', cor: 'Verde', beneficios: 'Rico em fibras, vitaminas do complexo B. Auxilia na digestão e no controle do colesterol.' },
    { idPaciente, nome: 'Maxixe', descricao: 'Maxixe cozido', cor: 'Verde', beneficios: 'Rico em zinco, ferro e fibras. Auxilia na cicatrização e no sistema imunológico.' },
    { idPaciente, nome: 'Vagem', descricao: 'Vagem cozida', cor: 'Verde', beneficios: 'Fonte de fibras, vitamina C, A e K. Auxilia na saúde óssea e na digestão.' },

    // Pimentões
    { idPaciente, nome: 'Pimentão verde', descricao: 'Pimentão verde cru ou cozido', cor: 'Verde', beneficios: 'Rico em vitamina C e A. Propriedades antioxidantes, auxilia no sistema imunológico.' },
    { idPaciente, nome: 'Pimentão vermelho', descricao: 'Pimentão vermelho cru ou assado', cor: 'Vermelho', beneficios: 'Muito rico em vitamina C (mais que a laranja) e betacaroteno. Potente antioxidante.' },
    { idPaciente, nome: 'Pimentão amarelo', descricao: 'Pimentão amarelo cru ou cozido', cor: 'Amarelo', beneficios: 'Fonte de vitamina C, luteína e zeaxantina. Protege a saúde ocular.' },

    // Crucíferos
    { idPaciente, nome: 'Couve de Bruxelas', descricao: 'Couve de Bruxelas cozida', cor: 'Verde', beneficios: 'Rica em vitamina C, K e sulforafano. Propriedades anticancerígenas e anti-inflamatórias.' },
    { idPaciente, nome: 'Couve-rábano', descricao: 'Couve-rábano crua ou cozida', cor: 'Verde claro', beneficios: 'Fonte de vitamina C, potássio e fibras. Auxilia na digestão e no sistema imunológico.' },

    // Alliums
    { idPaciente, nome: 'Cebola branca', descricao: 'Cebola branca crua ou refogada', cor: 'Branco', beneficios: 'Rica em quercetina (antioxidante), prebióticos e compostos sulfurados. Anti-inflamatória.' },
    { idPaciente, nome: 'Cebola roxa', descricao: 'Cebola roxa crua ou refogada', cor: 'Roxo', beneficios: 'Rica em antocianinas, quercetina e compostos sulfurados. Potente antioxidante.' },
    { idPaciente, nome: 'Alho', descricao: 'Alho cru ou cozido', cor: 'Branco', beneficios: 'Rico em alicina (antimicrobiano), antioxidantes. Auxilia na imunidade e na saúde cardiovascular.' },
    { idPaciente, nome: 'Alho-poró', descricao: 'Alho-poró refogado', cor: 'Branco', beneficios: 'Fonte de vitamina K, C, ácido fólico e manganês. Propriedades prebióticas.' },
    { idPaciente, nome: 'Cebolinha', descricao: 'Cebolinha verde fresca', cor: 'Verde', beneficios: 'Rica em vitamina K, C e ácido fólico. Propriedades antioxidantes e anti-inflamatórias.' },

    // Cogumelos (considerados vegetais na culinária)
    { idPaciente, nome: 'Cogumelo champignon', descricao: 'Cogumelo champignon fresco', cor: 'Branco', beneficios: 'Fonte de vitamina D, selênio e potássio. Auxilia na imunidade e na saúde óssea.' },
    { idPaciente, nome: 'Cogumelo shimeji', descricao: 'Cogumelo shimeji refogado', cor: 'Marrom', beneficios: 'Rico em beta-glucanas, selênio e vitaminas do complexo B. Fortalece o sistema imunológico.' },
    { idPaciente, nome: 'Cogumelo shiitake', descricao: 'Cogumelo shiitake refogado', cor: 'Marrom', beneficios: 'Rico em lentinano (imunoestimulante), vitamina D e ferro. Propriedades anticancerígenas.' },

    // Outros
    { idPaciente, nome: 'Aspargo', descricao: 'Aspargos cozidos ou grelhados', cor: 'Verde', beneficios: 'Rico em ácido fólico, vitamina K, C e fibras. Propriedades diuréticas e antioxidantes.' },
    { idPaciente, nome: 'Palmito', descricao: 'Palmito em conserva ou fresco', cor: 'Branco', beneficios: 'Fonte de fibras, potássio e fósforo. Baixo valor calórico.' },
    { idPaciente, nome: 'Alcachofra', descricao: 'Alcachofra cozida', cor: 'Verde', beneficios: 'Rica em cinarina (proteção hepática), fibras e antioxidantes. Auxilia na digestão e saúde do fígado.' },
    { idPaciente, nome: 'Ervilha torta', descricao: 'Ervilha torta refogada', cor: 'Verde', beneficios: 'Fonte de vitamina C, K e fibras. Auxilia na digestão e no controle glicêmico.' },
    { idPaciente, nome: 'Salsão (aipo)', descricao: 'Salsão cru ou cozido', cor: 'Verde claro', beneficios: 'Hidratante, rico em água e fibras. Fonte de vitamina K e potássio. Propriedades anti-inflamatórias.' },
    { idPaciente, nome: 'Chicória', descricao: 'Chicória crua ou refogada', cor: 'Verde', beneficios: 'Rica em fibras, inulina (prebiótico), vitamina A e K. Auxilia na saúde intestinal.' },
    { idPaciente, nome: 'Mostarda (folhas)', descricao: 'Folhas de mostarda refogadas', cor: 'Verde escuro', beneficios: 'Rica em vitamina A, C, K e cálcio. Propriedades anti-inflamatórias e antioxidantes.' },
    { idPaciente, nome: 'Salsa', descricao: 'Salsa fresca (salsinha)', cor: 'Verde', beneficios: 'Rica em vitamina C, K e ferro. Propriedades diuréticas e antioxidantes.' },
    { idPaciente, nome: 'Coentro', descricao: 'Coentro fresco', cor: 'Verde', beneficios: 'Fonte de vitamina A, C e K. Propriedades digestivas e quelantes (remoção de metais pesados).' },
    { idPaciente, nome: 'Hortelã', descricao: 'Folhas de hortelã fresca', cor: 'Verde', beneficios: 'Rica em mentol, vitamina A e antioxidantes. Auxilia na digestão e no alívio de náuseas.' },
    { idPaciente, nome: 'Manjericão', descricao: 'Folhas de manjericão fresco', cor: 'Verde', beneficios: 'Rico em vitamina K, manganês e antioxidantes. Propriedades anti-inflamatórias e antimicrobianas.' },
    { idPaciente, nome: 'Ora-pro-nóbis', descricao: 'Folhas de ora-pro-nóbis', cor: 'Verde escuro', beneficios: 'Riquíssima em proteínas vegetais, ferro, cálcio e fibras. Considerada "carne dos pobres".' },
    { idPaciente, nome: 'Taioba', descricao: 'Folhas de taioba refogadas', cor: 'Verde escuro', beneficios: 'Muito rica em ferro, cálcio, vitamina A e C. Importante na culinária mineira.' },
];

const criarSuplementos = (idPaciente) => [
    // Proteínas
    { idPaciente, nome: 'Whey Protein Concentrado', descricao: 'Proteína do soro do leite concentrada, 70-80% de proteína', tipo: 'Proteína', dosagem: '30g (1 scoop)', beneficios: 'Auxilia na recuperação e hipertrofia muscular. Rápida absorção. Ideal para pós-treino.' },
    { idPaciente, nome: 'Whey Protein Isolado', descricao: 'Proteína do soro do leite isolada, 90%+ de proteína', tipo: 'Proteína', dosagem: '30g (1 scoop)', beneficios: 'Baixo teor de lactose e gordura. Absorção ultra-rápida. Indicado para intolerantes à lactose.' },
    { idPaciente, nome: 'Whey Protein Hidrolisado', descricao: 'Proteína do soro do leite pré-digerida', tipo: 'Proteína', dosagem: '30g (1 scoop)', beneficios: 'Absorção mais rápida de todas. Ideal para pós-treino intenso e atletas de alto rendimento.' },
    { idPaciente, nome: 'Caseína Micelar', descricao: 'Proteína de absorção lenta derivada do leite', tipo: 'Proteína', dosagem: '30g (1 scoop)', beneficios: 'Liberação lenta de aminoácidos (até 7h). Ideal antes de dormir para recuperação noturna.' },
    { idPaciente, nome: 'Albumina em pó', descricao: 'Proteína da clara do ovo desidratada', tipo: 'Proteína', dosagem: '30g', beneficios: 'Proteína de alto valor biológico, absorção intermediária. Alternativa ao whey.' },
    { idPaciente, nome: 'Proteína vegana (ervilha e arroz)', descricao: 'Blend de proteína isolada de ervilha e arroz', tipo: 'Proteína', dosagem: '30g (1 scoop)', beneficios: 'Proteína completa vegetal. Livre de lactose e glúten. Ideal para veganos.' },
    { idPaciente, nome: 'Colágeno hidrolisado', descricao: 'Peptídeos de colágeno hidrolisado', tipo: 'Proteína', dosagem: '10g', beneficios: 'Melhora a saúde da pele, cabelos, unhas e articulações. Auxilia na recuperação de tendões.' },
    { idPaciente, nome: 'Beef Protein (proteína da carne)', descricao: 'Proteína hidrolisada da carne bovina', tipo: 'Proteína', dosagem: '30g (1 scoop)', beneficios: 'Livre de lactose e glúten. Fonte de creatina natural. Boa alternativa para alérgicos a whey.' },

    // Aminoácidos
    { idPaciente, nome: 'BCAA (aminoácidos de cadeia ramificada)', descricao: 'Leucina, isoleucina e valina na proporção 2:1:1', tipo: 'Aminoácido', dosagem: '5g', beneficios: 'Reduz fadiga muscular, auxilia na recuperação e previne catabolismo durante o treino.' },
    { idPaciente, nome: 'Glutamina', descricao: 'L-Glutamina em pó pura', tipo: 'Aminoácido', dosagem: '5g', beneficios: 'Essencial para o sistema imunológico e recuperação muscular. Auxilia na saúde intestinal.' },
    { idPaciente, nome: 'Creatina monohidratada', descricao: 'Creatina monohidratada micronizada', tipo: 'Aminoácido', dosagem: '3-5g', beneficios: 'Aumenta força, potência e resistência. Melhora a hidratação celular. Suplemento mais estudado.' },
    { idPaciente, nome: 'Beta-alanina', descricao: 'Beta-alanina em pó', tipo: 'Aminoácido', dosagem: '3.2g', beneficios: 'Aumenta os níveis de carnosina muscular. Retarda a fadiga em exercícios de alta intensidade.' },
    { idPaciente, nome: 'L-Arginina', descricao: 'L-Arginina em cápsulas ou pó', tipo: 'Aminoácido', dosagem: '3-6g', beneficios: 'Precursor do óxido nítrico. Melhora a vasodilatação, fluxo sanguíneo e performance.' },
    { idPaciente, nome: 'L-Carnitina', descricao: 'L-Carnitina líquida ou em cápsulas', tipo: 'Aminoácido', dosagem: '2g', beneficios: 'Auxilia no transporte de ácidos graxos para geração de energia. Pode auxiliar na oxidação de gordura.' },
    { idPaciente, nome: 'Taurina', descricao: 'Taurina em pó ou cápsulas', tipo: 'Aminoácido', dosagem: '1-3g', beneficios: 'Antioxidante, auxilia na hidratação celular, função cardíaca e sistema nervoso.' },
    { idPaciente, nome: 'HMB (beta-hidroxi-beta-metilbutirato)', descricao: 'Metabólito da leucina', tipo: 'Aminoácido', dosagem: '3g', beneficios: 'Auxilia na prevenção do catabolismo muscular. Ideal em períodos de restrição calórica ou overreaching.' },
    { idPaciente, nome: 'L-Citrulina', descricao: 'L-Citrulina malato', tipo: 'Aminoácido', dosagem: '6-8g', beneficios: 'Potencializa a produção de óxido nítrico. Melhora resistência e reduz dor muscular pós-treino.' },

    // Energéticos e pré-treino
    { idPaciente, nome: 'Cafeína anidra', descricao: 'Cafeína em cápsulas (200mg)', tipo: 'Estimulante', dosagem: '200mg (1 cápsula)', beneficios: 'Aumenta estado de alerta, foco, termogênese e performance no treino. Auxilia na oxidação de gordura.' },
    { idPaciente, nome: 'Pré-treino (blend)', descricao: 'Suplemento pré-treino com cafeína, beta-alanina e citrulina', tipo: 'Estimulante', dosagem: '1 dose (conforme rótulo)', beneficios: 'Aumenta energia, foco, vasodilatação e performance. Combinação sinérgica de compostos.' },
    { idPaciente, nome: 'Maltodextrina', descricao: 'Carboidrato de rápida absorção', tipo: 'Carboidrato', dosagem: '30-60g', beneficios: 'Reposição rápida de glicogênio. Ideal para intra e pós-treino em treinos de alta intensidade.' },
    { idPaciente, nome: 'Waxy Maize', descricao: 'Amido de milho ceroso de alto peso molecular', tipo: 'Carboidrato', dosagem: '30-60g', beneficios: 'Carboidrato de absorção rápida sem pico de insulina. Ideal para intra-treino.' },
    { idPaciente, nome: 'Palatinose (isomaltulose)', descricao: 'Carboidrato de baixo índice glicêmico', tipo: 'Carboidrato', dosagem: '20-30g', beneficios: 'Energia sustentada sem picos glicêmicos. Ideal para treinos longos e resistência.' },
    { idPaciente, nome: 'Dextrose', descricao: 'Glicose em pó pura', tipo: 'Carboidrato', dosagem: '30-60g', beneficios: 'Absorção ultrarrápida. Reposição imediata de glicogênio. Ideal para pós-treino.' },

    // Vitaminas e minerais
    { idPaciente, nome: 'Multivitamínico completo', descricao: 'Complexo multivitamínico e mineral', tipo: 'Vitamina/Mineral', dosagem: '1 cápsula/dia', beneficios: 'Supre deficiências de micronutrientes. Melhora imunidade, energia e funções metabólicas gerais.' },
    { idPaciente, nome: 'Vitamina D3', descricao: 'Colecalciferol 2000UI', tipo: 'Vitamina', dosagem: '2000UI (1 cápsula/dia)', beneficios: 'Essencial para absorção de cálcio, saúde óssea, imunidade e regulação hormonal (testosterona).' },
    { idPaciente, nome: 'Vitamina C', descricao: 'Ácido ascórbico 1000mg', tipo: 'Vitamina', dosagem: '1000mg (1 comprimido/dia)', beneficios: 'Potente antioxidante. Fortalece o sistema imunológico, auxilia na absorção de ferro e síntese de colágeno.' },
    { idPaciente, nome: 'Vitamina B12', descricao: 'Cianocobalamina ou metilcobalamina', tipo: 'Vitamina', dosagem: '1000mcg (1 cápsula/dia)', beneficios: 'Essencial para formação de hemácias, função neurológica e metabolismo energético. Importante para veganos.' },
    { idPaciente, nome: 'Complexo B', descricao: 'Complexo de vitaminas do grupo B', tipo: 'Vitamina', dosagem: '1 cápsula/dia', beneficios: 'Auxilia no metabolismo energético, função nervosa, formação de hemácias e saúde da pele.' },
    { idPaciente, nome: 'Ferro quelado', descricao: 'Ferro bisglicinato quelado', tipo: 'Mineral', dosagem: '14-28mg (1 cápsula/dia)', beneficios: 'Previne e trata anemia. Melhor absorção que ferro comum. Importante para mulheres e atletas.' },
    { idPaciente, nome: 'Zinco quelado', descricao: 'Zinco bisglicinato quelado', tipo: 'Mineral', dosagem: '15-30mg (1 cápsula/dia)', beneficios: 'Essencial para imunidade, produção de testosterona, cicatrização e síntese proteica.' },
    { idPaciente, nome: 'Magnésio quelado', descricao: 'Magnésio dimalato ou bisglicinato', tipo: 'Mineral', dosagem: '200-400mg (1-2 cápsulas/dia)', beneficios: 'Auxilia na contração muscular, qualidade do sono, relaxamento e mais de 300 reações enzimáticas.' },
    { idPaciente, nome: 'Cálcio + Vitamina D', descricao: 'Cálcio citrato com vitamina D3', tipo: 'Mineral', dosagem: '500-1000mg + 200UI', beneficios: 'Fortalecimento ósseo e dental. Previne osteoporose. Auxilia na contração muscular.' },
    { idPaciente, nome: 'Selênio', descricao: 'Selenometionina', tipo: 'Mineral', dosagem: '55-100mcg (1 cápsula/dia)', beneficios: 'Potente antioxidante. Essencial para função tireoidiana, imunidade e saúde reprodutiva.' },
    { idPaciente, nome: 'Potássio', descricao: 'Citrato de potássio', tipo: 'Mineral', dosagem: '99mg (1 cápsula/dia)', beneficios: 'Essencial para equilíbrio eletrolítico, contração muscular e função cardíaca. Previne câimbras.' },

    // Ácidos graxos
    { idPaciente, nome: 'Ômega 3 (EPA/DHA)', descricao: 'Óleo de peixe com EPA e DHA concentrados', tipo: 'Ácido graxo', dosagem: '1-2g (2-4 cápsulas/dia)', beneficios: 'Anti-inflamatório, melhora saúde cardiovascular, cerebral e articular. Auxilia na composição corporal.' },
    { idPaciente, nome: 'Óleo de prímula', descricao: 'Óleo de prímula (ômega 6 - GLA)', tipo: 'Ácido graxo', dosagem: '500mg-1g (1-2 cápsulas/dia)', beneficios: 'Auxilia no equilíbrio hormonal feminino, TPM, saúde da pele e cabelos.' },
    { idPaciente, nome: 'TCM (triglicerídeos de cadeia média)', descricao: 'MCT Oil - óleo de coco fracionado', tipo: 'Ácido graxo', dosagem: '15ml (1 colher de sopa)', beneficios: 'Fonte rápida de energia. Auxilia em dietas cetogênicas e na oxidação de gordura.' },

    // Fitoterápicos e naturais
    { idPaciente, nome: 'Ashwagandha (KSM-66)', descricao: 'Extrato padronizado de Withania somnifera', tipo: 'Fitoterápico', dosagem: '300-600mg (1-2 cápsulas/dia)', beneficios: 'Adaptógeno. Reduz cortisol, melhora níveis de testosterona, qualidade do sono e reduz ansiedade.' },
    { idPaciente, nome: 'Tribulus Terrestris', descricao: 'Extrato padronizado de Tribulus', tipo: 'Fitoterápico', dosagem: '500-750mg (1 cápsula/dia)', beneficios: 'Pode auxiliar na libido e função sexual. Estudos sobre testosterona são inconclusivos.' },
    { idPaciente, nome: 'Maca Peruana', descricao: 'Raiz de maca peruana em pó', tipo: 'Fitoterápico', dosagem: '1.5-3g/dia', beneficios: 'Auxilia na energia, libido, equilíbrio hormonal e fertilidade.' },
    { idPaciente, nome: 'Espirulina', descricao: 'Alga espirulina em pó ou comprimidos', tipo: 'Fitoterápico', dosagem: '3-5g/dia', beneficios: 'Superalimento rico em proteínas, ferro, B12 e antioxidantes. Anti-inflamatória e desintoxicante.' },
    { idPaciente, nome: 'Curcumina (cúrcuma)', descricao: 'Extrato padronizado de curcumina com piperina', tipo: 'Fitoterápico', dosagem: '500mg-1g/dia', beneficios: 'Potente anti-inflamatório e antioxidante. Auxilia na recuperação muscular e saúde articular.' },
    { idPaciente, nome: 'Melatonina', descricao: 'Melatonina sublingual ou em gotas', tipo: 'Hormônio', dosagem: '0.5-3mg (antes de dormir)', beneficios: 'Regula o ciclo circadiano. Melhora a qualidade e início do sono. Antioxidante.' },

    // Saúde intestinal
    { idPaciente, nome: 'Probiótico (Lactobacillus)', descricao: 'Blend de probióticos com lactobacilos e bifidobactérias', tipo: 'Probiótico', dosagem: '1 cápsula/dia (10 bilhões UFC)', beneficios: 'Equilibra a microbiota intestinal. Melhora digestão, absorção de nutrientes e imunidade.' },
    { idPaciente, nome: 'Fibra de psyllium', descricao: 'Casca de Plantago ovata em pó', tipo: 'Fibra', dosagem: '5-10g/dia', beneficios: 'Fibra solúvel que auxilia no trânsito intestinal, saciedade e controle do colesterol e glicemia.' },
    { idPaciente, nome: 'Glutamina para saúde intestinal', descricao: 'L-Glutamina como nutriente para enterócitos', tipo: 'Aminoácido', dosagem: '5-10g/dia', beneficios: 'Principal combustível das células intestinais. Auxilia na reparação da permeabilidade intestinal.' },
];

const seedDatabase = async () => {
    try {
        await conectarBancoDados();
        console.log('Iniciando seed do banco de dados...\n');

        // Criar paciente de teste para alimentos, vegetais e suplementos
        let pacienteSeed = await Paciente.findOne({ email: 'paciente.seed@nutriplanner.com' });

        if (!pacienteSeed) {
            pacienteSeed = await Paciente.create({
                nome: 'Paciente Seed (dados gerais)',
                dtNascimento: new Date('1990-01-01'),
                sexo: 'Masculino',
                email: 'paciente.seed@nutriplanner.com',
                telefone: '61999999999',
                endereco: 'Brasília - DF',
                questionario: {
                    objetivosPaciente: 'Paciente criado automaticamente para popular o banco com dados de referência.',
                },
                gastoEnergeticoDiario: 2500,
                metabolismoBasal: 1800,
                valorCaloricoPlano: 2200,
            });
            console.log(`Paciente de seed criado: ${pacienteSeed._id}`);
        } else {
            console.log(`Paciente de seed já existe: ${pacienteSeed._id}`);
        }

        const idPaciente = pacienteSeed._id;

        // Seed Exercícios
        const exerciciosExistentes = await Exercicio.countDocuments();
        if (exerciciosExistentes === 0) {
            const resultado = await Exercicio.insertMany(exercicios);
            console.log(`${resultado.length} exercícios inseridos com sucesso.`);
        } else {
            console.log(`Exercícios já existem no banco (${exerciciosExistentes}). Pulando...`);
        }

        // Seed Alimentos
        const alimentosExistentes = await Alimento.countDocuments({ idPaciente });
        if (alimentosExistentes === 0) {
            const alimentos = criarAlimentos(idPaciente);
            const resultado = await Alimento.insertMany(alimentos);
            console.log(`${resultado.length} alimentos inseridos com sucesso.`);
        } else {
            console.log(`Alimentos já existem no banco (${alimentosExistentes}). Pulando...`);
        }

        // Seed Vegetais
        const vegetaisExistentes = await Vegetal.countDocuments({ idPaciente });
        if (vegetaisExistentes === 0) {
            const vegetais = criarVegetais(idPaciente);
            const resultado = await Vegetal.insertMany(vegetais);
            console.log(`${resultado.length} vegetais inseridos com sucesso.`);
        } else {
            console.log(`Vegetais já existem no banco (${vegetaisExistentes}). Pulando...`);
        }

        // Seed Suplementos
        const suplementosExistentes = await Suplemento.countDocuments({ idPaciente });
        if (suplementosExistentes === 0) {
            const suplementos = criarSuplementos(idPaciente);
            const resultado = await Suplemento.insertMany(suplementos);
            console.log(`${resultado.length} suplementos inseridos com sucesso.`);
        } else {
            console.log(`Suplementos já existem no banco (${suplementosExistentes}). Pulando...`);
        }

        console.log('\nSeed do banco de dados concluído com sucesso!');
        await desconectarBancoDados();
        process.exit(0);
    } catch (erro) {
        console.error('Erro ao popular o banco de dados:', erro.message);
        await desconectarBancoDados().catch(() => {});
        process.exit(1);
    }
};

seedDatabase();
