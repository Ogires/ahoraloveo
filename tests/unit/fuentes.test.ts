import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';

const FUENTES = join(process.cwd(), 'src/content/fuentes');
const LETRAS_ESPANOL = /[ñ¿¡áíóú]/i;

describe('fuentes en otros idiomas', () => {
  it('si una fuente no está en español, su título va en su idioma (sin letras propias del español)', () => {
    const archivos = readdirSync(FUENTES).filter((f) => /\.ya?ml$/.test(f));
    const noEspanolas = archivos
      .map((f) => ({ archivo: f, datos: parse(readFileSync(join(FUENTES, f), 'utf8')) as { idioma: string; titulo: string } }))
      .filter((f) => f.datos.idioma !== 'es');

    expect(noEspanolas.length).toBeGreaterThan(0);
    const conLetrasEspanol = noEspanolas
      .filter((f) => LETRAS_ESPANOL.test(f.datos.titulo))
      .map((f) => `${f.archivo}: ${f.datos.titulo}`);

    expect(conLetrasEspanol).toEqual([]);
  });
});
