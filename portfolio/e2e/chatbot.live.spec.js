import { test, expect } from '@playwright/test'

// Opt-in smoke test against the REAL backend and model.
// Run with:  npm run test:e2e:live
// Requires:  the dev server on :5173 (npm run dev) which proxies /api → :8000,
//            the FastAPI backend running (.\start-backend.ps1), and GROQ_API_KEY set.
// The "@live" title tag is how the npm scripts include/exclude this spec.
test('@live Nabla shows the lines of the profile that the model chose', async ({ page }) => {
    test.setTimeout(60000)

    await page.goto('http://localhost:5173/')

    const input = page.getByRole('textbox', { name: /Ask me about Daniel|Pregúntame sobre Daniel/i })
    await input.fill("What is Daniel's current role?")

    const [response] = await Promise.all([
        page.waitForResponse((r) => r.url().includes('/api/chat'), { timeout: 45000 }),
        page.getByRole('button', { name: /Send message|Enviar mensaje/i }).click(),
    ])

    expect(response.status()).toBe(200)
    const [intro] = (await response.json()).reply.split('\n')
    await expect(page.getByText(intro)).toContainText('RippleNami', { timeout: 10000 })
})
