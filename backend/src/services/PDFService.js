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
                margin: {
                    top: '1cm',
                    right: '1cm',
                    bottom: '1cm',
                    left: '1cm'
                }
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
                margin: {
                    top: '1cm',
                    right: '1cm',
                    bottom: '1cm',
                    left: '1cm'
                }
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
                margin: {
                    top: '1cm',
                    right: '1cm',
                    bottom: '1cm',
                    left: '1cm'
                }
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
        .container { padding: 40px; }
        .section { margin-bottom: 30px; }
        .section h2 { color: #68a797; font-size: 18px; margin-bottom: 15px; border-bottom: 2px solid #68a797; padding-bottom: 10px; }
        .exercicio { background: #f5f5f5; padding: 20px; margin-bottom: 15px; border-left: 4px solid #68a797; border-radius: 4px; }
        .exercicio-nome { font-weight: bold; font-size: 16px; color: #506175; margin-bottom: 10px; }
        .exercicio-detalhes { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; }
        .detalhe { background: white; padding: 10px; border-radius: 4px; }
        .detalhe-label { font-size: 12px; color: #68a797; font-weight: bold; }
        .detalhe-valor { font-size: 16px; color: #506175; margin-top: 5px; }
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
        ${treino.exercicios && treino.exercicios.length > 0 ? `
            <div class="section">
                <h2>Exercícios Prescritos</h2>
                ${treino.exercicios.map(ex => `
                    <div class="exercicio">
                        <div class="exercicio-nome">${ex.nome || 'Exercício'}</div>
                        <div class="exercicio-detalhes">
                            <div class="detalhe">
                                <div class="detalhe-label">Séries</div>
                                <div class="detalhe-valor">${ex.series || '-'}</div>
                            </div>
                            <div class="detalhe">
                                <div class="detalhe-label">Repetições</div>
                                <div class="detalhe-valor">${ex.repeticoes || '-'}</div>
                            </div>
                            <div class="detalhe">
                                <div class="detalhe-label">Descanso</div>
                                <div class="detalhe-valor">${ex.descanso || '-'}</div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        ` : '<p>Nenhum exercício cadastrado</p>'}

        ${treino.observacoes ? `
            <div class="section">
                <h2>Observações</h2>
                <p>${treino.observacoes}</p>
            </div>
        ` : ''}

        <div class="footer">
            <p>Treino válido de: ${dataEmissao}</p>
            <p>Sistema NutriPlanner - Todos os direitos reservados</p>
        </div>
    </div>
</body>
</html>
        `;
    }

    gerarHTMLRelatarioConsulta(consulta, paciente, anotacoes) {
        const dataConsulta = new Date(consulta.dtConsulta).toLocaleDateString('pt-BR');
        const horaConsulta = new Date(consulta.dtConsulta).toLocaleTimeString('pt-BR', { 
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
