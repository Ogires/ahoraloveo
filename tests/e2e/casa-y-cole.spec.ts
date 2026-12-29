import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { parse } from 'yaml';

// Los textos salen del YAML: así la prueba no se rompe cada vez que se pule la redacción.
const leer = (id: string) => parse(readFileSync(join(process.cwd(), `src/content/casa-y-cole/${id}.yaml`), 'utf8'));
const comida = leer('come-muy-pocas-cosas');
const RUTA = '/casa-y-cole/come-muy-pocas-cosas/';
const acoso = leer('se-meten-con-ella');
const RUTA_ACOSO = '/casa-y-cole/se-meten-con-ella/';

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

// La primera página usa los apartados de siempre; la segunda, también los opcionales.
const PAGINAS = [
  {
    ruta: RUTA,
    datos: comida,
    apartados: [
      'Qué puede haber detrás',
      '¿Se le pasará?',
      'En niñas',
      'Qué podéis hacer',
      'Cuándo consultar',
      `Si os hablan de ${comida.si_os_hablan_de.nombre}`,
      'Qué se ha probado',
      'Términos relacionados',
      'Fuentes',
    ],
  },
  {
    ruta: RUTA_ACOSO,
    datos: acoso,
    apartados: [
      'Lo primero',
      'Qué puede haber detrás',
      'En qué podéis notarlo',
      '¿Parará solo?',
      'En niñas',
      'Qué podéis hacer',
      'Qué podéis pedir al colegio',
      'Si el colegio no actúa',
      'Cuándo consultar',
      'Qué se ha probado',
      'Términos relacionados',
      'Fuentes',
    ],
  },
];

for (const { ruta, datos, apartados } of PAGINAS) {
  test(`${ruta} tiene los apartados de la sección, en orden, y el índice los enlaza`, async ({ page }) => {
    await page.goto(ruta);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(datos.titulo);
    await expect(page.locator('header .otro-nombre')).toHaveText(`También lo llaman ${datos.otro_nombre}.`);
    await expect(page.locator('header .resumen')).toHaveText(datos.resumen);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', datos.resumen);

    await expect(page.locator('article h2')).toHaveText(apartados);
    const indice = page.getByRole('navigation', { name: 'En esta página' });
    await expect(indice.getByRole('link')).toHaveText(apartados);
    for (const enlace of await indice.getByRole('link').all()) {
      await expect(page.locator((await enlace.getAttribute('href'))!)).toHaveCount(1);
    }
  });
}

test('lo urgente va lo primero y antes que los motivos para pediatría, y «Lo primero» lleva hasta allí', async ({ page }) => {
  await page.goto(RUTA_ACOSO);
  await expect(page.locator('section[aria-labelledby="lo-primero"] .paso strong').first()).toHaveText('Si es urgente,');
  await page.locator('section[aria-labelledby="lo-primero"]').getByRole('link', { name: 'Cuándo consultar' }).click();
  await expect(page).toHaveURL(/#cuando-consultar$/);

  const consultar = page.locator('section[aria-labelledby="cuando-consultar"]');
  const comienzos = consultar.locator('.paso strong');
  await expect(comienzos).toHaveText([
    ...acoso.consultar.urgente.map((u: { idea: string }) => u.idea),
    acoso.consultar.para_ella.idea,
  ]);
  const y = async (l: typeof consultar) => (await l.boundingBox())!.y;
  expect(await y(comienzos.nth(acoso.consultar.urgente.length - 1))).toBeLessThan(await y(consultar.locator('li').first()));
  await expect(consultar.locator('li')).toHaveText(acoso.consultar.motivos);
});

test('los teléfonos se llaman con un toque, y el chat se abre desde los dos sitios que lo nombran', async ({ page }) => {
  const crudo = readFileSync(join(process.cwd(), 'src/content/casa-y-cole/se-meten-con-ella.yaml'), 'utf8');
  const telefonos = [...crudo.matchAll(/\]\((tel:\d+)\)/g)].map((m) => m[1]);
  expect(telefonos).toContain('tel:024');
  await page.goto(RUTA_ACOSO);
  const enlaces = page.locator('article a[href^="tel:"]');
  expect(await enlaces.evaluateAll((as) => as.map((l) => l.getAttribute('href')))).toEqual(telefonos);
  for (const apartado of ['si-no-actua', 'cuando-consultar']) {
    const chat = page.locator(`section[aria-labelledby="${apartado}"]`).getByRole('link', { name: /chat de la Fundación ANAR/ });
    await expect(chat).toHaveAttribute('href', 'https://chatanar.es/');
  }
});

test('las señales y lo que se pide al colegio salen todo, sin enlaces en Markdown a la vista', async ({ page }) => {
  await page.goto(RUTA_ACOSO);
  await expect(page.locator('section[aria-labelledby="notarlo"] li')).toHaveText(acoso.notarlo.senales);
  await expect(page.locator('section[aria-labelledby="pedir-al-colegio"] li')).toHaveCount(
    acoso.pedir_al_colegio.peticiones.length,
  );
  await expect(page.locator('ol.fuentes li')).toHaveCount(acoso.fuentes.length);
  await expect(page.locator('article')).not.toContainText('](/');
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
  await page.goto('/glosario/ecolalia/');
  await expect(page.locator('section[aria-labelledby="casa-y-cole"]')).toHaveCount(0);
});
