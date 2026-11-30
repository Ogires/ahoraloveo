import { TEMAS_MITO, type TemaMito } from './esquemas';
import { ordenarPorNumero } from './orden';

type Mito = { id: string; data: { orden: number; relacionados: { id: string }[] } };

export const ordenarMitos = <T extends Mito>(mitos: T[]): T[] => ordenarPorNumero(mitos, 'Los mitos');

// Agrupados por tema en el orden editorial de TEMAS_MITO, conservando el orden numérico dentro de cada grupo.
export function agruparMitos<T extends Mito & { data: { tema: TemaMito } }>(
  mitos: T[],
): { id: TemaMito; nombre: string; mitos: T[] }[] {
  const ordenados = ordenarMitos(mitos);
  return (Object.keys(TEMAS_MITO) as TemaMito[])
    .map((id) => ({
      id,
      nombre: TEMAS_MITO[id],
      mitos: ordenados.filter((m) => m.data.tema === id),
    }))
    .filter((g) => g.mitos.length > 0);
}

// Los mitos que nombran un término en «relacionados», en su orden. Así la ficha muestra
// «Mitos sobre esto» sin tener que poner el enlace inverso a mano.
export const mitosDe = <T extends Mito>(termino: string, mitos: T[]): T[] =>
  ordenarMitos(mitos).filter((m) => m.data.relacionados.some((r) => r.id === termino));
