/**
 * Vídeo do cartão c6-fogo-cabos ("Fogo, vazamentos e cabos"), Mundo 6, lote 3 de 24/11/2026.
 * Vazamento e risco de incêndio; curiosos longe e ninguém fumando; motor desligado se for fácil e seguro;
 * extintor pronto a uma distância segura; em pé, na base das chamas, em leque; caminhão de combustível
 * ou gás: pista fechada e pessoas fora; cabo caído: nunca tocar, isolar, quem está dentro fica dentro;
 * o exemplo da Ana. Tempos em content/videos/fogo-cabos.json.
 */
import type { ReactNode } from 'react';
import { T, box, camLook, lathe, lines, tfObj, type Line, type Obj, type V2, type V3 } from './engine';
import { car, person } from './models';
import { campo, estrada, raios } from './Mundo2';
import { cone, rua } from './Mundo4';
import { botijao, cabo, caminhaoGas, carroBatido, mancha, nuvemGas, posteRede, topoPoste } from './Mundo6';
import { arco, fazerVideo, freia, rastro, tag, type Quadro } from './videoBase';
import { TINTA, chip, nao, quadro, surge, visto } from './infracoesUI';
import { AZ, LARANJA, MOCA, MOCO, RAPAZ, SENHOR, VERDE, VERM, anda, cabeca } from './socorroUI';
import tempos from '../../content/videos/fogo-cabos.json';

/* ---- cena do vazamento de combustível ---- */
const XC = 2.0, YC = -10;
const VAZA_CHAO = [...estrada('tracejada'), ...mancha(XC + 0.5, YC + 1.2, 1.7, 2.9), ...mancha(XC + 1.9, YC + 3.6, 0.7, 1.1, 8)];
const VAZA_OBJS = (): Obj[] => [...campo(3), ...carroBatido(XC, YC, -0.35, '#e9a47c', 6)];
function vaza(x: number, y: number, s: number, objs: Obj[], over?: Quadro['over'], yaw = 14): Quadro {
  return { cam: camLook(x, y, 0, yaw, 42, s), ground: VAZA_CHAO, objs: [...VAZA_OBJS(), ...objs], over };
}

/** extintor no chão (vermelho, com a válvula preta) */
function extintor(x: number, y: number): Obj {
  const corpo = lathe([[0.001, 0], [0.11, 0], [0.11, 0.48], [0.08, 0.55], [0.03, 0.58], [0.001, 0.58]], 10, '#d93a35');
  const valvula = box(-0.03, -0.03, 0.58, 0.03, 0.03, 0.66, '#2b3340');
  const bico = box(-0.02, -0.16, 0.62, 0.02, 0, 0.66, '#2b3340');
  return tfObj({ parts: [corpo, valvula, bico], shadow: true }, T(x, y));
}

/* ---- cena do cabo de energia sobre o carro ---- */
const RUA = rua(3);
const XPO = 4.1, YPO = -11, TOMBA = 0.32;
const TETO: V3 = [2.0, -9.4, 1.48];
const CHAO: V3 = [0.2, -7.6, 0.02];
const FIOS: Line[] = [
  cabo(topoPoste(XPO, -26, 0, -0.75), topoPoste(XPO, YPO, TOMBA, -0.75), 0.6),
  cabo(topoPoste(XPO, -26, 0, 0.75), topoPoste(XPO, YPO, TOMBA, 0.75), 0.6),
  cabo(topoPoste(XPO, YPO, TOMBA, -0.75), topoPoste(XPO, 4, 0, -0.75), 0.8),
  cabo(topoPoste(XPO, -26, 0, 0), TETO, 1.4, 1.5),
  { p: [TETO, [1.2, -8.6, 0.9], CHAO, [-0.6, -6.4, 0.02]], c: '#1d2126', w: 1.5 },
];
const CABO_OBJS = (): Obj[] => [...RUA.objs, posteRede(XPO, -26), posteRede(XPO, YPO, TOMBA), posteRede(XPO, 4), ...carroBatido(2.2, -9.6, -0.5, '#2fa36b', 5)];
function cabos(x: number, y: number, s: number, objs: Obj[], over?: (pr: (p: V3) => V2) => ReactNode): Quadro {
  return {
    cam: camLook(x, y, 0, -14, 36, s),
    ground: [...RUA.ground, lines(FIOS)],
    objs: [...CABO_OBJS(), ...objs],
    over: (pr) => {
      const [sx, sy] = pr(TETO);
      const [gx, gy] = pr(CHAO);
      return (
        <>
          {raios(sx, sy, 3, 4, '#ffd84a', 7)}
          {raios(gx, gy, 2, 3, '#ffd84a', 6)}
          {over?.(pr)}
        </>
      );
    },
  };
}

/* ---- desenhos (pixels) do extintor e do fogo ---- */

/** chamas com a base em (x, y) */
function chamas(x: number, y: number, s: number, lt: number, o = 1): ReactNode {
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
      <ellipse cx={x} cy={y + 1} rx={26 * s} ry={4 * s} fill="#2c2a24" opacity={0.7} />
      {f(24, 62, '#e8452c', 0)}
      {f(17, 44, '#ff8a1f', 2)}
      {f(9, 26, '#ffd84a', 4)}
    </g>
  );
}

/** extintor em pé com a base em (x, y); a mangueira termina no bico em (nx, ny) */
function extintorPx(x: number, y: number, nx: number, ny: number, o = 1): ReactNode {
  if (o < 0.01) return null;
  return (
    <g opacity={o}>
      <ellipse cx={x} cy={y + 1} rx={16} ry={3} fill="#0003" />
      <rect x={x - 13} y={y - 56} width={26} height={56} rx={9} fill="#d93a35" />
      <rect x={x - 9} y={y - 50} width={5} height={42} rx={2.5} fill="#ff7a6e" opacity={0.6} />
      <rect x={x - 9} y={y - 34} width={18} height={16} rx={2} fill="#fdfcf7" />
      <rect x={x - 6} y={y - 30} width={12} height={2} fill="#c9ced6" />
      <rect x={x - 6} y={y - 25} width={9} height={2} fill="#c9ced6" />
      <rect x={x - 5} y={y - 64} width={10} height={9} rx={2} fill="#2b3340" />
      <path d={`M${x - 4} ${y - 64} l-10 -6 l2 -3 l12 5 z`} fill="#4a5361" />
      <path d={`M${x + 4} ${y - 61} Q${x + 20} ${y - 66} ${nx} ${ny}`} fill="none" stroke="#1d2430" strokeWidth={3.4} strokeLinecap="round" />
      <circle cx={nx} cy={ny} r={3} fill="#1d2430" />
    </g>
  );
}

/** jato de pó do bico (nx, ny) até o alvo (tx, ty) */
function jato(nx: number, ny: number, tx: number, ty: number, lt: number, o = 1): ReactNode {
  if (o < 0.01) return null;
  const a = Math.atan2(ty - ny, tx - nx);
  const L = Math.hypot(tx - nx, ty - ny);
  const px = -Math.sin(a), py = Math.cos(a);
  return (
    <g opacity={o}>
      <path d={`M${nx} ${ny} L${tx + px * 12} ${ty + py * 12} L${tx - px * 12} ${ty - py * 12} Z`} fill="#f4f7fa" opacity={0.85} />
      {Array.from({ length: 8 }, (_, i) => {
        const k = (lt * 2 + i / 8) % 1;
        return <circle key={i} cx={nx + Math.cos(a) * L * k + px * Math.sin(i * 3) * 10 * k} cy={ny + Math.sin(a) * L * k + py * Math.sin(i * 3) * 10 * k} r={2 + 2 * k} fill="#ffffff" />;
      })}
    </g>
  );
}

/** a chave do carro na ignição, girando de LIGA para DESL. (k = 0 a 1) */
function ignicao(x: number, y: number, k: number, o = 1): ReactNode {
  if (o < 0.01) return null;
  const ang = 40 - 80 * k;
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={24} fill="#2b3340" />
      <circle cx={x} cy={y} r={17} fill="#9aa3ad" />
      <text x={x - 26} y={y - 24} textAnchor="middle" fontSize={8} fontWeight={800} fill={k > 0.5 ? VERDE : '#9aa3ad'}>DESL.</text>
      <text x={x + 26} y={y - 24} textAnchor="middle" fontSize={8} fontWeight={800} fill={k > 0.5 ? '#9aa3ad' : VERM}>LIGA</text>
      <g transform={`rotate(${ang} ${x} ${y})`}>
        <rect x={x - 4} y={y - 22} width={8} height={30} rx={3} fill="#e2e6ea" stroke="#6b7480" strokeWidth={0.8} />
        <rect x={x - 12} y={y - 30} width={24} height={12} rx={5} fill="#3a4554" />
        <circle cx={x} cy={y - 24} r={2.2} fill="#9aa3ad" />
      </g>
    </g>
  );
}

/* ---- o caminhão de gás e a pista fechada ---- */
const CONES_GAS = (): Obj[] => [-3.2, -1.6, 0, 1.6, 3.2].flatMap((x) => [cone(x, -1.0), cone(x, -25.0)]);

function trecho(k: number, lt: number, d: number): Quadro {
  switch (k) {
    // 0. vazamento de combustível: risco de incêndio
    case 0:
      return vaza(2, -8.5, 15.5, [], (pr) => {
        const [mx, my] = pr([XC + 1.9, YC + 3.6, 0]);
        return (
          <>
            {chip(mx + 30, my - 4, 'Combustível', TINTA, surge(lt, 0.3), 9)}
            {chip(160, 20, 'Risco de incêndio', VERM, surge(lt, 1.2), 11)}
          </>
        );
      });
    // 1. cabo de energia caído pode matar
    case 1:
      return cabos(2.2, -9.5, 16, [], (pr) => {
        const [sx, sy] = pr(TETO);
        return (
          <>
            {chip(sx - 6, sy - 20, 'Cabo de energia', TINTA, surge(lt, 0.2), 9)}
            {chip(160, 182, 'Pode matar', VERM, surge(lt, 1.4), 11)}
          </>
        );
      });
    // 2. curiosos longe e ninguém fumando
    case 2: {
      const apaga = surge(lt, 1.8);
      const gente = [
        anda(lt, MOCA, 4.9, -12.6, 5.6, -6.0, 0.3, 2.4),
        anda(lt, RAPAZ, -0.4, -7.6, -4.6, -4.0, 0.3, 2.6),
        anda(lt, MOCO, -0.2, -12.6, -4.8, -12.0, 0.5, 2.8),
        lt < 2.6 ? person(4.4, -8.4, SENHOR, 0, -1.4, 1.3, { r: [0.1, 1.9] }) : anda(lt, SENHOR, 4.4, -8.4, 5.0, -4.4, 2.6, 3.9, 1.3),
      ];
      return vaza(1.4, -8.4, 13, gente, (pr) => {
        const [cx, cy] = pr([4.1, -8.5, 1.7]);
        return (
          <>
            {chip(160, 20, 'Afaste os curiosos', AZ, surge(lt, 0.2), 11)}
            {lt < 2.6 && (
              <g opacity={1 - apaga}>
                <line x1={cx + 3.2} y1={cy + 0.8} x2={cx} y2={cy} stroke="#f4f1e8" strokeWidth={1.6} strokeLinecap="round" />
                <circle cx={cx} cy={cy} r={1.5} fill="#ff6a1a" />
                <path d={`M${cx} ${cy - 2.5}q4 -5 0 -10q-4 -5 0 -10`} fill="none" stroke="#e8ecef" strokeWidth={1.3} opacity={0.9} />
              </g>
            )}
            {nao(cx, cy - 18, 10, surge(lt, 1.0) * (1 - surge(lt, 2.4)))}
            {chip(160, 182, 'Ninguém fuma', VERM, surge(lt, 1.0), 11)}
          </>
        );
      });
    }
    // 3. desligar o motor, se for fácil e seguro
    case 3: {
      const kk = Math.max(0, Math.min(1, (lt - 0.6) / 0.8));
      return vaza(2, -8.5, 15.5, [], (pr) => (
        <>
          {tag(pr, [XC, YC, 1.9], 'Motor desligado', surge(lt, 1.6))}
          {quadro(212, 96, 100, 96, surge(lt, 0.1))}
          {ignicao(262, 150, kk, surge(lt, 0.1))}
          {chip(160, 20, 'Se for fácil e seguro', VERDE, surge(lt, 1.8), 10.5)}
        </>
      ));
    }
    // 4. extintor pronto, a uma distância segura
    case 4:
      return vaza(3, -5.5, 12, [person(5.2, -1.2, RAPAZ, 0, -0.5, 1.25), extintor(4.7, -1.4)], (pr) => {
        const pts: V2[] = [[4.6, -2.2], [3.0, -6.6]];
        const [tx, ty] = pr([3.8, -4.4, 0]);
        return (
          <>
            {tag(pr, [4.7, -1.4, 0.75], 'Extintor pronto', surge(lt, 0.2))}
            {rastro(pr, pts, LARANJA, surge(lt, 0.9), false)}
            {chip(tx - 70, ty + 40, 'Distância segura', LARANJA, surge(lt, 1.1), 9.5)}
          </>
        );
      });
    // 5. em pé, mirando na base das chamas, não no meio do fogo
    // 6. em leque
    case 5:
    case 6: {
      const leque = k === 6;
      const fx = 226, fy = 160;
      const nx = 128, ny = 106;
      const alvo = leque ? fx + Math.sin(lt * 5) * 18 : fx - 4;
      return vaza(2, -8.5, 15.5, [], () => (
        <>
          {quadro(10, 30, 300, 160, 1)}
          <line x1={22} y1={fy + 1} x2={298} y2={fy + 1} stroke="#c9ced6" strokeWidth={2} />
          {chamas(fx, fy, 1, lt)}
          {extintorPx(86, fy, nx, ny)}
          {jato(nx, ny, alvo, fy - 4, lt, leque ? 1 : surge(lt, 1.2))}
          {!leque && (
            <>
              {chip(86, 52, 'Em pé', VERDE, surge(lt, 0.2), 10)}
              {visto(118, 52, surge(lt, 0.4), 8)}
              {chip(fx, 182, 'Na base das chamas', VERDE, surge(lt, 1.6), 10)}
              {nao(fx, fy - 40, 11, surge(lt, 3.4))}
              {chip(fx, 52, 'Não no meio do fogo', VERM, surge(lt, 3.4), 9.5)}
            </>
          )}
          {leque && (
            <>
              {rastro((p) => [fx + p[0], fy + 12 + p[1]], arco(0, -40, 46, 2.0, 1.14), AZ, 1, true)}
              {chip(fx, 52, 'Movimentos de leque', AZ, surge(lt, 0.1), 10)}
            </>
          )}
        </>
      ));
    }
    // 7. caminhão de combustível ou gás: feche a pista toda e tire as pessoas
    case 7: {
      const yS = 14 - 11.5 * freia(lt / 3);
      const yN = -40 + 12 * freia(lt / 3);
      const objs: Obj[] = [
        ...caminhaoGas(0.9, -12, 0.45),
        botijao(2.6, -8.6, 0.4),
        botijao(3.4, -9.6, 1.6),
        botijao(1.5, -7.4, 2.4),
        botijao(-0.6, -8.4, null),
        ...CONES_GAS(),
        car({ x: 1.75, y: yS, color: '#4f7fc4', brake: lt > 0.6 }),
        car({ x: -1.75, y: yN, heading: Math.PI, color: '#8f98a3', brake: lt > 0.6 }),
        anda(lt, MOCO, 4.4, -8.4, 5.3, 6.0, 1.6, 6.4),
        anda(lt, RAPAZ, -1.6, -7.0, -5.0, 4.5, 1.0, 5.5),
      ];
      return {
        cam: camLook(0.6, -10, 0, 14, 38, 8.6),
        ground: estrada('tracejada'),
        objs: [...campo(6), ...objs],
        over: (pr) => {
          const [gx, gy] = pr([2.6, -8.6, 0.4]);
          return (
            <>
              {nuvemGas(gx + 6, gy - 3)}
              {chip(160, 18, 'Caminhão de gás ou combustível', VERM, surge(lt, 0.2), 10)}
              {tag(pr, [0, -1.0, 0.9], 'Feche a pista toda', surge(lt, 2.0))}
              {chip(160, 182, 'Tire as pessoas do local', AZ, surge(lt, 4.0), 10.5)}
            </>
          );
        },
      };
    }
    // 8. nunca toque no cabo, nem se achar que está sem energia; isole o local
    case 8: {
      const anel = arco(1.4, -8.6, 4.4, 0, Math.PI * 2, 40);
      return cabos(1.8, -8.8, 14, [person(5.0, -3.0, MOCO, 0, -2.6, 1.3)], (pr) => {
        const [gx, gy] = pr(CHAO);
        return (
          <>
            {nao(gx, gy - 18, 11, surge(lt, 0.3))}
            {chip(160, 20, 'Nunca toque', VERM, surge(lt, 0.3), 11)}
            {chip(160, 44, 'Nem se achar que está sem energia', VERM, surge(lt, 1.4), 9.5)}
            {rastro(pr, anel, LARANJA, surge(lt, 3.2), false)}
            {chip(160, 182, 'Isole o local', LARANJA, surge(lt, 3.2), 11)}
          </>
        );
      });
    }
    // 9. com o cabo sobre o carro, quem está dentro fica seguro se os pneus estiverem inteiros
    case 9:
      return cabos(2.2, -9.2, 22, [], (pr) => (
        <>
          {chip(160, 20, 'Quem está dentro fica seguro', VERDE, surge(lt, 0.2), 10.5)}
          {tag(pr, [2.1, -8.0, 0.4], 'Pneus inteiros', surge(lt, 1.8))}
        </>
      ));
    // 10. melhor não descer: o choque vem ao tocar o chão
    case 10:
      return cabos(2.0, -9.2, 22, [], (pr) => {
        const [px, py] = pr([0.74, -9.14, 0]);
        return (
          <>
            {raios(px, py, 3, 4, '#ffd84a', 7)}
            {nao(px, py - 18, 11, surge(lt, 0.3))}
            {chip(160, 20, 'Não desça', VERM, surge(lt, 0.2), 11)}
            {chip(160, 182, 'O choque vem ao tocar o chão', VERM, surge(lt, 1.0), 10)}
          </>
        );
      });
    // 11. o exemplo: Ana, de longe, pede que a família fique dentro e afasta os curiosos
    case 11: {
      const ana = person(3.6, 0.5, MOCA, 0, -0.14, 1.25, { r: [0.7, 2.2] });
      const curioso = anda(lt, MOCO, 4.4, -6.2, 5.6, 1.8, 3.4, 6.2, 1.3);
      return cabos(2.4, -5.4, 11.5, [ana, curioso], (pr) => {
        const [hx, hy] = pr(cabeca(3.6, 0.5));
        return (
          <>
            {chip(hx, hy - 12, 'Ana', AZ, surge(lt, 0.2) * (1 - surge(lt, 1.4)), 9)}
            {chip(hx - 30, hy - 12, 'Fiquem dentro do carro!', AZ, surge(lt, 1.4) * (1 - surge(lt, 3.6)), 9)}
            {chip(hx - 30, hy - 12, 'Longe do fio!', LARANJA, surge(lt, 3.6), 9)}
            {chip(160, 182, 'De longe', VERDE, surge(lt, 1.0), 11)}
          </>
        );
      });
    }
    // 12. para guardar
    default:
      return cabos(2.2, -9.5, 16, [], () => (
        <>
          {chip(160, 20, 'Cabo caído', TINTA, surge(lt, 0.1), 11)}
          {chip(110, 182, 'Não toque', VERM, surge(lt, 0.6), 11)}
          {chip(220, 182, 'Não deixe descer', VERM, surge(lt, Math.min(1.6, d * 0.5)), 11)}
        </>
      ));
  }
}

export const { Video, DUR, falaEm } = fazerVideo(tempos, trecho);
