// Captura os dois sites reais e salva em src/assets/projects/.
// Uso (uma vez):  npm i --no-save playwright && npx playwright install chromium && npm run capturar
import { chromium, devices } from 'playwright'

const sites = { pitstop: 'https://pitstop-gilt.vercel.app', recitransfer: 'https://recitransfer.vercel.app' }
const telas = {
  desktop: { viewport: { width: 1280, height: 800 } },
  mobile: { ...devices['iPhone 13'], viewport: { width: 390, height: 844 }, defaultBrowserType: undefined },
}

const browser = await chromium.launch()
for (const [slug, url] of Object.entries(sites)) {
  for (const [tela, opts] of Object.entries(telas)) {
    const page = await browser.newPage(opts)
    await page.goto(url, { waitUntil: 'load', timeout: 60000 })
    await page.waitForTimeout(3000)
    await page.screenshot({ path: `src/assets/projects/${slug}-${tela}.jpg`, type: 'jpeg', quality: 85 })
    console.log('ok', slug, tela)
    await page.close()
  }
}
await browser.close()
