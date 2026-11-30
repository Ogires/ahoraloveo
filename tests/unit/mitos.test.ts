import { describe, expect, it } from 'vitest';
import { agruparMitos, mitosDe, ordenarMitos } from '../../src/lib/mitos';

const mito = (id: string, orden: number, relacionados: string[] = [], tema: 'ninas' | 'causas' | 'hacen-sienten' | 'diagnostico-futuro' = 'causas') => ({
  id,
  data: { orden, tema, relacionados: relacionados.map((r) => ({ collection: 'glosario', id: r })) },
});

describe('mitos', () => {
  it('se ordenan por su campo «orden» y paran la compilación si dos lo comparten', () => {
    expect(ordenarMitos([mito('b', 2), mito('a', 1)]).map((m) => m.id)).toEqual(['a', 'b']);
    expect(() => ordenarMitos([mito('a', 1), mito('b', 1)])).toThrow('Los mitos «a» y «b»');
  });

  it('agrupa por tema en el orden del diseño manteniendo el orden numérico dentro de cada grupo', () => {
    const grupos = agruparMitos([
      mito('vacunas', 5, [], 'causas'),
      mito('ninas-calladas', 2, [], 'ninas'),
      mito('empatia', 7, [], 'hacen-sienten'),
      mito('cosa-de-chicos', 3, [], 'ninas'),
    ]);
    expect(grupos.map((g) => g.id)).toEqual(['ninas', 'causas', 'hacen-sienten']);
    expect(grupos[0].mitos.map((m) => m.id)).toEqual(['ninas-calladas', 'cosa-de-chicos']);
  });

  it('una ficha del glosario recibe los mitos que la nombran en «relacionados», en orden', () => {
    const mitos = [mito('rabieta', 3, ['meltdown']), mito('calladas', 2, ['masking', 'meltdown']), mito('vacunas', 1)];
    expect(mitosDe('meltdown', mitos).map((m) => m.id)).toEqual(['calladas', 'rabieta']);
    expect(mitosDe('alexitimia', mitos)).toEqual([]);
  });
});
