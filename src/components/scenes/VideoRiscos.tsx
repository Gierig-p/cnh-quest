/**
 * Vídeo do cartão c6-riscos ("Riscos no local"), Mundo 6, lote 3 de 24/11/2026.
 * O objetivo (não deixar o sinistro crescer); as perguntas de segurança; os riscos mais comuns;
 * isolar o local e tirar os curiosos e pedestres da pista; areia no óleo; pedaços fora da pista;
 * sangue e luvas; recolher a sinalização no fim; CTB art. 226 (infração média); o exemplo do Rui.
 * Tempos em content/videos/riscos.json.
 */
import type { ReactNode } from 'react';
import { T, box, tfObj, type Obj } from './engine';
import { bush, car, person } from './models';
import { cone } from './Mundo4';
import { utilitario } from './veiculos';
import { ease, fazerVideo, tag, triangulo, VOCE, type Quadro } from './videoBase';
import { TINTA, chip, item, quadro, surge, visto } from './infracoesUI';
import { mancha } from './defensivaUI';
import { ACENA, APONTA, AZ, BATIDO, LARANJA, MENINO, MOCA, MOCO, RAPAZ, SENHOR, SENHORA, VERDE, VERM, XB, YB, anda, cabeca, local } from './socorroUI';
import tempos from '../../content/videos/riscos.json';

/* ---- peças ---- */

/** o seu carro parado no acostamento, atrás do sinistro */
const XP = 4.7, YP = 1.5;
const parado = () => car({ x: XP, y: YP, color: VOCE });

/** galhos cortados no chão */
const XG = 1.8, YG = -1.0;
const galhos = (x = XG, y = YG): Obj[] => [bush(x, y, 0.42, 3), bush(x + 0.5, y - 0.5, 0.36, 4)];
/** triângulo atrás do sinistro */
const XT = 2.0, YT = 7.0;

/** cones fechando a pista atrás do sinistro */
const CONES = (): Obj[] => [cone(0.1, -3.2), cone(1.75, -3.0), cone(3.3, -3.2)];

/** ambulância indo embora para o norte */
const ambulancia = (lt: number, y0 = -9, ate = 3): Obj =>
  utilitario({ x: 1.75, y: y0 - 38 * ease(lt / ate), tipo: 'ambulancia', luzes: true, fase: Math.floor(lt * 4) });

/** Rui: quem socorreu e agora recolhe a sinalização */
const RUI = RAPAZ;
/** quem usa as luvas */
const LUVAS = { ...MOCO, gloves: '#f2c21b' };

/** um par de luvas de borracha (pixels), centrado em (x, y) */
function luvas(x: number, y: number, o = 1, s = 1): ReactNode {
  if (o < 0.01) return null;
  const luva = (dx: number, flip: number) => (
    <g transform={`translate(${x + dx * s} ${y}) scale(${flip * s} ${s})`}>
      <rect x={-9} y={10} width={18} height={11} rx={2} fill="#d9a400" />
      <rect x={-9} y={-8} width={18} height={20} rx={6} fill="#f2c21b" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={-9 + i * 4.7} y={-21 + (i === 0 || i === 3 ? 3 : 0)} width={4.2} height={16} rx={2.1} fill="#f2c21b" stroke="#d9a400" strokeWidth={0.6} />
      ))}
      <rect x={7} y={-5} width={5} height={13} rx={2.5} fill="#f2c21b" stroke="#d9a400" strokeWidth={0.6} transform="rotate(-35 9 2)" />
      <path d="M-6 0 Q0 3 6 0" fill="none" stroke="#d9a400" strokeWidth={0.8} />
    </g>
  );
  return (
    <g opacity={o}>
      {luva(-13, 1)}
      {luva(13, -1)}
    </g>
  );
}

/** areia caindo (pixels) da mão em (x0, y0) até o chão em (x1, y1) */
function areia(x0: number, y0: number, x1: number, y1: number, lt: number, o = 1): ReactNode {
  if (o < 0.01) return null;
  return (
    <g opacity={o}>
      {Array.from({ length: 14 }, (_, i) => {
        const k = (lt * 1.6 + i / 14) % 1;
        const x = x0 + (x1 - x0) * k + Math.sin(i * 2.3) * 4 * k;
        const y = y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * 10;
        return <circle key={i} cx={x} cy={y} r={1.4} fill="#c9ad72" />;
      })}
    </g>
  );
}

/* ---- Rui recolhendo os galhos e o triângulo (cena do exemplo) ---- */
/** posição do Rui, para onde olha e o que leva nas mãos */
function rui(lt: number): { x: number; y: number; obj: Obj; leva: Obj[]; galhos: boolean; tri: boolean } {
  const tempoGalhos = 1.6, tempoTri = 4.4;
  let o: Obj, x: number, y: number, f: number;
  if (lt < tempoGalhos + 0.3) {
    o = anda(lt, RUI, 4.8, -4.0, 3.0, -1.6, 0.3, 1.5);
    const k = Math.max(0, Math.min(1, (lt - 0.3) / 1.2));
    [x, y, f] = [4.8 - 1.8 * k, -4.0 + 2.4 * k, Math.atan2(-1.8, -2.4)];
  } else if (lt < tempoTri) {
    o = anda(lt, RUI, 3.0, -1.6, 2.7, 6.3, 1.9, 4.2);
    const k = Math.max(0, Math.min(1, (lt - 1.9) / 2.3));
    [x, y, f] = [3.0 - 0.3 * k, -1.6 + 7.9 * k, Math.atan2(-0.3, -7.9)];
  } else {
    o = anda(lt, RUI, 2.7, 6.3, 4.8, 6.3, 4.7, 5.6);
    const k = Math.max(0, Math.min(1, (lt - 4.7) / 0.9));
    [x, y, f] = [2.7 + 2.1 * k, 6.3, Math.PI / 2];
  }
  const pegouG = lt >= tempoGalhos, pegouT = lt >= tempoTri;
  // o que ele leva fica à frente do corpo, na altura das mãos
  const fx = Math.sin(f), fy = -Math.cos(f);
  const leva: Obj[] = [];
  if (pegouG) leva.push(tfObj(bush(0, 0, 0.26, 3), T(x + fx * 0.42, y + fy * 0.42, 0.62)));
  if (pegouT) leva.push(tfObj(triangulo(0, 0), T(x + fx * 0.5 - fy * 0.25, y + fy * 0.5 + fx * 0.25, 0.35)));
  const braco = pegouG ? { l: [0.2, 1.1] as [number, number], r: [0.2, 1.1] as [number, number] } : undefined;
  if (braco) o = person(x, y, RUI, lt > 0.3 && !(lt > 1.5 && lt < 1.9) && !(lt > 4.2 && lt < 4.7) && lt < 5.6 ? lt * 9 : 0, f, 1.25, braco);
  return { x, y, obj: o, leva, galhos: !pegouG, tri: !pegouT };
}

function trecho(k: number, lt: number, d: number): Quadro {
  switch (k) {
    // 0. o objetivo: não deixar o sinistro ficar maior
    case 0:
      return local(-10, 13, [...BATIDO(), parado()], (pr) => (
        <>
          {tag(pr, [XB, YB, 1.9], 'Sinistro', surge(lt, 0.2))}
          {chip(160, 178, 'Objetivo: o sinistro não ficar maior', VERDE, surge(lt, 0.9), 10.5)}
        </>
      ));
    // 1. antes de se aproximar: as quatro perguntas
    case 1:
      return local(-7, 13, [...BATIDO(), parado(), person(4.6, -2.4, SENHOR, 0, -0.3, 1.25)], (pr) => {
        const [hx, hy] = pr(cabeca(4.6, -2.4));
        return (
          <>
            {chip(hx + 74, hy + 4, 'Antes de se aproximar', AZ, surge(lt, 0.1), 9)}
            {quadro(8, 16, 150, 96, surge(lt, 0.4), (
              <>
                {item(8, 20, 'Eu estou seguro?', AZ, surge(lt, 0.5), 9.5)}
                {item(8, 42, 'Minha família está?', AZ, surge(lt, 2.0), 9.5)}
                {item(8, 64, 'As vítimas estão?', AZ, surge(lt, 3.6), 9.5)}
                {item(8, 86, 'Mais alguém pode se ferir?', AZ, surge(lt, 4.8), 9)}
              </>
            ))}
          </>
        );
      });
    // 2. os riscos mais comuns (1)
    case 2: {
      const y = 22 - 14 * ease(lt / 2.4);
      return local(-6, 10, [...BATIDO(), car({ x: 1.75, y, color: '#8f98a3', brake: lt > 1.2 })], () => (
        <>
          {chip(160, 20, 'Os riscos mais comuns', VERM, surge(lt, 0.2), 11)}
          {quadro(8, 104, 128, 88, surge(lt, 0.6), (
            <>
              {item(8, 18, 'Novas colisões', VERM, surge(lt, 0.8), 9.5)}
              {item(8, 38, 'Atropelamentos', VERM, surge(lt, 1.8), 9.5)}
              {item(8, 58, 'Incêndio', VERM, surge(lt, 2.9), 9.5)}
              {item(8, 78, 'Explosão', VERM, surge(lt, 3.6), 9.5)}
            </>
          ))}
        </>
      ));
    }
    // 3. os riscos mais comuns (2)
    case 3:
      return local(-10, 13, [...BATIDO(), parado()], () => (
        <>
          {chip(160, 20, 'E também', VERM, surge(lt, 0.1), 11)}
          {quadro(8, 104, 168, 88, surge(lt, 0.3), (
            <>
              {item(8, 18, 'Cabos elétricos', VERM, surge(lt, 0.5), 9.5)}
              {item(8, 38, 'Óleo e pedaços na pista', VERM, surge(lt, 1.4), 9.5)}
              {item(8, 58, 'Produto perigoso vazando', VERM, surge(lt, 2.6), 9.5)}
              {item(8, 78, 'Doenças', VERM, surge(lt, 4.2), 9.5)}
            </>
          ))}
        </>
      ), mancha('oleo', 0.9, -8.6));
    // 4. isolar o local, tirar os curiosos e os pedestres da pista
    case 4: {
      const gente = [
        anda(lt, MOCA, 0.4, -8.5, 5.0, -7.0, 0.8, 3.0),
        anda(lt, MOCO, -0.9, -9.6, -4.8, -8.0, 1.0, 3.4),
        anda(lt, SENHORA, 2.6, -7.2, 5.2, -4.6, 1.4, 3.6),
        anda(lt, MENINO, -2.4, -7.8, -5.0, -5.6, 1.2, 3.2, 1.0),
        person(5.4, -11.2, SENHOR, 0, -2.2, 1.25, ACENA(lt)),
      ];
      return local(-8, 12, [...BATIDO(), ...CONES(), ...gente], (pr) => (
        <>
          {tag(pr, [1.75, -3.0, 0.9], 'Isole o local', surge(lt, 0.2))}
          {chip(160, 20, 'Curiosos e pedestres fora da pista', AZ, surge(lt, 1.0), 10.5)}
          {chip(160, 182, 'Evita atropelamentos', VERDE, surge(lt, 3.8), 10)}
        </>
      ), [], 1.0);
    }
    // 5. óleo na pista: terra ou areia em cima
    case 5: {
      const jogou = lt > 1.1;
      return local(-8.6, 24, [...BATIDO(), person(3.3, -8.4, RAPAZ, 0, -Math.PI / 2, 1.25, { l: [0.25, 1.3], r: [0.25, 1.3] })], (pr) => {
        const [mx, my] = pr([2.95, -8.4, 1.0]);
        const [ox, oy] = pr([1.2, -8.4, 0]);
        return (
          <>
            {areia(mx, my, ox, oy, lt, 1 - surge(lt, 2.4))}
            {tag(pr, [0.6, -8.4, 0.1], jogou ? 'Terra ou areia em cima' : 'Óleo na pista', 1)}
          </>
        );
      }, jogou ? [...mancha('oleo', 0.9, -8.4), ...mancha('areia', 0.9, -8.4)] : mancha('oleo', 0.9, -8.4));
    }
    // 6. pedaços dos veículos fora da pista, se for seguro
    case 6: {
      const kk = Math.max(0, Math.min(1, (lt - 0.3) / 2.3));
      const x = 1.0 + 3.9 * kk, y = -8.0 + 1.0 * kk;
      const f = Math.atan2(3.9, -1.0);
      const peca = box(x + 0.42 * Math.sin(f) - 0.08, y - 0.42 * Math.cos(f) - 0.32, 0.78, x + 0.42 * Math.sin(f) + 0.08, y - 0.42 * Math.cos(f) + 0.32, 0.9, '#2d333c');
      const andando = kk > 0 && kk < 1;
      return local(-8.6, 16, [...BATIDO(), person(x, y, RAPAZ, andando ? lt * 9 : 0, f, 1.25, { l: [0.2, 1.1], r: [0.2, 1.1] }), { parts: [peca], shadow: true }], (pr) => (
        <>
          {tag(pr, [x, y, 2.0], 'Pedaços fora da pista', surge(lt, 0.3))}
          {chip(160, 182, 'Se for seguro', VERDE, surge(lt, 1.6), 11)}
        </>
      ));
    }
    // 7. sangue e secreções; luvas de borracha no veículo
    case 7:
      return local(-9.6, 15, [...BATIDO(), person(0.0, -9.0, LUVAS, 0, 1.1, 1.25, APONTA)], (pr) => {
        const [hx, hy] = pr(cabeca(0.0, -9.0));
        return (
          <>
            {chip(hx, hy - 12, 'Luvas', LARANJA, surge(lt, 2.8), 9)}
            {quadro(8, 112, 196, 80, surge(lt, 0.2), (
              <>
                {item(8, 22, 'Evite tocar no sangue', VERM, surge(lt, 0.4), 9.5)}
                {item(8, 40, 'e nas secreções', VERM, surge(lt, 1.2), 9.5)}
                {item(8, 64, 'Luvas de borracha no veículo', VERDE, surge(lt, 2.4), 9)}
              </>
            ))}
            {luvas(258, 140, surge(lt, 2.4), 1.2)}
          </>
        );
      });
    // 8. terminado o atendimento, sem equipe no local: tire a sinalização e os objetos
    case 8:
      return local(1, 12, [ambulancia(lt), ...galhos(), triangulo(XT, YT), parado(), person(5.4, 5.6, RUI, 0, -0.4, 1.25)], (pr) => (
        <>
          {chip(160, 20, 'Terminado o atendimento', AZ, surge(lt, 0.2), 11)}
          {tag(pr, [XG, YG, 1.0], 'Galhos', surge(lt, 2.6))}
          {tag(pr, [XT, YT, 0.9], 'Triângulo', surge(lt, 3.0))}
          {chip(160, 180, 'Sem equipe? Tire tudo da pista', VERDE, surge(lt, 3.6), 10.5)}
        </>
      ), [], 1.6, 10);
    // 9. deixar objetos na via é infração média (CTB art. 226)
    case 9:
      return local(1, 12, [...galhos(), triangulo(XT, YT), parado()], () => (
        <>
          {quadro(60, 30, 200, 92, surge(lt, 0.1), (
            <>
              <text x={100} y={22} textAnchor="middle" fontSize={10} fontWeight={800} fill={TINTA}>Código de Trânsito, art. 226</text>
              <text x={100} y={46} textAnchor="middle" fontSize={11} fontWeight={800} fill={TINTA}>Deixar objetos na via</text>
            </>
          ))}
          {chip(160, 100, 'Infração média', LARANJA, surge(lt, 1.6), 12)}
        </>
      ), [], 1.6, 10);
    // 10. o exemplo: Rui recolhe os galhos e o triângulo
    case 10: {
      const r = rui(lt);
      const fora = lt > 5.7;
      return local(1, 12, [ambulancia(lt, -12, 2.4), ...(r.galhos ? galhos() : []), ...(r.tri ? [triangulo(XT, YT)] : []), parado(), r.obj, ...r.leva], (pr) => (
        <>
          {tag(pr, cabeca(r.x, r.y), 'Rui', surge(lt, 0.2) * (1 - surge(lt, 5.4)))}
          {chip(160, 180, 'Na pista não fica nada', VERDE, surge(lt, fora ? 5.7 : 99), 11)}
          {visto(242, 180, surge(lt, fora ? 6.0 : 99), 10)}
        </>
      ), [], 1.6, 10);
    }
    // 11. para guardar
    default:
      return local(-8, 12, [...BATIDO(), parado(), person(4.8, -3.4, RUI, 0, -0.4, 1.25)], () => (
        <>
          {chip(160, 140, '1º a sua segurança', VERDE, surge(lt, 0.2), 12)}
          {chip(160, 170, '2º a dos outros', AZ, surge(lt, Math.min(1.4, d * 0.5)), 12)}
        </>
      ));
  }
}

export const { Video, DUR, falaEm } = fazerVideo(tempos, trecho);
