import puppeteer from 'puppeteer';
import { IPDFAdapter } from './IPDFAdapter.js';

export class PuppeteerAdapter extends IPDFAdapter {
    constructor() {
        super();
        this.browser = null;
    }

    async inicializarBrowser() {
        if (!this.browser) {
            this.browser = await puppeteer.launch({
                headless: true,
                args: ['--no-sandbox', '--disable-setuid-sandbox']
            });
        }
        return this.browser;
    }

    async gerarPDF(html, options = {}) {
        const browser = await this.inicializarBrowser();
        const page = await browser.newPage();

        await page.setContent(html);

        const pdf = await page.pdf({
            format: 'A4',
            printBackground: true,
            ...options
        });

        await page.close();

        return pdf;
    }

    async fecharBrowser() {
        if (this.browser) {
            await this.browser.close();
            this.browser = null;
        }
    }
}
