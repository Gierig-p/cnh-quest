/**
 * Vídeos animados dos cartões de conceito (teste de 15/11/2026, pedido do dono).
 * O "vídeo" é uma animação do motor 3D dentro do app (leve, sem MP4), com narração e legenda.
 * Cada fala é uma frase da legenda; a animação segue os tempos de cada fala.
 * O áudio é gerado antes do deploy por scripts/audio/videos.ts e fica em public/audio/videos/<id>.mp3,
 * e os tempos de cada fala em src/content/videos/<id>.json. Mudou uma fala? Rode o script de novo.
 * Regra: diz o mesmo que o cartão, em linguagem simples, sem fato novo.
 */
export type VideoId = 'faixas' | 'acostamento' | 'ultrapassar' | 'nao-ultrapassar' | 'seta' | 'conversao' | 'farois' | 'pisca-buzina' | 'parada' | 'portas' | 'velocidade-estrada' | 'cinto' | 'sinais' | 'hierarquia' | 'placa-escondida' | 'preferencia' | 'pedestre' | 'emergencia' | 'formas' | 'r1-r2' | 'proibicoes' | 'velocidade' | 'proibe-movimento' | 'obriga-movimento' | 'advertencia' | 'avisos' | 'indicacao' | 'distancias' | 'marcas-cores' | 'marcas-linhas' | 'marcas-transversais' | 'semaforo' | 'semaforo-pisca' | 'naturezas' | 'penalidades' | 'suspensao' | 'cassacao' | 'velocidade-sinal' | 'celular-cinto' | 'alcool' | 'recusa-racha' | 'crimes-vitima' | 'crimes-perigo' | 'auto-notificacao' | 'defesa-recurso' | 'defensiva' | 'fatores' | 'manutencao' | 'freios-luzes' | 'posicao' | 'retrovisores' | 'reacao' | 'distracao' | 'dois-segundos' | 'velocidade-via' | 'chuva' | 'neblina' | 'sequencia' | 'calma' | 'telefones' | 'ligacao' | 'sinalizar' | 'passos' | 'riscos' | 'fogo-cabos' | 'contato' | 'cuidados' | 'nao-fazer' | 'lei';

export const VIDEOS: Record<VideoId, { falas: string[] }> = {
  // cartão c3-lado-direito (CTB art. 28 e art. 29, I, II e IV)
  faixas: {
    falas: [
      'No Brasil, o trânsito anda pelo lado direito da via.',
      'Quando a pista tem várias faixas no mesmo sentido, cada faixa tem um uso.',
      'As faixas da direita são dos veículos mais lentos e maiores, como caminhões e ônibus.',
      'As faixas da esquerda são para ultrapassar e para quem anda mais rápido.',
      'Para passar o caminhão, vá para a faixa à esquerda dele e depois volte.',
      'Guarde distância para a frente, para os lados e da beirada da pista.',
      'Quanto maior a velocidade, a chuva ou o movimento, maior deve ser o espaço.',
      'E dirija sempre com atenção, com o carro sob controle.',
      'Para guardar: direita para andar devagar, esquerda para passar.',
    ],
  },
  // cartão c3-calcada-acostamento (CTB art. 29, V e § 2º; Anexo I)
  acostamento: {
    falas: [
      'A calçada é das pessoas a pé.',
      'O acostamento, a faixa ao lado da pista na estrada, é para emergências.',
      'Nenhum dos dois é caminho para carro.',
      'O carro só passa sobre a calçada para entrar ou sair de uma casa, garagem ou estacionamento.',
      'O trânsito parou na rodovia? Andar pelo acostamento para passar à frente é proibido.',
      'Ele fica livre para quem tem uma emergência.',
      'No trânsito, quem é maior cuida de quem é menor.',
      'O caminhão cuida do carro. O carro cuida da moto e da bicicleta.',
      'E todos juntos cuidam dos pedestres.',
      'Para guardar: quanto maior, mais responsável. E o pedestre é de todos.',
    ],
  },
  // cartão c3-ultrapassar-como (CTB art. 29, IX, X e XI; art. 30; Anexo I)
  ultrapassar: {
    falas: [
      'Ultrapassar é sair da sua faixa, passar à frente de um veículo mais lento no mesmo sentido e voltar.',
      'É uma das manobras mais perigosas. Por isso, tem passos certos.',
      'Em regra, ultrapasse pela esquerda.',
      'Mas, se o veículo da frente sinalizou que vai entrar à esquerda, passe pela direita dele.',
      'Antes, olhe pelo retrovisor: ninguém atrás pode já estar ultrapassando você.',
      'Veja se o da frente não vai ultrapassar outro.',
      'E se a faixa ao lado está livre por um bom trecho.',
      'Ligue a seta, passe com distância para o lado e volte à sua faixa, de novo com a seta.',
      'E quem é ultrapassado não acelera. Se estiver na faixa da esquerda, vai para a da direita.',
      'Para guardar: olhe, sinalize, passe com espaço e volte sinalizando.',
    ],
  },
  // cartão c3-onde-nao-ultrapassar (CTB art. 31, 32 e 33; Anexo I)
  'nao-ultrapassar': {
    falas: [
      'Há lugares em que é proibido ultrapassar.',
      'São lugares em que você não enxerga quem vem de frente, ou em que há pessoas e trilhos por perto.',
      'Numa pista única de mão dupla, não ultrapasse nas curvas nem nas subidas sem boa visão.',
      'Nem nas passagens de nível, onde a via cruza o trilho do trem.',
      'Nem nas pontes e viadutos, nem nas faixas de pedestres, a não ser que a sinalização permita.',
      'Nos cruzamentos e perto deles, também não ultrapasse.',
      'Ônibus parado, com gente subindo ou descendo? Reduza, redobre a atenção ou pare.',
      'Alguém pode surgir na frente dele.',
      'Para guardar: se não dá para ver quem vem, não dá para passar.',
    ],
  },
  // cartão c3-seta (CTB art. 29, § 1º; arts. 34, 35 e 36)
  seta: {
    falas: [
      'Antes de ir para o lado, olhe em volta.',
      'A manobra não pode trazer perigo para quem vem atrás, vai à frente ou vai cruzar com você.',
      'Mudar de faixa, virar e fazer o retorno: tudo isso é ir para o lado.',
      'Em todos esses casos, avise antes, com a seta.',
      'Se a seta não funcionar, avise com o gesto de braço.',
      'Mudar de faixa vale para a esquerda ou para a direita, sempre com os mesmos cuidados.',
      'Vai sair de uma garagem para a rua? Quem já está na rua passa primeiro: carros e pedestres.',
      'Espere os dois passarem. Depois, entre.',
      'Para guardar: primeiro olhe, depois a seta, só então vire.',
    ],
  },
  // cartão c3-conversao (CTB art. 37, art. 38 e parágrafo único, art. 44-A, art. 45)
  conversao: {
    falas: [
      'Na hora de virar, a posição do carro conta.',
      'Para virar à direita, encoste o máximo no lado direito e faça a curva fechada, no menor espaço.',
      'Para virar à esquerda numa rua de mão dupla, chegue perto do meio da pista.',
      'Numa rua de mão única, encoste no lado esquerdo.',
      'Ao virar, dê passagem aos pedestres, aos ciclistas e a quem vem em sentido contrário.',
      'Na rodovia sem lugar próprio para virar à esquerda, espere no acostamento da direita e cruze quando der.',
      'Sinal verde não basta. Se você vai ficar parado no meio do cruzamento, não entre.',
      'Virar à direita no sinal vermelho, só onde a sinalização permitir.',
      'Para guardar: verde não é ordem de entrar. Só entre se tiver espaço para sair.',
    ],
  },
  // cartão c3-farois (CTB art. 40, I e II, §§ 1º e 2º)
  farois: {
    falas: [
      'O farol serve para você ver e, principalmente, para ser visto.',
      'À noite, use a luz baixa.',
      'De dia também, nos túneis e com chuva, neblina ou cerração.',
      'Numa estrada sem iluminação, use a luz alta.',
      'Mas troque pela baixa quando cruzar com um carro vindo de frente.',
      'E também quando estiver logo atrás de outro carro.',
      'Motos usam o farol baixo de dia e de noite. Ônibus nas faixas só deles também.',
      'Carro sem luz própria para o dia acende o farol de dia nas rodovias de pista simples, fora da cidade.',
      'Para guardar: alguém de frente ou logo à frente? Luz baixa.',
    ],
  },
  // cartão c3-pisca-buzina (CTB art. 40, III e V; art. 41; art. 42)
  'pisca-buzina': {
    falas: [
      'Piscar o farol, ligar o pisca-alerta e buzinar são avisos.',
      'Por isso, cada um só vale nas situações certas.',
      'Piscar o farol é trocar a luz baixa e a alta bem rápido.',
      'Serve para avisar o carro da frente que você vai ultrapassar.',
      'Ou para avisar um perigo a quem vem de frente.',
      'O pisca-alerta é para o veículo parado na via, numa emergência, ou quando a regra do local mandar.',
      'A buzina é só um toque breve, para evitar um acidente.',
      'Fora da cidade, o toque breve também avisa que você vai ultrapassar.',
      'E não freie de repente, a não ser por segurança.',
      'Para guardar: buzina é aviso de perigo, não de pressa.',
    ],
  },
  // cartão c3-parada-estacionamento (CTB art. 46; art. 47 e parágrafo único; Anexo I)
  parada: {
    falas: [
      'Parar e estacionar parecem a mesma coisa, mas não são.',
      'A diferença é o tempo e o motivo.',
      'Parada é parar só o tempo de alguém subir ou descer do carro.',
      'Estacionamento é ficar parado por mais tempo que isso.',
      'Carregar ou descarregar mercadorias também conta como estacionamento.',
      'Onde é proibido estacionar, a parada só pode durar o tempo de alguém subir ou descer.',
      'E sem atrapalhar os carros e os pedestres.',
      'Se o carro ficar parado na via por uma emergência, sinalize o local na hora.',
      'Para guardar: subiu ou desceu e foi embora, é parada. Ficou, é estacionamento.',
    ],
  },
  // cartão c3-posicao-portas (CTB art. 48, caput e §§ 1º e 2º; art. 49 e parágrafo único)
  portas: {
    falas: [
      'Não basta saber onde parar. A posição do veículo também tem regra.',
      'O carro fica no sentido do trânsito, paralelo à beirada da pista e junto ao meio-fio.',
      'A moto fica de frente ou de traseira para o meio-fio, formando um L, e junto a ele.',
      'Isso vale quando a sinalização não mandar outra coisa.',
      'Na estrada com acostamento, pare fora da pista.',
      'Antes de abrir a porta, olhe se não vem ninguém: carro, moto, bicicleta ou pedestre.',
      'Os passageiros sobem e descem pelo lado da calçada. Só o motorista usa o outro lado.',
      'Para guardar: carro paralelo, moto em L, porta só depois de olhar.',
    ],
  },
  'velocidade-estrada': {
    falas: [
      'Fora da cidade, o limite de velocidade depende do tipo de via e do veículo.',
      'Rodovia é a via rural com asfalto. Estrada é a via rural de terra.',
      'Na rodovia de pista dupla, sem placa: carros, caminhonetes e motos vão até 110 quilômetros por hora.',
      'Os outros veículos, como caminhões e ônibus, até 90.',
      'Na rodovia de pista simples, sem placa: carros, caminhonetes e motos até 100. Os outros, até 90.',
      'Na estrada de terra, sem placa: 60 quilômetros por hora.',
      'Mas a placa sempre vem primeiro. Se ela marca 80, vale 80 para todos.',
      'E a velocidade mínima é a metade da máxima. Andar devagar demais sem motivo também atrapalha.',
      'Para guardar: pista dupla 110, simples 100, terra 60. Mínima: metade.',
    ],
  },
  cinto: {
    falas: [
      'Em qualquer viagem, curta ou longa, o corpo precisa estar protegido.',
      'O cinto de segurança é obrigatório para o motorista e para todos os passageiros, em todas as vias.',
      'Vale no banco da frente e no banco de trás.',
      'Criança com menos de 10 anos e menos de um metro e quarenta e cinco vai no banco de trás.',
      'E na proteção certa para a idade, o peso e a altura: bebê conforto, cadeirinha ou assento de elevação.',
      'Na moto, quem pilota usa capacete com viseira ou óculos de proteção.',
      'Pilota com as duas mãos no guidão e com roupa de proteção.',
      'O passageiro também usa capacete e roupa de proteção, e vai sentado atrás de quem pilota.',
      'Para guardar: todo mundo de cinto, criança atrás, capacete fechado.',
    ],
  },
  // cartão c-tipos-sinais (CTB art. 87; Anexo I)
  sinais: {
    falas: [
      'Sinal de trânsito é tudo o que dá um recado a quem dirige ou anda na rua.',
      'A lei diz que existem só seis tipos de sinal.',
      'As placas, em pé nos postes, são os sinais verticais.',
      'As pinturas no chão, como a faixa de pedestres e as linhas da pista, são os sinais horizontais.',
      'Os semáforos são os sinais luminosos.',
      'O apito do agente de trânsito é o sinal sonoro.',
      'Os movimentos de braço do agente são gestos. Os do motorista também.',
      'E os dispositivos auxiliares, como cones e tachões, ajudam a sinalizar.',
      'Para guardar: placa, pintura, luz, som, gesto e auxiliar.',
    ],
  },
  // cartão c-hierarquia (CTB art. 89; art. 61, §§ 1º e 2º)
  hierarquia: {
    falas: [
      'Às vezes dois sinais parecem dizer coisas diferentes. A lei já definiu quem manda mais.',
      'Pense numa escada: quem está no degrau de cima manda em quem está embaixo.',
      'Em primeiro lugar, o agente de trânsito. O que ele mandar vale mais que tudo.',
      'Em segundo, o semáforo. Ele vale mais que as placas e as pinturas no chão.',
      'Em terceiro, os outros sinais: as placas e as marcas no chão.',
      'Em quarto, as regras gerais da lei, como o limite de velocidade que vale quando não há placa.',
      'O semáforo está vermelho, mas o agente faz sinal para você seguir: você segue.',
      'A lei tem um limite geral, mas a rua tem uma placa com outro número: vale a placa.',
      'Para guardar: agente, semáforo, sinais e normas. Tem placa? Vale a placa.',
    ],
  },
  // cartão c-sinalizacao-falha (CTB art. 90 e § 1º)
  'placa-escondida': {
    falas: [
      'Às vezes uma placa fica atrás de uma árvore, apagada ou no lugar errado.',
      'Se a sinalização é insuficiente ou errada, você não pode ser punido por não obedecer àquele sinal.',
      'Quem responde pela placa é o órgão de trânsito responsável pela via.',
      'Não é o motorista, nem o dono da casa em frente.',
      'Mas as regras gerais continuam valendo.',
      'Placa escondida não quer dizer que tudo está liberado.',
      'Para guardar: placa que não se vê não pune, mas a regra geral continua.',
    ],
  },
  // cartão c-preferencia (CTB art. 29, III, e art. 44)
  preferencia: {
    falas: [
      'Preferência é o direito de passar primeiro.',
      'Se o cruzamento tem placa ou semáforo, obedeça a eles.',
      'Se não tem nada, faça três perguntas, nesta ordem.',
      'Primeira: um dos carros está numa rodovia? Passa quem está na rodovia.',
      'Segunda: é uma rotatória? Passa quem já está girando nela. Quem vai entrar espera.',
      'Terceira: nenhum dos dois? Passa quem vem pela sua direita.',
      'Tamanho do veículo, velocidade e quem chegou primeiro não contam.',
      'E chegue a qualquer cruzamento devagar, pronto para parar.',
      'Para guardar: rodovia, rotatória, direita.',
    ],
  },
  // cartão c-pedestre (CTB art. 70 e art. 214)
  pedestre: {
    falas: [
      'Pedestre é quem está a pé. É a parte mais frágil do trânsito.',
      'Na faixa sem semáforo, quem está atravessando passa primeiro. Você para e espera.',
      'Na faixa com semáforo, vale o semáforo.',
      'Mas, se o sinal abrir para você e ainda houver alguém na faixa, essa pessoa termina a travessia primeiro.',
      'Vai virar à direita e o pedestre já está na faixa? Pare e espere ele chegar do outro lado.',
      'Não dar a preferência ao pedestre na faixa é infração gravíssima, a mais séria.',
      'Para guardar: pé na faixa, pé no freio.',
    ],
  },
  // cartão c-emergencia (CTB art. 29, VII, "a")
  emergencia: {
    falas: [
      'Ambulância, bombeiros e polícia em urgência precisam chegar rápido.',
      'Repare: sirene tocando e luzes piscando são o sinal de urgência.',
      'Deixe livre a faixa da esquerda.',
      'Vá para a direita e pare, se for necessário.',
      'Para guardar: sirene tocou, direita e calma.',
    ],
  },
  // cartão c-formas (MBST vol. I item 3.6; vol. II item 3.5, A-18, A-32b)
  formas: {
    falas: [
      'Antes de ler o desenho, olhe a forma e a cor da placa.',
      'Placa redonda, em vermelho, preto e branco, é de regulamentação: ela dá uma ordem.',
      'Ordem é algo que você é obrigado a fazer, ou proibido de fazer.',
      'Há duas exceções: o PARE tem oito lados, e o Dê a preferência é um triângulo.',
      'Placa amarela, em forma de losango, é de advertência: ela dá um aviso.',
      'Por exemplo: a lombada desenhada avisa que há uma lombada à frente.',
      'E a pessoa na faixa avisa que há uma faixa de pedestres adiante.',
      'Para guardar: redonda manda, amarela em losango avisa.',
    ],
  },
  // cartão c-r1-r2 (MBST vol. I, R-1 e R-2; CTB arts. 208 e 258)
  'r1-r2': {
    falas: [
      'Duas placas parecidas pedem coisas diferentes: o PARE e o Dê a preferência.',
      'O PARE tem oito lados. Pare sempre, mesmo sem ninguém vindo.',
      'Depois de parar, olhe e só siga quando for seguro.',
      'Passar direto pelo PARE é infração gravíssima, como furar o sinal vermelho.',
      'O Dê a preferência é um triângulo de ponta para baixo.',
      'Reduza e deixe passar quem já está na via. Pare só se precisar.',
      'As duas placas valem mais que a regra de quem vem pela direita.',
      'Para guardar: oito lados, pare sempre. Triângulo de cabeça para baixo, eu cedo.',
    ],
  },
  // cartão c-proibicoes (MBST vol. I, R-3, R-6a, R-6c, R-7)
  proibicoes: {
    falas: [
      'Muitas placas redondas mostram um desenho cortado por uma barra vermelha.',
      'A barra quer dizer: não pode.',
      'A seta para a frente, cortada pela barra, é sentido proibido: não entre por ali.',
      'A letra E com uma barra é proibido estacionar. Parar só para alguém descer ainda pode.',
      'A letra E com duas barras em X é proibido parar e estacionar.',
      'Dois carros lado a lado, cortados por uma barra, é proibido ultrapassar.',
      'Para guardar: uma barra, não estaciona. Um X, nem para.',
    ],
  },
  // cartão c-velocidade (MBST vol. I, R-19; CTB art. 61, § 1º, I)
  velocidade: {
    falas: [
      'O limite de velocidade é o máximo que você pode andar.',
      'A placa redonda com um número mostra esse limite, a partir dali.',
      'Sem placa, na cidade, vale o limite da lei, pelo tipo de via.',
      'Via de trânsito rápido, sem semáforo nem cruzamento: oitenta quilômetros por hora.',
      'Via arterial, a avenida com semáforos: sessenta.',
      'Via coletora, que liga o bairro às avenidas: quarenta.',
      'Via local, a rua do bairro: trinta.',
      'Mas, se houver placa, vale a placa, mesmo com outro número.',
      'Para guardar: oitenta, sessenta, quarenta, trinta, do mais rápido para a rua do bairro.',
    ],
  },
  // cartão c2-proibe-movimento (MBST Vol. I: R-4a e R-5a)
  'proibe-movimento': {
    falas: [
      'Algumas placas redondas proíbem um movimento.',
      'Elas mostram o movimento desenhado, e uma faixa vermelha em diagonal risca por cima.',
      'Seta virando à esquerda, riscada: proibido virar à esquerda.',
      'Seta em forma de U, riscada: proibido fazer o retorno, a volta para seguir no sentido contrário.',
      'Uma não vale pela outra: a placa de não virar à esquerda não proíbe o retorno.',
      'Para proibir os dois movimentos, o trânsito coloca as duas placas.',
      'Para guardar: seta virando é conversão, seta em U é retorno. Riscada de vermelho, é proibido.',
    ],
  },
  // cartão c2-obriga-movimento (MBST Vol. I: R-26 e R-33)
  'obriga-movimento': {
    falas: [
      'Outras placas redondas não proíbem: elas mandam fazer um movimento.',
      'Nelas, o desenho aparece sem a faixa vermelha. A seta é uma ordem.',
      'Seta reta para cima: siga em frente. Você é obrigado a seguir em frente.',
      'Ela fala só do movimento no cruzamento. Não diz se a rua é de mão única ou de mão dupla.',
      'Setas em círculo: é a placa da rotatória.',
      'Ela manda circular no sentido anti-horário, o contrário do ponteiro do relógio, com a ilha do seu lado esquerdo.',
      'Para guardar: sem risco vermelho, faça o que a seta mostra.',
    ],
  },
  // cartão c2-advertencia (MBST Vol. II: itens 3.1 e 3.5; A-24)
  advertencia: {
    falas: [
      'A placa amarela em losango é a placa de advertência, a placa de aviso.',
      'Ela não dá ordem. Ela avisa que existe um perigo ou uma situação diferente logo à frente.',
      'Ela é usada quando o perigo não é fácil de perceber sozinho.',
      'Em geral, ela pede: reduza a velocidade e redobre a atenção.',
      'A forma é um quadrado com uma ponta para cima. A cor é amarela, com desenho preto.',
      'A exceção é a placa de obras: ela é laranja.',
      'Viu a placa de obras? Tire o pé e fique atento a máquinas e pessoas.',
      'Quando o perigo acaba, a placa deve ser retirada.',
      'Para guardar: amarelo avisa. Laranja avisa que é obra.',
    ],
  },
  // cartão c2-advertencia-exemplos (MBST Vol. II: A-12, A-14, A-15 e A-41)
  avisos: {
    falas: [
      'Muitas placas de aviso preparam você para outra coisa que vem logo depois.',
      'O semáforo desenhado avisa: tem um semáforo adiante.',
      'Você ainda não vê o semáforo, mas já reduz e se prepara para parar.',
      'A placa PARE desenhada no losango avisa que, adiante, existe uma placa PARE. Ela só avisa: quem manda parar é a placa PARE.',
      'As setas em círculo no losango avisam: tem uma rotatória adiante.',
      'O X amarelo marca o lugar onde a rua cruza o trilho do trem. Ele vem junto com a placa PARE ou com semáforo.',
      'Esta placa amarela avisa: a altura adiante é limitada. Logo depois vem a placa redonda, com a altura máxima permitida. Veículo mais alto que isso não passa.',
      'Para guardar: a placa amarela conta antes o que vem pela frente.',
    ],
  },
  // cartão c2-indicacao (MBST vol. III, itens 2.1, 2.2 e 4.1 a 4.6)
  indicacao: {
    falas: [
      'Existe um terceiro tipo de placa: a de indicação. Ela não manda e não avisa de perigo.',
      'Ela informa: para onde ir, quanto falta, onde você está e onde encontrar serviços. Quase todas são retangulares.',
      'A verde mostra o destino: cidades, bairros e direções, com setas e distâncias.',
      'Nesta placa, o Centro fica em frente e a Praia fica à direita. Siga a seta do lugar aonde você quer ir.',
      'A azul identifica: o nome da cidade, o quilômetro da rodovia, o pedágio. Ela também mostra serviços e postos de fiscalização.',
      'A marrom mostra atrativos turísticos, como parque, praia ou museu.',
      'A branca, com letras pretas, é educativa: lembra regras de bom comportamento.',
      'Para guardar: verde leva, azul serve, marrom passeia, branco educa.',
    ],
  },
  // cartão c2-distancias (MBST vol. III, item 4.2.2)
  distancias: {
    falas: [
      'Na estrada aparece uma placa verde com nomes de cidades e números.',
      'Os números são os quilômetros que faltam até cada lugar.',
      'As cidades vêm em ordem: a mais perto em cima, a mais longe embaixo.',
      'Nesta placa: doze, quarenta e cinco e noventa quilômetros. A primeira cidade é a que você alcança antes.',
      'Cada placa tem no máximo três destinos. Se houver mais, eles vão para outra placa.',
      'Para guardar: em cima, a mais perto.',
    ],
  },
  // cartão c2-marcas-cores (MBST vol. IV, item 3.4.2)
  'marcas-cores': {
    falas: [
      'As pinturas no asfalto também são sinais. E cada cor tem um trabalho diferente.',
      'A amarela separa os carros que vão dos que vêm. Do outro lado da linha amarela, vêm carros de frente.',
      'A amarela também marca lugares onde é proibido parar ou estacionar.',
      'A branca separa faixas do mesmo sentido: todo mundo vai para o mesmo lado.',
      'A branca também marca a borda da pista, a faixa de pedestres, a linha de retenção e as setas.',
      'A vermelha marca a ciclovia e a ciclofaixa.',
      'A azul é o fundo do símbolo nas vagas especiais, como as de pessoa com deficiência.',
      'Para guardar: amarelo divide quem vai de quem vem. Branco organiza quem vai junto.',
    ],
  },
  // cartão c2-marcas-linhas (MBST vol. IV, item 4)
  'marcas-linhas': {
    falas: [
      'O desenho da linha muda tudo. Linha cheia é um muro pintado. Linha tracejada é uma porta, que pode ser usada com cuidado.',
      'A amarela contínua, simples ou dupla, proíbe ultrapassar e mudar de lado.',
      'Só pode cruzar para entrar ou sair de um imóvel à beira da via.',
      'A amarela tracejada mostra onde pode ultrapassar e mudar de lado, sempre com segurança.',
      'A branca contínua, entre faixas do mesmo sentido, proíbe ultrapassar e trocar de faixa.',
      'A branca tracejada só organiza as faixas. Pode trocar de faixa com cuidado e dando seta.',
      'Na estrada com amarela contínua no meio, você não ultrapassa o caminhão, mesmo que ele esteja devagar.',
      'Para guardar: cheia, não cruza. Tracejada, cruza com cuidado.',
    ],
  },
  // cartão c2-marcas-transversais (MBST vol. IV, itens 5.1, 5.4 e 8.2.8)
  'marcas-transversais': {
    falas: [
      'Algumas pinturas atravessam a pista de um lado ao outro. Elas mostram onde parar e por onde as pessoas passam.',
      'A linha de retenção é uma linha branca larga. É o limite onde você deve parar, como no semáforo vermelho ou na placa PARE.',
      'A faixa de pedestres pode ser zebrada ou ter duas linhas paralelas. Ela dá prioridade de passagem aos pedestres, nos casos da lei.',
      'No sinal vermelho, você para antes da linha de retenção, sem ficar em cima da faixa de pedestres.',
      'E a vaga com o símbolo de pessoa idosa é reservada a carros dirigidos por pessoas com sessenta anos ou mais.',
      'Para guardar: pare antes da linha. A faixa é do pedestre.',
    ],
  },
  // cartão c2-semaforo (MBST vol. V, Tabela 3.1 e itens 2.2.2 e 2.2.3)
  semaforo: {
    falas: [
      'O semáforo conversa com você por cores. Cada cor pede uma atitude.',
      'Verde: você pode seguir, respeitando as regras.',
      'Amarelo: o seu direito de passar está acabando. Pare, a não ser que não dê para parar com segurança.',
      'Vermelho: proibido passar. Você é obrigado a parar.',
      'As luzes ficam nesta ordem: vermelho, amarelo e verde, de cima para baixo. No semáforo deitado, da esquerda para a direita.',
      'E elas acendem nesta sequência: verde, amarelo, vermelho, e de volta ao verde.',
      'O amarelo acendeu e você ainda está longe? Freie com calma e pare.',
      'Se você já está quase em cima da linha e frear seria perigoso, siga com atenção.',
      'Para guardar: amarelo não é acelera. É pare, se der para parar com segurança.',
    ],
  },
  // cartão c2-semaforo-pisca (MBST vol. V, Tabelas 3.1 e 3.2 e item 2.2.3)
  'semaforo-pisca': {
    falas: [
      'Às vezes a luz fica piscando. Isso também é um recado, diferente da luz acesa direto.',
      'Amarelo piscando, para os carros, quer dizer perigo ou obstáculo. Reduza a velocidade e siga as regras.',
      'De madrugada, o cruzamento está com amarelo piscando. Ninguém tem o verde.',
      'Chegue devagar, olhe para os lados e siga as regras de preferência.',
      'No semáforo de pedestres, o vermelho piscando avisa: quem ainda não começou a atravessar não começa.',
      'Quem já está atravessando termina a travessia.',
      'A sequência dele é: verde, vermelho piscando, vermelho, e de volta ao verde.',
      'Para guardar: pisca-pisca amarelo, devagar e atenção.',
    ],
  },
  // cartão c4-naturezas (CTB art. 258, I a IV e § 2º; art. 259, I a IV; art. 252, VI)
  naturezas: {
    falas: [
      'Toda infração tem uma natureza. Ela diz o quanto a infração é séria.',
      'São quatro naturezas: leve, média, grave e gravíssima.',
      'A natureza define o valor da multa e quantos pontos vão para o seu registro de habilitação.',
      'Leve: multa de oitenta e oito reais e trinta e oito centavos, e três pontos.',
      'Média: cento e trinta reais e dezesseis centavos, e quatro pontos.',
      'Grave: cento e noventa e cinco reais e vinte e três centavos, e cinco pontos.',
      'Gravíssima: duzentos e noventa e três reais e quarenta e sete centavos, e sete pontos.',
      'Em algumas gravíssimas, muito perigosas, a multa é multiplicada: três, cinco ou até dez vezes.',
      'Esse número é o fator multiplicador.',
      'Um exemplo: dirigir com fone de ouvido ligado ao celular é infração média. Multa de cento e trinta reais e dezesseis centavos, e quatro pontos.',
      'Para guardar: leve três, média quatro, grave cinco, gravíssima sete.',
    ],
  },
  // cartão c4-penalidades (CTB art. 256; art. 267; art. 269, I, II e III; art. 167)
  penalidades: {
    falas: [
      'Quem comete uma infração recebe uma penalidade. A penalidade é a punição.',
      'Às vezes, o agente também toma uma providência na hora, para corrigir o problema. É a medida administrativa.',
      'As penalidades são: advertência por escrito, multa e suspensão do direito de dirigir.',
      'E também: cassação da CNH, cassação da Permissão para Dirigir e curso de reciclagem.',
      'Infração leve ou média, sem nenhuma outra infração nos últimos doze meses? Em vez de multa, vem a advertência por escrito.',
      'As medidas administrativas são: reter o veículo, remover o veículo e recolher a CNH.',
      'Reter: o carro fica parado até o problema ser resolvido.',
      'Remover: o carro é levado embora do local.',
      'Um exemplo: o passageiro está sem cinto. A infração é grave, e vem a multa. Essa é a penalidade.',
      'E o carro fica retido até ele colocar o cinto. Essa é a medida administrativa.',
      'Para guardar: penalidade pune. Medida administrativa corrige na hora.',
    ],
  },
  // cartão c4-suspensao (CTB art. 261, I, II e §§ 1º, 2º, 3º e 5º; art. 268, II)
  suspensao: {
    falas: [
      'Os pontos das infrações vão somando no seu registro.',
      'Se passarem do limite em doze meses, o direito de dirigir é suspenso. Você fica um tempo proibido de dirigir.',
      'O limite de pontos depende das infrações gravíssimas.',
      'Com duas ou mais gravíssimas, o limite é vinte pontos.',
      'Com uma gravíssima, trinta pontos.',
      'Sem nenhuma gravíssima, quarenta pontos.',
      'Quem dirige como trabalho, ganhando por isso, é suspenso com quarenta pontos, sejam as infrações quais forem.',
      'Pelos pontos, a suspensão dura de seis meses a um ano.',
      'Algumas infrações, como dirigir depois de beber, já trazem a suspensão sozinhas.',
      'A CNH só volta depois de cumprir o prazo e fazer o curso de reciclagem. E os pontos são zerados.',
      'Para guardar: duas gravíssimas, vinte. Uma, trinta. Nenhuma, quarenta.',
    ],
  },
  // cartão c4-cassacao (CTB art. 263, I, II, III e § 2º; art. 268, II, III e IV)
  cassacao: {
    falas: [
      'A cassação é mais séria que a suspensão. A pessoa perde a habilitação.',
      'Para voltar a dirigir, ela precisa esperar e começar de novo.',
      'A CNH é cassada quando a pessoa dirige com o direito de dirigir suspenso.',
      'Também quando ela repete, em doze meses, certas infrações gravíssimas.',
      'Dirigir veículo de outra categoria, ou entregar o carro a quem não pode dirigir.',
      'Dirigir sob efeito de álcool, fazer racha e manobras perigosas.',
      'E quando a pessoa é condenada pela Justiça por crime de trânsito.',
      'Depois de dois anos, ela pode pedir a reabilitação, refazendo todos os exames.',
      'O curso de reciclagem é obrigatório para quem foi suspenso e para quem contribuiu para um sinistro grave.',
      'Também para quem foi condenado por crime de trânsito.',
      'Para guardar: dirigir suspenso dá cassação.',
    ],
  },
  // cartão c4-velocidade-sinal (CTB art. 218, I, II e III; art. 208; art. 203)
  'velocidade-sinal': {
    falas: [
      'Algumas infrações caem muito na prova: correr demais, avançar o sinal vermelho e ultrapassar onde não pode.',
      'Primeiro, a velocidade. A conta é feita sobre a velocidade máxima da via.',
      'Até vinte por cento acima da velocidade máxima: infração média.',
      'Mais de vinte até cinquenta por cento acima: grave.',
      'Mais de cinquenta por cento acima: gravíssima, com multa três vezes maior e suspensão do direito de dirigir.',
      'Um exemplo: numa via de sessenta quilômetros por hora, quem passa a cem está mais de cinquenta por cento acima. É gravíssima, com suspensão.',
      'Avançar o sinal vermelho ou a parada obrigatória: gravíssima.',
      'Ultrapassar pela contramão em lugares perigosos também é gravíssima, com multa cinco vezes maior.',
      'Em curva ou subida sem visibilidade, e na faixa de pedestres.',
      'Em ponte, viaduto ou túnel, e sobre a linha amarela contínua.',
      'Para guardar: até vinte por cento, média. Até cinquenta, grave. Mais que isso, gravíssima.',
    ],
  },
  // cartão c4-celular-cinto (CTB art. 252, V, VI e parágrafo único; art. 167; art. 168; art. 244, I e II)
  'celular-cinto': {
    falas: [
      'Distração e falta de proteção também são infração.',
      'Olhar o celular por um segundo já basta para causar um sinistro.',
      'Segurar ou mexer no celular enquanto dirige: gravíssima.',
      'Dirigir com fones de ouvido ligados ao som ou ao celular: média.',
      'Dirigir com uma mão só: média.',
      'Pode tirar a mão para fazer sinal de braço, trocar a marcha ou usar os comandos do carro.',
      'Condutor ou passageiro sem cinto: grave.',
      'Levar criança sem seguir as regras de segurança: gravíssima.',
      'Moto com piloto ou passageiro sem capacete: gravíssima, com suspensão do direito de dirigir.',
      'Um exemplo: com o carro andando, você pega o celular para ver o mapa. É gravíssima. Programe o mapa antes de sair, com o carro parado.',
      'Para guardar: celular na mão, gravíssima. Fone, média.',
    ],
  },
  // cartão c4-alcool (CTB art. 165; art. 276; art. 263, II)
  alcool: {
    falas: [
      'O Código pune qualquer quantidade de álcool no corpo de quem dirige.',
      'Não existe "só um copo". Qualquer concentração no sangue ou no ar dos pulmões já é infração.',
      'Dirigir sob efeito de álcool ou de outra substância psicoativa é gravíssima.',
      'A multa é dez vezes maior: dois mil, novecentos e trinta e quatro reais e setenta centavos.',
      'E o direito de dirigir fica suspenso por doze meses.',
      'Na hora, o agente recolhe a CNH e retém o veículo.',
      'Repetiu em doze meses? A multa dobra e a habilitação é cassada.',
      'O aparelho tem uma pequena margem de erro, definida pelo Contran.',
      'Ela existe por causa do aparelho. Não é permissão para beber.',
      'Um exemplo: depois de uma taça de vinho no jantar, não dirija. Chame um táxi, um carro de aplicativo ou alguém que não bebeu.',
      'Para guardar: se beber, não dirija. Nem um copo.',
    ],
  },
  // cartão c4-recusa-racha (CTB art. 165-A; art. 277, caput e § 3º; arts. 173, 174 e 175)
  'recusa-racha': {
    falas: [
      'Recusar o bafômetro não livra ninguém da punição.',
      'Quem é parado numa fiscalização ou se envolve num sinistro pode passar pelo teste do bafômetro, por exame ou por perícia.',
      'Recusar o teste tem as mesmas penalidades de dirigir sob efeito de álcool.',
      'Gravíssima, multa dez vezes maior e suspensão por doze meses.',
      'E transformar a rua em pista de corrida é uma das infrações mais graves do Código.',
      'Racha e competição sem permissão são gravíssimas.',
      'Manobras perigosas também: arrancada brusca, derrapagem e freada com os pneus arrastando.',
      'Em todos esses casos: multa dez vezes maior e suspensão do direito de dirigir.',
      'O agente recolhe a CNH e remove o veículo.',
      'Um exemplo: no semáforo, dois carros arrancam lado a lado para ver quem chega primeiro. Isso é racha.',
      'Para guardar: recusar o bafômetro custa o mesmo que beber.',
    ],
  },
  // cartão c4-crimes-vitima (CTB art. 302, caput e § 3º; art. 303; art. 304; art. 305; art. 301)
  'crimes-vitima': {
    falas: [
      'Algumas atitudes no trânsito não são só infração: são crime.',
      'Aí quem julga é a Justiça, e a pena pode ser de prisão.',
      'Matar alguém sem querer, dirigindo, é homicídio culposo.',
      'A pena é detenção de dois a quatro anos, e suspensão ou proibição de dirigir.',
      'Se o motorista estava sob efeito de álcool ou de droga, a pena sobe: reclusão de cinco a oito anos.',
      'Ferir alguém sem querer é lesão corporal culposa: detenção de seis meses a dois anos.',
      'Deixar de socorrer a vítima é crime, mesmo que outra pessoa tenha socorrido.',
      'Fugir do local para não ser responsabilizado também é crime.',
      'Quem presta socorro pronto e completo à vítima não é preso em flagrante e não paga fiança.',
      'Um exemplo: houve um atropelamento. O motorista para, sinaliza o local e chama o socorro. Ele agiu certo.',
      'Para guardar: socorrer a vítima é dever e protege você.',
    ],
  },
  // cartão c4-crimes-perigo (CTB art. 306, § 1º; arts. 307 a 311)
  'crimes-perigo': {
    falas: [
      'Alguns crimes acontecem mesmo que ninguém se machuque. Basta colocar as pessoas em perigo.',
      'Dirigir com zero vírgula três miligrama de álcool por litro de ar no bafômetro, ou mais, é crime.',
      'Também conta seis decigramas por litro de sangue, ou sinais de que a capacidade de dirigir está alterada.',
      'A pena é detenção de seis meses a três anos, multa e suspensão ou proibição de dirigir.',
      'Participar de racha na via pública, gerando risco, também é crime: detenção de seis meses a três anos.',
      'Se alguém se ferir gravemente ou morrer, a pena é maior.',
      'Dirigir sem habilitação, gerando perigo, é crime. Entregar a direção a quem não é habilitado, ou não tem condições de dirigir, também.',
      'Nos dois casos: detenção de seis meses a um ano, ou multa.',
      'Dirigir com o direito de dirigir suspenso também é crime.',
      'Velocidade incompatível perto de escolas, hospitais ou lugares com muita gente, gerando perigo: detenção de seis meses a um ano, ou multa.',
      'Um exemplo: você empresta o carro a um amigo que não tem CNH. Mesmo que nada aconteça, você pode responder por crime.',
      'Para guardar: não precisa ter vítima para ser crime.',
    ],
  },
  // cartão c4-auto-notificacao (CTB art. 280, § 3º; art. 281, § 1º, II; art. 257, §§ 2º, 3º e 7º; art. 260)
  'auto-notificacao': {
    falas: [
      'Quando o agente vê uma infração, ele registra no auto de infração.',
      'Ele registra mesmo quando não consegue parar o veículo.',
      'Depois, o dono do veículo recebe um aviso oficial: a notificação.',
      'Primeiro chega a notificação da autuação. Se a multa for aplicada, chega a da penalidade.',
      'A notificação da autuação precisa ser expedida em até trinta dias. Se passar desse prazo, o auto é arquivado.',
      'Se quem dirigia não era o dono, ele pode indicar o condutor em até trinta dias da notificação.',
      'Sem indicação, a infração fica com o principal condutor cadastrado ou, se não houver, com o proprietário.',
      'O proprietário responde pelos documentos e pela conservação do carro.',
      'Quem dirige responde pelo que faz ao volante.',
      'A multa é aplicada pelo órgão responsável pela via onde a infração aconteceu.',
      'Um exemplo: seu irmão pegou seu carro e avançou o sinal vermelho. Quando chegar a notificação, indique ele como condutor dentro do prazo, para os pontos irem para a CNH dele.',
      'Para guardar: não era você? Indique o condutor em trinta dias.',
    ],
  },
  // cartão c4-defesa-recurso (CTB art. 281-A; art. 282, §§ 4º e 5º; arts. 285, 288 e 289; art. 284, caput e §§ 1º e 2º)
  'defesa-recurso': {
    falas: [
      'Você tem direito de se defender de uma multa. E, se preferir pagar, pode ter desconto.',
      'Depois da notificação da autuação, você tem pelo menos trinta dias para a defesa prévia.',
      'Se a multa for aplicada, chega a notificação da penalidade. Ela dá pelo menos trinta dias para recorrer.',
      'Essa data também é o vencimento da multa.',
      'O primeiro recurso é julgado pela JARI, a Junta Administrativa de Recursos de Infrações.',
      'Contra a decisão da JARI, cabe novo recurso em trinta dias. Em geral, ele vai para o CETRAN do seu estado. No Distrito Federal, o CONTRANDIFE.',
      'Pagar até o vencimento: você paga oitenta por cento do valor, ou seja, vinte por cento de desconto.',
      'E pagar não impede de recorrer.',
      'Quem aderiu ao sistema de notificação eletrônica antes de receber a notificação, e abre mão da defesa e do recurso, paga sessenta por cento: quarenta por cento de desconto.',
      'Um exemplo: chegou uma multa grave de cento e noventa e cinco reais e vinte e três centavos, e você não vai recorrer.',
      'Pagando até o vencimento, você paga oitenta por cento: cento e cinquenta e seis reais e dezoito centavos.',
      'Para guardar: defesa prévia, JARI, CETRAN. Pagou em dia: vinte por cento de desconto.',
    ],
  },
  // cartão c5-defensiva (manual de direção defensiva DENATRAN 2005, p. 12 e 13)
  defensiva: {
    falas: [
      'Direção defensiva é dirigir prevendo o perigo antes que ele aconteça.',
      'Quem dirige assim enxerga o risco cedo e tem tempo de tomar a decisão certa.',
      'É reconhecer antes as situações de perigo e prever o que pode acontecer com você, com quem está no veículo e com os outros na via.',
      'Sinistro de trânsito não acontece por acaso, por azar ou por destino.',
      'Na grande maioria dos sinistros existe o fator humano: falha de quem dirige ou de quem anda a pé.',
      'Se o perigo podia ser previsto, o sinistro podia ser evitado.',
      'Um exemplo: uma bola rola para a rua entre dois carros estacionados.',
      'Quem dirige na defensiva tira o pé e se prepara para parar.',
      'Pode vir uma criança correndo atrás dela.',
      'Para guardar: prever o perigo é o primeiro passo para evitá-lo.',
    ],
  },
  // cartão c5-fatores (manual DENATRAN 2005, p. 13, 46 e 47; CTB art. 29, § 2º)
  fatores: {
    falas: [
      'Os riscos do trânsito vêm de cinco lugares. Olhar para cada um deles ajuda a perceber o perigo mais cedo.',
      'O veículo: freios, pneus, luzes e outros equipamentos precisam estar bons.',
      'O condutor: atenção, sono, álcool e emoções mudam o jeito de dirigir.',
      'A via: curvas, buracos, obras e cruzamentos pedem mais cuidado.',
      'O ambiente: chuva, neblina, vento e a luz do sol mudam a visão e a aderência.',
      'Aderência é o agarre do pneu no chão. Com pouca aderência, o veículo escorrega.',
      'E o comportamento das pessoas: o que você e os outros fazem na via.',
      'Pela lei, o veículo maior responde pela segurança do menor, e o motorizado pelo não motorizado.',
      'E todos juntos respondem pelo pedestre.',
      'Um exemplo: dirigindo um caminhão, Jorge vai passar por um ciclista. Ele reduz e deixa bastante espaço. O maior cuida do menor.',
      'Para guardar: veículo, condutor, via, ambiente e pessoas.',
    ],
  },
  // cartão c5-manutencao (manual DENATRAN 2005, p. 14 a 17; CTB art. 230, XVIII)
  manutencao: {
    falas: [
      'Todo veículo se desgasta com o uso.',
      'A manutenção preventiva revisa e troca as peças antes que elas falhem no meio do caminho.',
      'Siga os prazos do manual do proprietário e use profissionais habilitados.',
      'Antes de sair, confira o combustível, os níveis de óleo e de água e se as luzes acendem.',
      'Pneu murcho gasta mais rápido, deixa o veículo instável, aumenta o consumo e escorrega mais na água.',
      'Os sulcos do pneu tiram a água de baixo dele. O manual de direção defensiva orienta que eles tenham pelo menos um vírgula seis milímetro de profundidade.',
      'Volante vibrando pode ser o balanceamento das rodas.',
      'Veículo puxando para um lado pode ser a calibragem ou o alinhamento.',
      'O estepe, o pneu reserva, também precisa dessas conferências.',
      'Andar com o veículo em mau estado de conservação, comprometendo a segurança, é infração grave.',
      'Um exemplo: antes de viajar, Rita calibra os pneus com a pressão para carro carregado, como manda o fabricante, e confere o estepe.',
      'Para guardar: revisar antes evita quebrar no caminho.',
    ],
  },
  // cartão c5-freios-luzes (manual DENATRAN 2005, p. 19 a 21)
  'freios-luzes': {
    falas: [
      'Freios, direção, amortecedores e luzes ajudam você a fugir do perigo. Se um deles falha, o risco aumenta.',
      'Freio gasto precisa de mais distância para parar.',
      'Confira o nível do fluido e procure manchas embaixo do veículo.',
      'Freio a lona, comum nas rodas de trás, pode perder força por um momento quando molha numa poça.',
      'Então reduza e pise no freio algumas vezes, até ele voltar ao normal.',
      'ABS é o freio que não deixa as rodas travarem numa freada forte. Se a luz do ABS acender no painel, há problema no sistema.',
      'Amortecedores gastos podem fazer o veículo perder o controle e capotar, principalmente em curvas e freadas.',
      'Folga na direção faz o veículo puxar para um lado.',
      'Luz de freio queimada: quem vem atrás não percebe que você está freando.',
      'Seta queimada: ninguém entende a sua manobra.',
      'Um exemplo: depois de passar por uma rua alagada, Caio sente o freio fraco. Ele reduz e pisa no freio algumas vezes até o freio voltar ao normal.',
      'Para guardar: freio bom para parar. Luz boa para ser visto.',
    ],
  },
  // cartão c5-posicao (manual DENATRAN 2005, p. 22 e 23)
  posicao: {
    falas: [
      'A posição certa ao dirigir cansa menos e deixa você pronto para reagir rápido.',
      'Braços e pernas um pouco dobrados, sem esticar.',
      'Costas bem apoiadas no assento e no encosto, perto de noventa graus.',
      'O encosto de cabeça fica, de preferência, na altura dos olhos. Ele protege o pescoço numa batida.',
      'Mãos no volante como os ponteiros do relógio às nove horas e quinze minutos.',
      'Calcanhares apoiados no assoalho, o piso do veículo. Não descanse os pés nos pedais.',
      'Calçado bem preso ao pé, para pisar nos pedais rápido e com segurança.',
      'Um exemplo: antes de sair, Léo ajusta o banco até os braços ficarem um pouco dobrados.',
      'Ele sobe o encosto de cabeça até a altura dos olhos e troca o chinelo por um tênis.',
      'Para guardar: mãos às nove e quinze, braços dobrados, costas apoiadas.',
    ],
  },
  // cartão c5-retrovisores (manual DENATRAN 2005, p. 23, 24 e 44)
  retrovisores: {
    falas: [
      'Quanto mais você enxerga em volta, mais cedo percebe o perigo. Os espelhos ajudam, mas não mostram tudo.',
      'Retrovisor interno: ajuste para ver todo o vidro de trás. Não coloque objetos que tampem a visão.',
      'Retrovisores externos: ajuste até ver a lateral traseira do seu próprio veículo.',
      'Mesmo assim sobram pontos cegos: áreas em volta do veículo que você não vê pelos espelhos.',
      'Antes de manobrar, mexa a cabeça para ver por outro ângulo e olhe pela lateral.',
      'Preste atenção também ao barulho do motor dos outros veículos.',
      'Só faça a manobra se tiver certeza de que não vai causar um sinistro.',
      'Se o farol de quem vem atrás ofuscar pelo retrovisor interno, ajuste o espelho para desviar a luz.',
      'Um exemplo: antes de passar para a faixa da esquerda, Ana olha o retrovisor, vira um pouco a cabeça e vê uma moto que estava no ponto cego.',
      'Ela espera a moto passar.',
      'Para guardar: espelho, cabeça e só depois a manobra.',
    ],
  },
  // cartão c5-reacao (manual DENATRAN 2005, p. 18, 24 e 25)
  reacao: {
    falas: [
      'Entre ver um perigo e o veículo parar, passa um tempo. E, nesse tempo, o veículo continua andando.',
      'Tempo de reação é o tempo entre perceber o perigo e começar a agir, como pisar no freio.',
      'O cérebro leva alguns décimos de segundo só para registrar o que os olhos veem.',
      'A oitenta quilômetros por hora, o veículo anda cerca de vinte e dois metros em um único segundo.',
      'Nessa velocidade, entre perceber o problema, decidir frear, pisar no pedal e o veículo parar, são precisos pelo menos quarenta e quatro metros.',
      'Sem concentração total, o tempo de reação aumenta, e o que era risco vira perigo.',
      'Bater num poste a oitenta quilômetros por hora é como cair de um prédio de nove andares.',
      'Um exemplo: a oitenta quilômetros por hora, Bia vê um carro parado à frente.',
      'Só no segundo em que ela percebe o problema, o carro dela já andou uns vinte e dois metros.',
      'Para guardar: a oitenta quilômetros por hora, vinte e dois metros a cada segundo.',
    ],
  },
  // cartão c5-distracao (manual DENATRAN 2005, p. 24 a 27; CTB art. 252, III)
  distracao: {
    falas: [
      'Muita coisa diminui a concentração e deixa os reflexos mais lentos. Às vezes, sem você perceber.',
      'Álcool e drogas tiram a atenção, pioram a coordenação e mudam o comportamento.',
      'Remédio que altera o comportamento, segundo o médico, também atrapalha.',
      'Sono: ficar muito tempo acordado, dormir pouco ou dormir mal.',
      'Discussão forte pouco antes de dirigir, e comida muito pesada, que dá sono.',
      'Celular, mesmo no viva-voz. E som tão alto que você não ouve o próprio veículo nem os outros.',
      'Animal solto e objetos soltos dentro do veículo.',
      'Para manter a atenção, olhe em sequência: painel, espelhos, veículos em volta e pedestres, principalmente perto dos cruzamentos.',
      'Dirigir com incapacidade física ou mental temporária que comprometa a segurança é infração.',
      'Um exemplo: Pedro dormiu só três horas. Em vez de pegar a estrada cansado, ele descansa antes e sai mais tarde.',
      'Para guardar: cabeça no trânsito, olhos girando, celular guardado.',
    ],
  },
  // cartão c5-dois-segundos (manual DENATRAN 2005, p. 49 a 51; CTB art. 29, II)
  'dois-segundos': {
    falas: [
      'Manter distância do veículo da frente dá tempo para reagir e para o seu veículo parar antes de bater.',
      'Escolha um ponto fixo na beira da via, como um poste.',
      'Quando o veículo da frente passar por ele, conte devagar: cinquenta e um, cinquenta e dois.',
      'Se você passar pelo ponto depois de terminar a contagem, a distância está segura.',
      'Passou antes de terminar? Reduza e conte de novo.',
      'Na chuva, ou dirigindo veículo com mais de seis metros, conte até três: cinquenta e um, cinquenta e dois, cinquenta e três.',
      'A lei manda guardar distância de segurança na frente e dos lados.',
      'Um exemplo: na rodovia, o carro da frente passa por uma placa.',
      'Ana conta cinquenta e um, cinquenta e dois, e só depois passa pela placa. A distância está boa.',
      'Para guardar: pista seca, dois segundos. Chuva ou veículo grande, três.',
    ],
  },
  // cartão c5-velocidade-via (manual DENATRAN 2005, p. 30 a 32, 35 e 36; CTB art. 43 e 231, IX)
  'velocidade-via': {
    falas: [
      'O número da placa é o máximo. A velocidade certa depende da via, do tempo e do trânsito daquele momento.',
      'Trânsito pesado, chuva, obstáculos ou muita gente na via pedem velocidade menor e mais atenção.',
      'Curva: freie e, se precisar, reduza a marcha antes de entrar. Dentro dela, gire o volante de forma suave.',
      'Descida forte: teste os freios antes e desça com uma marcha reduzida engatada.',
      'Nunca desça desengrenado nem com o motor desligado: os freios podem não segurar, e é infração média.',
      'Buraco ou lombada à frente: freie antes. Em cima deles, não freie.',
      'Pista com óleo, areia ou barro: evite freadas bruscas e mudanças rápidas de velocidade.',
      'Correr compensa pouco: cinquenta quilômetros levam trinta e sete minutos a oitenta por hora, e trinta minutos a cem por hora.',
      'Um exemplo: na serra, Marcos engata uma marcha reduzida antes da descida.',
      'Ele usa o freio do motor junto com o pedal.',
      'Para guardar: freie antes da curva e do buraco, não dentro deles.',
    ],
  },
  // cartão c5-chuva (manual DENATRAN 2005, p. 40 e 41; CTB art. 40, I, b)
  chuva: {
    falas: [
      'A chuva diminui a visão e deixa a pista escorregadia. Com água acumulada, o pneu pode até perder o contato com o chão.',
      'O começo da chuva é perigoso: a água se mistura com óleo e areia, e a pista fica mais escorregadia.',
      'Na chuva: luz baixa acesa, mais distância do veículo da frente e velocidade menor.',
      'Não freie de forma brusca: as rodas travam e o veículo derrapa. Com ABS, pise e mantenha o pedal pressionado.',
      'Viu uma poça? Reduza antes de chegar nela, usando o freio.',
      'Já em cima da poça: não freie e segure firme o volante.',
      'Granizo: pare em local seguro e espere passar.',
      'Pneus em bom estado e com sulcos fundos ajudam a não perder aderência.',
      'Um exemplo: na rodovia, debaixo de chuva, Carla vê uma poça grande na faixa.',
      'Ela reduz com o freio antes e passa por ela segurando firme o volante.',
      'Para guardar: poça à frente, freie antes e segure firme em cima.',
    ],
  },
  // cartão c5-neblina (manual DENATRAN 2005, p. 42 a 45; CTB art. 40, I, b e V, a)
  neblina: {
    falas: [
      'Quando fica difícil enxergar, a regra é ver e ser visto: menos velocidade e a luz certa.',
      'Neblina: acenda a luz baixa, e o farol de neblina, se tiver. Aumente a distância e reduza.',
      'Na neblina, não use a luz alta: ela reflete nas gotinhas de água e você enxerga ainda menos.',
      'Se ficar difícil seguir, pare num local seguro, como um posto de combustível. Acostamento só em último caso, com o pisca-alerta.',
      'Vento forte: observe a vegetação na beira da via e reduza. Caminhões passando e saídas de túnel também geram vento.',
      'Fumaça de queimada: reduza, luz baixa acesa e não pare na pista.',
      'Ofuscado por um farol de frente: olhe para a faixa da direita da pista.',
      'Sol baixo no rosto: reduza e use o quebra-sol ou óculos de sol.',
      'Um exemplo: de manhã cedo, na serra, a neblina fecha. Rui acende a luz baixa, aumenta a distância e reduz.',
      'Quando quase não enxerga mais, ele para num posto e espera.',
      'Para guardar: neblina, luz baixa, nunca alta.',
    ],
  },
  // cartão c6-sequencia (cartilha de primeiros socorros ABRAMET/DENATRAN 2005, p. 6, 8, 9 e 16)
  sequencia: {
    falas: [
      'Primeiros socorros são as primeiras providências no local do sinistro: um atendimento inicial e temporário, até chegar o socorro profissional.',
      'Sempre existe um tempo até o socorro chegar. Nesses minutos, só estão no local os envolvidos e quem passa por ali.',
      'Cada sinistro é diferente, mas a ordem das ações é sempre a mesma.',
      'Primeiro, manter a calma. Segundo, garantir a segurança.',
      'Terceiro, pedir socorro. Quarto, controlar a situação.',
      'Quinto, verificar as vítimas. Sexto, fazer algumas ações com as vítimas.',
      'Uma ação pode começar antes de a outra terminar. Você pode começar a sinalizar, parar para pedir socorro e depois voltar a sinalizar.',
      'Com várias pessoas, as ações acontecem ao mesmo tempo: uma telefona enquanto outra sinaliza.',
      'Um exemplo: um carro bate num muro. Até a ambulância chegar, quem passa mantém a calma e sinaliza a pista.',
      'Depois chama o socorro, e só então vai até a vítima.',
      'Para guardar: calma, segurança, socorro, controle, vítimas, ações.',
    ],
  },
  // cartão c6-calma (cartilha de primeiros socorros 2005, p. 11 e 12)
  calma: {
    falas: [
      'Depois de um sinistro, o susto e o medo levam a atitudes desesperadas, que costumam piorar tudo.',
      'Antes de agir, recupere a calma: pare e pense, sem agir por impulso. Respire fundo algumas vezes.',
      'Veja se você se feriu, avalie a gravidade do sinistro e conforte quem está no seu veículo.',
      'Depois, alguém precisa organizar a ajuda. Se alguém já tomou a frente, ofereça ajuda.',
      'Se ninguém tomou, procure entre os presentes um médico, bombeiro, policial ou outro profissional acostumado com emergências.',
      'Se não houver ninguém mais preparado, assuma: mostre firmeza, peça ajuda, distribua tarefas e não perca tempo discutindo.',
      'Quem lidera também trabalha, e não fica só dando ordens. Agradeça e elogie cada ação.',
      'Um exemplo: depois da batida, Lia para, respira fundo e vê que não se machucou.',
      'Ela acalma o filho no banco de trás.',
      'Só então sai do carro para ajudar.',
      'Para guardar: pare, respire, confira você e só então aja.',
    ],
  },
  // cartão c6-telefones (cartilha de primeiros socorros 2005, p. 13 e 14)
  telefones: {
    falas: [
      'Quanto mais cedo o socorro profissional chega, melhor para as vítimas. Peça socorro o mais rápido possível.',
      'Os serviços são gratuitos.',
      'Cento e noventa e três, Corpo de Bombeiros: vítimas presas nas ferragens, fogo, fumaça, vazamento de combustível ou gás.',
      'O cento e noventa e três atende também lugares instáveis, como ribanceiras.',
      'Cento e noventa e dois, SAMU: qualquer tipo de sinistro e mal súbito na via pública ou na rodovia.',
      'Cento e noventa, Polícia Militar: quando o lugar não tem serviço próprio de socorro.',
      'Nas rodovias, o número muda de uma para outra: pode ser da Polícia Rodoviária, da concessionária ou de outro serviço.',
      'Muitas rodovias têm telefones de emergência no acostamento.',
      'Anote o número de emergência da rodovia assim que entrar nela. Não confie na memória.',
      'Um exemplo: ao entrar na rodovia, Bruno vê a placa com o telefone de emergência da concessionária e salva o número no celular.',
      'Para guardar: cento e noventa e três, Bombeiros. Cento e noventa e dois, SAMU. Cento e noventa, Polícia.',
    ],
  },
  // cartão c6-ligacao (cartilha ABRAMET/DENATRAN 2005, p. 13 e 15)
  ligacao: {
    falas: [
      'Quem atende o chamado vai fazer perguntas. As respostas ajudam a mandar a equipe e o equipamento certos.',
      'Diga o tipo do sinistro: carro, moto, colisão ou atropelamento.',
      'Diga a gravidade aparente e quantas vítimas, mais ou menos, existem.',
      'Diga o local: o nome da rua e um número próximo.',
      'Avise se há pessoas presas nas ferragens e se há vazamento de combustível ou de produto químico.',
      'Avise também se há ônibus ou caminhão envolvido.',
      'Sem celular? Use o de outra pessoa ou um telefone do acostamento.',
      'Ou peça a alguém que vá até um telefone ou posto e chame o socorro.',
      'Um exemplo: "Uma moto bateu num carro na Rua das Flores, perto do número duzentos. Há duas vítimas, uma presa no carro, e não há vazamento."',
      'Para guardar: o quê, onde, quantos e quais perigos.',
    ],
  },
  // cartão c6-sinalizar (cartilha ABRAMET/DENATRAN 2005, p. 16 a 19; CTB art. 46)
  sinalizar: {
    falas: [
      'Um sinistro na pista atrapalha quem vem atrás. Sem sinalização, podem acontecer novas colisões e atropelamentos.',
      'Comece a sinalizar num ponto em que os motoristas ainda não veem o sinistro.',
      'Se o sinistro atrapalha os dois sentidos, sinalize os dois.',
      'Marque todo o trecho, do início da sinalização até o sinistro, mostrando o desvio.',
      'Mantenha o trânsito andando: uma parada de repente causa novas batidas e atrasa a chegada do socorro.',
      'E não deixe curiosos pararem na pista.',
      'Use o triângulo e o que houver por perto: galhos, cavaletes, latas, panos.',
      'À noite ou com neblina, use luz: lanterna, pisca-alerta e faróis.',
      'Quem sinaliza usa roupa colorida e fica na lateral da pista, de frente para os veículos, agitando um pano.',
      'Nunca fique logo depois de uma curva.',
      'Pelo Código de Trânsito, se o veículo precisar ficar parado na via numa emergência, a sinalização de advertência deve ser imediata.',
      'Um exemplo: numa estrada, o sinistro fica logo depois de uma curva. Cris coloca o triângulo antes da curva, onde os motoristas ainda não veem os carros batidos.',
      'Para guardar: avise antes que eles vejam o sinistro.',
    ],
  },
  // cartão c6-passos (cartilha ABRAMET/DENATRAN 2005, p. 20 e 21)
  passos: {
    falas: [
      'Quanto maior a velocidade da via, mais longe do sinistro a sinalização deve começar.',
      'Para medir, use passos longos. Um passo longo vale mais ou menos um metro.',
      'Conte um passo longo para cada quilômetro por hora da velocidade máxima da via.',
      'Via local de quarenta quilômetros por hora: quarenta passos. Avenida de sessenta: sessenta passos.',
      'Via de fluxo rápido de oitenta: oitenta passos. Rodovia de cem: cem passos.',
      'À noite, com chuva, neblina ou fumaça, dobre a distância.',
      'À noite, use também material que brilha ou acende.',
      'Achou uma curva no caminho? Pare de contar, vá até o fim da curva e recomece do zero.',
      'Faça o mesmo quando o sinistro estiver no alto de uma lombada.',
      'Um exemplo: numa avenida de sessenta quilômetros por hora, à noite e com chuva, Davi conta cento e vinte passos longos antes de colocar o triângulo.',
      'Para guardar: velocidade da via igual a passos. Noite ou chuva: o dobro.',
    ],
  },  // cartão c6-riscos (cartilha ABRAMET/DENATRAN 2005, p. 22 a 24 e 26; CTB art. 226)
  riscos: {
    falas: [
      'O objetivo é evitar que o sinistro fique maior.',
      'Antes de se aproximar, pergunte: eu estou seguro? Minha família está segura? As vítimas estão seguras? Mais alguém pode se ferir?',
      'Os riscos mais comuns: novas colisões, atropelamentos, incêndio e explosão.',
      'E também cabos elétricos, óleo e pedaços na pista, vazamento de produto perigoso e doenças.',
      'Para evitar atropelamentos: isole o local, afaste os curiosos e não deixe pedestres andando pela pista.',
      'Óleo na pista: jogue terra ou areia em cima.',
      'Tire da pista os pedaços dos veículos, se for seguro.',
      'Evite tocar no sangue e nas secreções das vítimas. Tenha no veículo um par de luvas de borracha.',
      'Terminado o atendimento, se não houver equipe no local, tire da pista a sinalização e os objetos que ficaram.',
      'Pelo Código de Trânsito, deixar esses objetos na via é infração média.',
      'Um exemplo: depois que a ambulância leva a vítima, Rui recolhe os galhos e o triângulo que usou para sinalizar. Na pista não fica nada.',
      'Para guardar: primeiro a sua segurança, depois a dos outros.',
    ],
  },
  // cartão c6-fogo-cabos (cartilha ABRAMET/DENATRAN 2005, p. 24 a 26)
  'fogo-cabos': {
    falas: [
      'Vazamento de combustível aumenta muito o risco de incêndio.',
      'Cabo de energia caído pode matar. Nesses casos, cada detalhe conta.',
      'Risco de incêndio: afaste os curiosos e não deixe ninguém fumar.',
      'Desligue o motor do veículo batido, se for fácil e seguro.',
      'Deixe um extintor pronto, a uma distância segura.',
      'Para usar o extintor: mantenha-o em pé e mire na base das chamas, e não no meio do fogo.',
      'E faça movimentos de leque.',
      'Caminhão de combustível ou de gás vazando ou pegando fogo, ou vazamento de produto perigoso: feche a pista toda e tire as pessoas do local.',
      'Nunca toque em cabo elétrico caído, nem se achar que está sem energia. Isole o local.',
      'Com o cabo sobre o carro, quem está dentro fica seguro se os pneus estiverem inteiros.',
      'É melhor não descer, porque o choque vem ao tocar o chão.',
      'Um exemplo: um carro bateu num poste e o fio caiu no capô. Ana pede, de longe, que a família fique dentro do carro e afasta os curiosos do fio.',
      'Para guardar: cabo caído, não toque e não deixe descer.',
    ],
  },
  // cartão c6-contato (cartilha ABRAMET/DENATRAN 2005, p. 27 a 29)
  contato: {
    falas: [
      'Com o básico da segurança feito e o socorro chamado, é hora de falar com a vítima.',
      'Você não é um profissional: faça só o mínimo necessário até o socorro chegar.',
      'Se a janela estiver aberta, fale com a vítima sem abrir a porta.',
      'Se for abrir, faça isso com muito cuidado, para não mexer nela.',
      'Use quatro atitudes: informe o que você está fazendo, ouça, aceite as queixas e seja solidário.',
      'Fique onde a vítima possa ver você.',
      'Responda com calma. Não minta e não comece conversa sobre de quem foi a culpa.',
      'Se a vítima ficar agressiva e você correr risco, afaste-se.',
      'Faça perguntas simples: "Você está bem? Qual é o seu nome? Sabe onde está?" Elas mostram se a pessoa está consciente.',
      'Se ela não responder, ligue de novo para o socorro, conte a novidade e siga as orientações.',
      'E procure no local alguém com treinamento.',
      'Um exemplo: a motorista pergunta se vai perder o carro. Léo responde com calma: "A ambulância já está vindo. Eu vou ficar aqui com você."',
      'Para guardar: informe, ouça, aceite e seja solidário.',
    ],
  },
  // cartão c6-cuidados (cartilha ABRAMET/DENATRAN 2005, p. 28 a 30 e 32)
  cuidados: {
    falas: [
      'Alguns cuidados são simples e qualquer pessoa pode fazer, sempre sem mexer o corpo da vítima.',
      'Solte o cinto de segurança só se ele estiver atrapalhando a respiração, e sem mexer o corpo da vítima.',
      'Para a cabeça não se mexer, segure-a com as duas mãos, apertando de leve a região das orelhas.',
      'Sangramento que continua: aperte em cima do ferimento com gaze ou pano limpo.',
      'Use luvas. Só faça isso se você se sentir seguro.',
      'Quem saiu sozinho do veículo pode estar confuso.',
      'Junte essas pessoas num lugar sem perigo e peça que esperem sentadas.',
      'Proteja a vítima do sol, da chuva e do frio com roupas ou panos.',
      'Ela não deve perder o calor do corpo, mas não precisa ser aquecida.',
      'Um exemplo: uma vítima sangra no braço. Edu põe as luvas e aperta um pano limpo sobre o corte, sem mexer a pessoa, até o socorro chegar.',
      'Para guardar: cuide sem mexer. Cinto, cabeça, sangue e abrigo.',
    ],
  },
  // cartão c6-nao-fazer (cartilha ABRAMET/DENATRAN 2005, p. 31 a 33)
  'nao-fazer': {
    falas: [
      'Querer ajudar não basta: algumas atitudes comuns pioram muito o estado da vítima.',
      'Não mexa na vítima.',
      'Mexer a cabeça ou o tronco pode piorar uma lesão na coluna e causar paralisia.',
      'Só tire a vítima do lugar antes do socorro se houver perigo imediato, como fogo ou risco de o veículo cair.',
      'Não tire o capacete do motociclista. Isso mexe a cabeça e pode piorar lesões no pescoço e no crânio.',
      'Não faça torniquete, que é amarrar forte um braço ou perna para parar o sangue.',
      'Hoje ele é feito só por profissionais, e mesmo assim como exceção.',
      'Não dê nada para a vítima beber ou comer, nem água.',
      'Exceção: o remédio que a pessoa com problema no coração já usa embaixo da língua.',
      'Um exemplo: um motociclista cai e pede para tirar o capacete. Gil explica com calma que é melhor esperar o socorro e fica ao lado dele.',
      'Para guardar: não mexa, não tire o capacete, não amarre, não dê de beber.',
    ],
  },
  // cartão c6-lei (CTB arts. 176, 177, 178, 304 e 312)
  lei: {
    falas: [
      'O condutor envolvido em sinistro com vítima tem deveres.',
      'Prestar ou providenciar socorro, podendo fazê-lo.',
      'Evitar perigo para o trânsito no local.',
      'Preservar o local para a polícia e a perícia.',
      'Remover o veículo quando o policial ou o agente mandar.',
      'Identificar-se ao policial e dar as informações para o boletim de ocorrência.',
      'Deixar de cumprir esses deveres é infração gravíssima, com multa vezes cinco, suspensão do direito de dirigir e recolhimento da habilitação.',
      'Deixar de socorrer a vítima quando a autoridade pede: infração grave.',
      'Sinistro sem vítima: tire o veículo do local quando for preciso para a segurança e a fluidez do trânsito. Se não tirar, é infração média.',
      'Não socorrer é crime, mesmo que outras pessoas tenham socorrido ou que os ferimentos sejam leves.',
      'Mexer no local para enganar a polícia ou o perito também é crime.',
      'Um exemplo: dois carros se encostam sem ninguém ferido e travam o cruzamento. Os motoristas tiram os carros do meio da via para não parar o trânsito.',
      'Para guardar: socorrer, sinalizar, preservar e se identificar.',
    ],
  },
};
