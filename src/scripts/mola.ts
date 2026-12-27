import { spring } from "motion";

/** Mola da Motion lida uma vez e guardada em tabela: durante a animação é só consulta. */
export function mola(bounce: number, visualDuration: number) {
  const g = spring({ keyframes: [0, 1], bounce, visualDuration });
  const tab: number[] = [];
  for (let i = 0; i < 480; i++) {
    const q = g.next((i * 1000) / 120);
    tab.push(q.value);
    if (q.done) break;
  }
  tab.push(1);
  const f = (t: number) => {
    if (t <= 0) return 0;
    const i = t * 120, k = Math.floor(i);
    return k + 1 >= tab.length ? 1 : tab[k] + (tab[k + 1] - tab[k]) * (i - k);
  };
  return Object.assign(f, { dura: tab.length / 120 });
}

/** Sorteio fixo de 0 a 1: a mesma semente dá sempre o mesmo valor. */
export const sorte = (n: number) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
