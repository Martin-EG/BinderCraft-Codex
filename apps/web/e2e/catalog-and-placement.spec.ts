import { expect, test } from '@playwright/test';

test('searches Charizard and places the result in the binder', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Nombre de la carta').fill('Charizard');
  await page.getByRole('button', { name: 'Buscar' }).click();

  await expect(page.getByRole('button', { name: /Charizard/ }).first()).toBeVisible();
  await page.getByRole('button', { name: /Charizard/ }).first().click();
  await page.getByRole('button', { name: 'Bolsillo 1' }).click();

  await expect(page.getByRole('button', { name: 'Bolsillo 1, ocupado' })).toBeVisible();
});
