import { expect, Locator, Page } from '@playwright/test'
import { env } from './env'

export async function loginViaAuthelia (page: Page, landing: Locator) {
  await page.waitForURL((url) => url.host.startsWith('auth.'))

  await page.locator('input#username-textfield').fill(env('PLAYWRIGHT_USER'))
  await page.locator('input#password-textfield').fill(env('PLAYWRIGHT_PASSWORD'))
  await page.locator('button#sign-in-button').click()

  const notNow = page.getByRole('button', { name: 'Not now' })
  await expect(notNow.or(landing).first()).toBeVisible({ timeout: 60_000 })
  if (await notNow.isVisible()) {
    await notNow.click()
  }
  await expect(landing).toBeVisible({ timeout: 60_000 })
}
