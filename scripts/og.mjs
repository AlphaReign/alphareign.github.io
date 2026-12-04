// Saves the social preview picture. Needs Chrome and playwright-core (npx -y -p playwright-core node scripts/og.mjs)
// while `npm run preview` (or dev) serves the site:  node scripts/og.mjs http://localhost:4321
import { chromium } from 'playwright-core'

const base = process.argv[2] ?? 'http://localhost:4321'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.goto(`${base}/og/`, { waitUntil: 'networkidle' })
await page.screenshot({ path: new URL('../public/assets/img/og.png', import.meta.url).pathname })
await browser.close()
console.log('saved public/assets/img/og.png')
