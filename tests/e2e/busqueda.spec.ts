import { expect, test } from '@playwright/test';

// La primera búsqueda descarga el índice y puede tardar más de 2 segundos: se espera al resultado.
const ESPERA = { timeout: 15_000 };

test('el nombre en español («crisis») encuentra la ficha en inglés', async ({ page }) => {
  await page.goto('/buscar/');
  await page.locator('pagefind-input input').fill('crisis');
  await expect(page.locator('pagefind-results a[href*="/glosario/meltdown/"]').first()).toBeVisible(ESPERA);
});

test('otro nombre en inglés también encuentra la ficha', async ({ page }) => {
  await page.goto('/buscar/');
  await page.locator('pagefind-input input').fill('camouflaging');
  await expect(page.locator('pagefind-results a[href*="/glosario/masking/"]').first()).toBeVisible(ESPERA);
});

test('sin resultados, lo dice en el tono de la web y ofrece el glosario debajo', async ({ page }) => {
  await page.goto('/buscar/');
  await expect(page.locator('.entradilla')).toHaveText(
    'Podéis buscar en el glosario, «En casa y en el cole», el diagnóstico, los mitos, los programas y «A quién acudir».',
  );
  const respaldo = page.locator('[data-respaldo]');
  await expect(respaldo).toHaveText('¿No encontráis lo que buscáis? Tenéis todos los términos en el glosario.');
  await expect(respaldo.getByRole('link', { name: 'el glosario' })).toHaveAttribute('href', '/glosario/');

  await page.locator('pagefind-input input').fill('zxqv');
  // El resumen visible. Pagefind repite el texto un momento en una región para lectores de pantalla,
  // así que getByText a veces encuentra dos elementos.
  await expect(page.locator('.pf-summary')).toContainText('No hemos encontrado nada para «zxqv». Probad con otra palabra.', ESPERA);
  await expect(page.locator('.pf-summary')).not.toContainText('o mirad el glosario');
});

test('«cribado» encuentra la sección del diagnóstico', async ({ page }) => {
  await page.goto('/buscar/');
  await page.locator('pagefind-input input').fill('cribado');
  await expect(page.locator('pagefind-results a[href*="/diagnostico/"]').first()).toBeVisible(ESPERA);
});

test('como lo diría una familia («come muy pocas cosas»), encuentra la página de la comida', async ({ page }) => {
  await page.goto('/buscar/');
  await page.locator('pagefind-input input').fill('come muy pocas cosas');
  await expect(page.locator('pagefind-results a[href*="/casa-y-cole/come-muy-pocas-cosas/"]').first()).toBeVisible(ESPERA);
});

test('los ejemplos de búsqueda son 6, no son interruptores y todos devuelven resultados con controles ≥ 44 px', async ({ page }) => {
  await page.goto('/buscar/');
  const entrada = page.locator('pagefind-input input');
  expect((await entrada.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(44);

  const botones = page.locator('[data-ejemplo]');
  const total = await botones.count();
  expect(total).toBe(6);
  for (let i = 0; i < total; i++) {
    await expect(botones.nth(i)).not.toHaveAttribute('aria-pressed');
    await botones.nth(i).click();
    await expect(page.locator('pagefind-results a').first()).toBeVisible(ESPERA);
  }

  const limpiar = page.locator('.pf-input-clear');
  await expect(limpiar).toBeVisible();
  expect((await limpiar.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(44);
});
