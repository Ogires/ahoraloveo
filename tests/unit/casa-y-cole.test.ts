import { describe, expect, it } from 'vitest';
import { ordenarPreocupaciones, preocupacionesDe } from '../../src/lib/casa-y-cole';

const preocupacion = (id: string, orden: number, relacionados: string[] = []) => ({
  id,
  data: { orden, relacionados: relacionados.map((r) => ({ collection: 'glosario', id: r })) },
});

describe('«En casa y en el cole»', () => {
  it('se ordenan por su campo «orden» y paran la compilación si dos lo comparten', () => {
    expect(ordenarPreocupaciones([preocupacion('b', 2), preocupacion('a', 1)]).map((p) => p.id)).toEqual(['a', 'b']);
    expect(() => ordenarPreocupaciones([preocupacion('a', 1), preocupacion('b', 1)])).toThrow('«a» y «b»');
  });

  it('una ficha del glosario recibe las páginas que la nombran en «relacionados», en orden', () => {
    const paginas = [preocupacion('sueno', 2, ['interocepcion']), preocupacion('comida', 1, ['interocepcion', 'comorbilidad'])];
    expect(preocupacionesDe('interocepcion', paginas).map((p) => p.id)).toEqual(['comida', 'sueno']);
    expect(preocupacionesDe('masking', paginas)).toEqual([]);
  });
});
