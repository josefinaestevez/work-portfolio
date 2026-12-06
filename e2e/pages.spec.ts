import { expect, test } from '@playwright/test'
import { collectErrors, expectNoAxeViolations } from './fixtures'

const pages = [
  { path: './', heading: /Josefina\s*Estevez/ },
  { path: './about/', heading: /About me/ },
  { path: './projects/', heading: /projects/i },
  { path: './skills/', heading: /Technologies|Skills/i },
  { path: './feedback/', heading: /Feedback/ },
  { path: './contact/', heading: /Get in touch/ },
]

for (const { path, heading } of pages) {
  test(`${path} renders without errors or axe violations`, async ({ page }) => {
    const errors = collectErrors(page)

    const response = await page.goto(path, { waitUntil: 'networkidle' })

    expect(response?.status()).toBe(200)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
    await expectNoAxeViolations(page)
    expect(errors).toEqual([])
  })
}

test('an unknown URL shows the not found page', async ({ page }) => {
  const uncaught: string[] = []
  page.on('pageerror', (error) => uncaught.push(error.message))

  // Console errors aren't checked here: the browser logs the 404 itself.
  const response = await page.goto('./no-such-page/', {
    waitUntil: 'networkidle',
  })

  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Page not found'
  )
  await expect(page).toHaveTitle(/^Page not found \|/)
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex'
  )
  await expectNoAxeViolations(page)
  expect(uncaught).toEqual([])
})
