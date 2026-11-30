import { expect, test } from '@playwright/test';

// Cada apartado de una ficha enlaza la primera vez que nombra una entidad, para que se pueda leer
// suelto. En Masking, AETAPI sale en tres apartados: cada uno tiene su enlace. Que dentro de un
// apartado solo se enlace la primera mención lo prueba tests/unit/enlazar.test.ts.
test('cada apartado enlaza su primera mención de una entidad con marca externa', async ({ page }) => {
  await page.goto('/glosario/masking/');
  for (const apartado of ['no-confundir', 'en-ninas', 'que-hacer']) {
    const enlace = page.locator(`section[aria-labelledby="${apartado}"] a[href="https://aetapi.org/"]`);
    await expect(enlace).toHaveCount(1);
    await expect(enlace).toContainText('↗');
    await expect(enlace).toContainText('(web externa)');
  }
});

test('en a quién acudir, los enlaces externos llevan la pista visual y accesible', async ({ page }) => {
  await page.goto('/a-quien-acudir/');
  const primero = page.locator('.organizacion a').first();
  await expect(primero).toContainText('↗');
  await expect(primero).toContainText('(web externa)');
});

test('en a quién acudir, el índice incluye las provincias, h3 domina a la tarjeta y las fechas comunes se agrupan', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/a-quien-acudir/');
  const indice = page.getByRole('navigation', { name: 'En esta página' });
  const enlaces = indice.getByRole('link');
  await expect(enlaces).toHaveCount(9);
  await expect(enlaces.nth(2)).toHaveText('Alicante');
  await expect(enlaces.nth(3)).toHaveText('Castellón');
  await expect(enlaces.nth(4)).toHaveText('Valencia');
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

  const tamanos = await page.evaluate(() => ({
    h3: parseFloat(getComputedStyle(document.querySelector('.provincia h3')!).fontSize),
    enlace: parseFloat(getComputedStyle(document.querySelector('.organizacion a')!).fontSize),
  }));
  expect(tamanos.h3).toBeGreaterThan(tamanos.enlace);

  // Cuando todas las entidades del bloque comparten fecha, no se repite en cada tarjeta.
  await expect(page.locator('#asociaciones').locator('..').locator('.organizacion .comprobado')).toHaveCount(0);
  await expect(page.locator('#asociaciones').locator('..').locator('> .comprobado')).toHaveCount(1);
});

test('sobre esta web lleva entradilla, enlace a neurodiversidad, paneles y enlaces externos marcados', async ({ page }) => {
  await page.goto('/sobre/');
  await expect(page.locator('.entradilla')).toHaveText(
    'Para quién es esta web, quién la escribe y cómo elegimos las fuentes de todo lo que os contamos.',
  );
  await expect(page.locator('a[href="/glosario/neurodiversidad/"]')).toHaveText('neurodivergentes');
  await expect(page.locator('dl.panel')).toBeVisible();
  await expect(page.locator('section.panel h2')).toHaveText('Lo que esta web no es');
  await expect(page.locator('.texto')).toContainText('Cada afirmación lleva su fuente, y cada ficha, la fecha en que se revisó.');
  await expect(page.locator('.pie a[href="/sobre/"]')).toHaveAttribute('aria-current', 'page');
  const linkedin = page.locator('a[href*="linkedin.com"]');
  await expect(linkedin).toContainText('↗');
  await expect(linkedin).toContainText('(web externa)');
});

test('aviso legal enlaza a escenas, muestra la revisión y no repite el aviso del pie', async ({ page }) => {
  await page.goto('/aviso-legal/');
  await expect(page.getByRole('heading', { level: 2, name: 'Aviso' })).toHaveCount(0);
  await expect(page.getByRole('link', { name: '«¿Lo habéis visto?»' })).toHaveAttribute('href', '/escenas/');
  await expect(page.locator('.pie a[href="/aviso-legal/"]')).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('.texto')).toContainText('30 de noviembre de 2026');
  const cc = page.locator('.texto a[href*="creativecommons.org"]');
  await expect(cc).toContainText('↗');
  await expect(cc).toContainText('(web externa)');
});

test('la página 404 ofrece los dos botones principales, correo de aviso y pie abajo en escritorio', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/no-existe/');
  const principal = page.locator('.acciones a.boton').first();
  const secundario = page.locator('.acciones a.boton.secundario');
  await expect(principal).toHaveText('Ir a la portada');
  await expect(principal).toHaveAttribute('href', '/');
  await expect(secundario).toHaveText('Abrir el glosario');
  await expect(secundario).toHaveAttribute('href', '/glosario/');
  expect((await principal.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(48);
  expect((await secundario.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(48);
  await expect(page.locator('.aviso-roto')).toHaveText(
    'Si el enlace estaba en esta web, escribidnos a hola@ahoraloveo.es y lo arreglamos.',
  );
  const pieBox = (await page.locator('.pie').boundingBox())!;
  expect(pieBox.y + pieBox.height).toBeGreaterThanOrEqual(795);
});
