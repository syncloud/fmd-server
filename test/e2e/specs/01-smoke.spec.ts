import { test, expect } from '../fixtures'
import { shoot } from '../helpers/screenshot'
import { backToFmd, openTokenPage } from '../helpers/fmdui'

test('fmd login screen links to the registration token behind syncloud login', async ({ page }) => {
  await test.step('fmd login screen', async () => {
    await page.goto('/')
    await expect(page).toHaveTitle(/FMD Server/i)
    await expect(page.locator('input[type="password"]')).toBeVisible()
    await shoot(page, 'fmd-login')
  })

  await test.step('token page', async () => {
    const token = await openTokenPage(page)
    expect(token).toMatch(/^[0-9a-f]{32}$/)
    await shoot(page, 'token-page')
  })

  await test.step('back to fmd', async () => {
    await backToFmd(page)
    await shoot(page, 'fmd-login-from-token-page')
  })
})

test('serves the api the fmd app talks to', async ({ request }) => {
  const response = await request.get('/api/v1/version', { maxRedirects: 0 })
  expect(response.status()).toBe(200)
  expect((await response.text()).trim()).not.toBe('')
})
