/**
 * Vídeo do cartão c6-passos ("Medir a distância com passos"), Mundo 6, lote 2 de 24/11/2026.
 * Quanto maior a velocidade, mais longe; passo longo ≈ 1 m; um passo por km/h (40, 60, 80, 100);
 * o dobro à noite, com chuva, neblina ou fumaça; material que brilha à noite; curva e lombada: recomeçar do zero;
 * o exemplo do Davi (avenida de 60, noite e chuva: 120 passos). Tempos em content/videos/passos.json.
 * Ninguém anda 100 metros na tela: as distâncias longas aparecem em réguas no chão e numa barra de escala.
 */
import type { ReactNode } from 'react';
import { camLook, type Obj, type V2, type V3 } from './engine';
import { car, person, type Look } from './models';
import { carroBatido, curvaChao, matoCurva, pontoCurva } from './Mundo6';
import { chuva, escuro, fazerVideo, farolPar, luz, rastro, tag, triangulo, type Quadro } from './videoBase';
import { TINTA, chip, quadro, surge, visto } from './infracoesUI';
import { velocimetro } from './defensivaUI';
import { AZ, CINZA, LARANJA, MOCO, VERDE, VERM, anda, cabeca, local } from './socorroUI';
import tempos from '../../content/videos/passos.json';

type Pr = (p: V3) => V2;

/* ---- o sinistro lá na frente, para caber a régua de até 100 m ---- */
const XW = 1.9, YW = -66;
const FUNDO = YW + 2.2; // traseira do carro batido: dali se conta
const LONGE = (): Obj[] => carroBatido(XW, YW, 0.35, '#4f7fc4', 4);
const longe = (objs: Obj[], over?: Quadro['over']) => local(-10, 2.2, [...LONGE(), ...objs], over, [], 2.4, 0);

/** régua no chão ao lado da pista: da traseira do sinistro até `m` metros atrás; rótulo à esquerda ou à direita */
function medida(pr: Pr, m: number, x: number, texto: string, cor: string, o: number, dx = 46): ReactNode {
  if (o < 0.01) return null;
  const [ax, ay] = pr([x, FUNDO, 0]);
  const [bx, by] = pr([x, FUNDO + m, 0]);
  return (
    <g opacity={o}>
      <line x1={ax} y1={ay} x2={bx} y2={by} stroke={cor} strokeWidth={3} />
      <line x1={ax - 5} y1={ay} x2={ax + 5} y2={ay} stroke={cor} strokeWidth={3} />
      <line x1={bx - 7} y1={by} x2={bx + 7} y2={by} stroke={cor} strokeWidth={3} />
      {chip(bx + dx, by, texto, cor, 1, 9.5)}
    </g>
  );
}

/** barra de escala (pixels): o carro batido à esquerda e as marcas de distância em metros */
function barra(x: number, y: number, w: number, max: number, marcas: [number, string, string, number][], o = 1): ReactNode {
  if (o < 0.01) return null;
  const px = (m: number) => x + 14 + (m / max) * (w - 22);
  return (
    <g opacity={o}>
      <rect x={x - 4} y={y - 22} width={w + 8} height={36} rx={6} fill="#ffffffee" stroke={TINTA} strokeWidth={1} />
      <rect x={x} y={y - 4} width={10} height={8} rx={2} fill="#4f7fc4" />
      <line x1={px(0)} y1={y} x2={px(max)} y2={y} stroke={TINTA} strokeWidth={1.6} />
      {Array.from({ length: Math.floor(max / 20) + 1 }, (_, i) => (
        <line key={i} x1={px(i * 20)} y1={y - 3} x2={px(i * 20)} y2={y + 3} stroke={TINTA} strokeWidth={1} />
      ))}
      {marcas.map(([m, rot, cor, mo]) =>
        mo > 0.01 ? (
          <g key={rot} opacity={mo}>
            <path d={`M${px(m)},${y - 9} l5,8 l-10,0 z`} fill={VERM} stroke="#fff" strokeWidth={0.8} />
            <text x={px(m)} y={y - 12} textAnchor="middle" fontSize={8.5} fontWeight={900} fill={cor}>{rot}</text>
          </g>
        ) : null,
      )}
      <text x={x + w} y={y + 11} textAnchor="end" fontSize={7} fontWeight={700} fill={CINZA}>metros</text>
    </g>
  );
}

/** contador de passos (pixels) */
function contador(x: number, y: number, n: number, o = 1, cor = AZ): ReactNode {
  if (o < 0.01) return null;
  return chip(x, y, `Passos: ${n}`, cor, o, 11);
}

/** marcas de 1 metro no acostamento, de y0 a y1 */
function metros(pr: Pr, x: number, y0: number, y1: number, o = 1): ReactNode {
  if (o < 0.01) return null;
  const out: ReactNode[] = [];
  for (let y = y0; y >= y1; y--) {
    const [ax, ay] = pr([x - 0.5, y, 0]);
    const [bx, by] = pr([x + 0.5, y, 0]);
    out.push(<line key={y} x1={ax} y1={ay} x2={bx} y2={by} stroke="#fff" strokeWidth={1.4} />);
  }
  return <g opacity={o}>{out}</g>;
}

const DAVI: Look = { ...MOCO, top: '#ff7a00' };

/** quem conta, andando com passos longos pelo acostamento (1 passo ≈ 1 m a ~1,6 m/s) */
const XA = 5.2;
function contando(lt: number, y0: number, a: number, b: number, look: Look = MOCO) {
  const y1 = y0 + (b - a) * 1.6;
  const k = Math.max(0, Math.min(1, (lt - a) / (b - a)));
  return { obj: anda(lt, look, XA, y0, XA, y1, a, b, 1.25), y: y0 + (y1 - y0) * k, n: Math.round((y1 - y0) * k) };
}

/* ---- a curva: o sinistro fica depois dela ---- */
const [CX, CY] = [pontoCurva(1, 1.75)[0] + 7, pontoCurva(1, 1.75)[1]];
const curvaPts = (t0: number, t1: number, d: number): V2[] =>
  Array.from({ length: 13 }, (_, i) => {
    const [x, y] = pontoCurva(t0 + ((t1 - t0) * i) / 12, d);
    return [x, y];
  });

function trecho(k: number, lt: number, d: number): Quadro {
  switch (k) {
    // 0. quanto maior a velocidade, mais longe começa a sinalização
    case 0:
      return longe([], (pr) => (
        <>
          {chip(84, 180, 'Mais velocidade, mais longe', AZ, surge(lt, 0.2), 10)}
          {tag(pr, [XW, YW, 1.8], 'Sinistro', surge(lt, 0.4))}
          {medida(pr, 40, 4.8, 'Via mais lenta', VERDE, surge(lt, 1.2))}
          {medida(pr, 100, 7.0, 'Via mais rápida', LARANJA, surge(lt, 2.6))}
        </>
      ));
    // 1. passo longo ≈ 1 metro
    case 1: {
      const c = contando(lt, 6, 0.8, d - 0.3);
      return local(2.2, 17, [c.obj], (pr) => (
        <>
          {metros(pr, XA - 1.2, 7, -3, surge(lt, 0.2))}
          {chip(160, 22, 'Passo longo', AZ, surge(lt, 0.2), 11)}
          {chip(160, 180, '1 passo longo ≈ 1 metro', VERDE, surge(lt, 1.4), 11)}
        </>
      ), [], 3.6, 14);
    }
    // 2. um passo para cada km/h da velocidade máxima da via
    case 2: {
      const c = contando(lt, 6, 0.6, d - 0.2);
      return local(2.4, 15, [c.obj], (pr) => (
        <>
          {velocimetro(46, 60, 40, surge(lt, 0.3), 26)}
          {chip(160, 22, '1 km/h = 1 passo longo', AZ, surge(lt, 0.2), 11)}
          {tag(pr, cabeca(XA, c.y), `${c.n}`, surge(lt, 0.8))}
          {chip(160, 180, 'Velocidade máxima da via', TINTA, surge(lt, 1.6), 10)}
        </>
      ), [], 3.6, 14);
    }
    // 3. via local de 40: 40 passos; avenida de 60: 60 passos
    case 3: {
      const dois = lt > 3.0;
      return longe([], (pr) => (
        <>
          {velocimetro(40, 140, dois ? 60 : 40, 1, 24)}
          {medida(pr, 40, 4.8, 'Via local: 40 passos', VERDE, surge(lt, 0.6), 96)}
          {medida(pr, 60, 7.0, 'Avenida: 60 passos', AZ, surge(lt, 3.2), 84)}
        </>
      ));
    }
    // 4. fluxo rápido de 80: 80 passos; rodovia de 100: 100 passos
    case 4: {
      const dois = lt > 3.0;
      return longe([], (pr) => (
        <>
          {velocimetro(40, 140, dois ? 100 : 80, 1, 24)}
          {medida(pr, 80, 4.8, 'Fluxo rápido: 80 passos', LARANJA, surge(lt, 0.6), 86)}
          {medida(pr, 100, 7.0, 'Rodovia: 100 passos', VERM, surge(lt, 3.2), 76)}
        </>
      ));
    }
    // 5. à noite, com chuva, neblina ou fumaça: o dobro
    case 5:
      return longe([], (pr) => (
        <>
          {escuro(0.5)}
          {chuva(lt, 0.55)}
          {medida(pr, 40, 4.8, 'Dia: 40', CINZA, 1)}
          {medida(pr, 80, 7.0, 'Noite ou chuva: 80', LARANJA, surge(lt, 1.6))}
          {chip(160, 22, 'Noite, chuva, neblina ou fumaça', LARANJA, surge(lt, 0.2), 10)}
          {barra(60, 186, 250, 120, [[40, '40', CINZA, 1], [80, 'O dobro', LARANJA, surge(lt, 1.6)]])}
        </>
      ));
    // 6. à noite, material que brilha ou acende
    case 6:
      return local(-2, 18, [triangulo(1.75, -2), car({ x: 1.75, y: 9, color: '#8f98a3' }), person(4.4, -3, DAVI, 0, Math.PI, 1.25, { r: [0.9, 1.6] })], (pr) => (
        <>
          {escuro(0.62)}
          {farolPar(pr, 1.75, 9, -1)}
          {luz(pr, [1.75, -2, 0.35], 2.4, '#ff3b30', 'tri')}
          {luz(pr, [4.65, -2.4, 1.25], 2.0, '#fff6c8', 'lant')}
          {chip(160, 22, 'Material que brilha ou acende', LARANJA, surge(lt, 0.2), 11)}
          {tag(pr, [1.75, -2, 0.9], 'Brilha', surge(lt, 0.8))}
          {tag(pr, cabeca(4.4, -3), 'Acende', surge(lt, 1.6))}
        </>
      ), [], 1.8);
    // 7. achou uma curva: pare de contar, vá até o fim da curva e recomece do zero
    case 7: {
      const reta: V2[] = [pontoCurva(0, 4.6).slice(0, 2) as V2, [4.6, 14]];
      return {
        cam: camLook(10, -8, 0, 8, 52, 7.2),
        ground: curvaChao(),
        objs: [...matoCurva(), ...carroBatido(CX, CY, 1.9, '#4f7fc4', 9)],
        over: (pr) => (
          <>
            {rastro(pr, [[CX - 2.8, -16.2], [15, -16.2]], VERDE, surge(lt, 0.4), false)}
            {rastro(pr, curvaPts(1, 0, 4.8), CINZA, surge(lt, 1.2), false)}
            {rastro(pr, reta, VERDE, surge(lt, 3.0))}
            {tag(pr, [CX, CY, 1.8], 'Sinistro', surge(lt, 0.2))}
            {chip(160, 22, 'Na curva, pare de contar', CINZA, surge(lt, 1.2), 11)}
            {tag(pr, [4.6, -6, 0.2], 'Recomece do zero', surge(lt, 3.0))}
            {contador(250, 180, 0, surge(lt, 3.4), VERDE)}
          </>
        ),
      };
    }
    // 8. o mesmo com o sinistro no alto de uma lombada
    case 8:
      return longe([], () => (
        <>
          {escuro(0.4)}
          {quadro(30, 46, 260, 116, surge(lt, 0.2), (
            <>
              <path d="M10,96 L60,96 Q130,20 200,96 L250,96" fill="none" stroke={TINTA} strokeWidth={3} />
              <path d="M10,98 L60,98 Q130,22 200,98 L250,98 L250,112 L10,112 z" fill="#7fae5b" opacity={0.5} />
              <rect x={118} y={50} width={24} height={10} rx={3} fill="#4f7fc4" />
              <path d="M140,60 Q170,72 200,92" fill="none" stroke={CINZA} strokeWidth={3} strokeDasharray="5 4" opacity={surge(lt, 0.8)} />
              <path d="M200,90 L246,90" fill="none" stroke={VERDE} strokeWidth={3} opacity={surge(lt, 1.8)} />
              <text x={130} y={40} textAnchor="middle" fontSize={9.5} fontWeight={900} fill={TINTA}>Sinistro no alto</text>
              <text x={223} y={84} textAnchor="middle" fontSize={9} fontWeight={900} fill={VERDE} opacity={surge(lt, 1.8)}>0</text>
            </>
          ))}
          {chip(160, 22, 'No alto de uma lombada: o mesmo', AZ, surge(lt, 0.2), 10)}
          {chip(160, 180, 'Depois dela, recomece do zero', VERDE, surge(lt, 1.8), 10)}
        </>
      ));
    // 9. o exemplo do Davi: avenida de 60, à noite, com chuva: 120 passos
    case 9: {
      const c = contando(lt, -2, 1.0, d - 0.3, DAVI);
      return local(1.8, 15, [c.obj], (pr) => (
        <>
          {escuro(0.5)}
          {chuva(lt, 0.55)}
          {tag(pr, cabeca(XA, c.y), 'Davi', surge(lt, 0.3))}
          {velocimetro(40, 60, 60, surge(lt, 0.4), 22)}
          {chip(200, 22, 'Avenida de 60, noite e chuva', LARANJA, surge(lt, 0.4), 10)}
          {contador(262, 60, c.n, surge(lt, 1.0))}
          {barra(60, 186, 250, 120, [[60, '60', CINZA, surge(lt, 2.4)], [120, '120', LARANJA, surge(lt, 3.6)]])}
          {visto(296, 150, surge(lt, 4.6), 9)}
        </>
      ), [], 3.6, 14);
    }
    // 10. para guardar
    default:
      return longe([], () => (
        <>
          {escuro(0.45)}
          {chip(160, 24, 'Para guardar', TINTA, 1, 11)}
          {chip(160, 84, 'Velocidade da via = passos', AZ, surge(lt, 0.4), 12)}
          {chip(160, 120, 'Noite ou chuva: o dobro', LARANJA, surge(lt, 2.6), 12)}
        </>
      ));
  }
}

export const { Video, DUR, falaEm } = fazerVideo(tempos, trecho);
