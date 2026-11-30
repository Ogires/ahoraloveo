import { expect, test } from '@playwright/test';
import { FAMILIAS } from '../../src/lib/tokens';

test('la portada muestra solo los dos botones principales con buen tamaño táctil', async ({ page }) => {
  await page.goto('/');
  const acciones = page.locator('.acciones');
  const enlaces = acciones.getByRole('link');
  await expect(enlaces).toHaveCount(2);

  const principal = acciones.getByRole('link', { name: 'Abrir el glosario', exact: true });
  const secundario = acciones.getByRole('link', { name: 'Ver escenas del día a día', exact: true });
  await expect(principal).toHaveAttribute('href', '/glosario/');
  await expect(secundario).toHaveAttribute('href', '/escenas/');

  const cajaPrincipal = await principal.boundingBox();
  const cajaSecundario = await secundario.boundingBox();
  expect(cajaPrincipal?.height ?? 0).toBeGreaterThanOrEqual(44);
  expect(cajaSecundario?.height ?? 0).toBeGreaterThanOrEqual(44);
});

test('cada sector de la rueda enlaza a su familia en el glosario sin tapar los enlaces', async ({ page }) => {
  await page.goto('/');
  const rueda = page.locator('.portada-rueda svg');
  await expect(rueda).not.toHaveAttribute('role');
  await expect(rueda).not.toHaveAttribute('aria-label');

  const enlaces = rueda.locator('a');
  await expect(enlaces).toHaveCount(FAMILIAS.length);

  for (const familia of FAMILIAS) {
    const enlace = rueda.getByRole('link', {
      name: `${familia.nombre}: ver sus palabras en el glosario`,
      exact: true,
    });
    await expect(enlace).toHaveAttribute('href', `/glosario/#familia-${familia.id}`);
  }

  await expect(page.locator('.portada-rueda figcaption')).toHaveText(
    'Las seis familias del glosario, cada una con su color. Pulsad una para ver sus palabras.',
  );

  // El emblema de la cabecera sigue siendo decorativo.
  const emblema = page.locator('.marca svg.rueda');
  await expect(emblema).toHaveAttribute('aria-hidden', 'true');
  await expect(emblema.locator('a')).toHaveCount(0);

  await rueda.getByRole('link', { name: 'Sensorial: ver sus palabras en el glosario' }).click();
  await expect(page).toHaveURL(/\/glosario\/#familia-sensorial$/);
  await expect(page.locator('#familia-sensorial')).toBeVisible();
});

test('las etiquetas de la rueda no se salen de su sector a 320 px y no hay desbordamiento horizontal', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/');

  const desbordamiento = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(desbordamiento.scrollWidth).toBeLessThanOrEqual(desbordamiento.clientWidth);

  const etiquetasFuera = await page.evaluate(() => {
    const enlaces = Array.from(document.querySelectorAll('.portada-rueda svg a'));
    return enlaces
      .map((a) => {
        const path = a.querySelector('path');
        const text = a.querySelector('text');
        if (!path || !text) return 'missing';
        const pBox = path.getBBox();
        const tBox = text.getBBox();
        const cabeX = tBox.x >= pBox.x - 1 && tBox.x + tBox.width <= pBox.x + pBox.width + 1;
        const cabeY = tBox.y >= pBox.y - 1 && tBox.y + tBox.height <= pBox.y + pBox.height + 1;
        return cabeX && cabeY ? null : `${text.textContent}: t(${tBox.x.toFixed(1)},${tBox.width.toFixed(1)}) vs p(${pBox.x.toFixed(1)},${pBox.width.toFixed(1)})`;
      })
      .filter(Boolean);
  });
  expect(etiquetasFuera).toEqual([]);
});

test('el recuadro inferior sustituye «Esta web está empezando» por «Qué vais a encontrar aquí»', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Esta web está empezando')).toHaveCount(0);

  const recuadro = page.locator('.panel.resumen');
  await expect(recuadro.getByRole('heading', { level: 2, name: 'Qué vais a encontrar aquí' })).toBeVisible();
  await expect(recuadro.locator('li')).toHaveCount(3);
  await expect(recuadro.locator('p')).toHaveText(
    /^La web es nueva: ya hay \d+ palabras en el glosario y \d+ mitos, y crece poco a poco\. En Sobre esta web contamos quién la hace y cómo\.$/,
  );

  const enlaces = recuadro.getByRole('link');
  await expect(enlaces).toHaveCount(1);
  await expect(enlaces.first()).toHaveText('Sobre esta web');
  await expect(enlaces.first()).toHaveAttribute('href', '/sobre/');
});
