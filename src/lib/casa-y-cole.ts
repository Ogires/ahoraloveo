import { ordenarPorNumero } from './orden';

type Preocupacion = { id: string; data: { orden: number; relacionados: { id: string }[] } };

export const ordenarPreocupaciones = <T extends Preocupacion>(preocupaciones: T[]): T[] =>
  ordenarPorNumero(preocupaciones, 'Las páginas de «En casa y en el cole»');

// Las que nombran un término en «relacionados», en su orden. Así la ficha del glosario las enlaza
// sin tener que poner el enlace inverso a mano.
export const preocupacionesDe = <T extends Preocupacion>(termino: string, preocupaciones: T[]): T[] =>
  ordenarPreocupaciones(preocupaciones).filter((p) => p.data.relacionados.some((r) => r.id === termino));
