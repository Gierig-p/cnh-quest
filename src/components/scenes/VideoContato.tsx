/**
 * Vídeo do cartão c6-contato ("Falar com a vítima"), Mundo 6, lote 3 de 24/11/2026.
 * Depois da segurança e do socorro chamado; só o mínimo até o socorro chegar; janela aberta: falar sem abrir;
 * abrir a porta com muito cuidado; as quatro atitudes; ficar à vista; calma, sem mentir e sem falar de culpa;
 * vítima agressiva: afastar-se; perguntas simples; sem resposta: ligar de novo; alguém treinado; o exemplo do Léo.
 * A vítima aparece no detalhe da janela (pixels). Tempos em content/videos/contato.json.
 */
import type { ReactNode } from 'react';
import { Ry, Rz, T, chain, tfObj, type Obj } from './engine';
import { car, person } from './models';
import { carroBatido } from './Mundo6';
import { fazerVideo, tag, triangulo, VOCE, type Quadro } from './videoBase';
import { TINTA, chip, item, quadro, surge, visto } from './infracoesUI';
import { ACENA, AZ, LARANJA, MOCA, RAPAZ, SENHORA, TEL, VERDE, VERM, anda, cabeca, celular, fone, local } from './socorroUI';
import tempos from '../../content/videos/contato.json';

/* ---- o carro batido, de lado na pista, com a porta do motorista virada para nós ---- */
const XW = 3.6, YW = -12, HW = -1.2;
const COR_W = '#4f7fc4';
/** ponto do carro (u para a direita, v para trás) no mundo */
const noCarro = (u: number, v: number): [number, number] => [
  XW + u * Math.cos(HW) - v * Math.sin(HW),
  YW + u * Math.sin(HW) + v * Math.cos(HW),
];
const carro = (porta = 0): Obj[] => [
  tfObj(car({ x: 0, y: 0, color: COR_W, door: porta }), chain(T(XW, YW), Rz(HW), Ry(0.03))),
  carroBatido(XW, YW, HW, COR_W, 7)[1],
];
/** Léo na janela do motorista, olhando para ela */
const [XL, YL] = noCarro(-1.7, -0.3);
const FACE_L = Math.atan2(XW - XL, -(YW - YL));
/** Léo atrás da porta, para abrir com cuidado */
const [XD, YD] = noCarro(-1.65, 1.0);
const LEO = RAPAZ;
const leo = (arms?: Parameters<typeof person>[6]) => person(XL, YL, LEO, 0, FACE_L, 1.25, arms);

/** o seu carro parado atrás, no acostamento, e o triângulo */
const parado = (): Obj[] => [car({ x: 4.7, y: 1.5, color: VOCE }), triangulo(1.75, 5)];

function cena(objs: Obj[], over?: Quadro['over'], yc = -9.5, s = 15, x = 2.4): Quadro {
  return local(yc, s, [...parado(), ...objs], over, [], x);
}

/* ---- a vítima no detalhe da janela (pixels) ---- */
type Humor = 'medo' | 'calma' | 'brava' | 'quieta';
function janela(x: number, y: number, humor: Humor, o = 1, aberta = true): ReactNode {
  if (o < 0.01) return null;
  const hx = x + 4, hy = y - 2;
  const olhos =
    humor === 'quieta' ? (
      <>
        <path d={`M${hx - 7} ${hy - 1}h4M${hx + 3} ${hy - 1}h4`} stroke={TINTA} strokeWidth={1.3} strokeLinecap="round" />
      </>
    ) : (
      <>
        <circle cx={hx - 5} cy={hy - 1} r={1.5} fill={TINTA} />
        <circle cx={hx + 5} cy={hy - 1} r={1.5} fill={TINTA} />
        {humor === 'brava' && <path d={`M${hx - 8} ${hy - 6}l5 2M${hx + 8} ${hy - 6}l-5 2`} stroke={TINTA} strokeWidth={1.4} strokeLinecap="round" />}
        {humor === 'medo' && <path d={`M${hx - 8} ${hy - 5}q3 -3 5 -1M${hx + 8} ${hy - 5}q-3 -3 -5 -1`} fill="none" stroke={TINTA} strokeWidth={1.2} strokeLinecap="round" />}
      </>
    );
  const boca =
    humor === 'calma' ? `M${hx - 4} ${hy + 6}q4 3 8 0` : humor === 'brava' ? `M${hx - 5} ${hy + 8}h10` : humor === 'medo' ? `M${hx - 3} ${hy + 8}q3 -3 6 0` : `M${hx - 3} ${hy + 7}h6`;
  return (
    <g opacity={o}>
      <rect x={x - 54 + 2} y={y - 40 + 3} width={108} height={78} rx={12} fill="#0004" />
      <rect x={x - 54} y={y - 40} width={108} height={78} rx={12} fill={COR_W} />
      <path d={`M${x - 44} ${y + 22} L${x - 36} ${y - 30} L${x + 34} ${y - 30} L${x + 44} ${y + 22} Z`} fill="#26313d" />
      <rect x={x + 18} y={y - 24} width={16} height={34} rx={4} fill="#3e4652" />
      {/* a motorista */}
      <path d={`M${hx - 24} ${y + 22} Q${hx - 22} ${hy + 14} ${hx - 8} ${hy + 13} L${hx + 8} ${hy + 13} Q${hx + 22} ${hy + 14} ${hx + 24} ${y + 22} Z`} fill="#e86aa6" />
      <rect x={hx - 4} y={hy + 8} width={8} height={7} fill="#c98a5e" />
      <path d={`M${hx - 18} ${y + 22} L${hx + 14} ${hy + 13}`} stroke="#3a414a" strokeWidth={3.6} />
      <path d={`M${hx - 14} ${hy + 10} Q${hx - 17} ${hy - 14} ${hx} ${hy - 15} Q${hx + 16} ${hy - 14} ${hx + 13} ${hy + 6} Z`} fill="#3a2a20" />
      <circle cx={hx} cy={hy} r={11.5} fill="#c98a5e" />
      <path d={`M${hx - 12} ${hy - 2} Q${hx - 10} ${hy - 14} ${hx + 1} ${hy - 13} Q${hx + 11} ${hy - 12} ${hx + 12} ${hy - 3} Q${hx + 4} ${hy - 9} ${hx - 12} ${hy - 2} Z`} fill="#3a2a20" />
      {olhos}
      <path d={boca} fill="none" stroke="#7a3f2c" strokeWidth={1.4} strokeLinecap="round" />
      {/* vidro: aberto (baixado até a porta) ou fechado */}
      {aberta ? <rect x={x - 44} y={y + 17} width={88} height={5} fill="#cfe3f2" opacity={0.9} /> : <path d={`M${x - 44} ${y + 22} L${x - 36} ${y - 30} L${x + 34} ${y - 30} L${x + 44} ${y + 22} Z`} fill="#cfe3f2" opacity={0.45} />}
      <rect x={x - 54} y={y + 22} width={108} height={16} rx={4} fill={COR_W} />
      <rect x={x - 14} y={y + 27} width={18} height={4} rx={2} fill="#2b3340" />
    </g>
  );
}

/** balão de fala (pixels) com até duas linhas, a ponta saindo para baixo em (px, y + h) */
function balao(x: number, y: number, w: number, linhas: string[], cor: string, o = 1, px = x + w / 2): ReactNode {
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

function trecho(k: number, lt: number, d: number): Quadro {
  switch (k) {
    // 0. segurança feita e socorro chamado: hora de falar com a vítima
    case 0:
      return cena([...carro(), anda(lt, LEO, 4.4, -2.0, XL, YL, 1.4, 4.2)], (pr) => (
        <>
          {quadro(8, 16, 132, 52, surge(lt, 0.1), (
            <>
              {item(8, 20, 'Segurança feita', VERDE, 1, 9.5)}
              {item(8, 40, 'Socorro chamado', VERDE, surge(lt, 0.6), 9.5)}
            </>
          ))}
          {tag(pr, [XW, YW, 1.8], 'Vítima no carro', surge(lt, 1.0))}
          {chip(160, 182, 'Hora de falar com a vítima', AZ, surge(lt, 2.6), 10.5)}
        </>
      ));
    // 1. você não é um profissional: só o mínimo até o socorro chegar
    case 1:
      return cena([...carro(), leo()], () => (
        <>
          {chip(160, 20, 'Você não é um profissional', LARANJA, surge(lt, 0.2), 10.5)}
          {chip(160, 182, 'Só o mínimo até o socorro chegar', AZ, surge(lt, 1.8), 10)}
        </>
      ));
    // 2. janela aberta: fale sem abrir a porta
    case 2:
      return cena([...carro(), leo()], (pr) => (
        <>
          {tag(pr, [XL, YL, 2.1], 'Léo', surge(lt, 0.1))}
          {janela(250, 70, 'medo', surge(lt, 0.3))}
          {chip(250, 124, 'Janela aberta', AZ, surge(lt, 0.8), 9.5)}
          {chip(160, 182, 'Fale sem abrir a porta', VERDE, surge(lt, 1.6), 10.5)}
        </>
      ));
    // 3. se for abrir, com muito cuidado, sem mexer na vítima
    case 3: {
      const porta = 0.45 * Math.max(0, Math.min(1, (lt - 0.6) / 2.4));
      return cena([...carro(porta), person(XD, YD, LEO, 0, Math.atan2(XW - XD, -(YW - YD)) - 0.5, 1.25, { l: [0.3, 1.3] })], () => (
        <>
          {chip(160, 20, 'Abra devagar, com muito cuidado', LARANJA, surge(lt, 0.2), 10)}
          {chip(160, 182, 'Sem mexer na vítima', VERM, surge(lt, 1.6), 10.5)}
        </>
      ), -10.5, 20);
    }
    // 4. as quatro atitudes
    case 4:
      return cena([...carro(), leo()], () => (
        <>
          {quadro(8, 16, 168, 96, surge(lt, 0.2), (
            <>
              {item(8, 20, 'Informe o que está fazendo', AZ, surge(lt, 0.6), 9)}
              {item(8, 42, 'Ouça', AZ, surge(lt, 2.4), 9.5)}
              {item(8, 64, 'Aceite as queixas', AZ, surge(lt, 3.3), 9.5)}
              {item(8, 86, 'Seja solidário', AZ, surge(lt, 4.6), 9.5)}
            </>
          ))}
          {chip(232, 20, 'Quatro atitudes', VERDE, surge(lt, 0.2), 10)}
        </>
      ));
    // 5. fique onde a vítima possa ver você
    case 5:
      return cena([...carro(), leo()], (pr) => {
        const [hx, hy] = pr(cabeca(XL, YL));
        return (
          <>
            {chip(hx, hy - 14, 'À vista da vítima', VERDE, surge(lt, 0.2), 9.5)}
            {visto(hx + 56, hy - 14, surge(lt, 0.6), 8)}
            {janela(250, 140, 'calma', surge(lt, 0.3))}
          </>
        );
      });
    // 6. calma, sem mentir, sem falar de culpa
    case 6:
      return cena([...carro(), leo()], () => (
        <>
          {quadro(8, 16, 176, 76, surge(lt, 0.1), (
            <>
              {item(8, 20, 'Responda com calma', VERDE, surge(lt, 0.3), 9.5)}
              {item(8, 42, 'Não minta', VERM, surge(lt, 1.6), 9.5)}
              {item(8, 64, 'Não fale de quem foi a culpa', VERM, surge(lt, 2.4), 9)}
            </>
          ))}
          {janela(250, 140, 'calma', surge(lt, 0.3))}
        </>
      ));
    // 7. vítima agressiva e você em risco: afaste-se
    case 7: {
      const sai = anda(lt, LEO, XL, YL, XL - 0.6, YL + 4.4, 1.6, 3.4);
      return cena([...carro(), sai], () => (
        <>
          {janela(250, 70, 'brava', surge(lt, 0.1))}
          {chip(250, 124, 'Vítima agressiva', VERM, surge(lt, 0.5), 9.5)}
          {chip(160, 182, 'Se correr risco, afaste-se', LARANJA, surge(lt, 1.6), 10.5)}
        </>
      ));
    }
    // 8. perguntas simples: mostram se a pessoa está consciente
    case 8:
      return cena([...carro(), leo()], () => (
        <>
          {balao(8, 14, 132, ['Você está bem?'], AZ, surge(lt, 0.4), 100)}
          {balao(8, 50, 132, ['Qual é o seu nome?'], AZ, surge(lt, 2.0), 100)}
          {balao(8, 86, 132, ['Sabe onde está?'], AZ, surge(lt, 3.2), 100)}
          {janela(250, 70, 'calma', surge(lt, 0.2))}
          {chip(160, 182, 'Mostram se está consciente', VERDE, surge(lt, 4.4), 10.5)}
        </>
      ));
    // 9. sem resposta: ligue de novo, conte a novidade e siga as orientações
    case 9: {
      const liga = lt > 1.4;
      return cena([...carro(), liga ? person(XL, YL, LEO, 0, FACE_L, 1.25, TEL) : leo()], (pr) => (
        <>
          {janela(250, 70, 'quieta', surge(lt, 0.1))}
          {chip(250, 124, 'Sem resposta', VERM, surge(lt, 0.3), 9.5)}
          {fone(pr, XL, YL, 1.25, liga ? 1 : 0)}
          {celular(52, 110, 'Ligando', '192', surge(lt, 1.6), VERDE, 0.8)}
          {chip(160, 182, 'Conte a novidade e siga as orientações', AZ, surge(lt, 2.6), 9.5)}
        </>
      ));
    }
    // 10. procure alguém com treinamento
    case 10:
      return cena([...carro(), person(XL, YL, LEO, 0, FACE_L + 2.4, 1.25, ACENA(lt)), person(5.4, -4.6, SENHORA, 0, -2.4, 1.25, lt > 1.2 ? { r: [0.3, 2.7] } : undefined), person(6.0, -6.4, MOCA, 0, -2.0, 1.25)], (pr) => {
        const [hx, hy] = pr(cabeca(XL, YL));
        const [sx, sy] = pr(cabeca(5.4, -4.6));
        return (
          <>
            {chip(hx - 10, hy - 14, 'Alguém tem treinamento?', AZ, surge(lt, 0.2), 9)}
            {chip(sx + 10, sy - 14, 'Eu tenho', VERDE, surge(lt, 1.4), 9)}
          </>
        );
      });
    // 11. o exemplo: Léo responde com calma
    case 11:
      return cena([...carro(), leo()], (pr) => {
        const [hx, hy] = pr(cabeca(XL, YL));
        return (
          <>
            {janela(250, 140, lt < 2.4 ? 'medo' : 'calma', surge(lt, 0.1))}
            {balao(196, 20, 116, ['Vou perder o carro?'], VERM, surge(lt, 0.4) * (1 - surge(lt, 2.6)), 250)}
            {balao(Math.max(8, hx - 80), Math.max(8, hy - 58), 150, ['A ambulância já está vindo.', 'Eu vou ficar aqui com você.'], AZ, surge(lt, 2.4), hx)}
            {chip(hx, hy + 8, 'Léo', AZ, surge(lt, 0.1) * (1 - surge(lt, 2.2)), 9)}
          </>
        );
      });
    // 12. para guardar
    default:
      return cena([...carro(), leo()], () => (
        <>
          {chip(90, 150, 'Informe', AZ, surge(lt, 0.2), 11)}
          {chip(230, 150, 'Ouça', AZ, surge(lt, 0.7), 11)}
          {chip(90, 178, 'Aceite', AZ, surge(lt, 1.2), 11)}
          {chip(230, 178, 'Seja solidário', AZ, surge(lt, Math.min(1.7, d * 0.5)), 11)}
        </>
      ));
  }
}

export const { Video, DUR, falaEm } = fazerVideo(tempos, trecho);
