import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const NORMAS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

test('está oculto arriba del todo y aparece al bajar más de 480 px', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect(page.locator('[data-boton-subir]')).toBeHidden();

  await page.goto('/programas/');
  const boton = page.getByRole('button', { name: 'Volver arriba' });
  await expect(boton).toHaveCount(0); // oculto por hidden: fuera del árbol de accesibilidad
  await page.evaluate(() => window.scrollTo(0, 700));
  await expect(boton).toBeVisible();

  const caja = (await boton.boundingBox())!;
  expect(caja.width).toBeGreaterThanOrEqual(44);
  expect(caja.height).toBeGreaterThanOrEqual(44);
  expect(await page.evaluate(() => getComputedStyle(document.querySelector('[data-boton-subir]')!).boxShadow)).toBe('none');
});

test('al pulsarlo con ratón o con Enter vuelve arriba, se oculta y pasa el foco a la cabecera y de ahí al logo', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/programas/');
  const boton = page.getByRole('button', { name: 'Volver arriba' });

  for (const activar of ['clic', 'teclado'] as const) {
    await page.evaluate(() => window.scrollTo(0, 900));
    await expect(boton).toBeVisible();

    if (activar === 'clic') {
      await boton.click();
    } else {
      await boton.focus();
      await page.keyboard.press('Enter');
    }

    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page.locator('[data-boton-subir]')).toBeHidden();
    await expect(page.locator('header.cabecera')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.locator('header.cabecera a.marca')).toBeFocused();
  }
});

test('en móvil (390 px y 320 px) mide al menos 44×44 y no desborda', async ({ page }) => {
  for (const ancho of [390, 320]) {
    await page.setViewportSize({ width: ancho, height: 640 });
    await page.goto('/diagnostico/');
    await page.evaluate(() => window.scrollTo(0, 700));
    const boton = page.getByRole('button', { name: 'Volver arriba' });
    await expect(boton).toBeVisible();

    const caja = (await boton.boundingBox())!;
    expect(caja.width).toBeGreaterThanOrEqual(44);
    expect(caja.height).toBeGreaterThanOrEqual(44);
    expect(caja.x + caja.width).toBeLessThanOrEqual(ancho);

    const scrollAncho = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollAncho).toBeLessThanOrEqual(ancho);
  }
});

for (const esquema of ['light', 'dark'] as const) {
  test(`con el botón visible cumple WCAG 2.2 AA en modo ${esquema}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: esquema });
    await page.goto('/programas/');
    await page.evaluate(() => window.scrollTo(0, 900));
    await expect(page.getByRole('button', { name: 'Volver arriba' })).toBeVisible();

    const { violations } = await new AxeBuilder({ page }).withTags(NORMAS).analyze();
    expect(violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
}

test.describe('sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('el botón no se muestra sobre el texto si no hay JavaScript', async ({ page }) => {
    await page.goto('/programas/');
    await page.evaluate(() => window.scrollTo(0, 900));
    await expect(page.locator('[data-boton-subir]')).toBeHidden();
  });
});
