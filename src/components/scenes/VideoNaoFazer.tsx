/**
 * Vídeo do cartão c6-nao-fazer ("O que não fazer"), Mundo 6, lote 4 de 24/11/2026.
 * Atitudes comuns que pioram a vítima: mexer nela (coluna, paralisia), salvo perigo imediato (fogo, risco de
 * o veículo cair); tirar o capacete do motociclista; torniquete (só profissionais, como exceção); dar de beber
 * ou comer, nem água (exceção: o remédio do coração embaixo da língua); o exemplo do Gil.
 * Tempos em content/videos/nao-fazer.json.
 */
import { person, type Look } from './models';
import { utilitario } from './veiculos';
import { motoCaida, motociclistaNoChao } from './Mundo4';
import { fazerVideo, tag, type Quadro } from './videoBase';
import { chip, nao, surge, visto } from './infracoesUI';
import { AZ, LARANJA, VERDE, VERM, anda, cabeca, local } from './socorroUI';
import { FACE_J, XJ, XW, YJ, YW, balao, banco, bebida, capacete, carroLado, cenaLado, chamas, coluna, lingua, noCarro, parado, torniquete } from './corpoUI';
import tempos from '../../content/videos/nao-fazer.json';

const GIL: Look = { skin: '#8a5a3c', hair: '#1d1a18', top: '#2fa36b', bottom: '#33415a' };
const gilJanela = () => person(XJ, YJ, GIL, 0, FACE_J, 1.25);

/* ---- a moto caída e o motociclista sentado no chão ---- */
const XM = 1.2, YM = -9.4;
const MOTO = () => [motoCaida(2.9, -11.6, 0.5, '#e05a5a'), motociclistaNoChao(XM, YM, 0.5)];
const XG = -0.4, YG = -8.0;
const FACE_G = Math.atan2(XM - XG, -(YM - YG));
function moto(objs: Parameters<typeof local>[2], over?: Quadro['over']): Quadro {
  return local(-8.5, 19, [...parado(), ...MOTO(), ...objs], over, [], 1.4);
}

const k01 = (v: number) => Math.max(0, Math.min(1, v));

function trecho(k: number, lt: number, d: number): Quadro {
  switch (k) {
    // 0. querer ajudar não basta
    case 0:
      return cenaLado([...carroLado(), anda(lt, GIL, 4.4, -2.0, XJ, YJ, 0.4, 3.2)], (pr) => (
        <>
          {tag(pr, [XW, YW, 1.8], 'Vítima no carro', surge(lt, 0.2))}
          {chip(160, 20, 'Querer ajudar não basta', AZ, surge(lt, 0.3), 11)}
          {chip(160, 182, 'Algumas atitudes pioram a vítima', VERM, surge(lt, 2.2), 10.5)}
        </>
      ));
    // 1. não mexa na vítima
    case 1:
      return cenaLado([...carroLado(), gilJanela()], () => (
        <>
          {banco(244, 76, 1, { cinto: 1, olho: 'fechado' })}
          {nao(244, 76, 40, surge(lt, 0.1, 0.25))}
          {chip(160, 182, 'Não mexa na vítima', VERM, surge(lt, 0.1, 0.25), 11)}
        </>
      ));
    // 2. mexer a cabeça ou o tronco pode piorar a coluna e causar paralisia
    case 2: {
      const dobra = k01((lt - 0.8) / 1.0) * (1 - k01((lt - 3.4) / 0.6));
      return cenaLado([...carroLado(), gilJanela()], () => (
        <>
          {coluna(240, 82, surge(lt, 0.1), dobra, surge(lt, 1.6))}
          {chip(240, 146, 'Lesão na coluna', VERM, surge(lt, 1.4), 9.5)}
          {chip(160, 182, 'Pode causar paralisia', VERM, surge(lt, 2.6), 10.5)}
        </>
      ));
    }
    // 3. só tirar do lugar com perigo imediato: fogo ou risco de o veículo cair
    case 3:
      return cenaLado([...carroLado(), person(XJ + 0.4, YJ + 2.6, GIL, 0, FACE_J, 1.25)], (pr) => {
        const [fx, fy] = pr([...noCarro(0, -1.6), 0.8]);
        return (
          <>
            {chamas(fx, fy, 0.5, lt, surge(lt, 2.0, 0.8))}
            {chip(160, 20, 'Tirar antes do socorro?', AZ, surge(lt, 0.2), 10.5)}
            {chip(84, 150, 'Fogo', VERM, surge(lt, 2.4), 10)}
            {chip(212, 150, 'Risco de o veículo cair', VERM, surge(lt, 3.4), 10)}
            {chip(160, 182, 'Só com perigo imediato', LARANJA, surge(lt, 1.0), 10.5)}
          </>
        );
      });
    // 4. não tire o capacete do motociclista
    case 4:
      return moto([person(XG, YG, GIL, 0, FACE_G, 1.25)], (pr) => {
        const puxa = k01((lt - 0.8) / 1.0);
        return (
          <>
            {tag(pr, [XM, YM, 1.5], 'Motociclista', surge(lt, 0.1) * (1 - surge(lt, 1.0)))}
            {capacete(246, 70, surge(lt, 0.2), puxa)}
            {nao(246, 70, 38, surge(lt, 1.8, 0.25))}
            {chip(246, 132, 'Não tire o capacete', VERM, surge(lt, 1.8), 9.5)}
            {chip(160, 182, 'Pode piorar o pescoço e o crânio', LARANJA, surge(lt, 3.0), 10)}
          </>
        );
      });
    // 5. não faça torniquete
    case 5:
      return cenaLado([...carroLado(), gilJanela()], () => (
        <>
          {torniquete(240, 74, surge(lt, 0.1), k01((lt - 0.4) / 1.4))}
          {nao(240, 74, 36, surge(lt, 0.9, 0.25))}
          {chip(240, 132, 'Torniquete', VERM, surge(lt, 0.6), 9.5)}
          {chip(160, 182, 'Amarrar forte para parar o sangue', LARANJA, surge(lt, 1.6), 10)}
        </>
      ));
    // 6. hoje, só profissionais, e mesmo assim como exceção
    case 6: {
      const y = 20 - 23 * Math.min(1, Math.sin(Math.min(1, lt / 2.8) * Math.PI / 2));
      return cenaLado([...carroLado(), gilJanela(), utilitario({ x: -1.75, y, tipo: 'ambulancia', luzes: true, fase: Math.floor(lt * 4) % 2 })], () => (
        <>
          {torniquete(240, 74, 0.55, 1)}
          {chip(240, 132, 'Só profissionais', AZ, surge(lt, 0.3), 9.5)}
          {chip(160, 182, 'E mesmo assim como exceção', LARANJA, surge(lt, 1.8), 10.5)}
        </>
      ));
    }
    // 7. nada de beber ou comer, nem água
    case 7:
      return cenaLado([...carroLado(), gilJanela()], () => (
        <>
          {bebida(240, 74, surge(lt, 0.1))}
          {nao(240, 74, 36, surge(lt, 0.6, 0.25))}
          {chip(240, 132, 'Nem água', VERM, surge(lt, 1.4), 10)}
          {chip(160, 182, 'Não dê de beber nem de comer', VERM, surge(lt, 0.6), 10.5)}
        </>
      ));
    // 8. exceção: o remédio do coração que a pessoa já usa embaixo da língua
    case 8:
      return cenaLado([...carroLado(), gilJanela()], () => (
        <>
          {lingua(240, 78, surge(lt, 0.2), surge(lt, 1.4, 0.5))}
          {chip(240, 140, 'Embaixo da língua', AZ, surge(lt, 1.6), 9.5)}
          {chip(160, 20, 'Exceção', VERDE, surge(lt, 0.1), 11)}
          {chip(160, 182, 'O remédio do coração que ela já usa', VERDE, surge(lt, 0.8), 10)}
        </>
      ));
    // 9. o exemplo: o motociclista pede para tirar o capacete; Gil explica e fica ao lado
    case 9: {
      const gil = lt < 2.0 ? anda(lt, GIL, 4.4, -2.0, XG, YG, 0.1, 2.0) : person(XG, YG, GIL, 0, FACE_G, 1.25);
      return moto([gil], (pr) => {
        const [mx, my] = pr([XM, YM, 1.2]);
        const [gx, gy] = pr(cabeca(XG, YG));
        return (
          <>
            {balao(Math.min(200, mx + 8), Math.max(8, my - 58), 112, ['Tira meu capacete!'], VERM, surge(lt, 1.0) * (1 - surge(lt, 3.4)), mx + 14)}
            {balao(Math.max(8, gx - 150), Math.max(8, gy - 58), 156, ['Melhor esperar o socorro.', 'Eu fico aqui com você.'], AZ, surge(lt, 3.4), gx - 10)}
            {chip(gx, gy + 10, 'Gil', AZ, surge(lt, 0.1) * (1 - surge(lt, 3.0)), 9)}
            {chip(160, 182, 'Calma, e fica ao lado dele', VERDE, surge(lt, 5.2), 10.5)}
            {visto(290, 182, surge(lt, 5.6), 8)}
          </>
        );
      });
    }
    // 10. para guardar
    default:
      return cenaLado([...carroLado(), gilJanela()], () => (
        <>
          {chip(90, 150, 'Não mexa', VERM, surge(lt, 0.2), 11)}
          {chip(230, 150, 'Capacete fica', VERM, surge(lt, 0.9), 11)}
          {chip(90, 178, 'Não amarre', VERM, surge(lt, 1.6), 11)}
          {chip(230, 178, 'Não dê de beber', VERM, surge(lt, Math.min(2.3, d * 0.55)), 11)}
        </>
      ));
  }
}

export const { Video, DUR, falaEm } = fazerVideo(tempos, trecho);
