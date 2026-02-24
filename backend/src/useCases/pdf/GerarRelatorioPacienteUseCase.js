import { PuppeteerAdapter } from '#useCases/@adapters/PuppeteerAdapter.js';

export class GerarRelatorioPacienteUseCase {
    constructor(pdfAdapter = new PuppeteerAdapter()) {
        this.pdfAdapter = pdfAdapter;
    }

    async execute(paciente, medida) {
        const html = this.gerarHTML(paciente, medida);
        const pdf = await this.pdfAdapter.gerarPDF(html);

        return {
            sucesso: true,
            pdf,
            nome: `relatorio_${paciente.nome.replace(/\s+/g, '_')}_${Date.now()}.pdf`
        };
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

    gerarHTML(paciente, medida) {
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
}
