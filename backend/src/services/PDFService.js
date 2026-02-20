import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class PDFService {
    constructor() {
        this.browser = null;
    }

    /**
     * Inicializar o browser do Puppeteer
     */
    async inicializarBrowser() {
        if (!this.browser) {
            try {
                this.browser = await puppeteer.launch({
                    headless: true,
                    args: ['--no-sandbox', '--disable-setuid-sandbox']
                });
                console.log('Browser Puppeteer inicializado');
            } catch (error) {
                console.error('Erro ao inicializar Puppeteer:', error);
                throw error;
            }
        }
        return this.browser;
    }

    /**
     * Fechar o browser
     */
    async fecharBrowser() {
        if (this.browser) {
            await this.browser.close();
            this.browser = null;
        }
    }

    /**
     * Gerar PDF de relatório do paciente
     * @param {Object} paciente - Dados do paciente
     * @param {Object} medida - Dados de medida
     */
    async gerarRelatorioPaciente(paciente, medida) {
        try {
            const browser = await this.inicializarBrowser();
            const page = await browser.newPage();

            const html = this.gerarHTMLRelatorioPaciente(paciente, medida);

            await page.setContent(html);
            
            const pdf = await page.pdf({
                format: 'A4',
                printBackground: true,
            });

            await page.close();

            return {
                sucesso: true,
                pdf: pdf,
                nome: `relatorio_${paciente.nome.replace(/\s+/g, '_')}_${Date.now()}.pdf`
            };
        } catch (error) {
            console.error('Erro ao gerar PDF de relatório:', error);
            return {
                sucesso: false,
                erro: error.message
            };
        }
    }

    /**
     * Gerar PDF de treino
     * @param {Object} treino - Dados do treino
     * @param {Object} paciente - Dados do paciente
     */
    async gerarPDFTreino(treino, paciente) {
        try {
            const browser = await this.inicializarBrowser();
            const page = await browser.newPage();

            const html = this.gerarHTMLTreino(treino, paciente);

            await page.setContent(html);
            
            const pdf = await page.pdf({
                format: 'A4',
                printBackground: true,
            });

            await page.close();

            return {
                sucesso: true,
                pdf: pdf,
                nome: `treino_${paciente.nome.replace(/\s+/g, '_')}_${treino._id}.pdf`
            };
        } catch (error) {
            console.error('Erro ao gerar PDF de treino:', error);
            return {
                sucesso: false,
                erro: error.message
            };
        }
    }

    /**
     * Gerar PDF de dieta
     * @param {Object} dieta - Dados da dieta
     * @param {Object} paciente - Dados do paciente
     */
    async gerarPDFDieta(dieta, paciente) {
        try {
            const browser = await this.inicializarBrowser();
            const page = await browser.newPage();

            const html = this.gerarHTMLDieta(dieta, paciente);

            await page.setContent(html);

            const pdf = await page.pdf({
                format: 'A4',
                printBackground: true,
            });

            await page.close();

            return {
                sucesso: true,
                pdf: pdf,
                nome: `dieta_${paciente.nome.replace(/\s+/g, '_')}_${dieta._id}.pdf`
            };
        } catch (error) {
            console.error('Erro ao gerar PDF de dieta:', error);
            return {
                sucesso: false,
                erro: error.message
            };
        }
    }

    /**
     * Gerar PDF de relatório de consulta
     */
    async gerarRelatarioConsulta(consulta, paciente, anotacoes = '') {
        try {
            const browser = await this.inicializarBrowser();
            const page = await browser.newPage();

            const html = this.gerarHTMLRelatarioConsulta(consulta, paciente, anotacoes);

            await page.setContent(html);
            
            const pdf = await page.pdf({
                format: 'A4',
                printBackground: true,
            });

            await page.close();

            return {
                sucesso: true,
                pdf: pdf,
                nome: `consulta_${paciente.nome.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`
            };
        } catch (error) {
            console.error('Erro ao gerar PDF de relatório de consulta:', error);
            return {
                sucesso: false,
                erro: error.message
            };
        }
    }

    // =========== MÉTODOS PRIVADOS ===========

    gerarHTMLRelatorioPaciente(paciente, medida) {
        const dataAtual = new Date().toLocaleDateString('pt-BR');
        const imc = (medida.pesoJejum / (medida.altura ** 2)).toFixed(2);

        return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #506175; line-height: 1.6; }
        .header { background: linear-gradient(135deg, #68a797 0%, #1c9f7c 100%); color: #FFFFFF; padding: 30px; text-align: center; }
        .header h1 { font-size: 28px; margin-bottom: 5px; }
        .header p { font-size: 14px; opacity: 0.95; }
        .container { padding: 40px; }
        .section { margin-bottom: 30px; }
        .section h2 { color: #68a797; font-size: 18px; margin-bottom: 15px; border-bottom: 2px solid #68a797; padding-bottom: 10px; }
        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .info-item { background: #f5f5f5; padding: 15px; border-radius: 8px; }
        .info-item label { font-weight: bold; color: #68a797; display: block; margin-bottom: 5px; font-size: 12px; }
        .info-item value { font-size: 16px; color: #506175; }
        .footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #D9D9D9; color: #999; font-size: 12px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Relatório de Paciente</h1>
        <p>NutriPlanner - Sistema de Nutrição</p>
    </div>
    
    <div class="container">
        <div class="section">
            <h2>Informações Pessoais</h2>
            <div class="info-grid">
                <div class="info-item">
                    <label>Nome Completo</label>
                    <value>${paciente.nome || 'N/A'}</value>
                </div>
                <div class="info-item">
                    <label>Email</label>
                    <value>${paciente.email || 'N/A'}</value>
                </div>
                <div class="info-item">
                    <label>Sexo</label>
                    <value>${paciente.sexo || 'N/A'}</value>
                </div>
                <div class="info-item">
                    <label>Idade</label>
                    <value>${this.calcularIdade(paciente.dtNascimento) || 'N/A'} anos</value>
                </div>
                <div class="info-item">
                    <label>Telefone</label>
                    <value>${paciente.telefone || 'N/A'}</value>
                </div>
                <div class="info-item">
                    <label>Status</label>
                    <value>${paciente.ativo ? 'Ativo' : 'Inativo'}</value>
                </div>
            </div>
        </div>

        <div class="section">
            <h2>Medidas Antropométricas</h2>
            <div class="info-grid">
                <div class="info-item">
                    <label>Peso em Jejum (kg)</label>
                    <value>${medida.pesoJejum || 'N/A'}</value>
                </div>
                <div class="info-item">
                    <label>Altura (m)</label>
                    <value>${medida.altura || 'N/A'}</value>
                </div>
                <div class="info-item">
                    <label>IMC</label>
                    <value>${imc}</value>
                </div>
                <div class="info-item">
                    <label>Perímetro Abdominal (cm)</label>
                    <value>${medida.perimetroAbdominal || 'N/A'}</value>
                </div>
                <div class="info-item">
                    <label>Circunferência Braquial (cm)</label>
                    <value>${medida.circunferenciaBraquial || 'N/A'}</value>
                </div>
                <div class="info-item">
                    <label>Percentual Gordura (%)</label>
                    <value>${medida.percentualGordura || 'N/A'}</value>
                </div>
            </div>
        </div>

        <div class="footer">
            <p>Relatório gerado em ${dataAtual}</p>
            <p>Sistema NutriPlanner - Todos os direitos reservados</p>
        </div>
    </div>
</body>
</html>
        `;
    }

    formatarNomeExercicio(exercicio) {
        const nome = exercicio.idExercicio && exercicio.idExercicio.nome
            ? exercicio.idExercicio.nome
            : null;
        if (!nome) return 'Exercicio nao cadastrado';
        return nome;
    }

    gerarHTMLTreino(treino, paciente) {
        const dataEmissao = new Date(treino.dtEmissao).toLocaleDateString('pt-BR');

        return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #506175; line-height: 1.6; }
        .header { background: linear-gradient(135deg, #68a797 0%, #1c9f7c 100%); color: #FFFFFF; padding: 30px; text-align: center; }
        .header h1 { font-size: 28px; margin-bottom: 5px; }
        .paciente-info { background: rgba(255,255,255,0.1); padding: 15px; margin-top: 10px; border-radius: 8px; }
        .container { padding: 30px; }
        .sessao { margin-bottom: 30px; page-break-inside: avoid; }
        .sessao-header { background: #68a797; color: #FFFFFF; padding: 12px 20px; border-radius: 8px 8px 0 0; }
        .sessao-header h2 { font-size: 16px; margin: 0; }
        .sessao-meta { font-size: 12px; opacity: 0.9; margin-top: 4px; }
        .sessao-body { border: 1px solid #e0e0e0; border-top: none; border-radius: 0 0 8px 8px; overflow: hidden; }
        table { width: 100%; border-collapse: collapse; }
        th { background: #f0f5f3; color: #68a797; font-size: 12px; text-transform: uppercase; padding: 10px 15px; text-align: left; }
        td { padding: 10px 15px; border-bottom: 1px solid #f0f0f0; font-size: 14px; }
        tr:last-child td { border-bottom: none; }
        tr:nth-child(even) { background: #fafafa; }
        .tecnica { font-size: 11px; color: #999; margin-top: 3px; }
        .exercicio-invalido { color: #e74c3c; font-style: italic; }
        .footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #D9D9D9; color: #999; font-size: 12px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Plano de Treino</h1>
        <div class="paciente-info">
            <p><strong>${paciente.nome}</strong></p>
            <p>Emitido em: ${dataEmissao}</p>
        </div>
    </div>

    <div class="container">
        ${treino.sessoes && treino.sessoes.length > 0 ? treino.sessoes.map(sessao => `
            <div class="sessao">
                <div class="sessao-header">
                    <h2>Sessao ${sessao.codigo} - ${sessao.regiaoFocal}</h2>
                    <div class="sessao-meta">${sessao.dia} | Descanso: ${sessao.tempoDescanso}s${sessao.duracaoAerobico ? ` | Aerobico: ${sessao.duracaoAerobico} min` : ''}</div>
                </div>
                <div class="sessao-body">
                    <table>
                        <thead>
                            <tr>
                                <th>Exercicio</th>
                                <th>Series</th>
                                <th>Repeticoes</th>
                                <th>Carga (kg)</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${sessao.exercicios.map(ex => {
                                const nomeExercicio = this.formatarNomeExercicio(ex);
                                const isInvalido = nomeExercicio === 'Exercicio nao cadastrado';
                                return `
                                <tr>
                                    <td${isInvalido ? ' class="exercicio-invalido"' : ''}>${nomeExercicio}${ex.tecnicaAvancada ? `<div class="tecnica">${ex.tecnicaAvancada}</div>` : ''}</td>
                                    <td>${ex.series}</td>
                                    <td>${ex.repeticoes}</td>
                                    <td>${ex.carga || '-'}</td>
                                </tr>
                            `}).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `).join('') : '<p>Nenhuma sessao cadastrada</p>'}

        <div class="footer">
            <p>Treino emitido em: ${dataEmissao}</p>
            <p>Sistema NutriPlanner - Todos os direitos reservados</p>
        </div>
    </div>
</body>
</html>
        `;
    }

    gerarHTMLDieta(dieta, paciente) {
        const dataEmissao = new Date(dieta.dtEmissao).toLocaleDateString('pt-BR');

        return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #506175; line-height: 1.6; }
        .header { background: linear-gradient(135deg, #68a797 0%, #1c9f7c 100%); color: #FFFFFF; padding: 30px; text-align: center; }
        .header h1 { font-size: 28px; margin-bottom: 5px; }
        .paciente-info { background: rgba(255,255,255,0.1); padding: 15px; margin-top: 10px; border-radius: 8px; }
        .container { padding: 30px; }
        
        .info-consumo { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 25px; }
        .card-consumo { background: #f0f5f3; padding: 15px; border-radius: 8px; border-left: 4px solid #68a797; }
        .card-label { color: #68a797; font-weight: bold; font-size: 12px; text-transform: uppercase; }
        .card-valor { font-size: 20px; color: #1c9f7c; font-weight: bold; margin-top: 5px; }
        
        .secao { margin-bottom: 25px; page-break-inside: avoid; }
        .secao-titulo { background: #68a797; color: #FFFFFF; padding: 12px 20px; border-radius: 8px 8px 0 0; font-size: 14px; font-weight: bold; }
        .secao-corpo { border: 1px solid #e0e0e0; border-top: none; border-radius: 0 0 8px 8px; overflow: hidden; }
        
        .refeicao { margin-bottom: 25px; page-break-inside: avoid; }
        .refeicao-header { background: #1c9f7c; color: #FFFFFF; padding: 12px 20px; border-radius: 8px 8px 0 0; display: flex; justify-content: space-between; align-items: center; }
        .refeicao-header h2 { font-size: 16px; margin: 0; }
        .refeicao-horario { font-size: 13px; opacity: 0.9; }
        .refeicao-body { border: 1px solid #e0e0e0; border-top: none; border-radius: 0 0 8px 8px; overflow: hidden; }
        
        table { width: 100%; border-collapse: collapse; }
        th { background: #f0f5f3; color: #68a797; font-size: 12px; text-transform: uppercase; padding: 10px 15px; text-align: left; }
        td { padding: 10px 15px; border-bottom: 1px solid #f0f0f0; font-size: 14px; }
        tr:last-child td { border-bottom: none; }
        tr:nth-child(even) { background: #fafafa; }
        
        .lista { padding: 15px; }
        .lista-item { background: white; padding: 10px 15px; border: 1px solid #e0e0e0; margin-bottom: 8px; border-radius: 4px; display: flex; justify-content: space-between; align-items: center; }
        .lista-item-nome { flex: 1; }
        .lista-item-qtd { font-weight: bold; color: #68a797; }
        
        .obs { font-size: 11px; color: #999; margin-top: 3px; }
        .observacoes-gerais { background: #f0f5f3; border-left: 4px solid #68a797; padding: 15px 20px; margin-top: 20px; border-radius: 4px; white-space: pre-line; }
        .footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #D9D9D9; color: #999; font-size: 12px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>${dieta.titulo || 'Plano Alimentar'}</h1>
        <div class="paciente-info">
            <p><strong>${paciente.nome}</strong></p>
            <p>Emitido em: ${dataEmissao}</p>
        </div>
    </div>

    <div class="container">
        <!-- Seção de Consumo Diário -->
        <div class="info-consumo">
            <div class="card-consumo">
                <div class="card-label">💧 Consumo de Água</div>
                <div class="card-valor">${dieta.consumoAgua || 0} ml</div>
            </div>
            <div class="card-consumo">
                <div class="card-label">🍵 Consumo de Chás</div>
                <div class="card-valor">${dieta.consumoChás || 0} ml</div>
            </div>
        </div>

        <!-- Seção de Vegetais Sugeridos -->
        ${dieta.vegetaisSugeridos && dieta.vegetaisSugeridos.length > 0 ? `
            <div class="secao">
                <div class="secao-titulo">Vegetais Sugeridos</div>
                <div class="secao-corpo">
                    <div class="lista">
                        ${dieta.vegetaisSugeridos.map(vegetal => `
                            <div class="lista-item">
                                <div class="lista-item-nome">
                                    <strong>${vegetal.nome || 'N/A'}</strong>
                                    ${vegetal.cor ? `<br><small style="color: #999;">Cor: ${vegetal.cor}</small>` : ''}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        ` : ''}

        <!-- Seção de Refeições -->
        ${dieta.refeicoes && dieta.refeicoes.length > 0 ? dieta.refeicoes.map(refeicao => `
            <div class="refeicao">
                <div class="refeicao-header">
                    <h2>${refeicao.nome}</h2>
                    <div class="refeicao-horario">${refeicao.horario}</div>
                </div>
                <div class="refeicao-body">
                    <table>
                        <thead>
                            <tr>
                                <th>Alimento</th>
                                <th>Quantidade</th>
                                <th>Unidade</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${refeicao.alimentos && refeicao.alimentos.length > 0 ? refeicao.alimentos.map(alimento => {
                                const nomeAlimento = alimento.nome || (alimento.idAlimento && alimento.idAlimento.nome) || 'N/A';
                                const obsAlimento = alimento.observacoes || '';
                                return `
                                    <tr>
                                        <td>${nomeAlimento}${obsAlimento ? `<div class="obs">${obsAlimento}</div>` : ''}</td>
                                        <td>${alimento.quantidade || 0}</td>
                                        <td>${alimento.unidade || 'g'}</td>
                                    </tr>
                                `;
                            }).join('') : '<tr><td colspan="3">Nenhum alimento cadastrado</td></tr>'}
                        </tbody>
                    </table>
                </div>
            </div>
        `).join('') : '<p>Nenhuma refeição cadastrada</p>'}

        <!-- Seção de Suplementação -->
        ${dieta.suplementacao && dieta.suplementacao.length > 0 ? `
            <div class="secao">
                <div class="secao-titulo">Suplementação</div>
                <div class="secao-corpo">
                    <table style="width: 100%;">
                        <thead>
                            <tr>
                                <th>Suplemento</th>
                                <th>Quantidade</th>
                                <th>Unidade</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dieta.suplementacao.map(sup => {
                                const nomeSuplemento = sup.idSuplemento && sup.idSuplemento.nome ? sup.idSuplemento.nome : 'N/A';
                                const obsSuplemento = sup.observacoes || '';
                                return `
                                    <tr>
                                        <td>${nomeSuplemento}${obsSuplemento ? `<div class="obs">${obsSuplemento}</div>` : ''}</td>
                                        <td>${sup.quantidade || 0}</td>
                                        <td>${sup.unidade || 'unidade'}</td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        ` : ''}

        ${dieta.observacoes ? `
            <div class="observacoes-gerais">
                <strong>Observações Gerais:</strong>
                <p>${dieta.observacoes}</p>
            </div>
        ` : ''}

        <div class="footer">
            <p>Dieta emitida em: ${dataEmissao}</p>
            <p>Sistema NutriPlanner - Todos os direitos reservados</p>
        </div>
    </div>
</body>
</html>
        `;
    }

    gerarHTMLRelatarioConsulta(consulta, paciente, anotacoes) {
        const dataConsulta = new Date(consulta.dtInicio).toLocaleDateString('pt-BR');
        const horaConsulta = new Date(consulta.dtInicio).toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit'
        });

        return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #506175; line-height: 1.6; }
        .header { background: linear-gradient(135deg, #68a797 0%, #1c9f7c 100%); color: #FFFFFF; padding: 30px; text-align: center; }
        .header h1 { font-size: 28px; margin-bottom: 5px; }
        .container { padding: 40px; }
        .section { margin-bottom: 30px; }
        .section h2 { color: #68a797; font-size: 18px; margin-bottom: 15px; border-bottom: 2px solid #68a797; padding-bottom: 10px; }
        .info-box { background: #f5f5f5; padding: 15px; border-radius: 8px; margin-bottom: 15px; }
        .info-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 15px; }
        .info-item { background: white; padding: 15px; border-radius: 4px; }
        .info-item label { font-weight: bold; color: #68a797; display: block; margin-bottom: 5px; font-size: 12px; }
        .anotacoes { background: #faf5e4; padding: 20px; border-radius: 8px; border-left: 4px solid #f5b041; }
        .footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #D9D9D9; color: #999; font-size: 12px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Relatório de Consulta</h1>
        <p>NutriPlanner - Sistema de Nutrição</p>
    </div>
    
    <div class="container">
        <div class="section">
            <h2>Informações da Consulta</h2>
            <div class="info-row">
                <div class="info-item">
                    <label>Paciente</label>
                    <div>${paciente.nome || 'N/A'}</div>
                </div>
                <div class="info-item">
                    <label>Data</label>
                    <div>${dataConsulta} às ${horaConsulta}</div>
                </div>
            </div>
            <div class="info-box">
                <label style="font-weight: bold; color: #68a797;">Local</label>
                <div>${consulta.local || 'N/A'}</div>
            </div>
        </div>

        ${anotacoes ? `
            <div class="section">
                <h2>Anotações</h2>
                <div class="anotacoes">
                    <p>${anotacoes}</p>
                </div>
            </div>
        ` : ''}

        <div class="footer">
            <p>Relatório gerado em ${new Date().toLocaleDateString('pt-BR')}</p>
            <p>Sistema NutriPlanner - Todos os direitos reservados</p>
        </div>
    </div>
</body>
</html>
        `;
    }

    calcularIdade(dataNascimento) {
        if (!dataNascimento) return null;
        const hoje = new Date();
        const nascimento = new Date(dataNascimento);
        let idade = hoje.getFullYear() - nascimento.getFullYear();
        const mesAtual = hoje.getMonth();
        const mesNascimento = nascimento.getMonth();

        if (mesAtual < mesNascimento || (mesAtual === mesNascimento && hoje.getDate() < nascimento.getDate())) {
            idade--;
        }

        return idade;
    }
}
