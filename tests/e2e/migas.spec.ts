import { expect, test } from '@playwright/test';

test('la miga tiene tres pasos, separadores ocultos y último paso sin enlace con aria-current="page"', async ({ page }) => {
  await page.goto('/glosario/meltdown/');
  await expect(page.locator('.volver')).toHaveCount(0);

  const migas = page.getByRole('navigation', { name: 'Migas de pan' });
  await expect(migas).toHaveAttribute('data-pagefind-ignore', '');

  const pasos = migas.locator('ol > li');
  await expect(pasos).toHaveCount(3);
  await expect(pasos.nth(0).getByRole('link', { name: 'Inicio', exact: true })).toHaveAttribute('href', '/');
  await expect(pasos.nth(1).getByRole('link', { name: 'Glosario', exact: true })).toHaveAttribute('href', '/glosario/');

  const separadores = migas.locator('.separador');
  await expect(separadores).toHaveCount(2);
  for (const sep of await separadores.all()) {
    await expect(sep).toHaveAttribute('aria-hidden', 'true');
  }

  const ultimo = pasos.nth(2);
  await expect(ultimo.getByRole('link')).toHaveCount(0);
  const actual = ultimo.locator('[aria-current="page"]');
  await expect(actual).toHaveText('Meltdown');
  await expect(actual).toHaveAttribute('lang', 'en');

  // Si el título está en español, el último paso no lleva lang="en".
  await page.goto('/glosario/alexitimia/');
  const actualEs = page.getByRole('navigation', { name: 'Migas de pan' }).locator('[aria-current="page"]');
  await expect(actualEs).toHaveText('Alexitimia');
  await expect(actualEs).not.toHaveAttribute('lang', 'en');
});

test('el JSON-LD de cada tipo de ficha tiene BreadcrumbList con tres elementos absolutos', async ({ page }) => {
  const casos = [
    {
      ruta: '/glosario/meltdown/',
      nombres: ['Inicio', 'Glosario', 'Meltdown'],
      urls: ['https://ahoraloveo.es/', 'https://ahoraloveo.es/glosario/', 'https://ahoraloveo.es/glosario/meltdown/'],
    },
    {
      ruta: '/programas/unstuck-and-on-target/',
      nombres: ['Inicio', 'Programas', 'Unstuck and On Target'],
      urls: [
        'https://ahoraloveo.es/',
        'https://ahoraloveo.es/programas/',
        'https://ahoraloveo.es/programas/unstuck-and-on-target/',
      ],
    },
    {
      ruta: '/mitos/memoria-prodigiosa/',
      nombres: ['Inicio', 'Mitos', '«Las personas autistas tienen una memoria prodigiosa»'],
      urls: [
        'https://ahoraloveo.es/',
        'https://ahoraloveo.es/mitos/',
        'https://ahoraloveo.es/mitos/memoria-prodigiosa/',
      ],
    },
    {
      ruta: '/casa-y-cole/come-muy-pocas-cosas/',
      nombres: ['Inicio', 'En casa y en el cole', 'Come muy pocas cosas'],
      urls: [
        'https://ahoraloveo.es/',
        'https://ahoraloveo.es/casa-y-cole/',
        'https://ahoraloveo.es/casa-y-cole/come-muy-pocas-cosas/',
      ],
    },
    {
      ruta: '/diagnostico/m-chat-r-f/',
      nombres: ['Inicio', 'Diagnóstico', 'M-CHAT-R/F'],
      urls: [
        'https://ahoraloveo.es/',
        'https://ahoraloveo.es/diagnostico/',
        'https://ahoraloveo.es/diagnostico/m-chat-r-f/',
      ],
    },
  ];

  for (const caso of casos) {
    await page.goto(caso.ruta);
    const jsonText = await page.locator('head script[type="application/ld+json"]').textContent();
    expect(jsonText).toBeTruthy();
    const datos = JSON.parse(jsonText!);
    expect(datos['@context']).toBe('https://schema.org');
    expect(datos['@type']).toBe('BreadcrumbList');
    expect(datos.itemListElement).toHaveLength(3);
    expect(datos.itemListElement.map((e: { position: number }) => e.position)).toEqual([1, 2, 3]);
    expect(datos.itemListElement.map((e: { name: string }) => e.name)).toEqual(caso.nombres);
    expect(datos.itemListElement.map((e: { item: string }) => e.item)).toEqual(caso.urls);
  }
});

test('las páginas de primer nivel no muestran migas de pan', async ({ page }) => {
  for (const ruta of ['/', '/glosario/', '/programas/', '/mitos/', '/casa-y-cole/', '/diagnostico/']) {
    await page.goto(ruta);
    await expect(page.getByRole('navigation', { name: 'Migas de pan' })).toHaveCount(0);
  }
});

test('las migas con título largo no desbordan la pantalla a 320 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const ruta of ['/programas/tcc-regulacion-emocional/', '/mitos/memoria-prodigiosa/']) {
    await page.goto(ruta);
    const ancho = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(ancho).toBeLessThanOrEqual(320);
  }
});
