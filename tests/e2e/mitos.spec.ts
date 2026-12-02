import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { parse } from 'yaml';

// Los textos salen del YAML: así la prueba no se rompe cada vez que se pule la redacción.
const leer = (id: string) => {
  const m = parse(readFileSync(join(process.cwd(), 'src/content/mitos', `${id}.yaml`), 'utf8'));
  return { ...m, mito: m.mito.trim(), dato: m.dato.trim() };
};

test('la portada de los mitos pone cada mito entre comillas, con su dato debajo', async ({ page }) => {
  const mito = leer('memoria-prodigiosa');
  await page.goto('/mitos/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mitos sobre el autismo');
  const fila = page.locator('.mito').filter({ hasText: mito.mito });
  await expect(fila.getByRole('link')).toHaveText(`«${mito.mito}»`);
  await expect(fila.getByRole('link')).toHaveAttribute('href', '/mitos/memoria-prodigiosa/');
  await expect(fila.locator('.dato')).toHaveText(mito.dato);
});

test('los mitos salen agrupados por tema con índice y en orden dentro de cada grupo', async ({ page }) => {
  const ids = readdirSync(join(process.cwd(), 'src/content/mitos')).map((f) => f.replace(/\.yaml$/, ''));
  const mitos = ids.map(leer).sort((a, b) => a.orden - b.orden);
  await page.goto('/mitos/');

  const indice = page.getByRole('navigation', { name: 'En esta página' });
  await expect(indice.getByRole('link')).toHaveText([
    'Sobre las niñas',
    'Sobre las causas',
    'Sobre lo que hacen y sienten',
    'Sobre el diagnóstico y el futuro',
  ]);

  await expect(page.locator('.mitos-pagina section h2')).toHaveText([
    'Sobre las niñas',
    'Sobre las causas',
    'Sobre lo que hacen y sienten',
    'Sobre el diagnóstico y el futuro',
  ]);

  const temas = ['ninas', 'causas', 'hacen-sienten', 'diagnostico-futuro'] as const;
  for (const tema of temas) {
    const esperados = mitos.filter((m) => m.tema === tema).map((m) => `«${m.mito}»`);
    await expect(page.locator(`section[aria-labelledby="tema-${tema}"] .mito a`)).toHaveText(esperados);
  }
});

test('la tarjeta del mito se puede pulsar entera y abre la ficha', async ({ page }) => {
  await page.goto('/mitos/');
  const dato = page.locator('.mito').filter({ has: page.locator('a[href="/mitos/si-es-lista/"]') }).locator('.dato');
  await dato.scrollIntoViewIfNeeded();
  const box = (await dato.boundingBox())!;
  // Pulsamos en las coordenadas del dato para comprobar que a::after cubre toda la tarjeta.
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await expect(page).toHaveURL(/\/mitos\/si-es-lista\/$/);
});

test('la página de un mito tiene migas, etiqueta en variantes, enlaces externos marcados y dato debajo', async ({ page }) => {
  const mito = leer('memoria-prodigiosa');
  await page.goto('/mitos/memoria-prodigiosa/');
  const migas = page.getByRole('navigation', { name: 'Migas de pan' });
  const enlaceSeccion = migas.getByRole('link', { name: 'Mitos', exact: true });
  await expect(enlaceSeccion).toHaveAttribute('href', '/mitos/');

  await expect(page.locator('.se-suele-oir')).toHaveText('Se suele oír');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(`«${mito.mito}»`);
  await expect(page.locator('.variantes-titulo')).toHaveText('También se oye:');
  await expect(page.locator('header .dato')).toHaveText(mito.dato);
  // El dato es la descripción: lo que se ve debajo del título al compartir el enlace.
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', mito.dato);
  for (const apartado of ['Por qué no es así', 'Qué podéis hacer', 'Fuentes']) {
    await expect(page.getByRole('heading', { level: 2, name: apartado })).toBeVisible();
  }

  await page.setViewportSize({ width: 390, height: 844 });
  expect((await enlaceSeccion.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(44);

  await page.goto('/mitos/ninas-calladas/');
  const enlaceExterno = page.locator('section[aria-labelledby="por-que"] a[href^="https://"]').first();
  await expect(enlaceExterno).toContainText('↗');
  await expect(enlaceExterno).toContainText('(web externa)');
});

test('una ficha del glosario enlaza a los mitos que hablan de ella', async ({ page }) => {
  const mito = leer('ninas-calladas');
  expect(mito.relacionados).toContain('masking');
  await page.goto('/glosario/masking/');
  const apartado = page.locator('section[aria-labelledby="mitos"]');
  await expect(apartado.getByRole('heading', { name: 'Mitos sobre esto' })).toBeVisible();
  await expect(apartado.getByRole('link', { name: `«${mito.mito}»` })).toHaveAttribute('href', '/mitos/ninas-calladas/');
});

test('el menú lleva a los mitos', async ({ page }) => {
  await page.goto('/');
  const menu = page.getByRole('navigation', { name: 'Principal' });
  await menu.getByRole('link', { name: 'Mitos', exact: true }).click();
  await expect(page).toHaveURL(/\/mitos\/$/);
  await expect(menu.getByRole('link', { name: 'Mitos', exact: true })).toHaveAttribute('aria-current', 'page');
});
