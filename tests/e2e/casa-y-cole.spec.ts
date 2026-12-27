import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { parse } from 'yaml';

// Los textos salen del YAML: así la prueba no se rompe cada vez que se pule la redacción.
const comida = parse(readFileSync(join(process.cwd(), 'src/content/casa-y-cole/come-muy-pocas-cosas.yaml'), 'utf8'));
const RUTA = '/casa-y-cole/come-muy-pocas-cosas/';

test('la portada de la sección lista cada página con su resumen, y la tarjeta se pulsa entera', async ({ page }) => {
  await page.goto('/casa-y-cole/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('En casa y en el cole');
  const tarjeta = page.locator('.preocupacion').filter({ hasText: comida.titulo });
  await expect(tarjeta.getByRole('link')).toHaveText(comida.titulo);
  const resumen = tarjeta.locator('p');
  await expect(resumen).toHaveText(comida.resumen);

  // Pulsamos en las coordenadas del resumen para comprobar que a::after cubre toda la tarjeta.
  await resumen.scrollIntoViewIfNeeded();
  const box = (await resumen.boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await expect(page).toHaveURL(new RegExp(`${RUTA}$`));
});

test('cada página tiene los apartados de la sección, en orden, y el índice los enlaza', async ({ page }) => {
  await page.goto(RUTA);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(comida.titulo);
  await expect(page.locator('header .otro-nombre')).toHaveText(`También lo llaman ${comida.otro_nombre}.`);
  await expect(page.locator('header .resumen')).toHaveText(comida.resumen);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', comida.resumen);

  const apartados = [
    'Qué puede haber detrás',
    '¿Se le pasará?',
    'En niñas',
    'Qué podéis hacer',
    'Cuándo consultar',
    `Si os hablan de ${comida.si_os_hablan_de.nombre}`,
    'Qué se ha probado',
    'Términos relacionados',
    'Fuentes',
  ];
  await expect(page.locator('article h2')).toHaveText(apartados);
  const indice = page.getByRole('navigation', { name: 'En esta página' });
  await expect(indice.getByRole('link')).toHaveText(apartados);
  for (const enlace of await indice.getByRole('link').all()) {
    await expect(page.locator((await enlace.getAttribute('href'))!)).toHaveCount(1);
  }
});

test('las ideas y los motivos para consultar salen todos, y los enlaces no se ven en Markdown', async ({ page }) => {
  await page.goto(RUTA);
  const ideas = page.locator('section[aria-labelledby="que-hacer"] li');
  await expect(ideas).toHaveText(comida.que_hacer.ideas.map((i: { idea: string; texto: string }) => `${i.idea} ${i.texto}`));
  await expect(page.locator('section[aria-labelledby="cuando-consultar"] li')).toHaveText(comida.consultar.motivos);
  await expect(page.locator('ol.fuentes li')).toHaveCount(comida.fuentes.length);
  await expect(page.locator('article')).not.toContainText('](/');
  await expect(
    page.locator('section[aria-labelledby="que-hay-detras"]').getByRole('link', { name: 'la ficha de la interocepción' }),
  ).toHaveAttribute('href', '/glosario/interocepcion/');
});

test('cada ficha del glosario que la página nombra la enlaza de vuelta', async ({ page }) => {
  for (const id of comida.relacionados) {
    await page.goto(`/glosario/${id}/`);
    const apartado = page.locator('section[aria-labelledby="casa-y-cole"]');
    await expect(apartado.getByRole('heading', { name: 'En casa y en el cole' })).toBeVisible();
    await expect(apartado.getByRole('link', { name: comida.titulo })).toHaveAttribute('href', RUTA);
  }
  await page.goto('/glosario/masking/');
  await expect(page.locator('section[aria-labelledby="casa-y-cole"]')).toHaveCount(0);
});
