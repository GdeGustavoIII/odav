import type { LoreDocument } from './types';

// Documentos in-world (textos integrais) e Relíquias de Odav.
// Fonte: As Crônicas de Odav.

export const documents: LoreDocument[] = [
  // ───────────── Diários & Cadernos ─────────────
  {
    id: 'diario-dimitri',
    name: 'Diário de Dimitri Ackermann',
    subtitle: 'Artífice do Deserto da Miragem Carmesim · Pai de Kalliana... e de uma mentira',
    kind: 'diario',
    author: 'Dimitri Ackermann',
    sigil: '⚙',
    summary:
      'Registro integral das viagens de Dimitri após a morte de Kalliana, sua busca pel\'O Peregrino, os projetos LUX-TORQ-7 e Arcanofiltro, o Desastre da Oitava Runa e a construção d\'O Pulso Silencioso.',
    pages: [
      {
        heading: 'Abertura',
        text: [
          'Ainda consigo ver Kalliana empoleirada na bancada, mexendo em pistões e válvulas como se fosse brincadeira. Ela ria quando o vapor escapava pelas juntas mal apertadas, e dizia que meus inventos faziam cócegas no mundo. Era um tempo de cobre, de engrenagens honestas. De ciência pura.',
          'Mas Kaliana nunca foi inteiramente minha.',
          'Quando ela morreu — quando o mundo perdeu sua única centelha que fazia sentido — descobri. Ela não era feita apenas de mim e Alanna.',
          'Não no sentido figurado. O sangue que corria nela vinha de além das histórias e do tempo.',
          'Eu fui apenas um peão. Um fantoche. Nunca mais.',
        ],
      },
      {
        heading: 'Portões de Areia',
        text: [
          'Ruínas afundadas em calor e silêncio. O povo local reverencia o tempo como se fosse uma criatura viva. Encontrei um artefato pré-histórico enterrado sob um obelisco: uma lente com sinais gravados em espiral.',
          'O rastreador de vapor que construí vibrou pela primeira vez.',
          'O Peregrino deixou pegadas aqui, em um tempo anterior ao Xadrez Dracônico.',
        ],
      },
      {
        heading: 'Portopedra',
        text: [
          'Montei um leitor sísmico de padrões anômalos — uma engenhoca que responde a repetições impossíveis. Ele tilintou duas vezes ao amanhecer.',
          'Conversei com uma escultora local que afirmava esculpir "memórias de sonhos que não eram dela". Ela fez o rosto de Kaliana em mármore antes que eu mostrasse qualquer imagem. Ela não soube explicar como.',
        ],
      },
      {
        heading: 'Aeloria',
        text: [
          'Cidade elevada, construída com promessas e fachadas. Trabalhei como consultor para as casas altas — ajustei suas pontes levadiças e otimizei os transportes nos canais. Em troca, consegui acesso à Biblioteca da Guardiã.',
          'Foi lá que encontrei os primeiros vestígios de uma tecnologia antiga e do futuro ao mesmo tempo. Papéis carbonizados, escritos em línguas que se reconfiguravam sob o olhar. Elas falavam de fusões: vapor com éter, metal com mana.',
          'Até então, eu rejeitava a magia. Agora... eu planejo usá-la como arma.',
        ],
      },
      {
        heading: 'Porto de Selene',
        text: [
          'O mar murmura nomes antigos. Um pescador me entregou uma concha que toca música quando mergulhada na água. Era a melodia que Kaliana costumava assobiar. Coincidência demais para ser sorte.',
          'Construí um receptor de ressonância astral. Ele emitiu um tom agudo quando a maré baixou.',
          'O Peregrino cruzou este porto — ou deixou um fragmento dele aqui. Talvez o Portão do Peregrino não seja apenas uma metáfora.',
        ],
      },
      {
        heading: 'Deserto da Miragem',
        text: [
          'Um inferno de areia viva e miragens que parecem lembrar. O calor distorce até a linha entre o passado e o agora.',
          'Montei um autômato escavador com tração dupla e sensor térmico. Ele encontrou uma cápsula contendo algumas cartas com imagens de reinos estranhos.',
          'O Peregrino deixou instruções... Como se estivesse moldando o caminho que eu trilho.',
        ],
      },
      {
        heading: 'Snowcloak',
        text: [
          'A neve silencia até os próprios pensamentos. Aqui, pela primeira vez, sonhei com Kaliana não como filha, mas como espelho.',
          'Ela me dizia para parar. Que o Peregrino não se destrói: se suplanta. Que quanto mais eu crio, mais eu o imito.',
          'Acordei cercado de autômatos inacabados — todos com olhos que imitavam os dela.',
        ],
      },
      {
        heading: 'Drakeswatch & A Chuva',
        spoiler: 60,
        text: [
          'Zynthradix é implacável, mas sua ambição o faz ser mais leniente com meu desrespeito constante. Ele quer acesso à algum lugar, mas se recusa a falar mais. Eu já deixei claro inúmeras vezes que eu sou quem mais se aproxima de misturar válvulas e energia arcana, mas estamos há décadas de fazer qualquer coisa a respeito. Ele ordenou que eu esperasse. Estou trabalhando com Vessar Thalara. O seu broche do Aurum Sanctum e seu sorriso zombeteiro parecem zombar de minhas teorias, mas estamos avançando mais devagar. Talvez não décadas, mas anos. [Várias páginas foram rasgadas em um acesso de fúria.]',
          'A Chuva: Páginas caíam do céu. Zynthradix desapareceu há quase uma estação, mas eu sinto que era essa a oportunidade da qual ele falava. Os diagramas complexos com engrenagens, pistões, vapor, runas e cristais raros ou que parecem impossíveis de existir mudam tudo. Em algum lugar eu sinto que deveria queimar estas páginas, voltar para casa e fingir que eu nunca descobri a verdade. Mas ele vai pagar. Ele precisa pagar.',
          'Vou revisitar meus antigos diagramas com meus conhecimentos recém adquiridos. Talvez eu consiga encontrar algo para acalmar o coração de Derek se algum dia ele voltar.',
        ],
      },
      {
        heading: 'Nota 1 — Páginas soltas',
        spoiler: 60,
        text: [
          'Drakeswatch me ensinou a duvidar de milagres e a confiar em válvulas bem vedadas. Passei metade da vida negando a magia — e provavelmente vou passar a outra metade tentando superá-la com vapor e lógica. Mas agora eu vejo: o Peregrino brinca com ambos. Ele é o equilíbrio e a ruptura.',
          'E se ele me observa... Que veja isto: Minha forja agora queima com éter e carvão. Minha dor é combustível. E eu não vou parar.',
        ],
      },
      {
        heading: 'Derek está mudando de novo [Página manchada de óleo e sangue]',
        spoiler: 60,
        text: [
          'Hoje, enquanto ajustávamos o núcleo giratório do andador de terreno irregular, ele olhou pra mim e disse: "Quando você sonha com uma voz que brilha... e outra que arde... como você escolhe?"',
          'Não tenho resposta. Ele tem vivido entre duas forças há meses — talvez anos. O Anjo, como ele chama, sussurra redenção. O Demônio, ele diz, canta em versos com a voz da mãe dele. Ambos prometeram a mesma coisa: libertação. Mas o preço é... ele mesmo.',
          'Estou começando a temer que Derek seja um vórtice. Que tudo que o toca se parte em dois. Como Kaliana. Como eu.',
        ],
      },
      {
        heading: 'Projeto: LUX-TORQ-7 — "Coração Estável para Humanos Instáveis"',
        spoiler: 60,
        text: [
          '[Página em papel preto, tinta branca. Escrito após uma noite sem dormir.]',
          'Com base nas reações instáveis de Derek às influências extraplanares, iniciei o protótipo de um estabilizador espiritual. Me falta a lógica arcana para isso, mas talvez com o tempo eu consiga aperfeiçoar as runas com a ajuda de Vessar. Ele se recusa a usar nem mesmo para testes.',
          '"Se eu não escutar os dois, como vou saber o que é meu?"',
          'Essa frase me atingiu como um prego no crânio. Será que sou só a soma da minha dor e das peças que encaixo pra não desabar? Será que Kaliana... era metade de mim, metade de uma entidade — e ainda assim, completamente ela? Talvez Derek esteja certo. Talvez a guerra interna seja o único lugar onde ainda há escolha.',
        ],
      },
      {
        heading: 'Bilhete dobrado sujo de carvão (para Derek)',
        spoiler: 60,
        text: [
          'Derek, se você estiver lendo isso, é porque alguma das vozes venceu. Espero que tenha sido a sua.',
          'Você é o que resta de nobre em mim. Você segura o peso de dois mundos e ainda assim caminha como se o chão não tivesse rachado sob os seus pés. Eu segui as pegadas do Peregrino até o fim do mundo e encontrei só reflexos. Mas você... você é prova de que ainda existe luta que vale a pena.',
          'Se algum dia as vozes se calarem, me diga qual era a sua. E se nunca se calarem — me deixe continuar construindo armas e escudos com sua voz em mente. Queria ter tido tempo para ter feito de você padrinho de Kalliana.',
        ],
      },
      {
        heading: 'Primeira Aparição — Entidade Infernal (Z\'oridan)',
        spoiler: 60,
        text: [
          '[Página parcialmente queimada – bordas chamuscadas, cheiro de enxofre seco]',
          'Houve um instante em que a oficina escureceu. Mas não como falta de luz. Foi uma sombra com volume. Uma ausência que engolia o som dos martelos. Derek parou no meio de uma frase e caiu de joelhos.',
          'Do centro da forja apagada, uma silhueta feminina surgiu, feita de espinhos, sombras, fogo e promessas: "Você o molda com engrenagens. Eu o afio com perda. Ele fugiu por tempo demais." Ela falou dentro da minha cabeça — não comigo, mas sobre mim.',
          'Vessar tentou afastá-la, mas falhou como um aprendiz diante da figura. Antes de desaparecer, deixou algo gravado na chapa de bronze que começávamos a trabalhar, sem ter tocado nela: "Ele é meu quando quebrar."',
        ],
      },
      {
        heading: 'Visão: Entidade Alada — Presença Celestial (Ydras)',
        spoiler: 60,
        text: [
          '[Anotação em papel fino – traços suaves, como se a tinta tivesse sido desenhada pelo vento]',
          'Encontrei Derek desmaiado nos campos de exaustão térmica, sob as luas gêmeas. O corpo dele tremia em pulsos regulares — 17 batimentos por minuto. Impossível. Enquanto eu o examinava, senti calor. Não físico, mas... essencial. Um leve perfume de metal puro e orvalho.',
          'Vi a figura de um homem com cinco olhos abertos. "Você deseja proteger. Eu desejo preservar." Tinha seis asas de luz manchadas de sangue. O peito dele brilhava com o mesmo padrão de fractais que aparecia dos desenhos de Kalliana. Ele não me ameaçou. Mas avisou: "Se ele duvidar, sou eu que caio."',
          'O anjo precisa que ele acredite. O demônio, que ele ceda. Derek vive em um campo de guerra com bandeiras feitas de fé e desespero. Ydras passou a nos acompanhar mesmo com meus protestos.',
        ],
      },
      {
        heading: 'PROJETO: ARCANOFILTRO DE CAMADA DUPLA',
        spoiler: 75,
        text: [
          'Subtítulo riscado: "Para quando meu amigo deixar de ser ele mesmo".',
          'Princípios: Camada de contenção espiritual forjada em prata de Snowcloak + aço de Drakeswatch. Núcleo bifásico: canal de vapor e fio de éter entrelaçado (resposta a ambos os sinais – celestial e infernal). Runas no alfabeto Belrose. A sintaxe parece errada, mas é o mais próximo que consegui chegar com Vessar e... Ydras.',
          'Objetivo: Isolar Derek do chamado das duas entidades, mesmo que temporariamente. Problema: E se ele for mais elas do que ele mesmo, agora? Risco: criar uma prisão... ou pior, um vácuo. Se cortar as vozes for matar o que resta de Derek... Prefiro ouvir o grito do que o silêncio. Ydras não gosta do protótipo, mas me ajuda mesmo assim.',
        ],
      },
      {
        heading: 'Preparação da Jaula | Ruínas de Vaess-Thalara',
        spoiler: 75,
        text: [
          'Vessar diz que a chave é estabilidade rúnica em simultaneidade com condução planar. Traduzindo: eu preciso manter um mecanismo de doze braços sincronizados em rotação oposta a um ciclo de energia instável com margem de erro de meio segundo. Razoável.',
          'Derek trouxe fragmentos das visões — símbolos partilhados entre ele e Ydras. Eu os ouvi mencionando O Observador pelas minhas costas. Eu abandonaria o projeto agora se não fosse Derek.',
          '"Ele não pode ver isso", sussurrou Vessar ao meu lado, fitando os símbolos celestiais. O demônio reconhece símbolos angelicais como escárnio. Provocação. Talvez seja isso que o atrai.',
        ],
      },
      {
        heading: 'Execução do Ritual | Desastre da Oitava Runa',
        spoiler: 75,
        text: [
          'No início... tudo funcionava. Derek servia como isca. O demônio não hesitou — sua forma deslizou pela realidade como fumaça ardente e carne ao contrário. Pessoas morreram. Essas pessoas mereciam. Estavam sendo um empecilho em meus planos e nos de Zynthradix. Mas pessoas morreram. Pessoas morrem o tempo todo.',
          'Vessar recitou as runas enquanto girava os anéis de conjuração. Meu trabalho: manter o tambor central em rotação a 200 rpm. Na oitava runa, a demônio riu: "Ouve o canto, Vaelthorn? Tudo o que você fez para me afastar só me deixou mais perto."',
          'E então tudo trincou. O campo rúnico implodiu. Derek gritou. Não de dor, mas de perda. Ydras pulou na frente de todos. Seis pares de asas manchadas de sangue dourado, os olhos irradiando energia celestial. Uma lança com a lâmina semelhante a uma pena, meio branca como Mithril e Platina, meio escura como ferro enegrecido e carvão.',
          '"Ele não pode cair... então, eu caio." Ele se jogou sobre o demônio com uma luz tão forte que queimou a sombra. E então... Silêncio. O reator se partiu. O chão cedeu. O selo, apesar de imperfeito, segurou o demônio. Mas ele se foi.',
        ],
      },
      {
        heading: 'Do Luto & Construção d\'O Pulso Silencioso',
        spoiler: 75,
        text: [
          'Derek não falou por três dias. Nem comeu. Nem sonhou. Ele me disse hoje: "Ele acreditava em mim mesmo quando eu não existia direito. Agora, não existe mais ninguém pra me lembrar." Tentei lembrá-lo de Lucien e Damien. De Lúcia. Mas ele se recusa a se aproximar deles, mesmo com Z\'oridan aprisionada. Ele teme por suas vidas. Ele tem uma adaga de ferro esverdeado que tomou do Naagar que manipulamos para atrair a demônio.',
          'O coração do monumento é um cristal rúnico que Vessar deixou antes de partir. As asas foram o pior: gravei todas as frases que Derek murmurava em delírio — "Ele via quando eu não existia...", "Se eu cair, ele me carrega... e agora?", "Me desculpe Luci. Perdão Damien".',
          'A parte mais estranha é o Ouvinte. Grava as palavras ditas diante do monumento e as apaga no dia seguinte. Mas por alguma razão, ele nunca grava a minha voz. O centro não vibra como deveria. Parece um corpo esperando por uma alma.',
        ],
      },
      {
        heading: 'As Últimas Visitas de Derek',
        spoiler: 75,
        text: [
          'Hoje Derek veio. Ele se ajoelhou diante do núcleo e murmurou uma oração — houve um instante, só um, em que o orbe brilhou com uma centelha azulada. "Você vai terminar, não vai?" — "Vou tentar." — "Eles acreditariam que você consegue." Não sei se ele falava de Kalliana ou de Ydras.',
          'Em sua última visita, ficou parado em frente ao monumento por exatos onze minutos e meio. Quando finalmente falou: "Se eu sou só metade agora... espero que essa metade ainda seja suficiente." O Ouvinte gravou essa fala e a apagou à meia-noite. Só eu fiquei com ela na cabeça.',
          'No fim do dia, Derek virou-se para mim. Os olhos... mais vazios do que tristes. "Obrigado por lembrar por mim." E então ele se foi.',
        ],
      },
    ],
    tags: ['Artífice', 'Peregrino', 'Oitava Runa', 'LUX-TORQ-7'],
    spoiler: 60,
    campaign: 'aquilisar',
    related: ['dimitri', 'derek-vaelthorn', 'o-ouvinte', 'vaess-thalara', 'linhagem-derek'],
  },
  {
    id: 'caderno-milo',
    name: 'Caderno de Milo',
    subtitle: 'Escrito para Mira · Gangue dos Penitentes (Entradas 01 a 81)',
    kind: 'caderno',
    author: 'Milo',
    sigil: '🔥',
    summary:
      'Todas as 8 entradas do caderno de memórias de Milo para sua irmã caçula Mira — das brincadeiras na floresta à partida para Fossofundo para resgatar Kerrigan.',
    pages: [
      {
        heading: 'Entrada 01',
        text: [
          'Oi Mira, Papai e Mamãe.',
          'Resolvi usar esse caderninho que o papai me deu. Pra escrever umas coisas, sabe? O que vocês acham? ;)',
          'Hoje eu e a Mira fomos brincar perto da floresta. Foi muuuito legal! Ela ficou com medo das vespas, mas eu protegi ela… jogando ela no rio. Kkkkk. Ela não sabe nadar, mas isso é só um detalhe. XD',
        ],
      },
      {
        heading: 'Entrada 06',
        text: [
          'Oi, Mira. Oi, Papai e Mamãe.',
          'Hoje a mamãe foi viajar. Disse que tinha um negócio muito importante lááá no norte. Acho que ela foi tentar uma vaga no Aurum Sanctum pra mim. Já pensou eu lá? Ia ser top demais.',
          'A Mira ainda não sabe usar magia, mas logo vai. Eu comecei ano passado, quando fiz 14. Ela ainda tem 4… tá cedo.',
          'O papai não fala nada desde que ela partiu. Tá estranho. Acho que tá com saudade. Eu tô também.',
        ],
      },
      {
        heading: 'Entrada 17',
        text: [
          'Oi Mira, oi papai, oi mamãe.',
          'Já tem TRÊS semanas que a mamãe foi embora. E nada.',
          'A Mira pergunta dela todo santo dia. Eu falei que ela vai trazer presente, só pra ela parar de chorar. Eu sei que é mentira, mas… não quero ver ela triste.',
          'O papai só bebe. Eu vou ter que levar a Mira na escola de novo amanhã.',
        ],
      },
      {
        heading: 'Entrada 29',
        text: [
          'Oi Mira. Oi Papai.',
          'Seis meses. A mamãe não voltou. Acho que não vai mais voltar. Não sei se é culpa minha.',
          'Semana que vem é aniversário da Mira. Eu falei disso com o papai e ele brigou comigo. Disse que não vai fazer nada.',
          'Eu vou fazer. Nunca fiz bolo, mas o livro de receitas da mamãe tá no armário de cima. Vou pegar com a magia da mãozinha. Só não posso deixar queimar.',
        ],
      },
      {
        heading: 'Entrada 31',
        text: [
          'Oi, Mira… Eu preciso escrever isso. Um dia você vai ler.',
          'Hoje foi seu aniversário. Eu preparei um bolo e uma festinha simples. Esperei você e o papai chegarem, deixei tudo pronto. Mas quando ele viu, não gostou. Largou você no chão, abriu uma garrafa e me chamou de "bastardo". Eu não sei o que significa, mas entendi pela raiva dele. Eu segurei você no colo e fingi que nada tava acontecendo. Você sorria, sem entender. Soprou as velas. Eu segurei o choro.',
          'Quando fui cortar o bolo, ele puxou a toalha de mesa e derrubou tudo. Gritava, chorava, me mandou colocar você no quarto e limpar a bagunça. Eu não aguentei. Perguntei por quê. Por que ele tratava a gente assim. Ele disse que éramos aberrações. Que não devíamos nem estar vivos. E então pegou uma faca. Ele tentou arrancar você de mim. Eu lutei, e então ele cortou seu rosto. Eu nunca vou esquecer o seu choro.',
          'Naquele momento… eu não pensei. Não foi uma escolha. Foi só… fogo. Uma onda quente que saiu de dentro de mim antes que eu pudesse parar. Quando percebi, ele já estava no chão. O rosto… o corpo… não parecia mais ele. E eu fiquei parado. Com você nos braços. Tremendo. Não consegui soltar você. Nem consegui respirar. Eu queria só afastar ele. Eu juro. Mas agora… agora ele se foi.',
          'Me desculpa, Mira. Por tudo. Eu prometo: ninguém nunca mais vai encostar em você. Nunca mais vou largar sua mão.',
        ],
      },
      {
        heading: 'Entrada 66',
        text: [
          'Oi Mira.',
          'Hoje é seu aniversário de 10 anos.',
          'Preparei uma surpresa na cabana. Só abre quando a lua estiver bem alta, tá?',
          'Te amo. Feliz aniversário.',
        ],
      },
      {
        heading: 'Entrada 72',
        text: [
          'Oi, Mira.',
          'Feliz aniversário de 11 anos! Eu tô muito orgulhoso de você. Já aprendeu a usar magia, e mais cedo do que eu aprendi. Você tem um futuro incrível. Quem sabe, um dia, o Sanctum?',
          'Seu presente tá embaixo da cama. Te amo.',
        ],
      },
      {
        heading: 'Entrada 81 (Entrada 82 em aberto)',
        text: [
          'Oi, Mira.',
          'Feliz aniversário de 20 anos. Você é adulta agora. Me dói pensar que viveu sua vida inteira nessa gangue de desgraçados. Mas você cresceu forte. Mais forte do que eu. Seu presente tá no lugar de sempre.',
          'Recebi carta do [líder da gangue]. O Kerrigan foi preso em Fossofundo. Tenho que ir buscar ele… de novo. Volto antes do fim do mês.',
          'Te amo. Sempre.',
        ],
      },
    ],
    tags: ['Gangue dos Penitentes', 'Drow'],
    spoiler: 0,
    campaign: 'mundo',
    related: ['milo', 'mira', 'fossofundo'],
  },
  {
    id: 'diario-matthias',
    name: 'Diário de Matthias Drachenfels',
    subtitle: 'Drachenfels, Vitius 13 · Propriedade Carstens-Drachenfels',
    kind: 'diario',
    author: 'Matthias Theobald von Dämmerlicht-Carstens Drachenfels',
    sigil: '🕯',
    summary:
      'Diário pessoal sob custódia da Dra. Elsbeth (e, em caso de morte, da reitora Auriphos). Registra o velório do irmão primogênito Friedrich no 9º aniversário de Matthias.',
    pages: [
      {
        heading: 'Cláusula de Custódia',
        text: [
          'Este volume pertence à família Carstens-Drachenfels e é confiado à Dra. Elsbeth Carstens-Drachenfels. Em caso de morte do autor, passa diretamente à reitora Auriphos, a Dragão de Ouro, para o arquivo do Aurum Sanctum. Diário pessoal, não acadêmico.',
        ],
      },
      {
        heading: "Drachenfels, Vitius 13'",
        text: [
          'No meu nono aniversário foi velado meu irmão primogênito, Friedrich, consumido por uma doença maligna do sangue. Observei cada sintoma: cansaço, atenção e reflexos prejudicados; palidez, suor, olhos fundos; dores, calafrios; vômito de qualquer comida; sede incessante que o fazia cuspir a própria água; urina escura e espessa; saliva seca; pele quebradiça; fotossensibilidade e febre alta.',
          'Na véspera da chegada de Auriphos, Friedrich pediu perdão por não estar no meu aniversário. Foi enterrado no cemitério da família diante da Dragão de Ouro e dos nobres do Conselho (Diplomacia — Hetzekimmer; Medicina — Drachenfels; Economia — Friedman).',
        ],
      },
    ],
    tags: ['Aurum Sanctum', 'Medicina Arcana', 'Drachenfels'],
    spoiler: 0,
    campaign: 'mundo',
    related: ['aurum-sanctum', 'drachenfels', 'auriphos'],
  },
  {
    id: 'diario-brynn',
    name: 'Diário / Relatório de Brynn',
    subtitle: 'Capa rosa de frufru e pompons · Academia Harker-Perkins',
    kind: 'diario',
    author: 'Brynn (Segunda Aliança)',
    sigil: '🦅',
    summary:
      'Misto de diário íntimo e relatório de espionagem encontrado por Salazar na Sessão 50, detalhando a infiltração de Brynn na Academia Harker-Perkins ao lado de Alexander Forst.',
    pages: [
      {
        heading: 'Infiltração na Academia Harker-Perkins (Sessão 50)',
        text: [
          'Achei documentos da Brynn, numa capa rosa de frufru e pompons. É um misto entre um diário e um relatório de missão. Detalha muito bem as estruturas, as rotinas dos guardas e dos funcionários de uma das academias mais conceituadas de Odav, que forma líderes: a Academia Harker-Perkins.',
          'Descreve também como, por exaustivos meses, essa jovem que perdeu tudo durante um ataque aparentemente sem significado do Zynthradyx — essa drow que rastejou das cinzas — se encontrou com um jovem aventureiro chamado Alexander Forst e decidiu a melhor cidade para eles e o grupo recomeçarem.',
          'Relata como ela cuidadosamente alterou traços da personalidade dela para se conectar e trocar segredos de estado, como se tornou amiga de filhos de pessoas importantes — inclusive a filha de um dos dragões que governa o sul do continente — e como teve que sabotar o relacionamento dessa dita amiga, porque a filha da Voltarix tendo relações com o filho de quem controla o mercado no Véu do Dragão seria um problema para a Segunda Aliança.',
          'Ela se pergunta se deveria continuar. Vê que algumas pessoas são boas, mas se lembra do gosto de carvão e sangue, de caminhar com os pés sangrando. E tudo que ela quer ou pensa deixa de fazer sentido, e continua com a missão. Seja pela missão completa, ou pela morte.',
        ],
      },
    ],
    tags: ['Segunda Aliança', 'Aeloria', 'Espionagem'],
    spoiler: 60,
    campaign: 'aquilisar',
    related: ['brynn', 'aeloria', 'voltarix'],
  },
  {
    id: 'diario-vigias',
    name: 'Diário Cifrado dos Vigias da Fronteira',
    subtitle: 'Caderno de couro em criptografia Celestial · Biblioteca da Ordem',
    kind: 'diario',
    author: 'Fundador Anônimo dos Vigias da Fronteira',
    sigil: '🛡',
    summary:
      'Caderno do fundador da Ordem decifrado por Salazar na biblioteca de Delfine (Sessão 58), usando a datação "Depois do Cataclismo" e registrando o trabalho de Abraham Belrose.',
    pages: [
      {
        heading: 'Notas decifradas do fundador (Sessão 58)',
        text: [
          'Delfine diz que os livros estão com a Ordem desde a fundação dela e puxa um caderno de couro do fundador deles, escrito em criptografia Celestial.',
          '1º — A datação usa a contagem de tempo "Depois do Cataclismo", e não "Depois da Ruptura".',
          '2º — É um diário sem o nome de quem escreveu. A primeira parte acompanha fendas elementais em Odav e pontos onde a magia elemental estava descontrolada.',
          '3º — Menciona Abraham Belrose, o Arquiteto de Aeloria — um elfo chamado para construir aparatos para conter a desordem elemental.',
          '4º — Fica claro pelos registros que quem escreveu o diário não gostava de Abraham Belrose.',
        ],
      },
    ],
    tags: ['Vigias da Fronteira', 'Abraham Belrose', 'Cataclismo'],
    spoiler: 60,
    campaign: 'aquilisar',
    related: ['drakeswatch', 'obra-travas-belrose', 'planos-elementais'],
  },

  // ───────────── Crônicas, Backstories & Cartas ─────────────
  {
    id: 'magda-backstory',
    name: 'Crônica de Magda — Filha da Tormenta',
    subtitle: 'Relato em 1ª pessoa · Pré-Cataclismo · Rumo a Emberhold',
    kind: 'carta',
    author: 'Magda',
    sigil: '⚡',
    summary:
      'Relato integral de Magda, nascida sob um raio ciano na era recém-criada d\'O Escritor, perseguida por sua tribo élfica e guiada pela brisa até Emberhold.',
    pages: [
      {
        heading: 'O Raio Ciano e a Tormenta',
        text: [
          'O mundo em que vivemos é novo. Recém criado pelo responsável por nos permitir a vida e pelos campos que caminhamos e cultivamos. O Escritor, como é chamado pelo povo de Emberhold, fundamentou nosso conhecimento de realidade. Mas seria ele o inventor de tudo, ou apenas da nossa irrelevante existência?',
          'Eu sou jovem, como todos nesse plano. Porém, não venho da capital do privilégio: meu nascimento se deu em uma terrível tempestade, ainda sem controle das próprias leis físicas e mágicas do mundo. Raios e erupções de terra sacudiram o assentamento onde eu vivia, com uma terrível chuva que cortava as pessoas como lâminas caindo do céu.',
          'Numa tentativa de nos proteger, meu pai desapareceu na Tormenta. Minha mãe não resistiu ao meu nascimento precoce. Minha avó, que me criou, sequer pôde olhar para mim quando um raio ciano caiu dos céus sobre nossa cabana — um clarão que precedeu um estrondo que pareceu acalmar a fúria da natureza.',
          'Imediatamente a chuva se tornou sereno, os raios caíam ao longe, e eu havia nascido. Diferente do meu povo, com a pele clara, os olhos azuis, cabelos brancos flutuando com a leveza da brisa. Minha avó optou por me esconder dos outros elfos, com medo de repreensão.',
        ],
      },
      {
        heading: 'As Cinzas e Emberhold',
        text: [
          'Ela cuidou de mim até meus seis anos, quando em uma nova tempestade tudo se findou. Eu saí de casa sem a permissão de vovó e fui vista por um dos caçadores da tribo. Ele me levou ao centro da vila e me acusou de ser uma criação maligna. Me amarrou em cipós e convocou a todos para assistir minha execução.',
          'Me lembro de pouca coisa. Apenas de, entre minhas lágrimas de medo, ver minha avó sendo contida e executada por me esconder de todos. Eu fechei meus olhos quando a lâmina do machado atingiu seu pescoço, e quando os abri novamente, estava sozinha.',
          'A vila estava carbonizada, mas sem sinal de fogo. Corpos caídos ao chão como se tivessem sido atacados por um exército. Uma corrente de vento levantou cinzas da minha vila, de forma sobrenatural. As cinzas vinham em minha direção, escurecendo minha pele, deixando a mim com a aparência que eles tinham. Com a aparência que eu deveria ter.',
          'Essa mesma brisa parecia conversar comigo, me trilhando um caminho em meio à floresta. Eu o segui. No fim dessa trilha, estava uma cidade, maior do que eu podia imaginar: Emberhold estava lá. Esperando por mim... Esperando por seu futuro.',
        ],
      },
    ],
    tags: ['Emberhold', 'Pré-Cataclismo', 'O Escritor'],
    spoiler: 0,
    campaign: 'mundo',
    related: ['emberhold', 'escritor'],
  },
  {
    id: 'mansao-bartho',
    name: 'A Mansão de Barthô Dumont',
    subtitle: 'Dossiê do Orfanato de Drakeswatch · O Primeiro Contrato de Gideon',
    kind: 'carta',
    author: 'Arquivo de Drakeswatch',
    sigil: '🏚',
    summary:
      'Relato do primeiro trabalho de Gideon Scaleskin ao atingir a maioridade e da farsa criada pelo Orfanato da Corruptora para lhe entregar a futura Mansão Scaleskin.',
    pages: [
      {
        heading: 'O Contrato e a Ruína',
        text: [
          'Um dos primeiros trabalhos de Gideon quando atingiu a maioridade foi o de assassinar um benfeitor rico chamado Bartholomeu Dumont, um senhor de muitas posses que dificultava os trabalhos do Orfanato, por ser engajado nas políticas sociais envolvendo menores de idade.',
          'Gideon assassinou Barthô enquanto o benfeitor recebia uma pequena garota órfã em sua casa. A menina foi considerada um efeito colateral e assassinada.',
          'A história contada pelo Orfanato é de que Barthô era um abusador infantil que foi morto pelo pai de uma das vítimas. A mansão dele foi considerada um local maldito e incendiada por uma multidão enfurecida.',
          'O Orfanato, grato pelo trabalho de Gideon, deixou a mansão para o garoto, já que se tornou um ponto abandonado na cidade de Drakeswatch. As ruínas ainda trazem fragmentos do luxo que um dia existiu ali: primeiro andar resistente, teto do segundo quase completamente desabado, tomada pela natureza — um perfeito esconderijo para um ladino.',
        ],
      },
    ],
    tags: ['Gideon', 'Drakeswatch', 'Orfanato'],
    spoiler: 20,
    campaign: 'aquilisar',
    related: ['gideon', 'drakeswatch', 'corruptora'],
  },
  {
    id: 'storyboard-ruptura',
    name: 'Storyboard da HQ "A Ruptura"',
    subtitle: 'Roteiro visual (Páginas 1 a 8) · Drakeswatch, 704 d.C.',
    kind: 'carta',
    author: 'Crônicas de Odav',
    sigil: '🎞',
    summary:
      'Sequência de 8 páginas retratando o dia da Ruptura pelos olhos de uma criança em Drakeswatch, da expectativa festiva ao golpe fatal da Rompe-Céus.',
    pages: [
      {
        heading: 'Páginas 1 a 8',
        text: [
          'PÁGINA 1 — Uma criança acordando em casa muito feliz porque hoje vai ver o Aetherion.',
          'PÁGINA 2 — A criança andando pela cidade e conversando com a mãe, empolgada.',
          'PÁGINA 3 — A cidade lotada para a aparição do dragão.',
          'PÁGINA 4 — Aetherion aparece, diferente do normal, como se soubesse de algo.',
          'PÁGINA 5 — O ataque começa, pessoas correndo, brigas rolando.',
          'PÁGINA 6 — Galamar aparece portando a Rompe-Céus e desafia Aetherion.',
          'PÁGINA 7 — Aetherion aceita o desafio; a mesma criança do começo aparece num quadro dizendo que o Aetherion é imbatível.',
          'PÁGINA 8 — Galamar ataca e mata Aetherion, causando uma explosão gigante e caos.',
        ],
      },
    ],
    tags: ['Ruptura', 'Aetherion', 'Galamar'],
    spoiler: 0,
    campaign: 'mundo',
    related: ['aetherion', 'galamar', 'rompe-ceus', 'drakeswatch'],
  },
  {
    id: 'primeira-visao-gideon',
    name: 'A Primeira Visão de Gideon Scaleskin',
    subtitle: 'Gnosis, Aurus · Casebre Kobold',
    kind: 'carta',
    author: 'Crônica da Caravana da Coragem',
    sigil: '☾',
    summary:
      'Memória de infância de Gideon, Kalliana, Lucien, Nell e Revan na noite de Gnosis — o primeiro beijo na casa da árvore, dias antes da tragédia.',
    pages: [
      {
        heading: 'A casa da árvore na noite de Gnosis',
        text: [
          '"É meio difícil se sentir diferente de todo mundo... é uma espécie de prisão, sabe?" — disse Gideon.',
          '"Não existe isso de uma pessoa ser prisioneira do que ela é, e quem discorda pode me encontrar atrás da taverna do Bob à meia-noite." — respondeu Kalliana, sorrindo sob a lua de Gnosis.',
          'Gideon preparou um presente para a garota e planejava entregá-lo no dia seguinte, mas infelizmente, O Escritor havia pensado em uma história diferente para eles.',
        ],
      },
    ],
    tags: ['Caravana da Coragem', 'Gnosis'],
    spoiler: 20,
    campaign: 'aquilisar',
    related: ['gideon', 'salazar', 'guardia-segredos'],
  },

  // ───────────── Relíquias & Artefatos ─────────────
  {
    id: 'rompe-ceus',
    name: 'Rompe-Céus (e seu Fragmento)',
    subtitle: 'Relíquia · A Lâmina da Ruptura',
    kind: 'reliquia',
    sigil: '🗡',
    summary:
      'Espada lendária entregue pel\'O Déspota a Galamar Flameheart para dividir Aetherion em quatro partes. Zal\'kesh a chama de "a lâmina de meu pai".',
    body: [
      'Após a Ruptura, Galamar nunca mais foi visto empunhando a espada inteira. Um Fragmento da Rompe-Céus foi recuperado nos mares do sul pelo grupo de Aquilisar e hoje é empunhado por Hathor.',
    ],
    properties: [
      'Golpeia o Nome Verdadeiro e a própria essência de um ser.',
      'Pode arrancar uma habilidade inata diretamente da ficha do alvo ao custo de Dados de Vida do portador.',
      'Usada por Hathor para cortar a habilidade de voo de Zal\'kesh na Piscina Estrelada.',
    ],
    tags: ['Ruptura', 'Artefato'],
    spoiler: 0,
    related: ['aetherion', 'galamar', 'hathor', 'zalkesh'],
  },
  {
    id: 'anel-executor',
    name: 'O Anel do Executor',
    subtitle: 'Relíquia · Item Incomum (Sintonização) · Conjunto do Carrasco',
    kind: 'reliquia',
    sigil: '💍',
    summary:
      'Parte do Conjunto do Carrasco de Aetherion (junto ao Capuz/Manto), hoje portado por Tharion Veylak. Converte Dados de Vida em violência pura.',
    properties: [
      '4 cargas máximas (não recupera normalmente).',
      'Promessa de Violência (1x/dia, ação bônus): abastece o anel com seus próprios Dados de Vida (máx. igual ao nº de itens do Carrasco sintonizados). Ao atingir alvo não voluntário, gaste cargas para somar ao dano.',
      'O Preço da Paz: terminar descanso longo com 1+ cargas faz perdê-las e sofrer o dano equivalente (necrótico, irredutível, ignora resistências).',
      'Até o Último Fôlego: usar um Dado de Vida para qualquer fim que não curar PV concede +1 na CA até o próximo descanso longo.',
    ],
    tags: ['Conjunto do Carrasco', 'Tharion'],
    spoiler: 20,
    campaign: 'ecos',
    related: ['tharion', 'capuz-carrasco'],
  },
  {
    id: 'capuz-carrasco',
    name: 'Capuz do Carrasco',
    subtitle: 'Relíquia · Conjunto do Carrasco de Aetherion',
    kind: 'reliquia',
    sigil: '🧥',
    summary:
      'Peça do Conjunto do Carrasco recuperada por Tharion Veylak na cabana do Arquivista dissidente "O Pai". Guarda memórias viscerais da época de Aetherion.',
    properties: [
      'Integra o Conjunto do Carrasco (amplia o limite de cargas armazenáveis do Anel do Executor).',
      'Ao vesti-lo na Sessão 21, Tharion reviveu a execução de uma traidora sob Aetherion e reconheceu o jovem Galamar Flameheart na multidão.',
    ],
    tags: ['Conjunto do Carrasco', 'Tharion'],
    spoiler: 75,
    campaign: 'ecos',
    related: ['tharion', 'anel-executor', 'galamar'],
  },
  {
    id: 'ossos-alator',
    name: 'Ossos de Alator',
    subtitle: 'Relíquia · Restos do Arauto da Tempestade',
    kind: 'reliquia',
    sigil: '🦴',
    summary:
      'Osso monumental pertencente a Alator, o Gigante da Tempestade traído e executado por seus irmãos Drazor, Bravak e Sigvir antes do Cataclismo.',
    properties: [
      'Encontrado num baú nas profundezas de Fossofundo (Sessão 20 de Ecos do Passado).',
      'Seu pó serve como reagente raro na Alquimia Avançada de Johanna Taschel.',
      'Foi levado por Thallys Nivalen durante sua fuga no ataque ao Acampamento Rebelde (Sessão 29).',
    ],
    tags: ['Gigantes', 'Alquimia', 'Ecos do Passado'],
    spoiler: 75,
    campaign: 'ecos',
    related: ['thallys-nivalen', 'johanna', 'obra-templo-gigantes'],
  },
  {
    id: 'silverius',
    name: 'Silvérius',
    subtitle: 'Relíquia · Foco Arcano de Salazar',
    kind: 'reliquia',
    sigil: '✒',
    summary:
      'Arma/foco arcano refinado forjado por Dimitri Ackermann em sua oficina em Drakeswatch e entregue a Hacivat/Salazar.',
    properties: [
      'Obra de engenharia arcana de Dimitri Ackermann, combinando precisão mecânica e canalização onomântica.',
      'Levou Salazar e Morgan até a oficina secreta de Dimitri em Drakeswatch (Sessão 60).',
    ],
    tags: ['Artífice', 'Salazar'],
    spoiler: 60,
    campaign: 'aquilisar',
    related: ['salazar', 'dimitri'],
  },
  {
    id: 'o-ouvinte',
    name: 'O Pulso Silencioso / O Ouvinte',
    subtitle: 'Relíquia · Constructo Monumental de Dimitri Ackermann',
    kind: 'reliquia',
    sigil: '⚙',
    summary:
      'Monumento mecânico erguido sob Drakeswatch com um cristal rúnico de Vessar Thalara e asas gravadas com os versos de luto de Derek Vaelthorn.',
    properties: [
      'Grava todas as palavras pronunciadas diante do monumento e as apaga à meia-noite — exceto a voz de seu próprio criador, Dimitri.',
      'Seu núcleo responde à fé e à linhagem: ativado por Salazar e Kassandra após a morte de Dimitri, permitiu localizar Damien Vaelthorn.',
    ],
    tags: ['Drakeswatch', 'Dimitri', 'Ydras'],
    spoiler: 75,
    campaign: 'aquilisar',
    related: ['dimitri', 'diario-dimitri', 'kassandra', 'salazar'],
  },
  {
    id: 'bound-judicator',
    name: 'The Bound Judicator',
    subtitle: 'Relíquia / Constructo · Protótipo de Drakeswatch',
    kind: 'reliquia',
    sigil: '⚖',
    summary:
      'Amálgama infernal e celestial construído nos experimentos de Dimitri Ackermann, enfrentado pelo grupo de Aquilisar na Sessão 62.',
    properties: [
      'Combatido no laboratório de Drakeswatch antes da abertura do cubo de Salazar.',
      'Seu ponto vital foi obliterado pela "Flechada Lendária" de Garon, guiada pela bênção espectral d\'O Peregrino.',
    ],
    tags: ['Drakeswatch', 'Constructo'],
    spoiler: 75,
    campaign: 'aquilisar',
    related: ['dimitri', 'garon'],
  },
  {
    id: 'mortalha-selene',
    name: 'Mortalha de Selene',
    subtitle: 'Relíquia · Tradição Marítima de Porto de Selene',
    kind: 'reliquia',
    sigil: '🧣',
    summary:
      'Vela de barco sagrada usada em Porto de Selene para cobrir os mortos antes de serem queimados no mar; fragmentos são guardados como cachecóis ou amarrados em pedrinhas.',
    properties: [
      'Símbolo de respeito aos marinheiros caídos e à memória da pirata Selene (171 d.R.).',
    ],
    tags: ['Porto de Selene', 'Tradição'],
    spoiler: 60,
    campaign: 'aquilisar',
    related: ['porto-selene'],
  },
  {
    id: 'cubo-salazar',
    name: 'O Cubo de Salazar',
    subtitle: 'Relíquia · Artefato de Linhagem',
    kind: 'reliquia',
    sigil: '⬡',
    summary:
      'Cubo arcano encontrado com um origami de borboleta. Muda conforme as emoções de Salazar, brilha amarelo e azul e carrega padrões das anotações de Derek Vaelthorn.',
    properties: [
      'Detectado pelo Sentido Divino de Allain como "um pouco divino".',
      'Atrelado ao demônio Arzadan e à conexão espiritual entre Salazar e Hathor.',
      'Tentá-lo abrir matou Salazar na Sessão 64, permitindo a possessão de Arzadan.',
    ],
    spoiler: 35,
    campaign: 'aquilisar',
    related: ['salazar', 'arzadan', 'linhagem-hathor'],
  },
  {
    id: 'luthienar',
    name: 'Luthienar',
    subtitle: 'Relíquia · Lâmina da Balança de Ordem e Caos',
    kind: 'reliquia',
    sigil: '⚔',
    summary:
      'Lâmina mutável forjada pelos pais celestiais de Hathor quando seu nascimento foi anunciado. Sua base escurece conforme o caos cresce.',
    properties: [
      'Oscila espiritualmente entre Ordem (Guiding Bolt) e Caos (Bane, Hex, Armor of Agathys).',
    ],
    spoiler: 0,
    campaign: 'aquilisar',
    related: ['hathor', 'sys-balanca-ordem-caos'],
  },
];

export const DOCUMENT_KINDS: Record<LoreDocument['kind'], { label: string; glyph: string }> = {
  diario: { label: 'Diários', glyph: '📖' },
  caderno: { label: 'Cadernos', glyph: '📓' },
  carta: { label: 'Crônicas & Cartas', glyph: '✉' },
  reliquia: { label: 'Relíquias & Artefatos', glyph: '🗡' },
};
