// Generate PDF from HTML using Playwright
import { chromium } from 'playwright';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function generatePDF() {
	const browser = await chromium.launch();
	const page = await browser.newPage();

	// Load the HTML file
	const htmlPath = path.join(__dirname, 'prompt-pack.html');
	await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle' });

	// Generate PDF
	const outputPath = path.join(
		__dirname,
		'..',
		'static',
		'downloads',
		'50-prompt-templates.pdf'
	);

	await page.pdf({
		path: outputPath,
		format: 'Letter',
		printBackground: true,
		margin: {
			top: '0.75in',
			right: '0.75in',
			bottom: '0.75in',
			left: '0.75in'
		}
	});

	console.log(`✅ PDF generated successfully: ${outputPath}`);

	await browser.close();
}

generatePDF().catch((error) => {
	console.error('❌ Error generating PDF:', error);
	process.exit(1);
});
