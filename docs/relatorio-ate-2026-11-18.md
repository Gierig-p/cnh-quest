# Relatório do projeto CNH Quest (até 18/11/2026)

Este relatório continua o `relatorio-ate-2026-11-17.md`. Ele resume o projeto inteiro, conta o que foi feito em 18/11, explica como foi feito e diz **onde paramos**. Os detalhes técnicos de cada etapa estão no `ESTADO-DO-PROJETO.md`, seção 7 ("Diário").

Relatórios anteriores, para o histórico completo:

| Arquivo | Período |
|---|---|
| `docs/relatorio-ate-2026-10-25.md` | Começo do projeto até 25/10: base do app, Mundo 1, simulado, curso oficial investigado |
| `docs/relatorio-ate-2026-11-01.md` | 26/10 a 01/11: repaginação, Mundo 2, fixação, rodadas, dicas, variedade, tema escuro |
| `docs/relatorio-ate-2026-11-17.md` | 02/11 a 17/11: Mundos 3, 4 e 5, cenas 3D, vídeos nos cartões, áudio, "Na rua" em vídeo |
| este arquivo | 18/11: Mundo 6, imagens nos Mundos 1 a 5, ajustes nos vídeos |

## 1. Situação em 18/11/2026

- O app está no ar em https://gierig-p.github.io/cnh-quest/. Cada `git push` na `main` roda os testes e republica.
- Último commit publicado: `517c580` ("Mundo 6, imagens dos Mundos 1 a 5 e ajustes de 18/11").
- **Nada está pendente no computador.** Tudo o que foi feito até agora foi publicado, a pedido do dono.
- Conteúdo: **6 mundos**. Na tabela, as situações "Na rua" contam como questões:

  | Mundo | Tema | Questões e situações | Com imagem |
  |---|---|---|---|
  | 1 | Sinalização | 86 | 81 |
  | 2 | A linguagem das placas | 54 | 52 |
  | 3 | Regras para circular | 70 | 69 |
  | 4 | Infrações e consequências | 76 | 76 |
  | 5 | Motorista defensivo | 81 | 81 |
  | 6 | Emergências e primeiros socorros | 81 | 14 |

  Nos Mundos 1 a 5, as questões sem imagem própria são de propósito: a imagem daria a resposta, ou as placas já aparecem nas alternativas e nos pares.
- Vídeos nos cartões de conceito: todos os cartões dos Mundos 1 a 5 e 3 dos 12 cartões do Mundo 6.
- Testes: 204 de 204 passando. Build ok.

## 2. O que foi feito em 18/11

| Etapa | Situação |
|---|---|
| Mundo 6: conteúdo (6 lições, 75 questões, 6 situações "Na rua"), narração dos 12 cartões e áudio das situações | Publicado |
| Mundo 6: imagens 3D de 14 questões, com o zoom no cigarro aceso pedido pelo dono | Aprovado e publicado |
| Mundo 6: vídeos do lote 1 (sequência, calma, telefones) | Publicado, falta o dono dar o ok final |
| Ajustes nos vídeos: nada atravessa, nada duplica e nada desliza | Publicado |
| Balão de palavra no celular | Publicado |
| Imagens no "Na rua" do Mundo 3 | Publicado |
| Imagens em todas as questões sem imagem dos Mundos 1 a 5 | Publicado, falta o dono olhar as folhas |

## 3. O que mudou para quem estuda

### Mundo 6 "Emergências e primeiros socorros"
- **6 lições:**
  1. Calma e sequência
  2. Pedir socorro
  3. Sinalizar o local
  4. Riscos no local
  5. Cuidar da vítima
  6. O que não fazer e a lei
- **Estrutura:** 12 cartões de conceito, cada um com pelo menos 6 objetivos. Também tem revisão da metade, "Na rua" e revisão do mundo.
- **Questões:** 75 no total (42 de escolha, 15 de verdadeiro ou falso, 11 de completar, 6 de ligar e 1 de ordenar). Delas, 42 estão no formato do simulado.
- **"Na rua", com 6 situações narradas:**
  - sinistro à noite depois da curva;
  - ligação para o 192;
  - motociclista de capacete;
  - cabo de energia sobre o carro;
  - vítima pedindo água;
  - vazamento com curiosos fumando.
- **Fontes:**
  - Cartilha ABRAMET/DENATRAN "Noções de primeiros socorros no trânsito" (2005), com texto próprio.
  - CTB conferido no Planalto em 18/11: arts. 46, 176 a 178, 225, 226, 304, 305 e 312.
  - O app não afirma que extintor ou triângulo são obrigatórios, porque isso depende de uma resolução do CONTRAN que não foi conferida.

### Imagens
- **Mundo 6:** cenas novas de sinistro na avenida, carro batido depois da curva (de dia e de noite), curiosos na pista, vazamento de combustível, cabo de energia sobre o carro, caminhão de gás e batida que trava o cruzamento.
- **Mundos 1 a 5:** 196 questões ganharam imagem (18 no Mundo 1, 20 no 2, 35 no 3, 58 no 4 e 65 no 5).
- **"Na rua" do Mundo 3:** todas as situações agora têm imagem.

### Vídeos
- **Mundo 6, lote 1:**
  - "Sequência": os 6 passos na ordem e várias pessoas ajudando ao mesmo tempo.
  - "Calma": pare e pense, respire e confira se você está seguro.
  - "Telefones": 193, 192, 190 e o número da rodovia.
- **Correções em vídeos antigos:**
  - "Parada ou estacionamento": o carro faz uma curva suave e freia, sem atravessar o carro parado.
  - "Porta segura": o carro estaciona sem deslizar de lado e o ciclista passa longe da porta.
  - "Penalidade e medida administrativa": saiu o carro duplicado no guincho.
  - "Velocidade, sinal vermelho e ultrapassagem": a ultrapassagem não desliza mais de lado.

### Conforto
- No celular, o balão que explica uma palavra abre por cima de tudo e cabe na largura da tela.

## 4. Como foi feito

### Imagens sem entregar a resposta
- As cenas novas dos Mundos 1 a 5 ficam em `src/components/scenes/Questoes1.tsx`. São 17 cenas neutras, por exemplo:
  - rua com várias sinalizações (com e sem propaganda), placa apagada, placa torta;
  - avenida sem placa de velocidade, cruzamento sem pintura;
  - semáforo e placas vistos por trás, obra com a placa de costas, rua de mão única;
  - agente multando, carta de notificação chegando em casa, oficina com mecânico, motorista ao lado do carro com a porta aberta.
- Quando a pergunta é sobre cor, forma ou ordem das luzes, a placa e o semáforo aparecem por trás, ou o cruzamento aparece sem pintura.
- Nas perguntas de postura, a cena mostra o motorista chegando ao carro, sem mostrar como sentar.
- Duas questões do Mundo 1 (w1-l1-q18 e q20) mostravam o agente, o que sugeria a resposta. Agora mostram a rua com várias sinalizações.
- Nas questões de serra e de descida do Mundo 5, a cena de subida foi trocada por uma rodovia comum, para a imagem não contradizer a pergunta.
- **Ficaram sem imagem de propósito:**
  - w1-l3-q10: a forma da placa R-2 é a própria resposta.
  - w3-l1-q1: qualquer rua mostraria de que lado se anda.
  - w6-rua-3: a cena que existe mostra o motociclista sentado, e o texto diz deitado.
  - w6-rua-5.
- As imagens foram inseridas por um script que só acrescenta o campo `visual`. Perguntas, respostas e explicações não mudaram.
- Cada lote foi conferido por captura de tela e reunido em folhas para o dono aprovar:
  - `docs/piloto/folha_imagens_mundo1.png` a `folha_imagens_mundo5.png`;
  - `docs/piloto/folha_mundo6.png`;
  - `docs/piloto/folha_mundo3_narua.png`.

### Vídeos sem atravessar nem deslizar
- `videoBase.tsx` ganhou as funções `desvio` e `freia`. O carro troca de faixa numa curva suave, com o bico apontando para onde vai, e para freando de verdade.
- Peças comuns dos vídeos do Mundo 6 ficam em `scenes/socorroUI.tsx`: painel dos 6 passos, cartão de número, celular, anel de respiração, barra de tempo, telefone de poste e placa da rodovia.
- As falas dos vídeos repetem o cartão, sem fato novo.
- O áudio foi gerado com a voz Davi (ElevenLabs). A chave fica fora do repositório.

### Segurança
- O repositório é público. Antes do commit, procurei chaves de API no que ia subir e não achei nenhuma.
- Os arquivos baixados para o Mundo 6, como o PDF da cartilha, ficam em `C:\Users\Deton\fontes-m6`, fora do repo.

## 5. Regras combinadas com o dono (resumo)

1. A imagem nunca entrega a resposta.
2. Em animação, nada atravessa nada, nada duplica e nada desliza.
3. Vídeos com detalhes: personagens e cenas realistas, no estilo das animações aprovadas.
4. Pelo menos 4 exercícios por conceito. A fixação fica fora do simulado.
5. Cada mundo tem 2 rodadas (a segunda só de prática), revisão da metade e revisão do fim.
6. Toda informação legal precisa de fonte oficial conferida.
7. Commit e publicação só quando o dono pede.

## 6. Onde paramos

O último pedido foi resolver as pendências dos Mundos 1 a 5 antes de continuar o Mundo 6. Isso foi feito e publicado. **O próximo trabalho é continuar o Mundo 6.**

**Esperando o olhar do dono, já no ar:**
- vídeos do Mundo 6, lote 1 (`docs/piloto/folha_mundo6_videos1.png`);
- imagens dos Mundos 1 a 5 (`docs/piloto/folha_imagens_mundo1.png` a `mundo5.png`);
- ajustes de 18/11 nos vídeos e no balão do celular.

**Próximos passos do Mundo 6, em ordem.** Cada lote é mostrado em folha para aprovação:
1. Vídeos do lote 2: ligação, sinalizar, passos.
2. Vídeos do lote 3: riscos, fogo e cabos, contato com a vítima.
3. Vídeos do lote 4: cuidados, o que não fazer, a lei.
4. Situações "Na rua" do Mundo 6 em vídeo de escolha, como no Mundo 5.
5. Se o dono pedir: imagens de w6-rua-3 e w6-rua-5.

**Pendências guardadas, só se o dono pedir:**
- Variedade do Mundo 2: cerca de 8 questões por cartão, como no Mundo 1. O dono pediu para guardar em 18/11 e não fazer por enquanto.
- Levar o vídeo de escolha às situações "Na rua" dos Mundos 1 a 4.
- Os demais itens seguem a seção 9 ("Próximos passos") do `ESTADO-DO-PROJETO.md`:
  - Meio ambiente;
  - lição "O caminho até a CNH";
  - progresso por módulo;
  - testes de acessibilidade.
