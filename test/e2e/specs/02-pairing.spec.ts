import { test, expect } from '../fixtures'
import { shoot } from '../helpers/screenshot'
import { backToFmd, openTokenPage, signInToFmd } from '../helpers/fmdui'
import { register, requestAccess, uploadLocation } from '../helpers/fmd'

const devicePassword = 'Str0ngTestPassword1'
const battery = 73

test('pairs a phone with the registration token and shows where it is', async ({ page, request }) => {
  await page.goto('/')
  await expect(page.locator('input[type="password"]')).toBeVisible()

  const token = await openTokenPage(page)
  expect(token).toMatch(/^[0-9a-f]{32}$/)

  const username = 'pw-' + Date.now().toString(36)
  const account = await register(request, token, username, devicePassword)
  const accessToken = await requestAccess(request, account)
  await uploadLocation(request, account, accessToken, {
    lat: 52.3676,
    lon: 4.9041,
    bat: battery,
    date: Date.now(),
    time: new Date().toISOString(),
    provider: 'playwright'
  })

  await backToFmd(page)
  await signInToFmd(page, username, devicePassword)

  await expect(page.getByText(`${battery}%`)).toBeVisible({ timeout: 90_000 })
  await expect(page.locator('.leaflet-container')).toBeVisible()
  await shoot(page, 'fmd-located')
})

test('registration without the token is refused', async ({ request }) => {
  const response = await request.put('/api/v1/device', {
    data: { Salt: 'x', HashedPassword: 'x', PubKey: 'x', PrivKey: 'x', RequestedUsername: 'nope' }
  })
  expect(response.status()).toBe(401)
})
