import { PuppeteerAdapter } from '#useCases/@adapters/PuppeteerAdapter.js';

export class GerarPDFTreinoUseCase {
    constructor(pdfAdapter = new PuppeteerAdapter()) {
        this.pdfAdapter = pdfAdapter;
    }

    async execute(treino, paciente) {
        const html = this.gerarHTML(treino, paciente);
        const pdf = await this.pdfAdapter.gerarPDF(html);

        return {
            sucesso: true,
            pdf,
            nome: `treino_${paciente.nome.replace(/\s+/g, '_')}_${treino._id}.pdf`
        };
    }

    formatarNomeExercicio(exercicio) {
        const nome = exercicio.idExercicio && exercicio.idExercicio.nome
            ? exercicio.idExercicio.nome
            : null;
        if (!nome) return 'Exercicio nao cadastrado';
        return nome;
    }

    gerarHTML(treino, paciente) {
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
}
