import { PuppeteerAdapter } from '#useCases/@adapters/PuppeteerAdapter.js';

export class GerarRelatorioConsultaUseCase {
    constructor(pdfAdapter = new PuppeteerAdapter()) {
        this.pdfAdapter = pdfAdapter;
    }

    async execute(consulta, paciente, anotacoes = '') {
        const html = this.gerarHTML(consulta, paciente, anotacoes);
        const pdf = await this.pdfAdapter.gerarPDF(html);

        return {
            sucesso: true,
            pdf,
            nome: `consulta_${paciente.nome.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`
        };
    }

    gerarHTML(consulta, paciente, anotacoes) {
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
}
