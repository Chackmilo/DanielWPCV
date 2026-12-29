import { test, expect } from '@playwright/test'

const inputName = /Ask me about Daniel|Pregúntame sobre Daniel/i
const sendName = /Send message|Enviar mensaje/i

test.describe('Nabla chatbot (mocked /api/chat)', () => {
    test('sends a message and renders the assistant reply', async ({ page }) => {
        await page.route('**/api/chat', (route) =>
            route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({ reply: 'Mocked Nabla answer.' }),
            })
        )

        await page.goto('/')
        const input = page.getByRole('textbox', { name: inputName })
        await input.fill('What is Daniel’s role?')
        await page.getByRole('button', { name: sendName }).click()

        await expect(page.getByText('What is Daniel’s role?')).toBeVisible()
        await expect(page.getByText('Mocked Nabla answer.')).toBeVisible()
    })

    test('shows each line of an answer on a line of its own', async ({ page }) => {
        await page.route('**/api/chat', (route) =>
            route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({ reply: 'What the profile says:\n\n**inDrive** · Manager\n• First line.\n• Second line.' }),
            })
        )

        await page.goto('/')
        await page.getByRole('textbox', { name: inputName }).fill('What did Daniel do at inDrive?')
        await page.getByRole('button', { name: sendName }).click()

        const answer = page.getByText('What the profile says:')
        await expect(answer).toBeVisible()
        expect(await answer.innerText()).toBe('What the profile says:\n\ninDrive · Manager\n• First line.\n• Second line.')
        await expect(answer.locator('strong')).toHaveText('inDrive')
    })

    test('shows an answer taller than the window from its question down', async ({ page }) => {
        const lines = Array.from({ length: 28 }, (_, i) => `• Certification ${i + 1}`).join('\n')
        await page.route('**/api/chat', (route) =>
            route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ reply: lines }) })
        )

        await page.goto('/')
        await page.getByRole('textbox', { name: inputName }).fill('List every certification')
        await page.getByRole('button', { name: sendName }).click()

        await expect(page.getByText('Certification 28')).toBeVisible()
        await page.waitForTimeout(1000) // The window scrolls smoothly.
        // Now and then the click leaves the page itself scrolled past the top of the window.
        await page.locator('[aria-live="polite"]').scrollIntoViewIfNeeded()
        await expect(page.getByText('List every certification')).toBeInViewport({ ratio: 1 })
    })

    test('says what it does, and claims no version, check or model that nothing backs', async ({ page }) => {
        await page.goto('/')
        await expect(page.getByText("Online · Quotes Daniel's profile")).toBeVisible()
        await expect(page.getByText(/4\.0 Pro|Verified Bio|DeepSeek \/ OpenAI/)).toHaveCount(0)

        await page.keyboard.press('Control+k')
        await expect(page.getByRole('dialog').getByText("Quotes Daniel's profile")).toBeVisible()
    })

    test('shows the bilingual error bubble when the API fails', async ({ page }) => {
        await page.route('**/api/chat', (route) =>
            route.fulfill({
                status: 500,
                contentType: 'application/json',
                body: JSON.stringify({ detail: 'boom' }),
            })
        )

        await page.goto('/')
        const input = page.getByRole('textbox', { name: inputName })
        await input.fill('trigger an error')
        await page.getByRole('button', { name: sendName }).click()

        // The cause is most often the limit per minute of the free plan: say when to try again, and where to write.
        await expect(
            page.getByText(/(can't answer right now.* minute|No puedo responder ahora.* minuto).*@/)
        ).toBeVisible()
    })
})
