export class IPDFAdapter {
    async gerarPDF(html, options = {}) {
        throw new Error('Método gerarPDF() deve ser implementado');
    }

    async fecharBrowser() {
        throw new Error('Método fecharBrowser() deve ser implementado');
    }
}
