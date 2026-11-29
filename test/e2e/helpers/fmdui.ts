import { expect, Page } from '@playwright/test'
import { loginViaAuthelia } from './auth'

export async function openTokenPage (page: Page): Promise<string> {
  await page.locator('a[href="/syncloud"]').click()
  const token = page.getByTestId('registration-token').or(page.locator('span.token'))
  await loginViaAuthelia(page, token)
  await expect(page).toHaveURL(/\/syncloud$/)
  return (await token.innerText()).trim()
}

export async function backToFmd (page: Page) {
  await page.getByTestId('open-fmd').or(page.locator('li a[href^="https://fmd-server."]')).click()
  await expect(page.locator('input[autocomplete="username"]')).toBeVisible()
}

export async function signInToFmd (page: Page, username: string, password: string) {
  await page.locator('input[autocomplete="username"]').fill(username)
  await page.locator('input[autocomplete="current-password"]').fill(password)
  await page.locator('button[type="submit"]').click()
}
