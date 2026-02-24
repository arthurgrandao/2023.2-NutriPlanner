import { PuppeteerAdapter } from '#useCases/@adapters/PuppeteerAdapter.js';

export class GerarPDFDietaUseCase {
    constructor(pdfAdapter = new PuppeteerAdapter()) {
        this.pdfAdapter = pdfAdapter;
    }

    async execute(dieta, paciente) {
        const html = this.gerarHTML(dieta, paciente);
        const pdf = await this.pdfAdapter.gerarPDF(html);

        return {
            sucesso: true,
            pdf,
            nome: `dieta_${paciente.nome.replace(/\s+/g, '_')}_${dieta._id}.pdf`
        };
    }

    gerarHTML(dieta, paciente) {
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
                <div class="card-label">Consumo de Agua</div>
                <div class="card-valor">${dieta.consumoAgua || 0} ml</div>
            </div>
            <div class="card-consumo">
                <div class="card-label">Consumo de Chas</div>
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
}
