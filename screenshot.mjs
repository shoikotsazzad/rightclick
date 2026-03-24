import puppeteer from 'puppeteer'

const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-web-security'] })
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
await page.goto('http://localhost:5173', { waitUntil: 'networkidle0', timeout: 20000 })

// Force all elements visible and disable animations
await page.addStyleTag({ content: `
  * { animation: none !important; transition: none !important; }
  [style*="opacity: 0"] { opacity: 1 !important; }
  [style*="transform: translateY(20px)"], [style*="translateY(20"] { transform: none !important; }
` })

// Scroll fully to trigger all whileInView
const totalH = await page.evaluate(() => document.body.scrollHeight)
for (let y = 0; y <= totalH + 900; y += 200) {
  await page.evaluate(s => window.scrollTo(0, s), y)
  await new Promise(r => setTimeout(r, 30))
}
await page.evaluate(() => window.scrollTo(0, 0))
await new Promise(r => setTimeout(r, 1000))

const finalH = await page.evaluate(() => document.body.scrollHeight)
console.log('Total page height:', finalH)

// Full page at 50% scale to fit
await page.screenshot({ path: '/tmp/rc_fullpage.png', fullPage: true })

// Individual 900px-tall viewport slices
for (let i = 0; i * 850 < finalH; i++) {
  await page.evaluate(y => window.scrollTo(0, y), i * 850)
  await new Promise(r => setTimeout(r, 100))
  await page.screenshot({ path: `/tmp/rc_slice_${i}.png`, clip: { x: 0, y: i * 850, width: 1440, height: 900 } })
}

await browser.close()
console.log('Slices done, total height:', finalH)
