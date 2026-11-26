/**
 * Peças dos vídeos do lote 4 do Mundo 6 (cuidados, o que não fazer, a lei), 24/11/2026.
 * O carro batido de lado na pista (o mesmo arranjo do vídeo "Falar com a vítima"), a pessoa que se senta
 * no chão (3D, sem saltos) e os detalhes em pixels: a vítima no banco, o braço com o corte, o capacete,
 * a coluna, o torniquete, o copo e o lanche, o remédio embaixo da língua, o balão de fala e as chamas.
 */
import type { ReactNode } from 'react';
import { Rx, Ry, Rz, Sc, T, box, chain, tf, tfObj, type Obj, type Part } from './engine';
import { car, person, type Arms, type Look } from './models';
import { carroBatido } from './Mundo6';
import { lerp, triangulo, VOCE } from './videoBase';
import { TINTA } from './infracoesUI';
import { local } from './socorroUI';
import type { Quadro } from './videoBase';

type P = [number, number];

/* ---------------- o carro batido, de lado na pista ---------------- */
export const XW = 3.6, YW = -12, HW = -1.2;
export const COR_W = '#4f7fc4';
/** ponto do carro (u para a direita, v para trás) no mundo */
export const noCarro = (u: number, v: number): P => [XW + u * Math.cos(HW) - v * Math.sin(HW), YW + u * Math.sin(HW) + v * Math.cos(HW)];
export const carroLado = (porta = 0): Obj[] => [
  tfObj(car({ x: 0, y: 0, color: COR_W, door: porta }), chain(T(XW, YW), Rz(HW), Ry(0.03))),
  carroBatido(XW, YW, HW, COR_W, 7)[1],
];
/** quem ajuda, na janela do motorista, olhando para ela */
export const [XJ, YJ] = noCarro(-1.7, -0.3);
export const FACE_J = Math.atan2(XW - XJ, -(YW - YJ));
/** o seu carro parado atrás, no acostamento, e o triângulo */
export const parado = (): Obj[] => [car({ x: 4.7, y: 1.5, color: VOCE }), triangulo(1.75, 5)];
export function cenaLado(objs: Obj[], over?: Quadro['over'], yc = -9.5, s = 15, x = 2.4): Quadro {
  return local(yc, s, [...parado(), ...objs], over, [], x);
}

/* ---------------- pessoa que se senta no chão (3D) ---------------- */
/**
 * Pessoa que vai do "em pé" (k = 0) ao "sentada no chão com as pernas esticadas" (k = 1), sem saltos:
 * o corpo desce junto com o quadril e as pernas giram para a frente. Usa as peças do `person`
 * (as 4 primeiras são as pernas e os sapatos, trocadas aqui).
 */
export function sentado(x: number, y: number, look: Look, face: number, k: number, s = 1.25, arms?: Arms): Obj {
  const base = person(0, 0, look, 0, 0, 1, arms);
  const hipz = lerp(0.68, 0.17, k);
  const cima = base.parts.slice(4).map((p) => tf(p, T(0, 0, hipz - 0.68)));
  const perna = chain(T(0, 0, hipz), Rx((-k * Math.PI) / 2));
  const pernas: Part[] = [];
  for (const side of [-1, 1]) {
    const lx0 = side < 0 ? -0.15 : 0.03, lx1 = side < 0 ? -0.03 : 0.15;
    pernas.push(tf(box(lx0, -0.065, -0.59, lx1, 0.065, 0, look.bottom), perna));
    pernas.push(tf(box(lx0 - 0.005, -0.13, -0.68, lx1 + 0.005, 0.075, -0.59, look.shoes ?? '#3a3330'), perna));
  }
  return tfObj({ parts: [...pernas, ...cima], shadow: true }, chain(T(x, y), Rz(face), Sc(s)));
}

/* ---------------- desenho em pixels ---------------- */
/** dobra de dois ossos: o cotovelo entre `a` e `b` */
export function ik(a: P, b: P, l1: number, l2: number, lado: number): P {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const n = Math.hypot(dx, dy) || 1;
  const d = Math.min(n, l1 + l2 - 0.01);
  const ux = dx / n, uy = dy / n;
  const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  return [a[0] + ux * x - uy * h * lado, a[1] + uy * x + ux * h * lado];
}
/** membro afinando de `a` (largura wa) até `b` (largura wb) */
export function membro(a: P, b: P, wa: number, wb: number, cor: string): ReactNode {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const n = Math.hypot(dx, dy) || 1;
  const px = -dy / n, py = dx / n;
  const pts = [
    [a[0] + (px * wa) / 2, a[1] + (py * wa) / 2],
    [b[0] + (px * wb) / 2, b[1] + (py * wb) / 2],
    [b[0] - (px * wb) / 2, b[1] - (py * wb) / 2],
    [a[0] - (px * wa) / 2, a[1] - (py * wa) / 2],
  ];
  return (
    <g fill={cor}>
      <circle cx={a[0]} cy={a[1]} r={wa / 2} />
      <circle cx={b[0]} cy={b[1]} r={wb / 2} />
      <polygon points={pts.map((q) => q.join(',')).join(' ')} />
    </g>
  );
}

/* ---------------- tons de pele e roupas dos detalhes ---------------- */
interface Tom {
  pele: string;
  sombra: string;
  linha: string;
}
const VITIMA: Tom = { pele: '#d9a07a', sombra: '#bb825d', linha: '#7a4a32' };
const SENHORA: Tom = { pele: '#e2b08e', sombra: '#c48f6c', linha: '#80523a' };
const EDU_T: Tom = { pele: '#b07a55', sombra: '#93613f', linha: '#5e3a24' };
const GIL_T: Tom = { pele: '#8a5a3c', sombra: '#70472d', linha: '#3f2516' };
const LUVA_T: Tom = { pele: '#5bb0e0', sombra: '#3f8fbd', linha: '#245f86' };
const MANGA_EDU = '#e0a43a', MANGA_EDU_E = '#b9832a';
const MANGA_GIL = '#2fa36b', MANGA_GIL_E = '#23794f';

/** desenha as formas duas vezes: o contorno por baixo e a cor por cima (o contorno fica só na silhueta) */
function sil(formas: ReactNode, cor: string, linha: string, w = 1.6): ReactNode {
  return (
    <>
      <g fill={linha} stroke={linha} strokeWidth={w} strokeLinejoin="round">{formas}</g>
      <g fill={cor}>{formas}</g>
    </>
  );
}

/** moldura do detalhe: fundo arredondado com sombra; (x, y) = centro. O conteúdo usa coordenadas locais (0, 0 = centro) e fica recortado na moldura. */
export function moldura(x: number, y: number, w: number, h: number, fundo: string, o: number, children: ReactNode): ReactNode {
  if (o < 0.01) return null;
  const id = `cu-m${w}x${h}`;
  return (
    <g opacity={o}>
      <rect x={x - w / 2 + 2} y={y - h / 2 + 3} width={w} height={h} rx={12} fill="#0004" />
      <g transform={`translate(${x} ${y})`}>
        <defs>
          <clipPath id={id}>
            <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${id})`}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={fundo} />
          {children}
        </g>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill="none" stroke="#fff" strokeWidth={2} />
      </g>
    </g>
  );
}

/**
 * Mão aberta vista de cima, dedos para cima (−y) e o punho em (0, 9).
 * `espelho` troca o lado do polegar (sem espelho, o polegar fica à esquerda); `luva` desenha o punho da luva.
 */
function mao(x: number, y: number, ang: number, t: Tom, s = 1, { espelho = false, luva = false } = {}): ReactNode {
  const forma = (
    <>
      <path d="M-5.8 8 Q-6.8 1 -6.2 -3.6 Q0 -5.2 6.2 -3.6 Q6.8 1 5.8 8 Z" />
      <rect x={-5.9} y={-11.6} width={2.9} height={9} rx={1.45} />
      <rect x={-2.9} y={-13.3} width={2.9} height={10.5} rx={1.45} />
      <rect x={0.1} y={-12.7} width={2.9} height={10} rx={1.45} />
      <rect x={3.1} y={-10.4} width={2.6} height={7.8} rx={1.3} />
      <rect x={-1.55} y={-8} width={3.1} height={8.4} rx={1.55} transform="translate(-6 3.4) rotate(-40)" />
      <rect x={-4.8} y={5} width={9.6} height={6} rx={2} />
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${espelho ? -s : s} ${s})`}>
      {sil(forma, t.pele, t.linha, 1.4)}
      {/* separação dos dedos e as dobras dos nós */}
      <g fill="none" stroke={t.sombra} strokeWidth={0.7} strokeLinecap="round">
        <path d="M-2.95 -3.4 L-2.95 -8.6 M0.05 -3.4 L0.05 -9.4 M3.05 -3.4 L3.05 -8.4" />
        <path d="M-5.4 -6.6 h2 M-2.4 -7.6 h2 M0.6 -7.2 h2 M3.4 -5.8 h1.8" />
        <path d="M-4.6 2.6 Q-1 4.6 3.4 1.8" />
      </g>
      {luva ? (
        <>
          <rect x={-5.2} y={6.2} width={10.4} height={4.6} rx={1.6} fill={t.sombra} stroke={t.linha} strokeWidth={0.8} />
          <path d="M-3.6 -6 Q-1 -7.4 1.6 -6.2" fill="none" stroke="#ffffff" strokeOpacity={0.45} strokeWidth={0.9} strokeLinecap="round" />
        </>
      ) : (
        <g fill="#ffffff" opacity={0.35}>
          <rect x={-5.2} y={-11} width={1.6} height={1.8} rx={0.7} />
          <rect x={-2.2} y={-12.7} width={1.6} height={1.8} rx={0.7} />
          <rect x={0.8} y={-12.1} width={1.6} height={1.8} rx={0.7} />
          <rect x={3.6} y={-9.8} width={1.5} height={1.7} rx={0.7} />
        </g>
      )}
    </g>
  );
}

/** braço de quem ajuda: manga até perto do punho e a mão na ponta (`punho` = onde a mão começa) */
function bracoAjuda(ombro: P, punho: P, manga: string, mangaE: string, pele: string, linha: string): ReactNode {
  const meio: P = [lerp(ombro[0], punho[0], 0.82), lerp(ombro[1], punho[1], 0.82)];
  return (
    <>
      {membro(ombro, punho, 12.6, 9.6, linha)}
      {membro(ombro, punho, 11, 8, pele)}
      {membro(ombro, meio, 14.6, 12.6, mangaE)}
      {membro(ombro, meio, 13, 11, manga)}
    </>
  );
}

type Olho = 'aberto' | 'fechado' | 'medo';

/** rosto de frente, bem desenhado: orelhas, cabelo com brilho, sobrancelhas, olhos com íris e brilho, nariz e boca */
function rosto(x: number, y: number, s: number, t: Tom, olho: Olho, cabelo = '#3a2a20', longo = false): ReactNode {
  const brilho = '#ffffff';
  const sob = olho === 'medo' ? ['M-8 -5.2 Q-5.6 -5.8 -2.6 -7.4', 'M8 -5.2 Q5.6 -5.8 2.6 -7.4'] : ['M-8.2 -5.6 Q-5.4 -7.2 -2.4 -5.8', 'M8.2 -5.6 Q5.4 -7.2 2.4 -5.8'];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {longo && <path d="M-14.6 -3 Q-16.4 -19.6 0 -20.4 Q16.4 -19.6 14.6 -3 Q15.8 9 13.4 19 Q7 21 0 20.4 Q-7 21 -13.4 19 Q-15.8 9 -14.6 -3 Z" fill={cabelo} stroke="#00000055" strokeWidth={0.8} />}
      {/* pescoço com a sombra do queixo */}
      {sil(<path d="M-5.4 9 L-5.8 19 L5.8 19 L5.4 9 Z" />, t.pele, t.linha, 1.2)}
      <path d="M-5.4 12.6 Q0 16 5.4 12.6 L5.5 14.6 Q0 17.6 -5.5 14.6 Z" fill={t.sombra} />
      {/* orelhas */}
      {sil(
        <>
          <ellipse cx={-12.2} cy={0.6} rx={2.9} ry={4.3} />
          <ellipse cx={12.2} cy={0.6} rx={2.9} ry={4.3} />
        </>,
        t.pele,
        t.linha,
        1.2,
      )}
      <path d="M-12.6 -2 Q-14 0.6 -12.4 3.4 M12.6 -2 Q14 0.6 12.4 3.4" fill="none" stroke={t.sombra} strokeWidth={0.9} strokeLinecap="round" />
      {/* o rosto */}
      {sil(<path d="M-12 -4 Q-12.4 8.6 -7 14.2 Q0 19.2 7 14.2 Q12.4 8.6 12 -4 Q11.4 -17 0 -17 Q-11.4 -17 -12 -4 Z" />, t.pele, t.linha, 1.2)}
      <path d="M-11.4 3 Q-10.6 10.6 -5.6 14 Q-9 9 -9.4 3 Z" fill={t.sombra} opacity={0.5} />
      <ellipse cx={-6.8} cy={5.4} rx={2.8} ry={1.7} fill="#e8786a" opacity={0.28} />
      <ellipse cx={6.8} cy={5.4} rx={2.8} ry={1.7} fill="#e8786a" opacity={0.28} />
      {/* cabelo de cima, com brilho */}
      <path d="M-12.8 -1.6 Q-14.2 -18.6 0 -19 Q14.2 -18.6 12.8 -1.6 Q12 -8.4 8.4 -11 Q2 -7.4 -5.4 -9.8 Q-10 -8.4 -12.8 -1.6 Z" fill={cabelo} stroke="#00000055" strokeWidth={0.8} strokeLinejoin="round" />
      <path d="M-7.4 -15 Q-1.4 -17.6 5 -15.8" fill="none" stroke={brilho} strokeOpacity={0.22} strokeWidth={1.6} strokeLinecap="round" />
      {/* sobrancelhas */}
      <path d={`${sob[0]} ${sob[1]}`} fill="none" stroke={cabelo} strokeWidth={1.3} strokeLinecap="round" />
      {/* olhos */}
      {olho === 'fechado' ? (
        <g fill="none" stroke={t.linha} strokeWidth={1.1} strokeLinecap="round">
          <path d="M-7.8 -1.2 Q-5 0.9 -2.2 -1.2 M7.8 -1.2 Q5 0.9 2.2 -1.2" />
          <path d="M-6.8 -0.2 l-0.6 1.2 M-5 0.3 l0 1.3 M-3.2 -0.2 l0.6 1.2 M6.8 -0.2 l0.6 1.2 M5 0.3 l0 1.3 M3.2 -0.2 l-0.6 1.2" strokeWidth={0.6} />
        </g>
      ) : (
        [-5, 5].map((ex) => (
          <g key={ex}>
            <ellipse cx={ex} cy={-1.4} rx={2.9} ry={olho === 'medo' ? 2.5 : 2.1} fill="#ffffff" stroke={t.linha} strokeWidth={0.6} />
            <circle cx={ex + (ex < 0 ? 0.3 : -0.3)} cy={-1.2} r={olho === 'medo' ? 1.25 : 1.6} fill="#5a3a22" />
            <circle cx={ex + (ex < 0 ? 0.3 : -0.3)} cy={-1.2} r={olho === 'medo' ? 0.65 : 0.8} fill="#141414" />
            <circle cx={ex + (ex < 0 ? 0.9 : 0.3)} cy={-1.9} r={0.5} fill={brilho} />
            <path d={`M${ex - 3} -1.8 Q${ex} ${olho === 'medo' ? -4.6 : -4} ${ex + 3} -1.8`} fill="none" stroke={t.linha} strokeWidth={0.9} strokeLinecap="round" />
          </g>
        ))
      )}
      {/* nariz */}
      <path d="M-0.6 0.4 Q-2.4 5 -1.9 6.1 Q0 7.1 1.9 6.1" fill="none" stroke={t.sombra} strokeWidth={1} strokeLinecap="round" />
      {/* boca */}
      {olho === 'medo' ? (
        <>
          <path d="M-3.2 11.2 Q0 8.6 3.2 11.2 Q0 13.8 -3.2 11.2 Z" fill="#6b2a26" stroke="#8c3b32" strokeWidth={0.6} />
          <path d="M-2 10.2 Q0 9.4 2 10.2" fill="none" stroke="#ffffff" strokeWidth={0.7} />
        </>
      ) : olho === 'fechado' ? (
        <path d="M-2.6 10.8 Q0 11.8 2.6 10.8 Q0 12.6 -2.6 10.8 Z" fill="#7a3530" stroke="#9b4a3c" strokeWidth={0.7} />
      ) : (
        <>
          <path d="M-3.4 10.2 Q0 12 3.4 10.2" fill="none" stroke="#9b4a3c" strokeWidth={1.2} strokeLinecap="round" />
          <path d="M-1.6 12.4 Q0 13 1.6 12.4" fill="none" stroke={t.sombra} strokeWidth={0.8} strokeLinecap="round" />
        </>
      )}
    </g>
  );
}

/**
 * A vítima no banco, vista pela janela aberta (detalhe). `cinto`: 1 = afivelado, 0 = recolhido;
 * `maos`: as duas mãos de quem ajuda entram pela janela e seguram a cabeça pelas orelhas; `manta`: o pano por cima.
 */
export function banco(x: number, y: number, o: number, { cinto = 1, maos = 0, manta = 0, olho = 'aberto' as Olho } = {}): ReactNode {
  const fiv: P = [-27, 30];
  const anc: P = [49, -30];
  const ombro: P = [22, 9];
  const ponta: P = cinto >= 0.5 ? [lerp(ombro[0], fiv[0], (cinto - 0.5) * 2), lerp(ombro[1], fiv[1], (cinto - 0.5) * 2)] : [lerp(anc[0], ombro[0], cinto * 2), lerp(anc[1], ombro[1], cinto * 2)];
  const cintoPath = cinto >= 0.5 ? `M${anc[0]} ${anc[1]} L${ombro[0]} ${ombro[1]} L${ponta[0]} ${ponta[1]}` : `M${anc[0]} ${anc[1]} L${ponta[0]} ${ponta[1]}`;
  const km = Math.min(1, manta * 1.3);
  const my = lerp(-30, 2, km);
  const CAMISA = '#e86aa6', CAMISA_E = '#c4508a';
  // os punhos de quem ajuda: entram por baixo (pela janela) até as orelhas
  const pe: P = [lerp(-34, -29.5, maos), lerp(64, -7, maos)];
  const pd: P = [lerp(34, 29.5, maos), lerp(64, -7, maos)];
  return moldura(x, y, 132, 104, '#2a3039', o, (
    <>
      {/* vidro de trás, coluna do meio e o banco */}
      <rect x={-66} y={-52} width={132} height={22} fill="#88aecd" opacity={0.35} />
      <rect x={43} y={-52} width={14} height={104} fill="#1c2026" />
      <rect x={45} y={-35} width={8} height={10} rx={2} fill="#3a414b" />
      <rect x={-8} y={-30} width={2.4} height={10} fill="#9aa3ad" />
      <rect x={5.6} y={-30} width={2.4} height={10} fill="#9aa3ad" />
      <rect x={-19} y={-50} width={38} height={22} rx={8} fill="#5b6473" stroke="#3a414b" strokeWidth={1.2} />
      <path d="M-40 52 L-37 -6 Q-35 -16 -24 -17 L24 -17 Q35 -16 37 -6 L40 52 Z" fill="#4a5260" stroke="#363c46" strokeWidth={1.2} />
      <path d="M-28 -10 L-29 50 M28 -10 L29 50" stroke="#3d444f" strokeWidth={1} strokeDasharray="2 2" />
      {/* braços e tronco da vítima */}
      {membro([-28, 14], [-34, 52], 13, 12, CAMISA_E)}
      {membro([28, 14], [34, 52], 13, 12, CAMISA_E)}
      {sil(<path d="M-31 52 L-30 20 Q-29 9 -16 6 L-6 5 L6 5 L16 6 Q29 9 30 20 L31 52 Z" />, CAMISA, '#9c3c6c', 1.2)}
      <path d="M-20 18 Q-18 34 -20 52 M20 18 Q18 34 20 52" fill="none" stroke={CAMISA_E} strokeWidth={1.2} />
      {rosto(0, -20, 1.32, VITIMA, olho, '#3a2a20', true)}
      <path d="M-7 5 L0 13 L7 5" fill={VITIMA.pele} stroke="#9c3c6c" strokeWidth={1.1} strokeLinejoin="round" />
      {/* cinto: da coluna ao ombro e do ombro à fivela */}
      <path d={cintoPath} stroke="#1f2328" strokeWidth={7.4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={cintoPath} stroke="#3c434c" strokeWidth={4.4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x={fiv[0] - 6} y={fiv[1] - 4} width={12} height={10} rx={2.4} fill="#16191d" />
      <rect x={fiv[0] - 2} y={fiv[1] - 2.4} width={4} height={2.6} rx={0.8} fill="#d93a35" />
      <rect x={ponta[0] - 4.4} y={ponta[1] - 3.4} width={8.8} height={6.8} rx={1.6} fill="#c9ced6" stroke="#7d858f" strokeWidth={0.8} />
      {/* manta por cima do corpo */}
      {manta > 0.01 && (
        <g opacity={Math.min(1, manta * 2)}>
          {sil(<path d={`M-40 52 L-38 ${my + 10} Q-34 ${my - 2} -16 ${my - 3} Q0 ${my + 4} 16 ${my - 3} Q34 ${my - 2} 38 ${my + 10} L40 52 Z`} />, '#7b5aa6', '#4f3775', 1.3)}
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M-37 ${my + 18 + i * 11} Q0 ${my + 12 + i * 11} 37 ${my + 18 + i * 11}`} stroke="#b99be0" strokeWidth={2.4} fill="none" />
          ))}
          <path d={`M-16 ${my - 3} Q-8 ${my + 8} -2 ${my + 30} M16 ${my - 3} Q10 ${my + 10} 6 ${my + 34}`} stroke="#5e4486" strokeWidth={1.2} fill="none" />
        </g>
      )}
      {/* a porta do carro, embaixo: estamos olhando pela janela aberta */}
      <path d="M-66 38 L66 34 L66 52 L-66 52 Z" fill="#4f7fc4" />
      <path d="M-66 38 L66 34" stroke="#8fb3e6" strokeWidth={2.4} />
      <path d="M-66 41 L66 37" stroke="#2f4f80" strokeWidth={1.4} />
      {/* as mãos de quem ajuda segurando a cabeça pelas orelhas (luvas) */}
      {maos > 0.01 && (
        <>
          {bracoAjuda([-46, 70], pe, MANGA_EDU, MANGA_EDU_E, LUVA_T.pele, LUVA_T.linha)}
          {bracoAjuda([46, 70], pd, MANGA_EDU, MANGA_EDU_E, LUVA_T.pele, LUVA_T.linha)}
          {mao(pe[0] + 1.6, pe[1] - 11, -6, LUVA_T, 1.25, { espelho: true, luva: true })}
          {mao(pd[0] - 1.6, pd[1] - 11, 6, LUVA_T, 1.25, { luva: true })}
        </>
      )}
    </>
  ));
}

/** antebraço com um corte; mãos de luva apertam um pano limpo em cima (detalhe) */
export function braco(x: number, y: number, o: number, { pano = 0, aperta = 0, luvas = true } = {}): ReactNode {
  const sangue = 1 - aperta * 0.85;
  const desce = (1 - pano) * -46 + aperta * 2;
  const t = luvas ? LUVA_T : EDU_T;
  const CAMISA = '#e86aa6', CAMISA_E = '#c4508a';
  return moldura(x, y, 132, 96, '#454d5a', o, (
    <>
      {/* o colo (calça jeans) e o banco */}
      <path d="M-66 -48 L66 -48 L66 -20 Q0 -26 -66 -20 Z" fill="#3a414c" />
      <path d="M-66 -14 Q0 -24 66 -14 L66 48 L-66 48 Z" fill="#33415a" />
      <path d="M-66 30 Q0 22 66 30" stroke="#2a354a" strokeWidth={1.4} fill="none" />
      <path d="M-66 -10 Q0 -19 66 -10" stroke="#d6a64a" strokeWidth={0.8} strokeDasharray="2 2" fill="none" />
      {/* o braço da vítima: manga, antebraço e a mão */}
      {sil(<path d="M-36 2 Q-16 0.4 8 2.6 Q20 3.6 27 4.2 Q29.4 10 27 15.8 Q14 16.8 -4 18 Q-24 19.4 -36 18.4 Z" />, VITIMA.pele, VITIMA.linha, 1.3)}
      <path d="M-34 15.8 Q-4 16.4 25 13.6" stroke={VITIMA.sombra} strokeWidth={2} fill="none" opacity={0.55} />
      {mao(40, 10, 90, VITIMA, 1.45)}
      {sil(<path d="M-66 0 L-34 0.6 Q-31.6 10 -34 20.4 L-66 21 Z" />, CAMISA, '#9c3c6c', 1.3)}
      <path d="M-38 0.6 Q-35.6 10 -38 20.4" stroke={CAMISA_E} strokeWidth={3} fill="none" />
      {/* o corte e o sangue escorrendo */}
      <path d="M-12 9.4 Q-1 6 11 8.8 Q-1 12.4 -12 9.4 Z" fill="#7d1717" stroke="#c84a4a" strokeWidth={1} />
      {sangue > 0.01 && (
        <g opacity={sangue}>
          <path d="M-4 11 q-1.4 8 0.6 12 q2 -4 0.6 -12 Z" fill="#c42828" />
          <path d="M5 10.6 q-1.2 6 0.6 9 q1.8 -3.4 0.6 -9 Z" fill="#c42828" />
          <ellipse cx={-2} cy={27} rx={8} ry={2.6} fill="#9c1d1d" />
          <ellipse cx={8} cy={25} rx={3.6} ry={1.4} fill="#9c1d1d" />
        </g>
      )}
      {/* o pano limpo, trazido pelas mãos */}
      {pano > 0.01 && (
        <g transform={`translate(0 ${desce})`} opacity={Math.min(1, pano * 2)}>
          <rect x={-17} y={-1} width={34} height={20} rx={3} fill="#fbfbf6" stroke="#c9c9bd" strokeWidth={1} />
          {[-11, -4, 3, 10].map((d) => <line key={d} x1={d} y1={0} x2={d} y2={18} stroke="#e4e4da" strokeWidth={0.8} />)}
          {[5, 10, 15].map((d) => <line key={d} x1={-16} y1={d} x2={16} y2={d} stroke="#e4e4da" strokeWidth={0.8} />)}
          {aperta > 0.3 && <ellipse cx={0} cy={9} rx={6 * aperta} ry={3 * aperta} fill="#c42828" opacity={0.35} />}
          {/* as duas mãos, uma sobre a outra, apertando */}
          {bracoAjuda([-30, -70], [-7, -10], MANGA_EDU, MANGA_EDU_E, t.pele, t.linha)}
          {bracoAjuda([34, -70], [9, -12], MANGA_EDU, MANGA_EDU_E, t.pele, t.linha)}
          {mao(-4, 3, 160, t, 1.4, { luva: luvas })}
          {mao(5, 1, 200, t, 1.4, { luva: luvas, espelho: true })}
        </g>
      )}
      {/* sinais de força para baixo */}
      {aperta > 0.05 && (
        <g opacity={aperta} stroke="#ffd84a" strokeWidth={2} strokeLinecap="round" fill="none">
          <path d="M-30 -34 v10 m-4 -4 l4 4 l4 -4" />
          <path d="M30 -34 v10 m-4 -4 l4 4 l4 -4" />
          <path d="M-22 6 q-3 4 0 8 M22 6 q3 4 0 8" />
        </g>
      )}
    </>
  ));
}

/** cabeça do motociclista com capacete; as mãos de quem ajuda puxam o capacete para cima (detalhe) */
export function capacete(x: number, y: number, o: number, puxa = 0): ReactNode {
  const up = puxa * 10;
  const tilt = puxa * 6;
  return moldura(x, y, 120, 100, '#646b75', o, (
    <>
      {/* o asfalto */}
      <path d="M-60 -50 L-40 -50 L-60 -10 Z" fill="#6e7680" />
      <rect x={-8} y={-50} width={4} height={14} fill="#e8c74a" opacity={0.7} transform="rotate(20)" />
      {/* a jaqueta, os ombros e a gola */}
      {sil(<path d="M-50 52 Q-48 26 -22 20 L22 20 Q48 26 50 52 Z" />, '#2e333b', '#15181c', 1.4)}
      <path d="M-14 20 L-10 34 L0 28 L10 34 L14 20" fill="#3d444e" stroke="#15181c" strokeWidth={1} strokeLinejoin="round" />
      <path d="M0 28 L0 52" stroke="#8d96a1" strokeWidth={1.4} />
      <g transform={`rotate(${tilt} 0 18)`}>
        {/* o pescoço esticando */}
        {sil(<rect x={-7} y={8 - up} width={14} height={14 + up} rx={3} />, VITIMA.pele, VITIMA.linha, 1.2)}
        {puxa > 0.3 && <path d={`M-9 ${16 - up / 2} l3 -3 l2 3 l3 -3 l2 3 l3 -3 l2 3`} stroke="#e03a35" strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.min(1, (puxa - 0.3) * 3)} />}
        {/* o capacete fechado, com a viseira e o rosto por trás */}
        <g transform={`translate(0 ${-up})`}>
          {sil(<path d="M-25 8 Q-29 -32 0 -34 Q29 -32 25 8 Q23 17 13 18 L-13 18 Q-23 17 -25 8 Z" />, '#e05a5a', '#8e2c2c', 1.5)}
          <path d="M14 -28 Q25 -18 23 6 Q22 14 13 17 Q20 4 17 -14 Z" fill="#b8403f" />
          <path d="M-18 -26 Q-10 -31 -2 -31" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={3} fill="none" strokeLinecap="round" />
          <path d="M-18 -12 Q0 -18 18 -12 L16 3 Q0 7 -16 3 Z" fill="#2a3a4a" stroke="#141c24" strokeWidth={1.2} />
          {[-6.5, 6.5].map((ex) => (
            <g key={ex} opacity={0.85}>
              <ellipse cx={ex} cy={-5} rx={3} ry={2.4} fill="#e8ecef" />
              <circle cx={ex} cy={-4.8} r={1.4} fill="#141414" />
            </g>
          ))}
          <path d="M-9 -9.6 Q-6.6 -11 -4 -10 M9 -9.6 Q6.6 -11 4 -10" stroke="#a8b4c0" strokeWidth={1} fill="none" />
          <path d="M-14 -11 L4 -14" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={2} strokeLinecap="round" />
          {[-5, 0, 5].map((d) => <rect key={d} x={d - 1.2} y={9} width={2.4} height={5} rx={1} fill="#8e2c2c" />)}
        </g>
      </g>
      {/* as mãos de quem puxa (vindo de cima, por trás da cabeça), nos lados do capacete */}
      {bracoAjuda([-44, -66], [-27, -22 - up], MANGA_GIL, MANGA_GIL_E, GIL_T.pele, GIL_T.linha)}
      {bracoAjuda([44, -66], [27, -22 - up], MANGA_GIL, MANGA_GIL_E, GIL_T.pele, GIL_T.linha)}
      {mao(-26.5, -10 - up, 178, GIL_T, 1.25)}
      {mao(26.5, -10 - up, 182, GIL_T, 1.25, { espelho: true })}
      {puxa > 0.05 && (
        <g opacity={Math.min(1, puxa * 3)} stroke="#ffd84a" strokeWidth={2.2} strokeLinecap="round" fill="none">
          <path d="M-40 4 v-14 m-4 4 l4 -4 l4 4" />
          <path d="M40 4 v-14 m-4 4 l4 -4 l4 4" />
        </g>
      )}
    </>
  ));
}

/** a coluna de perfil (desenho de corpo): cabeça, pescoço e tronco em proporção real; vértebras, discos e a medula; `dobra` inclina o pescoço (detalhe) */
export function coluna(x: number, y: number, o: number, dobra = 0, alerta = 0): ReactNode {
  const PELE_C = '#efcdb3', PELE_CE = '#e2b898', LINHA_C = '#a8754f';
  const OSSO = '#f8f3e6', OSSO_L = '#9a8f78', DISCO = '#8fc1e3', MEDULA = '#f2c21b';
  // o pescoço dobra para a frente em volta da base do pescoço (C7)
  const ang = dobra * 26;
  const piv: P = [-5.2, -12.4];
  const rad = (ang * Math.PI) / 180;
  const rot = ([px, py]: P): P => {
    const dx = px - piv[0], dy = py - piv[1];
    return [piv[0] + dx * Math.cos(rad) - dy * Math.sin(rad), piv[1] + dx * Math.sin(rad) + dy * Math.cos(rad)];
  };
  const bez = (a: P, b: P, c: P, n: number): P[] =>
    Array.from({ length: n }, (_, i) => {
      const t = i / (n - 1), u = 1 - t;
      return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]] as P;
    });
  // as três curvas naturais: cervical (7 vértebras), torácica (12) e lombar (5)
  const cerv = bez([0.6, -27], [2.6, -19.6], [-0.6, -12.6], 7).map(rot);
  const tor = bez([-1.4, -9.6], [-9.6, 10], [-3, 35], 12);
  const lom = bez([-2.6, 39.4], [1.4, 49], [-2.2, 61], 5);
  const cs = [...cerv, ...tor, ...lom];
  const vs = cs.map((c, i) => {
    const a = cs[Math.max(0, i - 1)], b = cs[Math.min(cs.length - 1, i + 1)];
    const deg = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI - 90;
    const w = i < 7 ? 6.2 : i < 19 ? 7 + (i - 7) * 0.14 : 9.4;
    const h = i < 7 ? 1.9 : i < 19 ? 2.8 + (i - 7) * 0.05 : 4;
    const r = (deg * Math.PI) / 180;
    const off = -w / 2 - 1.5;
    const medula: P = [c[0] + off * Math.cos(r), c[1] + off * Math.sin(r)];
    return { c, deg, w, h, medula };
  });
  const tronco: P = rot([1, -31]);
  const lesao = 5;
  const cima = [tronco, ...vs.slice(0, lesao + 1).map((v) => v.medula)];
  const baixo = vs.slice(lesao).map((v) => v.medula);
  const linha = (ps: P[]) => ps.map((p) => p.join(',')).join(' ');
  const gl: P = [(vs[4].c[0] + vs[5].c[0]) / 2, (vs[4].c[1] + vs[5].c[1]) / 2];
  return moldura(x, y, 116, 108, '#eef3f7', o, (
    <g transform="translate(0 1) scale(0.92)">
      {/* a cabeça com o pescoço (gira junto com a parte de cima da coluna) */}
      <g transform={`rotate(${ang} ${piv[0]} ${piv[1]})`}>
        {sil(<path d="M-6.6 -8 L-6.8 -24 Q-7.6 -27 -9.5 -29 Q-12.5 -35 -11.5 -42 Q-9 -51.5 1 -52 Q11 -52 13 -44 Q13.6 -40 13 -38.4 Q12.6 -37 13.4 -35.6 L17 -29.4 Q17.4 -28 16 -27.6 L14.4 -27.4 Q15.2 -26.4 14.8 -25.4 L14 -24.8 Q15 -24 14.6 -22.8 Q12.8 -21.8 13.6 -20.4 Q14 -17.6 11 -17 Q7 -16.6 6.4 -15.4 L7.4 -8 Z" />, PELE_C, LINHA_C, 1.3)}
        <path d="M-9.4 -29.6 Q-13.2 -36 -11.6 -42.4 Q-9 -52.4 1 -52.8 Q10.6 -52.6 12.6 -45 Q8 -48.6 2 -47.4 Q-4 -46 -6 -40 Q-7.4 -34 -9.4 -29.6 Z" fill="#3a2a20" />
        <path d="M-7 -46 Q-2 -50.4 5 -50" stroke="#ffffff" strokeOpacity={0.22} strokeWidth={1.4} fill="none" strokeLinecap="round" />
        {/* o cérebro e o tronco cerebral, por transparência */}
        <path d="M-6.6 -36 Q-8 -45 0.6 -46.6 Q9.6 -47 10.4 -39.6 Q10.4 -34.6 5 -33.4 Q1 -32 -1 -33.4 Q-5.4 -32 -6.6 -36 Z" fill="#f2b8c3" stroke="#d48a99" strokeWidth={0.8} />
        <path d="M-4 -40 Q0 -43 3 -40 M2 -44 Q6 -43.6 7.4 -40 M-3 -36 Q1 -37.6 5 -36" stroke="#d48a99" strokeWidth={0.7} fill="none" />
        <path d="M1.2 -34 L1 -30.6" stroke={MEDULA} strokeWidth={2.4} strokeLinecap="round" />
        {/* olho, sobrancelha e narina */}
        <path d="M9.6 -37.6 Q11.4 -38.8 12.6 -37.4 Q11.4 -36.4 9.6 -37.6 Z" fill="#ffffff" stroke={LINHA_C} strokeWidth={0.6} />
        <circle cx={11.6} cy={-37.5} r={0.75} fill="#2a1d14" />
        <path d="M8.8 -40.2 Q11 -41.4 13 -40.2" stroke="#3a2a20" strokeWidth={0.9} fill="none" strokeLinecap="round" />
        <path d="M14.6 -28.4 Q15.6 -28.8 16.2 -28.2" stroke={LINHA_C} strokeWidth={0.6} fill="none" />
        <path d="M14.2 -24.9 L12.8 -24.8" stroke={LINHA_C} strokeWidth={0.7} strokeLinecap="round" />
      </g>
      {/* o tronco: costas com as curvas da coluna, peito, barriga */}
      {sil(<path d="M-6.6 -12 Q-9.6 -10 -12 -6 Q-16.5 2 -16 14 Q-15 26 -12.4 36 Q-11.8 44 -13 52 Q-15 58 -16 64 L16 64 Q14 54 15 46 Q16.5 36 15 30 Q19 24 18.5 14 Q17.5 0 12 -6 Q8.5 -8.4 7.4 -10 Z" />, PELE_C, LINHA_C, 1.3)}
      <path d="M7.8 -8.4 Q2 -6.6 -2 -7.6" stroke={LINHA_C} strokeWidth={0.7} fill="none" opacity={0.6} />
      <path d="M17.6 18 Q14 23 15 30" stroke={LINHA_C} strokeWidth={0.8} fill="none" opacity={0.6} />
      {/* o braço caído ao lado do corpo */}
      {membro([5, -1], [4, 30], 12.8, 10, LINHA_C)}
      {membro([4, 30], [8, 64], 10, 8, LINHA_C)}
      {membro([5, -1], [4, 30], 11, 8.4, PELE_CE)}
      {membro([4, 30], [8, 64], 8.4, 6.4, PELE_CE)}
      <ellipse cx={5.2} cy={1} rx={7.2} ry={8.6} fill={PELE_CE} stroke={LINHA_C} strokeWidth={0.9} />
      <g opacity={0.9}>
        {/* discos entre as vértebras */}
        {vs.slice(1).map((v, i) => (
          <line key={i} x1={vs[i].c[0]} y1={vs[i].c[1]} x2={v.c[0]} y2={v.c[1]} stroke={DISCO} strokeWidth={(vs[i].w + v.w) / 2 - 1.4} />
        ))}
        {/* as vértebras: corpo, arco e o espinho para trás */}
        {vs.map((v, i) => (
          <g key={i} transform={`translate(${v.c[0]} ${v.c[1]}) rotate(${v.deg})`}>
            <path d={`M${-v.w / 2 - 2.6} ${-v.h * 0.3} L${-v.w / 2 - 2.6 - (i < 7 ? 1.8 : i < 19 ? 3.2 : 2.8)} ${v.h * (i < 19 ? 1.1 : 0.6)} L${-v.w / 2 - 2.2} ${v.h * 0.45} Z`} fill={OSSO} stroke={OSSO_L} strokeWidth={0.6} strokeLinejoin="round" />
            <rect x={-v.w / 2 - 2.8} y={-v.h * 0.45} width={2.9} height={v.h * 0.4} fill={OSSO} stroke={OSSO_L} strokeWidth={0.5} />
            <rect x={-v.w / 2} y={-v.h / 2} width={v.w} height={v.h} rx={Math.min(1.2, v.h / 2)} fill={OSSO} stroke={OSSO_L} strokeWidth={0.7} />
          </g>
        ))}
      </g>
      {/* a medula dentro do canal: amarela; abaixo da lesão fica cinza quando há alerta */}
      <polyline points={linha(baixo)} fill="none" stroke="#7a6a2a" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={linha(baixo)} fill="none" stroke={alerta > 0.5 ? '#a4a4a4' : MEDULA} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={linha(cima)} fill="none" stroke="#7a6a2a" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={linha(cima)} fill="none" stroke={MEDULA} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" />
      {/* alerta no pescoço */}
      {alerta > 0.01 && (
        <g opacity={alerta}>
          <circle cx={gl[0] - 2} cy={gl[1]} r={9} fill="#d93a35" opacity={0.25} />
          <path d={`M${gl[0] - 12} ${gl[1] - 8} l5 6 l-4 1.4 l6 7`} stroke="#d93a35" strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </g>
  ));
}

/** torniquete: uma tira amarrada forte no braço e um pau torcendo; a mão vai ficando roxa (detalhe) */
export function torniquete(x: number, y: number, o: number, aperta = 0): ReactNode {
  const p = aperta * 2.4;
  const kn = -1.4 + p;
  return moldura(x, y, 120, 92, '#454d5a', o, (
    <>
      <path d="M-60 -14 Q0 -22 60 -14 L60 46 L-60 46 Z" fill="#33415a" />
      {/* o braço com a mão: largo no cotovelo, fino no punho, na proporção da mão */}
      {sil(<path d={`M-40 -1 Q-20 -1.8 -9 ${-0.4 + p} Q-4 ${0.2 + p * 1.3} 1 ${-0.2 + p} Q14 0.6 26 1.8 Q28.4 7 26 12.2 Q14 13.6 1 ${14.6 - p} Q-4 ${15.2 - p * 1.3} -9 ${15.4 - p} Q-20 16.4 -40 16 Z`} />, VITIMA.pele, VITIMA.linha, 1.3)}
      <path d="M-38 13.4 Q-10 14.6 24 10.6" stroke={VITIMA.sombra} strokeWidth={2} fill="none" opacity={0.55} />
      {mao(39, 7, 90, VITIMA, 1.45)}
      {/* a pele depois da tira vai ficando roxa */}
      <path d={`M1 ${-0.2 + p} Q14 0.6 26 1.8 Q28.4 7 26 12.2 Q14 13.6 1 ${14.6 - p} Z`} fill="#7a4a9a" opacity={aperta * 0.4} />
      <circle cx={48} cy={7} r={10} fill="#7a4a9a" opacity={aperta * 0.35} />
      {sil(<path d="M-60 -3.4 L-38 -3 Q-35.6 7.4 -38 18.4 L-60 18.8 Z" />, '#e86aa6', '#9c3c6c', 1.3)}
      {/* a tira de pano e o nó */}
      <path d={`M-9 ${-1.6 + p} Q-4 ${-1 + p * 1.3} 1 ${-1.4 + p} L1 ${15.8 - p} Q-4 ${16.4 - p * 1.3} -9 ${16.6 - p} Z`} fill="#c0782f" stroke="#7a4a1a" strokeWidth={1} />
      <path d={`M-6 ${0.4 + p} L-6 ${14.6 - p} M-2 ${0.6 + p} L-2 ${14.6 - p}`} stroke="#9a5e22" strokeWidth={0.8} />
      <path d={`M-4 ${kn} q-8 -8 -12 -6 M-4 ${kn} q8 -9 12 -5`} stroke="#c0782f" strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <circle cx={-4} cy={kn} r={3.4} fill="#a8662a" stroke="#7a4a1a" strokeWidth={1} />
      {/* o pau de torcer */}
      <g transform={`rotate(${-30 + aperta * 80} -4 ${kn})`}>
        <rect x={-6} y={kn - 26} width={4.4} height={52} rx={2.2} fill="#9c6b3f" stroke="#5e3d20" strokeWidth={1} />
        <path d={`M-4.6 ${kn - 22} v12 M-3.2 ${kn - 2} v14`} stroke="#7a512c" strokeWidth={0.7} />
      </g>
      {aperta > 0.05 && <path d="M12 -34 A16 16 0 0 1 16 -6" stroke="#ffd84a" strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={aperta} />}
      {aperta > 0.05 && <path d="M12 -8 l4 2 l2 -4" stroke="#ffd84a" strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={aperta} />}
    </>
  ));
}

/** a mão de quem ajuda oferecendo um copo de água; ao lado, um sanduíche (detalhe) */
export function bebida(x: number, y: number, o: number): ReactNode {
  return moldura(x, y, 120, 92, '#dce8f2', o, (
    <>
      <path d="M8 26 Q30 20 54 26 L54 34 Q30 40 8 34 Z" fill="#ffffff" stroke="#b9c4cf" strokeWidth={1} />
      {/* o sanduíche */}
      {sil(<path d="M10 14 Q31 -6 52 14 Z" />, '#e2b06a', '#a87638', 1.2)}
      <path d="M8 14 Q31 10 54 14 Q50 19 31 18 Q12 19 8 14 Z" fill="#5fa84a" />
      <rect x={10} y={17} width={42} height={4} fill="#d9564a" />
      {sil(<rect x={10} y={21} width={42} height={7} rx={3} />, '#e2b06a', '#a87638', 1.2)}
      {[18, 28, 38].map((d) => <ellipse key={d} cx={d} cy={6} rx={1.4} ry={0.8} fill="#f6e3b8" />)}
      {/* o copo com água */}
      <path d="M-40 -30 L-12 -30 L-16 28 L-36 28 Z" fill="#ffffff" fillOpacity={0.55} stroke="#8a96a6" strokeWidth={1.4} />
      <path d="M-39 -14 L-13 -14 L-16 27 L-36 27 Z" fill="#5fb2ea" opacity={0.7} />
      <ellipse cx={-26} cy={-14} rx={13} ry={2.4} fill="#9fd2f4" />
      <path d="M-35 -24 L-32 22" stroke="#ffffff" strokeWidth={2.4} strokeLinecap="round" opacity={0.8} />
      {/* a mão segurando o copo */}
      {bracoAjuda([-64, 52], [-40, 16], MANGA_GIL, MANGA_GIL_E, GIL_T.pele, GIL_T.linha)}
      {sil(
        <>
          <rect x={-44} y={-2} width={16} height={6} rx={3} />
          <rect x={-45} y={4} width={17} height={6} rx={3} />
          <rect x={-45} y={10} width={16} height={6} rx={3} />
          <rect x={-44} y={16} width={14} height={5.4} rx={2.7} />
          <path d="M-48 -4 Q-40 -8 -38 0 L-40 22 Q-46 24 -50 18 Z" />
        </>,
        GIL_T.pele,
        GIL_T.linha,
        1.3,
      )}
      <path d="M-34 4 h4 M-34 10 h4 M-34 16 h3" stroke={GIL_T.sombra} strokeWidth={0.8} />
    </>
  ));
}

/** rosto de perfil da senhora, a boca aberta, e a lupa mostrando o comprimido embaixo da língua (detalhe) */
export function lingua(x: number, y: number, o: number, pilula = 1): ReactNode {
  const t = SENHORA;
  // a boca, em coordenadas da cabeça (perfil olhando para a direita)
  const bocaInt = 'M27 10 L17 13 L27 19 Z';
  const dentro = (
    <>
      <path d={bocaInt} fill="#4a1a1e" />
      <path d="M26.4 10.2 L21 11.6 L21.2 12.6 L26.6 11.4 Z" fill="#ffffff" />
      <path d="M17.6 13.4 Q22 12.8 25.6 12.4 Q26.4 13.2 25.4 14 Q21 15 17.6 14.4 Z" fill="#e07a86" stroke="#b5505e" strokeWidth={0.4} />
      {pilula > 0.01 && <ellipse cx={22.6} cy={16.2} rx={2.4} ry={1.1} fill="#ffffff" stroke="#7d8a99" strokeWidth={0.4} opacity={pilula} />}
    </>
  );
  const cabeca = (
    <>
      {sil(
        <path d="M-14 50 L-16 22 Q-36 6 -34 -18 Q-30 -44 -2 -46 Q20 -44 24 -26 L25 -18 L23 -14 L33 -2 Q35 1 31 3 L26 4 L28 7 L27 10 L17 13 L27 19 L28 22 Q28 30 22 33 Q8 34 2 30 L4 50 Z" />,
        t.pele,
        t.linha,
        1.3,
      )}
      {dentro}
      {/* cabelo grisalho com coque */}
      <circle cx={-31} cy={-28} r={9} fill="#d7d7d7" stroke="#9a9a9a" strokeWidth={1} />
      <path d="M-34 -12 Q-38 -42 -4 -47 Q18 -46 22 -30 Q8 -36 -4 -32 Q-10 -20 -20 -16 Q-26 -8 -34 -12 Z" fill="#e4e4e4" stroke="#9a9a9a" strokeWidth={1} />
      <path d="M-24 -38 Q-10 -44 6 -40" stroke="#ffffff" strokeWidth={1.6} fill="none" />
      {/* orelha, olho, óculos e a ruga da bochecha */}
      <ellipse cx={-8} cy={-6} rx={4.4} ry={6.6} fill={t.pele} stroke={t.linha} strokeWidth={1.1} />
      <path d="M-8 -9 Q-5 -6 -8 -2" stroke={t.sombra} strokeWidth={1} fill="none" />
      <ellipse cx={17} cy={-13} rx={2.2} ry={1.6} fill="#ffffff" />
      <circle cx={17.8} cy={-13} r={1.1} fill="#141414" />
      <circle cx={16.6} cy={-13} r={6.4} fill="#cfe6f7" fillOpacity={0.25} stroke="#6b4a2a" strokeWidth={1.4} />
      <path d="M10.4 -14 L-4 -10" stroke="#6b4a2a" strokeWidth={1.3} />
      <path d="M12 -21 Q17 -23 22 -20" stroke="#9a9a9a" strokeWidth={1.4} fill="none" strokeLinecap="round" />
      <path d="M18 2 Q14 10 17 13" stroke={t.sombra} strokeWidth={1} fill="none" />
      <path d="M-14 50 Q-4 44 4 50" fill="#6b8fc4" />
    </>
  );
  // a lupa: centro (30, −10) no quadro, mostra a boca (22, 14) aumentada 3 vezes
  const L: P = [30, -12], R = 22, Z = 3;
  return moldura(x, y, 120, 100, '#eef2f5', o, (
    <>
      <g transform="translate(-24 4) scale(0.9)">{cabeca}</g>
      <defs>
        <clipPath id="cu-lupa">
          <circle cx={L[0]} cy={L[1]} r={R} />
        </clipPath>
      </defs>
      <line x1={-24 + 23 * 0.9} y1={4 + 15 * 0.9} x2={L[0] - R * 0.6} y2={L[1] + R * 0.8} stroke="#5b6473" strokeWidth={1.6} strokeDasharray="3 2" />
      <circle cx={L[0]} cy={L[1]} r={R + 3} fill="#5b6473" />
      <g clipPath="url(#cu-lupa)">
        <rect x={L[0] - R} y={L[1] - R} width={R * 2} height={R * 2} fill={t.pele} />
        <g transform={`translate(${L[0] - 22 * Z} ${L[1] - 14 * Z}) scale(${Z})`}>
          <path d="M-20 -20 L60 -20 L60 50 L-20 50 Z" fill={t.pele} />
          <path d="M27 10 L17 13 L27 19 L40 19 L40 10 Z" fill="#eef2f5" />
          <path d="M26 4 L28 7 L27 10 L17 13 L27 19 L28 22 Q28 30 22 33" fill="none" stroke={t.linha} strokeWidth={0.5} />
          {dentro}
        </g>
        {pilula > 0.01 && <path d={`M${L[0] + 2} ${L[1] + 16} l2 -5 l2 5`} stroke="#d93a35" strokeWidth={1.4} fill="none" opacity={pilula} />}
      </g>
      <circle cx={L[0]} cy={L[1]} r={R} fill="none" stroke="#ffffff" strokeWidth={1.4} />
    </>
  ));
}

/** balão de fala (pixels) com até duas linhas, a ponta saindo para baixo em (px, y + h) */
export function balao(x: number, y: number, w: number, linhas: string[], cor: string, o = 1, px = x + w / 2): ReactNode {
  if (o < 0.01) return null;
  const h = 10 + linhas.length * 13;
  return (
    <g opacity={o}>
      <rect x={x + 1.5} y={y + 2.5} width={w} height={h} rx={9} fill="#0004" />
      <path d={`M${px - 6} ${y + h - 1} L${px} ${y + h + 8} L${px + 6} ${y + h - 1} Z`} fill="#fff" />
      <rect x={x} y={y} width={w} height={h} rx={9} fill="#fff" stroke={cor} strokeWidth={1.6} />
      {linhas.map((l, i) => (
        <text key={i} x={x + w / 2} y={y + 17 + i * 13} textAnchor="middle" fontSize={9.5} fontWeight={800} fill={TINTA}>{l}</text>
      ))}
    </g>
  );
}

/** chamas com a base em (x, y) */
export function chamas(x: number, y: number, s: number, lt: number, o = 1): ReactNode {
  if (o < 0.01) return null;
  const t = (k: number) => Math.sin(lt * 11 + k) * 2.2 * s;
  const f = (w: number, h: number, c: string, k: number) => (
    <path
      d={`M${x - w * s} ${y} Q${x - w * s * 1.1} ${y - h * s * 0.5} ${x - w * s * 0.45 + t(k)} ${y - h * s * 0.75} Q${x - w * s * 0.2} ${y - h * s * 0.5} ${x + t(k + 1)} ${y - h * s} Q${x + w * s * 0.3} ${y - h * s * 0.55} ${x + w * s * 0.55 + t(k + 2)} ${y - h * s * 0.8} Q${x + w * s * 1.1} ${y - h * s * 0.45} ${x + w * s} ${y} Z`}
      fill={c}
    />
  );
  return (
    <g opacity={o}>
      {f(24, 62, '#e8452c', 0)}
      {f(17, 44, '#ff8a1f', 2)}
      {f(9, 26, '#ffd84a', 4)}
    </g>
  );
}

/** ícone pequeno: sol, chuva ou frio (pixels) */
export function clima(x: number, y: number, tipo: 'sol' | 'chuva' | 'frio', o = 1): ReactNode {
  if (o < 0.01) return null;
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={15} fill="#fff" stroke="#0002" />
      {tipo === 'sol' && (
        <>
          <circle cx={x} cy={y} r={5.5} fill="#f2b81b" />
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return <line key={i} x1={x + Math.cos(a) * 8} y1={y + Math.sin(a) * 8} x2={x + Math.cos(a) * 11} y2={y + Math.sin(a) * 11} stroke="#f2b81b" strokeWidth={1.8} strokeLinecap="round" />;
          })}
        </>
      )}
      {tipo === 'chuva' && (
        <>
          <path d={`M${x - 9} ${y + 1} a5 5 0 0 1 4 -7 a6 6 0 0 1 11 1 a4 4 0 0 1 3 6 Z`} fill="#8a96a6" />
          {[-5, 0, 5].map((d) => (
            <line key={d} x1={x + d} y1={y + 4} x2={x + d - 2} y2={y + 9} stroke="#2f80ed" strokeWidth={1.6} strokeLinecap="round" />
          ))}
        </>
      )}
      {tipo === 'frio' && (
        <>
          {[0, 60, 120].map((a) => (
            <line key={a} x1={x} y1={y - 10} x2={x} y2={y + 10} stroke="#5aa0ff" strokeWidth={1.8} strokeLinecap="round" transform={`rotate(${a} ${x} ${y})`} />
          ))}
        </>
      )}
    </g>
  );
}
