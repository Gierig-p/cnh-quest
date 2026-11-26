/**
 * Vídeo do cartão c6-cuidados ("Cuidados com a vítima"), Mundo 6, lote 4 de 24/11/2026.
 * Cuidados simples, sempre sem mexer o corpo: soltar o cinto só se atrapalhar a respiração; segurar a cabeça
 * pelas orelhas; apertar o sangramento com gaze ou pano limpo, de luvas e se sentir seguro; juntar quem saiu
 * sozinho (pode estar confuso) num lugar sem perigo, sentado; proteger do sol, da chuva e do frio, sem aquecer;
 * o exemplo do Edu. Os cuidados aparecem no detalhe (pixels). Tempos em content/videos/cuidados.json.
 */
import { person, type Look } from './models';
import { fazerVideo, tag } from './videoBase';
import { chip, quadro, item, surge, visto } from './infracoesUI';
import { AZ, LARANJA, MOCA, SENHOR, VERDE, VERM, anda, cabeca, pergunta } from './socorroUI';
import { FACE_J, XJ, XW, YJ, YW, banco, braco, carroLado, cenaLado, clima, sentado } from './corpoUI';
import tempos from '../../content/videos/cuidados.json';

const EDU: Look = { skin: '#b07a55', hair: '#2b2420', top: '#e0a43a', bottom: '#33415a', gloves: '#5bb0e0' };
const edu = (arms?: Parameters<typeof person>[6]) => person(XJ, YJ, EDU, 0, FACE_J, 1.25, arms);
/** braços estendidos para dentro da janela */
const DENTRO = { l: [0.15, 1.45] as [number, number], r: [0.15, 1.45] as [number, number] };

/* quem saiu sozinho do carro: começa perto da frente batida e vai para a grama, longe da pista */
const A0: [number, number] = [5.2, -8.6], A1: [number, number] = [7.3, -4.2];
const B0: [number, number] = [6.4, -9.6], B1: [number, number] = [7.6, -5.9];

const k01 = (v: number) => Math.max(0, Math.min(1, v));

function trecho(k: number, lt: number, d: number): ReturnType<typeof cenaLado> {
  switch (k) {
    // 0. cuidados simples, sempre sem mexer o corpo
    case 0:
      return cenaLado([...carroLado(), anda(lt, EDU, 4.4, -2.0, XJ, YJ, 0.8, 3.6)], (pr) => (
        <>
          {tag(pr, [XW, YW, 1.8], 'Vítima no carro', surge(lt, 0.3))}
          {chip(160, 20, 'Cuidados simples', AZ, surge(lt, 0.2), 11)}
          {chip(160, 182, 'Sempre sem mexer o corpo da vítima', VERM, surge(lt, 2.6), 10)}
        </>
      ));
    // 1. soltar o cinto só se atrapalhar a respiração
    case 1: {
      const solta = k01((lt - 2.6) / 1.2);
      return cenaLado([...carroLado(), edu(lt > 2.2 ? DENTRO : undefined)], () => (
        <>
          {banco(244, 76, surge(lt, 0.2), { cinto: 1 - solta, olho: 'medo' })}
          {chip(244, 140, 'Atrapalha a respiração?', LARANJA, surge(lt, 0.8), 9.5)}
          {chip(160, 182, 'Só então solte o cinto, sem mexer o corpo', AZ, surge(lt, 2.4), 9.5)}
        </>
      ));
    }
    // 2. segurar a cabeça com as duas mãos, pelas orelhas
    case 2:
      return cenaLado([...carroLado(), edu(lt > 0.6 ? DENTRO : undefined)], () => (
        <>
          {banco(244, 76, surge(lt, 0.2), { cinto: 0, maos: surge(lt, 0.9, 0.6) })}
          {chip(244, 140, 'De leve, nas orelhas', AZ, surge(lt, 2.4), 9.5)}
          {chip(160, 182, 'Cabeça parada: as duas mãos', VERDE, surge(lt, 1.2), 10.5)}
        </>
      ));
    // 3. sangramento: apertar em cima com gaze ou pano limpo
    case 3:
      return cenaLado([...carroLado(), edu(DENTRO)], () => (
        <>
          {braco(244, 76, surge(lt, 0.1), { pano: surge(lt, 1.0, 0.5), aperta: surge(lt, 1.8, 0.6) })}
          {chip(244, 138, 'Gaze ou pano limpo', AZ, surge(lt, 1.4), 9.5)}
          {chip(160, 182, 'Aperte em cima do ferimento', VERDE, surge(lt, 1.8), 10.5)}
        </>
      ));
    // 4. de luvas, e só se você se sentir seguro
    case 4:
      return cenaLado([...carroLado(), edu(DENTRO)], () => (
        <>
          {braco(244, 76, 1, { pano: 1, aperta: 1 })}
          {chip(244, 138, 'Use luvas', AZ, surge(lt, 0.1), 10)}
          {chip(160, 182, 'Só se você se sentir seguro', LARANJA, surge(lt, 1.0), 10.5)}
        </>
      ));
    // 5. quem saiu sozinho pode estar confuso
    case 5:
      return cenaLado([...carroLado(), edu(), person(A0[0], A0[1], MOCA, 0, 1.0 + 0.5 * Math.sin(lt * 1.3), 1.25), person(B0[0], B0[1], SENHOR, 0, -0.6 - 0.4 * Math.sin(lt * 1.1), 1.25)], (pr) => (
        <>
          {pergunta(pr, cabeca(A0[0], A0[1]), '?', surge(lt, 0.4))}
          {pergunta(pr, cabeca(B0[0], B0[1]), '?', surge(lt, 0.7))}
          {chip(160, 20, 'Saíram sozinhos do carro', AZ, surge(lt, 0.1), 10.5)}
          {chip(160, 182, 'Podem estar confusos', LARANJA, surge(lt, 1.0), 10.5)}
        </>
      ), -8, 17, 4);
    // 6. juntar num lugar sem perigo e pedir que esperem sentadas
    case 6: {
      const ka = k01((lt - 1.9) / 1.0), kb = k01((lt - 2.1) / 1.0);
      const a = lt < 1.9 ? anda(lt, MOCA, A0[0], A0[1], A1[0], A1[1], 0.1, 1.8) : sentado(A1[0], A1[1], MOCA, -2.6, ka);
      const b = lt < 2.1 ? anda(lt, SENHOR, B0[0], B0[1], B1[0], B1[1], 0.2, 2.0) : sentado(B1[0], B1[1], SENHOR, -2.4, kb);
      return cenaLado([...carroLado(), edu(), a, b], (pr) => {
        const [gx, gy] = pr([7.5, -5.0, 0]);
        return (
          <>
            {chip(gx, gy + 18, 'Lugar sem perigo', VERDE, surge(lt, 0.4), 9.5)}
            {chip(160, 182, 'Esperem sentadas', AZ, surge(lt, 2.2), 10.5)}
          </>
        );
      }, -8, 17, 4);
    }
    // 7. proteger do sol, da chuva e do frio com roupas ou panos
    case 7:
      return cenaLado([...carroLado(), edu(DENTRO), sentado(A1[0], A1[1], MOCA, -2.6, 1), sentado(B1[0], B1[1], SENHOR, -2.4, 1)], () => (
        <>
          {banco(244, 76, 1, { cinto: 0, manta: k01((lt - 1.4) / 1.0) })}
          {clima(24, 28, 'sol', surge(lt, 0.1))}
          {clima(60, 28, 'chuva', surge(lt, 0.4))}
          {clima(96, 28, 'frio', surge(lt, 0.7))}
          {chip(244, 140, 'Roupas ou panos', AZ, surge(lt, 1.6), 9.5)}
        </>
      ));
    // 8. não perder o calor do corpo, mas não precisa aquecer
    case 8:
      return cenaLado([...carroLado(), edu(), sentado(A1[0], A1[1], MOCA, -2.6, 1), sentado(B1[0], B1[1], SENHOR, -2.4, 1)], () => (
        <>
          {banco(244, 76, 1, { cinto: 0, manta: 1 })}
          {quadro(8, 16, 158, 54, surge(lt, 0.1), (
            <>
              {item(8, 20, 'Guarde o calor do corpo', VERDE, surge(lt, 0.2), 9)}
              {item(8, 40, 'Não precisa aquecer', LARANJA, surge(lt, 1.6), 9)}
            </>
          ))}
        </>
      ));
    // 9. o exemplo: Edu põe as luvas e aperta um pano limpo, sem mexer a pessoa
    case 9: {
      const chega = anda(lt, EDU, 4.4, -2.0, XJ, YJ, 0.2, 2.2);
      return cenaLado([...carroLado(), lt < 2.2 ? chega : edu(DENTRO)], (pr) => (
        <>
          {lt < 2.4 && tag(pr, cabeca(lt < 2.2 ? 4.4 + (XJ - 4.4) * k01((lt - 0.2) / 2) : XJ, lt < 2.2 ? -2.0 + (YJ + 2.0) * k01((lt - 0.2) / 2) : YJ), 'Edu', surge(lt, 0.1) * (1 - surge(lt, 2.0)))}
          {braco(244, 76, surge(lt, 2.2), { pano: surge(lt, 3.0, 0.5), aperta: surge(lt, 3.6, 0.6) })}
          {chip(244, 138, 'Luvas e pano limpo', AZ, surge(lt, 2.8), 9.5)}
          {chip(160, 182, 'Sem mexer, até o socorro chegar', VERDE, surge(lt, 4.6), 10)}
          {visto(278, 182, surge(lt, 5.2), 8)}
        </>
      ));
    }
    // 10. para guardar
    default:
      return cenaLado([...carroLado(), edu(DENTRO)], () => (
        <>
          {chip(160, 22, 'Cuide sem mexer', VERDE, surge(lt, 0.2), 11.5)}
          {chip(90, 150, 'Cinto', AZ, surge(lt, 0.8), 11)}
          {chip(230, 150, 'Cabeça', AZ, surge(lt, 1.2), 11)}
          {chip(90, 178, 'Sangue', AZ, surge(lt, 1.6), 11)}
          {chip(230, 178, 'Abrigo', AZ, surge(lt, Math.min(2.0, d * 0.55)), 11)}
        </>
      ));
  }
}

export const { Video, DUR, falaEm } = fazerVideo(tempos, trecho);
