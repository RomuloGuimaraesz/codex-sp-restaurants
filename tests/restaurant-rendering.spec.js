import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';

const { restaurants } = JSON.parse(
  readFileSync(new URL('../public/data/restaurants.json', import.meta.url), 'utf8'),
);

test('renders restaurant entries from the JSON cache in semantic sections', async ({
  page,
}) => {
  const consoleErrors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });

  await page.goto('/');

  const sections = [
    { headingId: 'three-star-heading', stars: 3 },
    { headingId: 'two-star-heading', stars: 2 },
    { headingId: 'one-star-heading', stars: 1 },
  ];

  for (const { headingId, stars } of sections) {
    const section = page.locator(`section[aria-labelledby="${headingId}"]`);
    const list = section.getByRole('list');
    const expectedNames = restaurants
      .filter((restaurant) => restaurant.stars === stars)
      .map((restaurant) => restaurant.name);

    await expect(list.locator('li article h3')).toHaveText(expectedNames);
  }

  const carousel = page.locator('restaurant-carousel');
  await expect(carousel).toHaveAttribute('aria-roledescription', 'carousel');
  await expect(carousel.locator('ol > li')).toHaveCount(
    restaurants.filter((restaurant) => restaurant.stars === 1).length,
  );
  expect(consoleErrors).toEqual([]);
});

test('carousel controls scroll through one-star restaurants', async ({ page }) => {
  await page.goto('/');

  const track = page.locator('restaurant-carousel ol');
  await page.getByRole('button', { name: 'Show next restaurants' }).click();
  await expect
    .poll(() => track.evaluate((element) => element.scrollLeft))
    .toBeGreaterThan(0);

  await page.getByRole('button', { name: 'Show previous restaurants' }).click();
  await expect
    .poll(() => track.evaluate((element) => element.scrollLeft))
    .toBeLessThan(8);
});
