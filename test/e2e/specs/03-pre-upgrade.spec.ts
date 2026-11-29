import { test, expect } from '../fixtures'
import { shoot } from '../helpers/screenshot'
import { backToFmd, openTokenPage, signInToFmd } from '../helpers/fmdui'
import { register, requestAccess, uploadLocation } from '../helpers/fmd'
import { saveAccount } from '../helpers/account'

const password = 'Str0ngUpgradePassword1'
const battery = 42

test('pairs a phone on the released version', async ({ page, request }) => {
  await page.goto('/')
  await expect(page.locator('input[type="password"]')).toBeVisible()

  const token = await openTokenPage(page)

  const username = 'upgrade-' + Date.now().toString(36)
  const account = await register(request, token, username, password)
  const accessToken = await requestAccess(request, account)
  await uploadLocation(request, account, accessToken, {
    lat: 48.8584,
    lon: 2.2945,
    bat: battery,
    date: Date.now(),
    time: new Date().toISOString(),
    provider: 'playwright-pre-upgrade'
  })
  saveAccount({ username, password, battery })

  await backToFmd(page)
  await signInToFmd(page, username, password)

  await expect(page.getByText(`${battery}%`)).toBeVisible({ timeout: 90_000 })
  await shoot(page, 'located-before-upgrade')
})
