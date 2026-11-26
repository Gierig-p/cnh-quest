/**
 * Vídeo do cartão c6-ligacao ("O que dizer na ligação"), Mundo 6, lote 2 de 24/11/2026.
 * Quem atende faz perguntas; tipo, gravidade e número de vítimas, local, ferragens e vazamento, ônibus ou caminhão;
 * sem celular: o de outra pessoa, o telefone do acostamento ou alguém que vá até um telefone ou posto;
 * o exemplo da moto na Rua das Flores. Tempos em content/videos/ligacao.json.
 */
import type { ReactNode } from 'react';
import { camLook, type Obj } from './engine';
import { car, person } from './models';
import { utilitario } from './veiculos';
import { motoCaida, motociclistaNoChao } from './Mundo4';
import { mancha } from './Mundo6';
import { fazerVideo, escuro, ruaChao, ruaObjs, tag, VOCE, type Quadro } from './videoBase';
import { TINTA, chip, item, quadro, surge, visto } from './infracoesUI';
import { alerta } from './defensivaUI';
import {
  APONTA, AZ, BATIDO, LARANJA, MOCA, MOCO, RAPAZ, SENHOR, TEL, VERDE, VERM, XB, YB,
  anda, cabeca, celular, fone, local, telefonePoste,
} from './socorroUI';
import tempos from '../../content/videos/ligacao.json';

/** quem liga: a moça no acostamento, ao lado do carro batido */
const XL = 4.4, YL = -6.6;
const LIGA = (face = Math.PI * 0.2) => person(XL, YL, MOCA, 0, face, 1.25, TEL);

/** carro de quem parou para ajudar, no acostamento atrás do sinistro, com o pisca-alerta */
const XP = 4.7, YP = 1.5;
const parado = () => car({ x: XP, y: YP, color: VOCE });

/** pergunta escrita (pixels): ponto de interrogação azul e o texto */
function pergunta(x: number, y: number, text: string, o: number): ReactNode {
  if (o < 0.01) return null;
  return (
    <g opacity={o}>
      <circle cx={x + 9} cy={y - 3.5} r={7} fill={AZ} />
      <text x={x + 9} y={y} textAnchor="middle" fontSize={10} fontWeight={900} fill="#fff">?</text>
      <text x={x + 22} y={y} fontSize={9.5} fontWeight={800} fill={TINTA}>{text}</text>
    </g>
  );
}

/** placa de nome de rua (pixels), azul com letras brancas */
function placaRua(x: number, y: number, nome: string, o = 1): ReactNode {
  if (o < 0.01) return null;
  const w = nome.length * 6.4 + 18;
  return (
    <g opacity={o}>
      <rect x={x - w / 2 + 1.5} y={y - 11} width={w} height={22} rx={3} fill="#0004" />
      <rect x={x - w / 2} y={y - 12.5} width={w} height={22} rx={3} fill="#1f5c9e" stroke="#fff" strokeWidth={1.2} />
      <text x={x} y={y + 2.5} textAnchor="middle" fontSize={11} fontWeight={900} fill="#fff">{nome}</text>
    </g>
  );
}

/** número da casa (pixels), plaquinha branca */
function numeroCasa(x: number, y: number, num: string, o = 1): ReactNode {
  if (o < 0.01) return null;
  return (
    <g opacity={o}>
      <rect x={x - 17} y={y - 10} width={34} height={20} rx={4} fill="#fff" stroke={TINTA} strokeWidth={1.2} />
      <text x={x} y={y + 4.5} textAnchor="middle" fontSize={12} fontWeight={900} fill={TINTA}>{num}</text>
    </g>
  );
}

/* ---- a rua da cidade do exemplo: moto contra carro, perto do número 200 ---- */
const XC = -1.6, YC = -10;
function cidade(yc: number, s: number, objs: Obj[], over?: Quadro['over'], x = 1.0, yaw = 16): Quadro {
  return { cam: camLook(x, yc, 0, yaw, 40, s), ground: ruaChao(), objs: [...ruaObjs(3), ...objs], over };
}
const CIDADE = (): Obj[] => [
  car({ x: XC, y: YC, heading: -0.35, color: '#c94c4c' }),
  motoCaida(0.4, YC - 3.2, 0.9, '#2f80ed'),
  motociclistaNoChao(2.4, YC - 0.6, -0.6),
];

function trecho(k: number, lt: number, d: number): Quadro {
  switch (k) {
    // 0. quem atende faz perguntas; as respostas mandam a equipe e o equipamento certos
    case 0:
      return local(-7.4, 15, [...BATIDO(), LIGA(), parado()], (pr) => (
        <>
          {alerta(pr, XP, YP, lt, 'p')}
          {fone(pr, XL, YL)}
          {celular(262, 96, 'Chamando', '192', surge(lt, 0.2))}
          {quadro(10, 54, 130, 92, surge(lt, 0.8), (
            <>
              {pergunta(6, 20, 'O que aconteceu?', surge(lt, 1.0))}
              {pergunta(6, 42, 'Onde?', surge(lt, 1.6))}
              {pergunta(6, 64, 'Quantas vítimas?', surge(lt, 2.2))}
              {pergunta(6, 86, 'Algum perigo?', surge(lt, 2.8))}
            </>
          ))}
          {chip(160, 22, 'Quem atende vai fazer perguntas', TINTA, surge(lt, 0.2), 10)}
          {chip(160, 180, 'Equipe e equipamento certos', VERDE, surge(lt, 3.8), 10)}
        </>
      ));
    // 1. o tipo do sinistro
    case 1:
      return local(-9.6, 14, [...BATIDO(), LIGA()], (pr) => (
        <>
          {fone(pr, XL, YL)}
          {chip(160, 22, 'Diga o tipo do sinistro', AZ, surge(lt, 0.2), 11)}
          {quadro(10, 60, 116, 104, surge(lt, 0.6), (
            <>
              {item(8, 22, 'Carro', AZ, surge(lt, 1.2), 10)}
              {item(8, 44, 'Moto', AZ, surge(lt, 1.6), 10)}
              {item(8, 66, 'Colisão', AZ, surge(lt, 2.0), 10)}
              {item(8, 88, 'Atropelamento', AZ, surge(lt, 2.6), 10)}
            </>
          ))}
          {tag(pr, [XB, YB, 1.8], 'Carro', surge(lt, 1.2))}
        </>
      ));
    // 2. a gravidade aparente e quantas vítimas, mais ou menos
    case 2:
      return local(-10.4, 18, [...BATIDO(), person(-0.7, -11.2, SENHOR, 0, Math.PI * 0.6, 1.25), person(4.7, -14.4, MOCO, 0, -Math.PI * 0.4, 1.25), LIGA(-Math.PI * 0.2)], (pr) => (
        <>
          {fone(pr, XL, YL)}
          {chip(160, 154, 'Gravidade aparente', LARANJA, surge(lt, 0.2), 11)}
          {tag(pr, cabeca(-0.7, -11.2), 'Vítima 1', surge(lt, 1.6))}
          {tag(pr, cabeca(4.7, -14.4), 'Vítima 2', surge(lt, 2.2))}
          {chip(160, 180, 'Quantas vítimas, mais ou menos', AZ, surge(lt, 1.6), 10)}
        </>
      ), [], 2.0);
    // 3. o local: nome da rua e um número próximo
    case 3:
      return cidade(-9.4, 21, [...CIDADE(), person(4.6, -5, MOCA, 0, Math.PI * 0.15, 1.25, TEL)], (pr) => (
        <>
          {fone(pr, 4.6, -5)}
          {chip(160, 22, 'Diga o local', AZ, surge(lt, 0.2), 11)}
          {placaRua(84, 62, 'Rua das Flores', surge(lt, 0.8))}
          {numeroCasa(256, 70, '200', surge(lt, 2.0))}
          {chip(160, 180, 'Nome da rua e um número próximo', TINTA, surge(lt, 1.2), 10)}
        </>
      ));
    // 4. presos nas ferragens, vazamento de combustível ou produto químico
    case 4:
      return local(-11.6, 20, [...BATIDO(), LIGA()], (pr) => {
        return (
          <>
            {fone(pr, XL, YL)}
            {chip(160, 22, 'Alguém preso nas ferragens?', VERM, surge(lt, 0.2), 11)}
            {tag(pr, [XB - 0.4, YB + 2.4, 0.1], 'Vazamento?', surge(lt, 3.2))}
            {chip(160, 180, 'Combustível ou produto químico', LARANJA, surge(lt, 3.4), 10)}
          </>
        );
      }, mancha(XB - 0.4, YB + 2.0, 1.1, 0.7, 3), 1.9);
    // 5. ônibus ou caminhão envolvido
    case 5:
      return local(-13, 13, [...BATIDO(), utilitario({ x: -1.75, y: -17, tipo: 'caminhao', heading: Math.PI * 1.04 }), LIGA()], (pr) => (
        <>
          {fone(pr, XL, YL)}
          {tag(pr, [-1.75, -17, 3.6], 'Caminhão envolvido', surge(lt, 0.4))}
          {chip(160, 180, 'Ônibus ou caminhão? Avise', LARANJA, surge(lt, 1.2), 10)}
        </>
      ), [], 0.6);
    // 6. sem celular: o de outra pessoa ou o telefone do acostamento
    case 6: {
      const f = lt / d;
      const deu = f > 0.32;
      return local(-3.6, 26, [
        ...BATIDO(), telefonePoste(5.6, -1.2),
        person(4.0, -4.2, RAPAZ, 0, Math.PI * 0.5, 1.25, deu ? TEL : APONTA),
        person(5.2, -4.2, MOCA, 0, -Math.PI * 0.5, 1.25, deu ? undefined : APONTA),
      ], (pr) => (
        <>
          {deu && fone(pr, 4.0, -4.2)}
          {chip(160, 22, 'Sem celular?', TINTA, surge(lt, 0.2), 11)}
          {tag(pr, cabeca(4.0, -4.2), 'Celular de outra pessoa', surge(lt, 0.6))}
          {tag(pr, [5.6, -1.2, 2.2], 'Telefone do acostamento', surge(lt, 0.55 * d))}
        </>
      ), [], 3.6);
    }
    // 7. ou peça a alguém que vá até um telefone ou posto
    case 7: {
      const pe = anda(lt, RAPAZ, 4.6, -5.0, 4.9, 1.4, 1.2, d, 1.25);
      const [x, y] = [4.6 + 0.3 * Math.max(0, Math.min(1, (lt - 1.2) / (d - 1.2))), -5.0 + 6.4 * Math.max(0, Math.min(1, (lt - 1.2) / (d - 1.2)))];
      return local(-2.4, 22, [...BATIDO(), person(3.6, -6.2, MOCA, 0, Math.PI * 0.75, 1.25, APONTA), pe], (pr) => (
        <>
          {chip(160, 22, 'Peça a alguém que vá chamar o socorro', AZ, surge(lt, 0.2), 10)}
          {tag(pr, cabeca(x, y), 'Vai até um telefone ou posto', surge(lt, 1.4))}
        </>
      ), [], 3.2);
    }
    // 8. o exemplo: moto contra carro na Rua das Flores, perto do 200; duas vítimas, uma presa; sem vazamento
    case 8:
      return cidade(-9.4, 19, [...CIDADE(), person(4.6, -5, MOCA, 0, Math.PI * 0.15, 1.25, TEL)], (pr) => (
        <>
          {fone(pr, 4.6, -5)}
          {celular(274, 74, 'Chamando', '192', 1, VERDE, 0.8)}
          {quadro(6, 108, 168, 88, surge(lt, 0.2), (
            <>
              {item(8, 16, 'Moto bateu num carro', AZ, surge(lt, 0.8), 9.5)}
              {item(8, 36, 'Rua das Flores, perto do 200', AZ, surge(lt, 2.2), 9.5)}
              {item(8, 56, 'Duas vítimas, uma presa', LARANJA, surge(lt, 4.6), 9.5)}
              {item(8, 76, 'Não há vazamento', VERDE, surge(lt, 6.6), 9.5)}
            </>
          ))}
          {visto(168, 112, surge(lt, 7.2), 9)}
        </>
      ));
    // 9. para guardar
    default:
      return local(-8, 12, [...BATIDO(), LIGA()], () => (
        <>
          {escuro(0.45)}
          {chip(160, 22, 'Para guardar', TINTA, 1, 11)}
          {quadro(84, 46, 152, 120, 1, (
            <>
              {pergunta(10, 26, 'O quê', surge(lt, 0.4))}
              {pergunta(10, 52, 'Onde', surge(lt, 1.0))}
              {pergunta(10, 78, 'Quantos', surge(lt, 1.5))}
              {pergunta(10, 104, 'Quais perigos', surge(lt, 2.0))}
            </>
          ))}
        </>
      ));
  }
}

export const { Video, DUR, falaEm } = fazerVideo(tempos, trecho);
