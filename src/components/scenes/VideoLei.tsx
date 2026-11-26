/**
 * Vídeo do cartão c6-lei ("O que diz a lei"), Mundo 6, lote 4 de 24/11/2026.
 * Deveres do condutor envolvido em sinistro com vítima (socorrer, evitar perigo, preservar o local, remover o
 * veículo quando o agente mandar, identificar-se); as penalidades; sinistro sem vítima: tirar o veículo;
 * os crimes; o exemplo do cruzamento. Tempos em content/videos/lei.json.
 */
import { camLook, type Obj } from './engine';
import { car, person } from './models';
import { AGENTE } from './Mundo4';
import { bairro, cruzamento } from './Mundo1';
import { caminho, desvio, fazerVideo, tag, triangulo, VOCE, type Quadro } from './videoBase';
import { chip, cnh, item, martelo, papel, quadro, seta, surge } from './infracoesUI';
import { ACENA, APONTA, AZ, LARANJA, MOCO, TEL, VERDE, VERM, anda, cabeca, celular, fone, local } from './socorroUI';
import { XW, YW, carroLado } from './corpoUI';
import tempos from '../../content/videos/lei.json';

/* ---- o local na estrada: o carro batido e o carro do condutor envolvido ---- */
const XV = 1.75, YV = -6.2;
const XC = -0.5, YC = -5.2;
const FACE_C = Math.atan2(XW - XC, -(YW - YC));
const XA = -1.7, YA = -9.0;
const FACE_A = Math.atan2(XC - XA, -(YC - YA));
const condutor = (arms?: Parameters<typeof person>[6], face = FACE_C) => person(XC, YC, MOCO, 0, face, 1.25, arms);
const agente = (arms?: Parameters<typeof person>[6], face = FACE_A) => person(XA, YA, AGENTE, 0, face, 1.25, arms);

function estrada(objs: Obj[], over?: Quadro['over']): Quadro {
  return local(-8.0, 16, [...carroLado(), car({ x: XV, y: YV, color: '#e0412f' }), triangulo(1.75, 3.5), ...objs], over, [], 1.6);
}

/* ---- o cruzamento: dois carros se encostam, sem ninguém ferido ---- */
const CY = -10;
const R0: [number, number] = [1.75, CY - 1.5], B0: [number, number] = [1.75, CY + 3.0];
const RED = caminho([R0, ...desvio(1.75, CY - 4.5, 2.55, CY - 9.5).slice(0), [2.55, CY - 13]]);
const BLUE = caminho([B0, ...desvio(1.75, CY - 2.0, 2.55, CY - 5.2), [2.55, CY - 7.2]]);
/** anda o caminho começando em `a` com velocidade até `v` m/s, parando suave no fim */
function no(c: ReturnType<typeof caminho>, lt: number, a: number, dur: number) {
  const k = Math.max(0, Math.min(1, (lt - a) / dur));
  return c.em(c.total * (0.5 - 0.5 * Math.cos(Math.PI * k)));
}
function cruz(lt: number, solta: boolean, over?: Quadro['over']): Quadro {
  const r = solta ? no(RED, lt, 1.6, 3.2) : { x: R0[0], y: R0[1], heading: 0 };
  const b = solta ? no(BLUE, lt, 2.2, 2.8) : { x: B0[0], y: B0[1], heading: 0 };
  const livre = solta ? Math.max(0, lt - 5.4) : 0;
  const objs: Obj[] = [
    ...bairro(CY, 2),
    car({ x: r.x, y: r.y, heading: r.heading, color: '#e0412f' }),
    car({ x: b.x, y: b.y, heading: b.heading, color: '#4f7fc4' }),
    car({ x: 1.75, y: CY + 9.4, color: '#8f98a3', brake: true }),
    car({ x: 1.75, y: CY + 15.4, color: VOCE, brake: true }),
    car({ x: 9 - livre * livre * 1.6, y: CY - 1.75, heading: -Math.PI / 2, color: '#f2c21b', brake: livre === 0 }),
    car({ x: -7.5 + livre * livre * 1.6, y: CY + 1.75, heading: Math.PI / 2, color: '#d9e3f0', brake: livre === 0 }),
  ];
  return { cam: camLook(1.2, CY + 1.5, 0, 14, 42, 13.5), ground: cruzamento(CY), objs, over };
}

/** anel tracejado em volta do carro batido (o local preservado) */
function anel(pr: (p: [number, number, number]) => [number, number], o: number) {
  if (o < 0.01) return null;
  const pts = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    return pr([XW + Math.cos(a) * 3.4, YW + 0.3 + Math.sin(a) * 2.6, 0]).join(',');
  });
  return <polygon points={pts.join(' ')} fill="#f2c21b" fillOpacity={0.12} stroke="#f2c21b" strokeWidth={2.2} strokeDasharray="6 4" opacity={o} />;
}

function trecho(k: number, lt: number, d: number): Quadro {
  switch (k) {
    // 0. o condutor envolvido em sinistro com vítima tem deveres
    case 0:
      return estrada([condutor()], (pr) => (
        <>
          {tag(pr, [XW, YW, 1.8], 'Sinistro com vítima', surge(lt, 0.1))}
          {tag(pr, cabeca(XC, YC), 'Condutor envolvido', surge(lt, 0.8))}
          {chip(160, 182, 'Ele tem deveres', AZ, surge(lt, 1.6), 11)}
        </>
      ));
    // 1. prestar ou providenciar socorro
    case 1:
      return estrada([condutor(lt > 0.6 ? TEL : undefined)], (pr) => (
        <>
          {fone(pr, XC, YC, 1.25, lt > 0.6 ? 1 : 0)}
          {chip(160, 20, '1. Socorrer', VERDE, surge(lt, 0.1), 11)}
          {celular(270, 60, 'Ligando', '192', surge(lt, 0.6), VERDE, 0.8)}
          {chip(160, 182, 'Prestar ou providenciar socorro', AZ, surge(lt, 1.0), 10.5)}
        </>
      ));
    // 2. evitar perigo para o trânsito
    case 2:
      return estrada([condutor(ACENA(lt), FACE_C + Math.PI)], (pr) => (
        <>
          {chip(160, 20, '2. Evitar perigo', VERDE, surge(lt, 0.1), 11)}
          {tag(pr, [XC, YC, 2.9], 'Sinalizar', surge(lt, 0.4))}
          {chip(160, 182, 'Para o trânsito no local', AZ, surge(lt, 0.8), 10.5)}
        </>
      ));
    // 3. preservar o local para a polícia e a perícia
    case 3:
      return estrada([condutor()], (pr) => (
        <>
          {anel(pr, surge(lt, 0.3, 0.6))}
          {chip(160, 20, '3. Preservar o local', VERDE, surge(lt, 0.1), 11)}
          {chip(160, 182, 'Para a polícia e a perícia', AZ, surge(lt, 0.9), 10.5)}
        </>
      ));
    // 4. remover o veículo quando o agente mandar
    case 4: {
      const ag = lt < 2.0 ? anda(lt, AGENTE, -2.8, -1.4, XA, YA, 0.0, 2.0) : agente(APONTA, Math.atan2(4.6 - XA, -(-4.6 - YA)));
      return estrada([condutor(), ag], (pr) => {
        const [x1, y1] = pr([XV + 0.6, YV, 0.9]);
        const [x2, y2] = pr([4.9, YV + 0.4, 0.3]);
        return (
          <>
            {chip(160, 20, '4. Remover o veículo', VERDE, surge(lt, 0.1), 11)}
            {tag(pr, cabeca(XA, YA), 'Agente', surge(lt, 2.0))}
            {seta(x1, y1, x2, y2, surge(lt, 2.2), '#ffd84a')}
            {chip(160, 182, 'Quando o agente mandar', AZ, surge(lt, 1.6), 10.5)}
          </>
        );
      });
    }
    // 5. identificar-se e dar as informações para o boletim de ocorrência
    case 5:
      return estrada([condutor(undefined, Math.atan2(XA - XC, -(YA - YC))), agente()], () => (
        <>
          {chip(160, 20, '5. Identificar-se', VERDE, surge(lt, 0.1), 11)}
          {cnh(214, 52, 1, null, surge(lt, 0.5))}
          {papel(240, 92, 1, 'Boletim', AZ, surge(lt, 1.6), 'Ocorrência')}
          {chip(160, 182, 'Informações para o boletim de ocorrência', AZ, surge(lt, 1.8), 9.5)}
        </>
      ));
    // 6. deixar de cumprir: gravíssima, multa x5, suspensão e recolhimento
    case 6:
      return estrada([condutor(), agente()], () => (
        <>
          {chip(160, 20, 'Não cumpriu os deveres?', VERM, surge(lt, 0.1), 10.5)}
          {quadro(64, 40, 192, 100, surge(lt, 0.2), (
            <>
              {item(10, 22, 'Infração gravíssima', VERM, surge(lt, 0.9), 9.5)}
              {item(10, 44, 'Multa vezes cinco', VERM, surge(lt, 2.4), 9.5)}
              {item(10, 66, 'Suspensão do direito de dirigir', VERM, surge(lt, 3.6), 9)}
              {item(10, 88, 'Recolhimento da habilitação', VERM, surge(lt, 5.6), 9)}
            </>
          ))}
        </>
      ));
    // 7. a autoridade pede o socorro e ele não socorre: grave
    case 7:
      return estrada([condutor(undefined, Math.atan2(XA - XC, -(YA - YC))), agente(APONTA, Math.atan2(XW - XA, -(YW - YA)))], (pr) => (
        <>
          {tag(pr, cabeca(XA, YA), 'Socorra a vítima', surge(lt, 0.2))}
          {chip(160, 20, 'A autoridade pediu', AZ, surge(lt, 0.4), 10.5)}
          {chip(160, 182, 'Não socorreu: infração grave', LARANJA, surge(lt, 1.8), 10.5)}
        </>
      ));
    // 8. sinistro sem vítima: tirar o veículo; se não tirar, média
    case 8:
      return cruz(lt, false, (pr) => (
        <>
          {tag(pr, [-0.9, CY + 0.8, 0.4], 'Sem vítima', surge(lt, 0.2))}
          {chip(160, 20, 'Tire o veículo do local', VERDE, surge(lt, 1.2), 10.5)}
          {chip(160, 44, 'Segurança e fluidez do trânsito', AZ, surge(lt, 2.4), 9.5)}
          {chip(160, 182, 'Se não tirar: infração média', LARANJA, surge(lt, 4.6), 10.5)}
        </>
      ));
    // 9. não socorrer é crime, mesmo com outros socorrendo ou ferimentos leves
    case 9:
      return estrada([condutor()], () => (
        <>
          {martelo(268, 62, surge(lt, 0.2))}
          {chip(160, 20, 'Não socorrer é crime', VERM, surge(lt, 0.1), 11)}
          {chip(160, 156, 'Mesmo que outros tenham socorrido', AZ, surge(lt, 1.4), 9.5)}
          {chip(160, 182, 'Mesmo com ferimentos leves', AZ, surge(lt, 2.8), 9.5)}
        </>
      ));
    // 10. mexer no local para enganar também é crime
    case 10:
      return estrada([condutor()], (pr) => (
        <>
          {anel(pr, 1)}
          {martelo(268, 62, surge(lt, 0.2))}
          {chip(160, 20, 'Mexer no local para enganar', VERM, surge(lt, 0.1), 10.5)}
          {chip(160, 182, 'Também é crime', VERM, surge(lt, 1.6), 11)}
        </>
      ));
    // 11. o exemplo: os carros saem do meio do cruzamento
    case 11:
      return cruz(lt, true, (pr) => (
        <>
          {tag(pr, [1.75, CY + 0.8, 1.8], 'Ninguém ferido', surge(lt, 0.2) * (1 - surge(lt, 1.6)))}
          {chip(160, 20, 'Saem do meio da via', VERDE, surge(lt, 1.8), 10.5)}
          {chip(160, 182, 'O trânsito volta a andar', AZ, surge(lt, 5.4), 10.5)}
        </>
      ));
    // 12. para guardar
    default:
      return estrada([condutor()], () => (
        <>
          {chip(90, 150, 'Socorrer', VERDE, surge(lt, 0.2), 11)}
          {chip(230, 150, 'Sinalizar', VERDE, surge(lt, 0.9), 11)}
          {chip(90, 178, 'Preservar', VERDE, surge(lt, 1.6), 11)}
          {chip(230, 178, 'Identificar-se', VERDE, surge(lt, Math.min(2.3, d * 0.6)), 11)}
        </>
      ));
  }
}

export const { Video, DUR, falaEm } = fazerVideo(tempos, trecho);
