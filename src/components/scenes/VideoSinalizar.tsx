/**
 * Vídeo do cartão c6-sinalizar ("Sinalizar o local"), Mundo 6, lote 2 de 24/11/2026.
 * Começar a sinalizar onde ainda não se vê o sinistro; os dois sentidos; o trecho todo com o desvio;
 * trânsito andando e sem curiosos parados; triângulo e o que houver por perto; luz à noite;
 * quem sinaliza (roupa colorida, na lateral, de frente, agitando um pano, nunca logo depois de uma curva);
 * CTB art. 46; o exemplo da Cris antes da curva. Tempos em content/videos/sinalizar.json.
 */
import type { ReactNode } from 'react';
import { Rz, T, box, camLook, chain, tfObj, type Obj, type V2 } from './engine';
import { bush, car, person, type Look } from './models';
import { cone } from './Mundo4';
import { carroBatido, curvaChao, matoCurva, pontoCurva } from './Mundo6';
import { caminho, desvio, escuro, farolPar, fazerVideo, freia, luz, rastro, tag, triangulo, VOCE, type Quadro } from './videoBase';
import { TINTA, chip, item, nao, quadro, surge, visto } from './infracoesUI';
import { alerta } from './defensivaUI';
import { ACENA, AZ, BATIDO, LARANJA, MOCA, RAPAZ, VERDE, VERM, XB, YB, anda, cabeca, local } from './socorroUI';
import tempos from '../../content/videos/sinalizar.json';

/* ---- peças ---- */

/** triângulo virado para quem vem do norte (sentido contrário) */
const trianguloSul = (x: number, y: number): Obj => tfObj(triangulo(0, 0), chain(T(x, y), Rz(Math.PI)));

/** cavalete de obra: duas pernas e a tábua listrada */
function cavalete(x: number, y: number): Obj {
  return {
    parts: [
      box(x - 0.7, y - 0.05, 0, x - 0.62, y + 0.05, 0.9, '#6b5a44'),
      box(x + 0.62, y - 0.05, 0, x + 0.7, y + 0.05, 0.9, '#6b5a44'),
      box(x - 0.8, y - 0.04, 0.68, x - 0.27, y + 0.04, 0.92, '#ef6a1d'),
      box(x - 0.27, y - 0.04, 0.68, x + 0.27, y + 0.04, 0.92, '#f4f1e6'),
      box(x + 0.27, y - 0.04, 0.68, x + 0.8, y + 0.04, 0.92, '#ef6a1d'),
    ],
    shadow: true,
  };
}

/** lata (balde de tinta vazio) no chão */
const lata = (x: number, y: number): Obj => ({ parts: [box(x - 0.18, y - 0.18, 0, x + 0.18, y + 0.18, 0.42, '#9aa3ad'), box(x - 0.19, y - 0.19, 0.36, x + 0.19, y + 0.19, 0.42, '#d93a35')], shadow: true });

/** galhos cortados no chão */
const galhos = (x: number, y: number): Obj[] => [bush(x, y, 0.42, 3), bush(x + 0.5, y - 0.5, 0.36, 4)];

/** quem sinaliza: roupa colorida */
const COLORIDA: Look = { skin: '#c98a5e', hair: '#3a2a20', top: '#ff7a00', bottom: '#2f4f7f', shoes: '#1d2430' };
const CRIS: Look = { ...MOCA, top: '#ff7a00' };

/** pano agitado na mão erguida (pixels), preso à pessoa em (x, y) */
function pano(pr: (p: [number, number, number]) => V2, x: number, y: number, lt: number, cor = '#ffd84a', s = 1.25): ReactNode {
  const [hx, hy] = pr([x + 0.3, y, 2.05 * (s / 1.12)]);
  const w = Math.sin(lt * 9) * 4;
  return <path d={`M${hx},${hy} l${8 + w},-3 l${-1 + w},8 l${-7 - w * 0.5},-1 z`} fill={cor} stroke="#0003" strokeWidth={0.6} />;
}

/* ---- trânsito passando pelo desvio, sem parar ---- */
const PASSA = caminho([[1.75, 50], [1.75, 24], ...desvio(1.75, 24, -1.75, 8), [-1.75, -16], ...desvio(-1.75, -16, 1.75, -24), [1.75, -70]]);
const CORES = ['#e0412f', '#8f98a3', '#f2c21b', '#3d8f5a'];
/** carros andando a ~7 m/s, 16 m um do outro; `t0` dá o ponto de partida */
const transito = (lt: number, t0 = 0, n = 3): Obj[] =>
  Array.from({ length: n }, (_, i) => {
    const p = PASSA.em(40 + (lt + t0) * 7 - i * 16);
    return car({ x: p.x, y: p.y, heading: p.heading, color: CORES[i % 4] });
  });

/** triângulo do início, na faixa fechada, à direita de onde os carros desviam */
const XT = 2.2, YT = 14;
/** cones fechando a faixa da direita, do início da sinalização até o sinistro */
const CONES: Obj[] = [
  ...Array.from({ length: 5 }, (_, i) => cone(3.3 - (i / 4) * 2.9, 16 - i * 3)),
  cone(0.4, 0), cone(0.4, -4), cone(0.4, -8),
];

/* ---- a estrada com a curva (o sinistro fica escondido logo depois dela) ---- */
const [BX, BY] = pontoCurva(0.5, 1.75);
const CURVA_OBJS = (): Obj[] => [...matoCurva(), ...carroBatido(BX, BY, 0.95, '#4f7fc4', 9)];
function curva(x: number, y: number, s: number, objs: Obj[], over?: Quadro['over'], yaw = 8, pitch = 52): Quadro {
  return { cam: camLook(x, y, 0, yaw, pitch, s), ground: curvaChao(), objs: [...CURVA_OBJS(), ...objs], over };
}

function trecho(k: number, lt: number, d: number): Quadro {
  switch (k) {
    // 0. sem sinalização, quem vem atrás pode bater de novo
    case 0: {
      const y = 26 - 32.5 * freia((lt - 0.4) / 4.2);
      const parou = lt > 4.4;
      return local(-8, 12, [...BATIDO(), car({ x: 1.75, y, color: '#e0412f', brake: lt > 1.8 })], (pr) => (
        <>
          {tag(pr, [XB, YB, 1.8], 'Sinistro na pista', surge(lt, 0.3))}
          {chip(80, 156, 'Sem sinalização', VERM, surge(lt, 1.2), 11)}
          {chip(160, 182, 'Risco de nova colisão e de atropelamento', VERM, surge(lt, parou ? 4.6 : 99), 10)}
        </>
      ));
    }
    // 1. comece onde os motoristas ainda não veem o sinistro
    case 1: {
      const [tx, ty] = pontoCurva(-0.38, 1.75);
      return curva(4, -2, 6.6, [triangulo(tx, ty)], (pr) => (
        <>
          {tag(pr, [BX, BY, 2.0], 'Sinistro', surge(lt, 0.2))}
          {tag(pr, [tx, ty, 0.8], 'Ainda não se vê o sinistro', surge(lt, 1.2))}
          {chip(160, 22, 'Comece a sinalizar aqui', VERDE, surge(lt, 1.6), 11)}
        </>
      ));
    }
    // 2. se atrapalha os dois sentidos, sinalize os dois
    case 2:
      return local(-13, 6.2, [
        ...BATIDO(), ...carroBatido(-1.2, -14.6, 2.5, '#f2c21b', 4),
        triangulo(1.75, 0), trianguloSul(-1.75, -26),
      ], (pr) => {
        const [ax, ay] = pr([1.75, 0, 0.6]);
        const [bx, by] = pr([-1.75, -26, 0.6]);
        return (
          <>
            {chip(160, 22, 'Os dois sentidos', AZ, surge(lt, 0.2), 11)}
            {chip(ax + 34, ay + 2, 'Sentido 1', VERDE, surge(lt, 1.0), 9.5)}
            {chip(bx - 34, by - 2, 'Sentido 2', VERDE, surge(lt, 2.0), 9.5)}
          </>
        );
      }, [], 0.6, 6);
    // 3. todo o trecho, do início até o sinistro, mostrando o desvio
    case 3:
      return local(1, 8.4, [...BATIDO(), triangulo(XT, YT), ...CONES], (pr) => (
        <>
          {rastro(pr, PASSA.pts.filter(([, y]) => y < 30 && y > -24), VERDE, surge(lt, 1.8))}
          {chip(160, 22, 'Marque todo o trecho', AZ, surge(lt, 0.2), 11)}
          {tag(pr, [XT, YT, 0.8], 'Início', surge(lt, 0.9))}
          {chip(160, 180, 'Mostre o desvio', VERDE, surge(lt, 2.2), 10)}
        </>
      ), [], 0.8);
    // 4. mantenha o trânsito andando
    case 4:
      return local(1, 8.4, [...BATIDO(), triangulo(XT, YT), ...CONES, ...transito(lt)], () => (
        <>
          {chip(160, 22, 'Mantenha o trânsito andando', VERDE, surge(lt, 0.2), 11)}
          {quadro(8, 132, 196, 58, surge(lt, 1.6), (
            <>
              {item(8, 20, 'Parar de repente: novas batidas', VERM, surge(lt, 1.8), 9)}
              {item(8, 42, 'E o socorro demora mais', VERM, surge(lt, 3.6), 9)}
            </>
          ))}
        </>
      ), [], 0.8);
    // 5. não deixe curiosos pararem na pista
    case 5: {
      const c = transito(lt, 0.5, 3);
      const q = [0, 16, 32].map((k) => PASSA.em(40 + (lt + 0.5) * 7 - k)).find((c) => c.y > -10 && c.y < 18);
      return local(1, 8.4, [...BATIDO(), triangulo(XT, YT), ...CONES, ...c], (pr) => (
        <>
          {chip(160, 180, 'Curiosos não param na pista', VERM, surge(lt, 0.2), 11)}
          {q && tag(pr, [q.x, q.y, 1.6], 'Passa sem parar', surge(lt, 0.8))}
        </>
      ), [], 0.8);
    }
    // 6. o triângulo e o que houver por perto
    case 6:
      return local(2, 15, [
        ...BATIDO(), triangulo(1.75, 7), cavalete(2.0, 2.5), lata(1.2, 4.6), lata(2.6, 4.4), ...galhos(2.2, -1.2),
      ], (pr) => (
        <>
          {chip(160, 22, 'Triângulo e o que houver por perto', AZ, surge(lt, 0.2), 10)}
          {tag(pr, [1.75, 7, 0.8], 'Triângulo', surge(lt, 0.6))}
          {quadro(8, 108, 110, 84, surge(lt, 1.2), (
            <>
              {item(8, 18, 'Galhos', VERDE, surge(lt, 1.4), 9.5)}
              {item(8, 38, 'Cavaletes', VERDE, surge(lt, 2.0), 9.5)}
              {item(8, 58, 'Latas', VERDE, surge(lt, 2.6), 9.5)}
              {item(8, 78, 'Panos', VERDE, surge(lt, 3.2), 9.5)}
            </>
          ))}
        </>
      ), [], 0.6);
    // 7. à noite ou com neblina, use luz
    case 7:
      return local(-3, 11, [...BATIDO(), car({ x: 4.7, y: 0.5, color: VOCE }), triangulo(1.75, 9), person(4.2, 6, COLORIDA, 0, Math.PI, 1.25, { r: [0.9, 1.6] })], (pr) => (
        <>
          {escuro(0.6)}
          {alerta(pr, 4.7, 0.5, lt, 'p')}
          {farolPar(pr, 4.7, 0.5, -1)}
          {luz(pr, [4.45, 6.6, 1.25], 2.0, '#fff6c8', 'lant')}
          {chip(160, 22, 'À noite ou com neblina: luz', LARANJA, surge(lt, 0.2), 11)}
          {quadro(8, 104, 116, 84, surge(lt, 0.8), (
            <>
              {item(8, 20, 'Lanterna', LARANJA, surge(lt, 1.0), 9.5)}
              {item(8, 44, 'Pisca-alerta', LARANJA, surge(lt, 1.8), 9.5)}
              {item(8, 68, 'Faróis', LARANJA, surge(lt, 2.6), 9.5)}
            </>
          ))}
        </>
      ), [], 0.6);
    // 8. quem sinaliza: roupa colorida, na lateral, de frente para os veículos, agitando um pano
    case 8: {
      const y = 30 - 14 * freia(lt / d);
      return local(5, 20, [...BATIDO(), triangulo(1.75, 8), person(4.9, 4, COLORIDA, 0, Math.PI, 1.25, ACENA(lt)), car({ x: 1.75, y, color: '#8f98a3', brake: true })], (pr) => (
        <>
          {pano(pr, 4.9, 4, lt)}
          {tag(pr, cabeca(4.9, 4), 'Roupa colorida', surge(lt, 0.5))}
          {chip(160, 22, 'Na lateral, de frente para os veículos', AZ, surge(lt, 1.6), 10)}
          {chip(160, 180, 'Agitando um pano', LARANJA, surge(lt, 3.6), 10)}
        </>
      ), [], 3.2);
    }
    // 9. nunca logo depois de uma curva
    case 9: {
      const [px, py] = pontoCurva(0.3, 5.2);
      return curva(5, -6, 9.6, [person(px, py, COLORIDA, 0, Math.PI * 0.6, 1.25, ACENA(lt))], (pr) => {
        const [sx, sy] = pr([px, py, 1.2]);
        return (
          <>
            {nao(sx, sy, 20, surge(lt, 0.5))}
            {chip(160, 22, 'Nunca logo depois de uma curva', VERM, surge(lt, 0.2), 11)}
          </>
        );
      });
    }
    // 10. CTB art. 46: veículo parado na via numa emergência, sinalização imediata
    case 10: {
      const chegou = lt > 4.6;
      return local(-4, 12, [
        car({ x: 1.75, y: -8, color: '#4f7fc4' }),
        anda(lt, RAPAZ, 3.0, -8.6, 2.6, -2.6, 1.0, 4.6, 1.25),
        ...(chegou ? [triangulo(1.75, -1.2)] : []),
      ], (pr) => (
        <>
          {alerta(pr, 1.75, -8, lt, 'q')}
          {chip(160, 22, 'Código de Trânsito, art. 46', TINTA, surge(lt, 0.2), 10)}
          {tag(pr, [1.75, -8, 1.8], 'Parado na via', surge(lt, 0.8))}
          {chip(160, 180, 'Sinalização imediata', VERDE, surge(lt, 4.8), 11)}
          {chegou && visto(250, 150, surge(lt, 5.0), 9)}
        </>
      ), [], 2.4);
    }
    // 11. o exemplo: Cris coloca o triângulo antes da curva
    case 11: {
      const [tx, ty] = pontoCurva(-0.38, 1.75);
      const [cx, cy] = pontoCurva(-0.38, 4.0);
      const pos = lt > 4.6;
      const y = 34 - 14 * freia((lt - 2) / (d - 2));
      return curva(3, 0.5, 6.4, [
        person(cx, cy, CRIS, 0, pos ? Math.PI : -Math.PI / 2, 1.25, pos ? ACENA(lt) : undefined),
        ...(pos ? [triangulo(tx, ty)] : []),
        car({ x: 1.75, y, color: '#e0412f', brake: lt > 4 }),
      ], (pr) => (
        <>
          {pos && pano(pr, cx, cy, lt)}
          {tag(pr, cabeca(cx, cy), 'Cris', surge(lt, 0.4))}
          {tag(pr, [BX, BY, 1.0], 'Carros batidos', surge(lt, 1.6))}
          {chip(160, 180, 'Triângulo antes da curva', VERDE, surge(lt, 4.8), 11)}
          {pos && visto(250, 150, surge(lt, 5.4), 9)}
        </>
      ), 10, 48);
    }
    // 12. para guardar
    default:
      return local(-6, 10, [...BATIDO(), triangulo(1.75, 8)], () => (
        <>
          {escuro(0.45)}
          {chip(160, 24, 'Para guardar', TINTA, 1, 11)}
          {chip(160, 100, 'Avise antes que eles vejam o sinistro', VERDE, surge(lt, 0.4), 12)}
        </>
      ));
  }
}

export const { Video, DUR, falaEm } = fazerVideo(tempos, trecho);
