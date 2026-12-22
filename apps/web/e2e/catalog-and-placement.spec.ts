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

test('changes the binder template capacity', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Template').selectOption('compact-4');
  await page.getByRole('button', { name: 'Crear binder' }).click();

  await expect(page.getByRole('button', { name: 'Bolsillo 4' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Bolsillo 5' })).toHaveCount(0);
});

test('shows a readable set name and an explicit missing-image fallback', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Nombre de la carta').fill('Pikachu');
  await page.getByRole('button', { name: 'Buscar' }).click();

  await expect(page.getByText(/Wizards Black Star Promos \(basep\)/).first()).toBeVisible();
  await expect(page.getByLabel('Imagen no disponible').first()).toBeVisible();
});

test('uploads a missing card image and places the card', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Nombre de la carta').fill('Pikachu');
  await page.getByRole('button', { name: 'Buscar' }).click();
  await page.getByRole('button', { name: /Pikachu.*2024sv/ }).click();

  await page.getByLabel('Subir imagen para Pikachu').setInputFiles({
    name: 'pikachu.png',
    mimeType: 'image/png',
    buffer: Buffer.from('not-a-real-png'),
  });
  await expect(page.getByText('Imagen cargada')).toBeVisible();
  await page.getByRole('button', { name: 'Bolsillo 1' }).click();
  await expect(page.getByRole('button', { name: 'Bolsillo 1, ocupado' })).toBeVisible();
});
