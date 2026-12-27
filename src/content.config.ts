import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import {
  crearEsquemaAcudir,
  crearEsquemaApartado,
  crearEsquemaEscenario,
  crearEsquemaHerramienta,
  crearEsquemaMito,
  crearEsquemaPaso,
  crearEsquemaPreocupacion,
  crearEsquemaPrograma,
  crearEsquemaTermino,
  esquemaEntidad,
  esquemaFuente,
  esquemaOrganizacion,
} from './lib/esquemas';

const fuentes = defineCollection({
  // .yml también: con solo **/*.yaml, una ficha guardada como .yml desaparecía sin aviso.
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/fuentes' }),
  schema: esquemaFuente,
});

const glosario = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/glosario' }),
  schema: ({ image }) =>
    crearEsquemaTermino({ fuentes: reference('fuentes'), glosario: reference('glosario'), imagen: image() }),
});

const entidades = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/entidades' }),
  schema: esquemaEntidad,
});

const herramientas = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/herramientas' }),
  schema: crearEsquemaHerramienta({ fuentes: reference('fuentes'), glosario: reference('glosario') }),
});

const proceso = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/proceso' }),
  schema: crearEsquemaPaso({ fuentes: reference('fuentes'), herramientas: reference('herramientas') }),
});

const mitos = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/mitos' }),
  schema: crearEsquemaMito({ fuentes: reference('fuentes'), glosario: reference('glosario') }),
});

// Apartados sueltos de una página, con sus fuentes y su fecha: «Los criterios» de /diagnostico/.
const apartados = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/apartados' }),
  schema: crearEsquemaApartado({ fuentes: reference('fuentes') }),
});

// Las escenas de elegir («¿Crisis o rabieta?»): van en la ficha de sus términos y entre las tarjetas de /escenas/.
const escenarios = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/escenarios' }),
  schema: crearEsquemaEscenario({ fuentes: reference('fuentes'), glosario: reference('glosario') }),
});

// Los programas estudiados: una página cada uno en /programas/ y una línea en su ficha del glosario.
const programas = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/programas' }),
  schema: crearEsquemaPrograma({ fuentes: reference('fuentes'), glosario: reference('glosario') }),
});

// Lo que preocupa a las familias en el día a día: una página cada una en /casa-y-cole/.
const casaYCole = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/casa-y-cole' }),
  schema: crearEsquemaPreocupacion({ fuentes: reference('fuentes'), glosario: reference('glosario') }),
});

const organizaciones = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/organizaciones' }),
  schema: esquemaOrganizacion,
});

const acudir = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/acudir' }),
  schema: crearEsquemaAcudir({ fuentes: reference('fuentes') }),
});

export const collections = {
  fuentes,
  glosario,
  entidades,
  herramientas,
  proceso,
  mitos,
  apartados,
  escenarios,
  programas,
  'casa-y-cole': casaYCole,
  organizaciones,
  acudir,
};
