import { expect, test } from '@playwright/test';

// Cada apartado de una ficha enlaza la primera vez que nombra una entidad, para que se pueda leer
// suelto. En Masking, AETAPI sale en tres apartados: cada uno tiene su enlace. Que dentro de un
// apartado solo se enlace la primera mención lo prueba tests/unit/enlazar.test.ts.
test('cada apartado enlaza su primera mención de una entidad', async ({ page }) => {
  await page.goto('/glosario/masking/');
  for (const apartado of ['no-confundir', 'en-ninas', 'que-hacer']) {
    await expect(page.locator(`section[aria-labelledby="${apartado}"] a[href="https://aetapi.org/"]`)).toHaveCount(1);
  }
});

test('en a quién acudir, los enlaces externos llevan la pista visual y accesible', async ({ page }) => {
  await page.goto('/a-quien-acudir/');
  const primero = page.locator('.organizacion a').first();
  await expect(primero).toContainText('↗');
  await expect(primero).toContainText('(web externa)');
});

test('en a quién acudir, el índice «En esta página» enlaza con todos los apartados', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/a-quien-acudir/');
  const indice = page.getByRole('navigation', { name: 'En esta página' });
  const enlaces = indice.getByRole('link');
  await expect(enlaces).toHaveCount(6);
  expect((await enlaces.first().boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(44);
  // Se dispone en fila y no heredado en columna de .texto ul.
  const primeroBox = await enlaces.first().boundingBox();
  const segundoBox = await enlaces.nth(1).boundingBox();
  expect(Math.abs((primeroBox?.y ?? 0) - (segundoBox?.y ?? 999))).toBeLessThanOrEqual(2);

  const destinosValidos = await page.evaluate(() =>
    [...document.querySelectorAll('.indice-pagina a')].every((a) => {
      const id = a.getAttribute('href')?.replace(/^#/, '');
      return Boolean(id && document.getElementById(id));
    }),
  );
  expect(destinosValidos).toBe(true);
});
