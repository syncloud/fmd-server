import { test, expect } from '../fixtures'
import { shoot } from '../helpers/screenshot'
import { signInToFmd } from '../helpers/fmdui'
import { loadAccount } from '../helpers/account'

test('the phone paired before the refresh is still there', async ({ page }) => {
  const account = loadAccount()

  await page.goto('/')
  await signInToFmd(page, account.username, account.password)

  await expect(page.getByText(`${account.battery}%`)).toBeVisible({ timeout: 90_000 })
  await expect(page.locator('.leaflet-container')).toBeVisible()
  await shoot(page, 'located-after-upgrade')
})
