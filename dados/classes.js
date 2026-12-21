// Gerado a partir do texto de regras de Tormenta20 (Jogo do Ano), Conteúdo Open Game. Veja OGL.txt.
export const CLASSES = [
 {
  "id": "arcanista",
  "nome": "Arcanista",
  "pvInicial": 8,
  "pvNivel": 2,
  "pmNivel": 6,
  "pericias": "Misticismo (Int) e Vontade (Sab), mais 2 a sua escolha entre Conhecimento (Int), Diplomacia (Car), Enganação (Car), Guerra (Int), Iniciativa (Des), Intimidação (Car), Intuição (Sab), Investigação (Int), Nobreza (Int), Ofício (Int) Percepção (Sab).",
  "proficiencias": "Nenhuma.",
  "tabela": {
   "1": "círculo) +",
   "2": "círculo), poder de arcanista ,",
   "3": "círculo), poder de arcanista",
   "4": "círculo), poder de arcanista",
   "5": "círculo), poder de arcanista",
   "6": "Poder de arcanista",
   "7": "Poder de arcanista",
   "8": "Poder de arcanista",
   "9": "Magias (",
   "10": "Poder de arcanista",
   "11": "Poder de arcanista",
   "12": "Poder de arcanista",
   "13": "Magias (",
   "14": "Poder de arcanista",
   "15": "Poder de arcanista",
   "16": "Poder de arcanista",
   "17": "Magias (",
   "18": "Poder de arcanista",
   "19": "Poder de arcanista",
   "20": "Alta arcana, poder de arcanistarão suas magias memorizadas. Você pode memorizar magias uma vez por dia. Caso não possa estudar (por não ter tempo, por ter perdido o grimório...), não poderá trocar suas magias memorizadas. Um grimório tem as mesmas estatísticas de um foco (veja acima) . e pode ser recuperado da mesma forma. Você começa com uma magia adicional (para um total de 4) e, sempre que ganha acesso a um novo círculo de magias, aprende uma magia adicional daquele círculo. Seu atributo-chave para magias é Inteligência."
  },
  "habilidades": [
   {
    "nome": "Caminho do Arcanista",
    "texto": "A magia é um poder incrível, capaz de alterar a realidade. Esse poder tem fontes distintas e cada uma opera conforme suas próprias regras. Escolha uma das opções a seguir. Uma vez feita, essa escolha não pode ser mudada."
   },
   {
    "nome": "Magias",
    "texto": "Você pode lançar magias arcanas de 1º círculo. A cada quatro níveis, pode lançar magias de um círculo maior (2º círculo no 5º nível, 3º círculo no 9º nível e assim por diante). . Você começa com três magias de 1º círculo. cada nível, aprende uma magia de qualquer círculo que possa lançar. Seu atributo-chave para lançar magias é definido pelo seu Caminho (veja acima) e você soma o bônus do atributo-chave no seu total de PM. Veja o Capí - -"
   },
   {
    "nome": "tulo 4",
    "texto": "para as regras de magia."
   },
   {
    "nome": "Poder de Arcanista",
    "texto": "No 2º nível, e a cadanível seguinte, você escolhe um dos poderes a seguir."
   },
   {
    "nome": "Alta Arcana",
    "texto": "No 20º nível, seu domínio das artes arcanas é total. O custo em PM de suas magias arcanas é reduzido à metade (após aplicar aprimoramentos e quaisquer outros efeitos que reduzam custo). Linhagens Sobrenaturais O poder de um feiticeiro vem de seu sangue — mais precisamente, do sangue de um antepassado sobrenatural, como um dragão ou uma fada. Além da capacidade de lançar magias, o feiticeiro herda desse antepassado uma fração de seu poder natural, que ele pode desenvolver ao longo de sua vida. Ao escolher o caminho do feiticeiro, escolha uma linhagem da lista a seguir. Você recebe a herança básica de sua linhagem e pode desenvolver as demais através de poderes de arcanista. Linhagem Dracônica Um de seus antepassados foi um majestoso dragão. Escolha um tipo de dano entre ácido, eletricidade, fogo ou frio."
   }
  ],
  "poderes": [
   {
    "id": "arcanista-arcano-de-batalha",
    "nome": "Arcano de Batalha",
    "classe": "arcanista",
    "texto": "Quando lança uma magia, você soma seu atributo-chave na rolagem de dano.",
    "prerequisitos": ""
   },
   {
    "id": "arcanista-aumento-de-atributo",
    "nome": "Aumento de Atributo",
    "classe": "arcanista",
    "texto": "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
    "prerequisitos": ""
   },
   {
    "id": "arcanista-caldeirao-do-bruxo",
    "nome": "Caldeirão do Bruxo",
    "classe": "arcanista",
    "texto": "Você pode criar poções, como se tivesse o poder geral Preparar Poção. Se tiver ambos, pode criar poções de até 5º círculo. Pré- -requisitos: Bruxo, treinado em Ofício (alquimista). –",
    "prerequisitos": ""
   },
   {
    "id": "arcanista-conhecimento-magico",
    "nome": "Conhecimento Mágico",
    "classe": "arcanista",
    "texto": "Você aprende duas magias de qualquer círculo que possa lançar. Você pode escolher este poder quantas vezes quiser.",
    "prerequisitos": ""
   },
   {
    "id": "arcanista-contramagica-aprimorada",
    "nome": "Contramágica Aprimorada",
    "classe": "arcanista",
    "texto": "Uma vez por rodada, você pode fazer uma contramágica como uma reação (veja a página 173).",
    "prerequisitos": "Dissipar Magia ."
   },
   {
    "id": "arcanista-envolto-em-misterio",
    "nome": "Envolto em Mistério",
    "classe": "arcanista",
    "texto": "Sua aparência e postura assombrosas o permitem manipular e assustar pessoas ignorantes ou supersticiosas. O mestre define o que exatamente você pode fazer e quem se encaixa nessa descrição. Como regra geral, você recebe +5 em Enganação e Intimidação contra pessoas não treinadas em Conhecimento ou Misticismo.",
    "prerequisitos": ""
   },
   {
    "id": "arcanista-escriba-arcano",
    "nome": "Escriba Arcano",
    "classe": "arcanista",
    "texto": "Você pode aprender magias copiando os textos de pergaminhos e grimórios de outros magos. Aprender uma magia dessa forma exige um dia de trabalho e T$ 250 em matérias-primas por PM necessário para lançar a magia. Assim, aprender uma magia de 3º círculo (6 PM) exige 6 dias de trabalho e o gasto de T$ 1.500.",
    "prerequisitos": "Mago, treinado em Ofício (escriba)."
   },
   {
    "id": "arcanista-especialista-em-escola",
    "nome": "Especialista em Escola",
    "classe": "arcanista",
    "texto": "Escolha uma escola de magia. A CD para resistir a suas magias dessa escola aumenta em +2.",
    "prerequisitos": "Bruxo ou Mago."
   },
   {
    "id": "arcanista-familiar",
    "nome": "Familiar",
    "classe": "arcanista",
    "texto": "Você possui um animal de estimação mágico. Veja o quadro para detalhes.",
    "prerequisitos": ""
   },
   {
    "id": "arcanista-fluxo-de-mana",
    "nome": "Fluxo de Mana",
    "classe": "arcanista",
    "texto": "Você pode manter dois efeitos sustentados ativos simultaneamente com apenas uma ação livre, pagando o custo de cada efeito separadamente.",
    "prerequisitos": "10º nível de arcanista."
   },
   {
    "id": "arcanista-foco-vital",
    "nome": "Foco Vital",
    "classe": "arcanista",
    "texto": "Se você estiver segurando seu foco e sofrer dano que o levaria a 0 PV ou menos, você fica com 1 PV e o foco perde PV igual ao valor excedente ou até ser destruído (se o foco for destruído, você sofre o dano excedente).",
    "prerequisitos": "Bruxo."
   },
   {
    "id": "arcanista-fortalecimento-arcano",
    "nome": "Fortalecimento Arcano",
    "classe": "arcanista",
    "texto": "A CD para resistir a suas magias aumenta em +1. Se você puder lançar magias de 4º círculo, em vez disso ela aumenta em +2.",
    "prerequisitos": "5º nível de arcanista."
   },
   {
    "id": "arcanista-heranca-aprimorada",
    "nome": "Herança Aprimorada",
    "classe": "arcanista",
    "texto": "Você recebe a herança aprimorada de sua linhagem sobrenatural.",
    "prerequisitos": "Feiticeiro, 6º nível de arcanista."
   },
   {
    "id": "arcanista-heranca-superior",
    "nome": "Herança Superior",
    "classe": "arcanista",
    "texto": "Você recebe a herança superior de sua linhagem sobrenatural.",
    "prerequisitos": "Herança Aprimorada, 11º nível de arcanista."
   },
   {
    "id": "arcanista-magia-pungente",
    "nome": "Magia Pungente",
    "classe": "arcanista",
    "texto": "Quando lança uma magia, você pode pagar 1 PM para aumentar em +2 a CD para resistir a ela.",
    "prerequisitos": ""
   },
   {
    "id": "arcanista-mestre-em-escola",
    "nome": "Mestre em Escola",
    "classe": "arcanista",
    "texto": "Escolha uma escola de magia. custo para lançar magias dessa escola diminui em –1 PM.",
    "prerequisitos": "Especialista em Escola com a escola escolhida, 8º nível de arcanista."
   },
   {
    "id": "arcanista-poder-magico",
    "nome": "Poder Mágico",
    "classe": "arcanista",
    "texto": "Você recebe +1 ponto de mana por nível de arcanista. Quando sobe de nível, os PM que recebe por este poder aumentam de acordo. Por exemplo, se escolher este poder no 4º nível, recebe 4 PM. Quando subir para o 5º nível, recebe +1 PM assim por diante.",
    "prerequisitos": ""
   },
   {
    "id": "arcanista-raio-arcano",
    "nome": "Raio Arcano",
    "classe": "arcanista",
    "texto": "Você pode gastar uma ação padrão para causar 1d8 pontos de dano de essência num alvo em alcance curto. Esse dano aumenta em +1d8 para cada círculo de magia acima do 1º que você puder lançar. O alvo pode fazer um teste de Reflexos (CD atributo-chave) para reduzir o dano à metade. O raio arcano conta como uma magia para efeitos de habilidades e itens que beneficiem suas magias.",
    "prerequisitos": ""
   },
   {
    "id": "arcanista-raio-elemental",
    "nome": "Raio Elemental",
    "classe": "arcanista",
    "texto": "Quando usa Raio Arcano, você pode pagar 1 PM para que ele cause dano de ácido, eletricidade, fogo, frio ou trevas, a sua escolha. Se alvo falhar no teste de Reflexos, sofre uma condição, de acordo com o tipo de dano (veja a descrição das condições na página 394). Ácido: vulnerável por 1 rodada. Eletricidade: ofuscado por 1 rodada. Fogo: fica em chamas. Frio: lento por 1 rodada. Trevas: não pode curar PV por 1 rodada.",
    "prerequisitos": "Raio Arcano."
   },
   {
    "id": "arcanista-raio-poderoso",
    "nome": "Raio Poderoso",
    "classe": "arcanista",
    "texto": "Os dados de dano do seu Raio Arcano aumentam para d12 e o alcance dele aumenta para médio.",
    "prerequisitos": "Raio Arcano."
   },
   {
    "id": "arcanista-tinta-do-mago",
    "nome": "Tinta do Mago",
    "classe": "arcanista",
    "texto": "Você pode criar pergaminhos, como se tivesse o poder Escrever Pergaminho. Se tiver ambos, seu custo para criar pergaminhos reduzido à metade.",
    "prerequisitos": "Mago, treinado em Ofício (escriba)."
   }
  ]
 },
 {
  "id": "barbaro",
  "nome": "Bárbaro",
  "pvInicial": 24,
  "pvNivel": 6,
  "pmNivel": 3,
  "pericias": "Fortitude (Con) e Luta (For), mais 4 a sua escolha entre Adestramento (Car), Atletismo (For), Cavalgar (Des), Iniciativa (Des), Intimidação (Car), Ofício (Int), Percepção (Sab), Pontaria (Des), Sobrevivência (Sab) e Vontade (Sab).",
  "proficiencias": "Armas marciais e escudos.",
  "tabela": {
   "1": "Fúria +2",
   "2": "Poder de bárbaro",
   "3": "Instinto selvagem +1, poder de bárbaro",
   "4": "Poder de bárbaro",
   "5": "Poder de bárbaro, redução de dano 2",
   "6": "Fúria +3, poder de bárbaro",
   "7": "Poder de bárbaro",
   "8": "Poder de bárbaro, redução de dano 4",
   "9": "Instinto selvagem +2, poder de bárbaro",
   "10": "Poder de bárbaro",
   "11": "Fúria +4, poder de bárbaro, . redução de dano 6",
   "12": "Poder de bárbaro",
   "13": "Poder de bárbaro",
   "14": "Poder de bárbaro, redução de dano 8",
   "15": "Instinto selvagem +3, poder de bárbaro",
   "16": "Fúria +5, poder de bárbaro",
   "17": "Poder de bárbaro, redução de dano 10",
   "18": "Poder de bárbaro",
   "19": "Poder de bárbaro",
   "20": "Fúria titânica, poder de bárbaro +"
  },
  "habilidades": [
   {
    "nome": "Fúria",
    "texto": "Você pode gastar 2 PM para invocar uma fúria selvagem. Você recebe +2 em testes de ataque e rolagens de dano corpo a corpo, mas não pode fazer nenhuma ação que exija calma e concentração (como usar a perícia Furtividade ou lançar magias). A cada cinco níveis, pode gastar +1 PM para aumentar os bônus em +1. A Fúria termina se, ao fim da rodada, você não tiver atacado nem sido alvo de um efeito (ataque, habilidade, magia...) hostil."
   },
   {
    "nome": "Poder de Bárbaro",
    "texto": "No 2º nível, e a cada nível seguinte, você escolhe um dos poderes a seguir."
   },
   {
    "nome": "Instinto Selvagem",
    "texto": "No 3º nível, você recebe +1 em rolagens de dano, Percepção e Reflexos. A cada seis níveis, esse bônus aumenta em +1."
   },
   {
    "nome": "Redução de Dano",
    "texto": "A partir do 5º nível, graças a seu vigor e força de vontade, você ignora parte de seus ferimentos. Você recebe redução de dano 2 (todo dano que sofre é reduzido em 2). A cada três níveis, sua RD aumenta em 2, até um máximo de RD 10 no 17º nível."
   },
   {
    "nome": "Fúria Titânica",
    "texto": "No 20º nível, o bônus que você recebe nos testes de ataque e rolagens de dano quando usa Fúria é dobrado. Por exemplo, se gastar 5 PM, em vez de um bônus de +5, recebe um bônus de +10."
   }
  ],
  "poderes": [
   {
    "id": "barbaro-alma-de-bronze",
    "nome": "Alma de Bronze",
    "classe": "barbaro",
    "texto": "Quando entra em fúria, você recebe uma quantidade de pontos de vida tempo- 4 rários igual a seu nível + sua Força.",
    "prerequisitos": ""
   },
   {
    "id": "barbaro-aumento-de-atributo",
    "nome": "Aumento de Atributo",
    "classe": "barbaro",
    "texto": "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas , apenas uma vez por patamar para um mesmo atributo.",
    "prerequisitos": ""
   },
   {
    "id": "barbaro-brado-assustador",
    "nome": "Brado Assustador",
    "classe": "barbaro",
    "texto": "Você pode gastar uma ação de movimento e 1 PM para soltar um berro feroz. Todos os inimigos em alcance curto ficam vulneráveis até o fim da cena.",
    "prerequisitos": "treinado em Intimidação. Medo ."
   },
   {
    "id": "barbaro-critico-brutal",
    "nome": "Crítico Brutal",
    "classe": "barbaro",
    "texto": "Seu multiplicador de crítico com armas corpo a corpo e de arremesso aumentaem +1. Por exemplo, seu multiplicador com um machado de batalha (normalmente x3) será x4.",
    "prerequisitos": "6º nível de bárbaro."
   },
   {
    "id": "barbaro-destruidor",
    "nome": "Destruidor",
    "classe": "barbaro",
    "texto": "Quando causa dano com uma arma corpo a corpo de duas mãos, você pode rolar , novamente qualquer resultado 1 ou 2 das rolagens de dano da arma.",
    "prerequisitos": "For 1. - • Espírito Inquebrável. Enquanto está em fúria, . você não fica inconsciente por estar com 0 PV ou"
   },
   {
    "id": "barbaro-esquiva-sobrenatural",
    "nome": "Esquiva Sobrenatural",
    "classe": "barbaro",
    "texto": "Seus instintos são tão apurados que você consegue reagir ao perigo antes que seus sentidos o percebam. Você nunca fica surpreendido.",
    "prerequisitos": ""
   },
   {
    "id": "barbaro-forca-indomavel",
    "nome": "Força Indomável",
    "classe": "barbaro",
    "texto": "Você pode gastar 1 PM para somar seu nível em um teste de Força ou Atletismo. Você pode usar esta habilidade depois de rolar o dado, mas deve usá-la antes de o mestre dizer se você passou ou não. +",
    "prerequisitos": ""
   },
   {
    "id": "barbaro-frenesi",
    "nome": "Frenesi",
    "classe": "barbaro",
    "texto": "Uma vez por rodada, se estiver em fúria e usar a ação agredir para fazer um ataque corpo a corpo ou com uma arma de arremesso, você pode gastar 2 PM para fazer um ataque adicional.",
    "prerequisitos": ""
   },
   {
    "id": "barbaro-furia-da-savana",
    "nome": "Fúria da Savana",
    "classe": "barbaro",
    "texto": "Seu deslocamento aumenta ( em +3m. Quando usa Fúria, você aplica o bônus em ataque e dano também a armas de arremesso.",
    "prerequisitos": ""
   },
   {
    "id": "barbaro-furia-raivosa",
    "nome": "Fúria Raivosa",
    "classe": "barbaro",
    "texto": "Se sua Fúria for terminar por você não ter atacado nem sido alvo de um efeito hostil, você pode pagar 1 PM para continuar em fúria nesta rodada. Se você atacar ou for atacado na rodada seguinte, sua fúria continua normalmente.",
    "prerequisitos": ""
   },
   {
    "id": "barbaro-golpe-poderoso",
    "nome": "Golpe Poderoso",
    "classe": "barbaro",
    "texto": "Ao acertar um ataque corpo a corpo ou com uma arma de arremesso, você pode gastar 1 PM para causar um dado extra de dano do mesmo tipo (por exemplo, com um montante, causa +1d6, para um dano total de 3d6; com um machado de guerra, causa +1d12, para um dano total de 2d12).",
    "prerequisitos": ""
   },
   {
    "id": "barbaro-impeto",
    "nome": "Ímpeto",
    "classe": "barbaro",
    "texto": "Você pode gastar 1 PM para aumentar seu deslocamento em +6m por uma rodada.",
    "prerequisitos": ""
   },
   {
    "id": "barbaro-investida-imprudente",
    "nome": "Investida Imprudente",
    "classe": "barbaro",
    "texto": "Quando faz uma investida, você pode aumentar sua penalidade na Defesa pela investida para –5 para receber um bônus de +1d12 na rolagem de dano deste ataque.",
    "prerequisitos": ""
   },
   {
    "id": "barbaro-pele-de-aco",
    "nome": "Pele de Aço",
    "classe": "barbaro",
    "texto": "O bônus de Pele de Ferro aumenta para +8.",
    "prerequisitos": "Pele de Ferro, 8º nível de bárbaro."
   },
   {
    "id": "barbaro-pele-de-ferro",
    "nome": "Pele de Ferro",
    "classe": "barbaro",
    "texto": "Você recebe +4 na Defesa, mas apenas se não estiver usando armadura pesada.",
    "prerequisitos": ""
   },
   {
    "id": "barbaro-sangue-dos-inimigos",
    "nome": "Sangue dos Inimigos",
    "classe": "barbaro",
    "texto": "Enquanto está em fúria, quando faz um acerto crítico ou reduz um inimigo 0 PV, você recebe um bônus cumulativo de +1 em testes de ataque e rolagens de dano, limitado pelo seu nível, até o fim da cena.",
    "prerequisitos": ""
   },
   {
    "id": "barbaro-supersticao",
    "nome": "Superstição",
    "classe": "barbaro",
    "texto": "Você odeia magia, o que faz com que seja mais resistente a ela. Você recebe resistência magia +5.",
    "prerequisitos": ""
   },
   {
    "id": "barbaro-totem-espiritual",
    "nome": "Totem Espiritual",
    "classe": "barbaro",
    "texto": "Você soma sua Sabedoria no seu total de pontos de mana. Escolha um animal totêmico (veja o quadro ao lado). Você aprende e pode lançar uma magia definida pelo animal escolhido (atributo-chave Sabedoria) e pode lançá-la mesmo em fúria.",
    "prerequisitos": "Sab 1, 4º nível de bárbaro."
   },
   {
    "id": "barbaro-vigor-primal",
    "nome": "Vigor Primal",
    "classe": "barbaro",
    "texto": "Você pode gastar uma ação de movimento e uma quantidade de PM limitada por sua Constituição. Para cada PM que gastar, você recupera 1d12 pontos de vida.",
    "prerequisitos": ""
   }
  ]
 },
 {
  "id": "bardo",
  "nome": "Bardo",
  "pvInicial": 12,
  "pvNivel": 3,
  "pmNivel": 4,
  "pericias": "Atuação (Car) e Reflexos (Des) mais 6 sua escolha entre Acrobacia (Des), Cavalgar (Des), Conhecimento (Int), Diplomacia (Car), Enganação (Car), Furtividade (Des), Iniciativa (Des), Intuição (Sab), Investigação (Int), Jogatina (Car), Ladinagem (Des), Luta (For), Misticismo (Int), Nobreza (Int), Percepção (Sab), Pontaria (Des) e Vontade (Sab).",
  "proficiencias": "Armas marciais.",
  "tabela": {
   "1": "círculo)",
   "2": "círculo), poder de bardo",
   "3": "círculo), poder de bardo",
   "4": "círculo), poder de bardo",
   "5": "Inspiração +2, poder de bardo",
   "6": "Magias (",
   "7": "Poder de bardo",
   "8": "Poder de bardo",
   "9": "Inspiração +3, poder de bardo",
   "10": "Magias (",
   "11": "Poder de bardo",
   "12": "Poder de bardo",
   "13": "Inspiração +4, poder de bardo",
   "14": "Magias (",
   "15": "Poder de bardo",
   "16": "Poder de bardo",
   "17": "Inspiração +5, poder de bardo",
   "18": "Poder de bardo",
   "19": "Poder de bardo",
   "20": "Artista completo, poder de bardo Características de Classe"
  },
  "habilidades": [
   {
    "nome": "Inspiração",
    "texto": "Você pode gastar uma ação padrão 2 PM para inspirar as pessoas com sua arte. Você e todos os seus aliados em alcance curto ganham +1 em testes de perícia até o fim da cena. A cada quatro níveis, pode gastar +2 PM para aumentar o bônus em +1."
   },
   {
    "nome": "Magias",
    "texto": "Escolha três escolas de magia. Uma vez feita, essa escolha não pode ser mudada. Você pode lançar magias arcanas de 1º círculo que pertençam a essas escolas. À medida que sobe de nível, pode lançar magias de círculos maiores (2º círculo no 6º nível, 3º círculo no 10º nível e 4º círculo no 14º nível). Você começa com duas magias de 1º círculo. A cada nível par (2º, 4º etc.), aprende uma magia de qualquer círculo e escola que possa lançar. Você pode lançar essas magias vestindo armaduras leves sem precisar de testes de Misticismo. Seu atributo-chave para lançar magias é Carisma você soma seu Carisma no seu total de PM. Veja o"
   },
   {
    "nome": "Poder de Bardo",
    "texto": "No 2º nível, e a cada nível seguinte, você escolhe um dos poderes a seguir."
   },
   {
    "nome": "Eclético",
    "texto": "A partir do 2º nível, você pode gastar 1 PM para receber todos os benefícios de ser treinado em uma perícia por um teste."
   },
   {
    "nome": "Artista Completo",
    "texto": "No 20º nível, você pode usar Inspiração como uma ação livre. Enquanto esti- - ver sob efeito de sua Inspiração, qualquer habilidade de bardo (incluindo magias) que você usar tem seu . custo em PM reduzido pela metade (após aplicar quaisquer outras habilidades que reduzam o custo)."
   }
  ],
  "poderes": [
   {
    "id": "bardo-arte-magica",
    "nome": "Arte Mágica",
    "classe": "bardo",
    "texto": "Enquanto você estiver sob efeito de sua Inspiração, a CD para resistir a suas habilidades de bardo aumenta em +2.",
    "prerequisitos": ""
   },
   {
    "id": "bardo-aumentar-repertorio",
    "nome": "Aumentar Repertório",
    "classe": "bardo",
    "texto": "Você aprende duas magias de qualquer círculo que possa lançar. Elas devem pertencer às escolas que você sabe usar, mas podem ser arcanas ou divinas. Você pode escolher este poder quantas vezes quiser.",
    "prerequisitos": ""
   },
   {
    "id": "bardo-aumento-de-atributo",
    "nome": "Aumento de Atributo",
    "classe": "bardo",
    "texto": "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
    "prerequisitos": ""
   },
   {
    "id": "bardo-danca-das-laminas",
    "nome": "Dança das Lâminas",
    "classe": "bardo",
    "texto": "Quando você lança uma magia com execução de uma ação padrão, pode gastar 1 PM para fazer um ataque corpo a corpo como uma ação livre.",
    "prerequisitos": "Esgrima Mágica, 10º nível de bardo."
   },
   {
    "id": "bardo-esgrima-magica",
    "nome": "Esgrima Mágica",
    "classe": "bardo",
    "texto": "Sua arte mescla esgrima e magia, transformando dança em golpes. Se estiver sob efeito de Inspiração, você pode substituir testes de Luta por testes de Atuação, mas apenas para ataques com armas corpo a corpo leves ou de uma mão.",
    "prerequisitos": ""
   },
   {
    "id": "bardo-estrelato",
    "nome": "Estrelato",
    "classe": "bardo",
    "texto": "Suas apresentações o tornaram famoso, fazendo com que você seja reconhecido e bem tratado por aqueles que apreciam a arte. Por outro lado, pode ser difícil passar despercebido, especialmente em grandes cidades. Quando usa Atuação para impressionar uma plateia, o bônus recebido em perícias baseadas em Carisma aumenta para +5.",
    "prerequisitos": "6º nível de bardo."
   },
   {
    "id": "bardo-fascinar-em-massa",
    "nome": "Fascinar em Massa",
    "classe": "bardo",
    "texto": "Quando usa Música: Balada Fascinante, você pode gastar +2 PM. Se fizer isso, afeta todas as criaturas a sua escolha no alcance da música (você faz um único teste de Atuação, oposto pelo teste de Vontade de cada criatura).",
    "prerequisitos": "Música: Balada Fascinante. Golpe Elemental. Enquanto estiver sob efeito de Inspiração, sempre que você acertar um ataque corpo a corpo, pode gastar 1 PM para causar 1d6 de dano extra de ácido, eletricidade, fogo ou frio, a sua escolha. Para cada quatro níveis que possuir, pode gastar +1 PM para aumentar o dano em +1d6. Pré-requisito: Golpe Mágico."
   },
   {
    "id": "bardo-golpe-magico",
    "nome": "Golpe Mágico",
    "classe": "bardo",
    "texto": "Enquanto estiver sob efeito de Inspiração, sempre que você acertar um ataque corpo a corpo em um inimigo, recebe 2 PM temporários cumulativos. Você pode ganhar um máximo de PM temporários por cena igual ao seu nível. Esses pontos temporários desaparecem no final da cena.",
    "prerequisitos": "Esgrima Mágica."
   },
   {
    "id": "bardo-inspiracao-marcial",
    "nome": "Inspiração Marcial",
    "classe": "bardo",
    "texto": "Quando você usa Inspiração, você e seus aliados aplicam o bônus recebido em rolagens de dano (além de testes de perícia).",
    "prerequisitos": ""
   },
   {
    "id": "bardo-lendas-e-historias",
    "nome": "Lendas e Histórias",
    "classe": "bardo",
    "texto": "Você é um arquivo vivo de relatos, canções e folclore. Além de outros benefícios a critério do mestre, pode gastar 1 PM para rolar novamente um teste recém realizado de Conhecimento, Misticismo, Nobreza ou Religião para informação, identificar criaturas ou identificar itens mágicos.",
    "prerequisitos": "Int 1."
   },
   {
    "id": "bardo-manipular",
    "nome": "Manipular",
    "classe": "bardo",
    "texto": "Você pode gastar 1 PM para fazer uma criatura fascinada por você ficar enfeitiçada até o fim da cena (Von CD Car anula). Se a criatura passar, fica imune a este efeito por um dia. Usar esta habilidade não conta como ameaça à criatura fascinada.",
    "prerequisitos": "Música: Balada Fascinante."
   },
   {
    "id": "bardo-manipular-em-massa",
    "nome": "Manipular em Massa",
    "classe": "bardo",
    "texto": "Quando usa Manipular, você pode gastar +2 PM. Se fizer isso, afeta todas as criaturas a sua escolha em alcance curto.",
    "prerequisitos": "Fascinar em Massa, Manipular, 10º nível de bardo."
   },
   {
    "id": "bardo-musica-balada-fascinante",
    "nome": "Música: Balada Fascinante",
    "classe": "bardo",
    "texto": "Faça um teste de Atuação oposto pelo teste de Vontade de uma criatura no alcance. Se você passar, ela fica fascinada enquanto você se concentrar (uma ação padrão por rodada). Um alvo hostil ou envolvido em combate recebe +5 no teste de resistência e tem direito um novo teste sempre que você se concentrar. Se criatura passar, fica imune a este efeito por um dia.",
    "prerequisitos": ""
   },
   {
    "id": "bardo-musica-cancao-assustadora",
    "nome": "Música: Canção Assustadora",
    "classe": "bardo",
    "texto": "Faça um teste de Atuação oposto pelo teste de Vontade de cada criatura a sua escolha dentro do alcance (você faz um único teste). Alvos que falhem ficam abalados até o fim da cena. Alvos que passem ficam imunes este efeito por um dia.",
    "prerequisitos": ""
   },
   {
    "id": "bardo-musica-melodia-curativa",
    "nome": "Música: Melodia Curativa",
    "classe": "bardo",
    "texto": "Criaturas a sua escolha no alcance recuperam 1d6 PV. Quando usa esta habilidade, você pode gastar mais pontos de mana. Para cada PM extra, aumente a cura em +1d6 PV. Músicas de Bardo Alguns poderes do bardo são Músicas. Esses poderes compartilham as seguintes regras. - Para ativar uma música, você precisa ser treinado em Atuação e empunhar um : instrumento musical (veja a página 158). Ativar uma música gasta uma ação padrão e 1 PM. - Efeitos de músicas têm alcance curto. .",
    "prerequisitos": ""
   },
   {
    "id": "bardo-melodia-restauradora",
    "nome": "Melodia Restauradora",
    "classe": "bardo",
    "texto": "Quando você usa Música: Melodia Curativa, pode gastar +2 PM. Se fi - , zer isso, escolha uma das condições a seguir: abalado, alquebrado, apavorado, atordoado, cego, confuso, enfeitiçado, esmorecido, exausto, fatigado, frustrado, pasmo ou surdo. Você remove a condição escolhida das criaturas afetadas pela música.",
    "prerequisitos": "Música: Melodia Curativa. - ,"
   },
   {
    "id": "bardo-mestre-dos-sussurros",
    "nome": "Mestre dos Sussurros",
    "classe": "bardo",
    "texto": "Você é dissimulado, atento , para rumores e ótimo em espalhar fofocas. Quando . faz um teste de Investigação para interrogar ou um teste de Enganação para intriga, você rola dois dados e usa o melhor resultado. Além disso, pode fazer esses testes em ambientes sociais (taverna, festival, corte...) sem custo e em apenas uma hora (em vez de um dia).",
    "prerequisitos": "Car 1, treinado em Enganação e Investigação. ."
   },
   {
    "id": "bardo-parodia",
    "nome": "Paródia",
    "classe": "bardo",
    "texto": "Uma vez por rodada, quando vê outra criatura lançando uma magia em alcance médio, você , pode pagar 1 PM e fazer um teste de Atuação (CD 15 + custo em PM da magia). Se passar, até o final de : seu próximo turno você pode lançar essa magia.",
    "prerequisitos": ""
   },
   {
    "id": "bardo-prestidigitacao",
    "nome": "Prestidigitação",
    "classe": "bardo",
    "texto": "Quando faz uma ação padrão, você pode aproveitar seus gestos para lançar umamagia com execução de ação completa ou menor. Faça um teste de Atuação (CD 15 + custo em PM da magia). Se passar, você lança a magia como uma ação livre. Se falhar, a magia não funciona, mas você gasta os PM mesmo assim. Outros personagens só percebem que você lançou uma magia com um teste de . Misticismo (CD 20).",
    "prerequisitos": "6º nível de bardo."
   }
  ]
 },
 {
  "id": "bucaneiro",
  "nome": "Bucaneiro",
  "pvInicial": 16,
  "pvNivel": 4,
  "pmNivel": 3,
  "pericias": "Luta (For) ou Pontaria (Des), Reflexos (Des), mais 4 a sua escolha entre Acrobacia (Des), Atletismo (For), Atuação (Car), Enganação (Car), Fortitude (Con), Furtividade (Des), Iniciativa (Des), Intimidação (Car), Jogatina (Car), Luta (For), Ofício (Int), Percepção (Sab), Pilotagem (Des) Pontaria (Des).",
  "proficiencias": "Armas marciais.",
  "tabela": {
   "1": "Audácia, insolência +",
   "2": "Evasão, poder de bucaneiro",
   "3": "Esquiva sagaz +1, poder de bucaneiro",
   "4": "Poder de bucaneiro",
   "5": "Panache, poder de bucaneiro",
   "6": "Poder de bucaneiro",
   "7": "Esquiva sagaz +2, poder de bucaneiro",
   "8": "Poder de bucaneiro",
   "9": "Poder de bucaneiro",
   "10": "Evasão aprimorada, poder de bucaneiro",
   "11": "Esquiva sagaz +3, poder de bucaneiro",
   "12": "Poder de bucaneiro",
   "13": "Poder de bucaneiro",
   "14": "Poder de bucaneiro",
   "15": "Esquiva sagaz +4, poder de bucaneiro",
   "16": "Poder de bucaneiro",
   "17": "Poder de bucaneiro",
   "18": "Poder de bucaneiro",
   "19": "Esquiva sagaz +5, poder de bucaneiro",
   "20": "Poder de bucaneiro, sorte de Nimb"
  },
  "habilidades": [
   {
    "nome": "Audácia",
    "texto": "Quando faz um teste de perícia, você pode gastar 2 PM para somar seu Carisma no teste. Você não pode usar esta habilidade em testes de ataque."
   },
   {
    "nome": "Insolência",
    "texto": "Você soma seu Carisma na Defesa, limitado pelo seu nível. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou na condição imóvel."
   },
   {
    "nome": "Evasão",
    "texto": "A partir do 2º nível, quando sofre um efeito que permite um teste de Reflexos para reduzir o dano à metade, você não sofre dano algum se passar. Você ainda sofre dano normal se falhar no teste de Reflexos. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou na condição imóvel."
   },
   {
    "nome": "Poder de Bucaneiro",
    "texto": "No 2º nível, e a cada nível seguinte, você escolhe um dos poderes a seguir."
   },
   {
    "nome": "Esquiva Sagaz",
    "texto": "No 3º nível, você recebe +1 na Defesa e em Reflexos. Esse bônus aumenta em +1 a cada quatro níveis. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou na condição imóvel."
   },
   {
    "nome": "Panache",
    "texto": "A partir do 5º nível, sempre que faz um acerto crítico em combate ou reduz um inimigo a 0 PV, você recupera 1 PM."
   },
   {
    "nome": "Evasão Aprimorada",
    "texto": "A partir do 10º nível, quando sofre um efeito que permite um teste de Reflexos para reduzir o dano à metade, você não sofre dano algum se passar e sofre apenas metade do dano se falhar. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou na condição imóvel."
   },
   {
    "nome": "Sorte de Nimb",
    "texto": "No 20º nível, você encara os piores desafios e ri na cara deles — pois sabe que tem a sorte ao seu lado. Você pode gastar 5 PM para rolar novamente um teste recém realizado. Qualquer resultado 11 ou mais na segunda rolagem será considerado um 20 natural."
   }
  ],
  "poderes": [
   {
    "id": "bucaneiro-abusar-dos-fracos",
    "nome": "Abusar dos Fracos",
    "classe": "bucaneiro",
    "texto": "Quando ataca uma criatura sob efeito de uma condição de medo, seu dano aumenta em um passo.",
    "prerequisitos": "Flagelo dos Mares."
   },
   {
    "id": "bucaneiro-amigos-no-porto",
    "nome": "Amigos no Porto",
    "classe": "bucaneiro",
    "texto": "Quando chega em uma comunidade portuária, você pode fazer um teste de Carisma (CD 10). Se passar, encontra um amigo para o qual pode pedir um favor ou que pode ajudá-lo como parceiro veterano de um tipo a sua escolha por um dia.",
    "prerequisitos": "Car 1, 6º nível de bucaneiro."
   },
   {
    "id": "bucaneiro-aparar",
    "nome": "Aparar",
    "classe": "bucaneiro",
    "texto": "Uma vez por rodada, quando é atingido por um ataque, você pode gastar 1 PM para fazer um teste de ataque com bônus igual ao seu nível (além do normal). Se o resultado do seu teste for maior que o do oponente, você evita o ataque. Você só pode usar este poder se estiver usando uma arma corpo corpo leve ou ágil.",
    "prerequisitos": "Esgrimista."
   },
   {
    "id": "bucaneiro-apostador",
    "nome": "Apostador",
    "classe": "bucaneiro",
    "texto": "Você pode gastar um dia para encontrar e participar de uma mesa de wyrt ou outro jogo de azar. Escolha um valor e faça um teste de Jogatina contra a CD correspondente: T$ 100 (CD 15), T$ 200 (CD 20), T$ 400 (CD 25), T$ 800 (CD 30), T$ 1.600 (CD 35) e assim por diante. Se passar, você ganha o valor escolhido (ou um item ou favor . equivalente, a critério do mestre). Se falhar, perde esse mesmo o valor. A critério do mestre, o lugaronde você está pode limitar ou impossibilitar o uso . deste poder.",
    "prerequisitos": "treinado em Jogatina."
   },
   {
    "id": "bucaneiro-ataque-acrobatico",
    "nome": "Ataque Acrobático",
    "classe": "bucaneiro",
    "texto": "Quando se aproxima de um inimigo com um salto ou pirueta (em termos de jogo, usando Atletismo ou Acrobacia para se mover) e ataca no mesmo turno, você recebe +2 nesse teste de ataque e na rolagem de dano.",
    "prerequisitos": ""
   },
   {
    "id": "bucaneiro-aumento-de-atributo",
    "nome": "Aumento de Atributo",
    "classe": "bucaneiro",
    "texto": "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
    "prerequisitos": ""
   },
   {
    "id": "bucaneiro-aventureiro-avido",
    "nome": "Aventureiro Ávido",
    "classe": "bucaneiro",
    "texto": "Uma vez por rodada, você pode gastar 5 PM para realizar uma ação padrão ou de movimento adicional. Se possuir o poder Surto Heroico, em vez disso seu custo diminui em –2 PM. Uma Bravata deve envolver um desafio real. Em termos de jogo, deve ser uma ação com ND igual ou maior que o nível do bucaneiro. Você só pode ter uma Bravata de cada tipo ativa por vez. Caso falhe em uma Bravata ou desista dela, você perde todos os seus PM e só pode recuperá-los a partir do próximo dia. Quando você cumpre uma Bravata, recebe um benefício que dura até o fim da aventura. De acordo com o mestre, caso isso aconteça perto do fim da aventura, o benefício pode se estender até a próxima.",
    "prerequisitos": ""
   },
   {
    "id": "bucaneiro-bravata-audaz",
    "nome": "Bravata Audaz",
    "classe": "bucaneiro",
    "texto": "Você jura fazer uma façanha específica, como roubar o tesouro de Sckhar ou ganhar um beijo do príncipe e da princesa até o fim do baile. Se cumprir a bravata, seus PM aumentam em +2 por nível de bucaneiro até o fim da aventura.",
    "prerequisitos": ""
   },
   {
    "id": "bucaneiro-bravata-imprudente",
    "nome": "Bravata Imprudente",
    "classe": "bucaneiro",
    "texto": "Na primeira rodada de um combate, você pode jurar derrotar seus inimigos com uma restrição a sua escolha, como lutar com uma mão nas costas, de guarda aberta (em termos de jogo, desprevenido), de olhos vendados (cego) etc. Uma restrição só é válida se prejudicá-lo (por exemplo, lutar com uma mão nas costas só vale como restri- + ção se você luta com duas armas). O mestre tem a palavra final sobre a validade de uma restrição. Você sofre a penalidade durante todo o combate, mas, se vencer, recebe +2 nos testes de ataque e na margem de ameaça até o fim da aventura.",
    "prerequisitos": ""
   },
   {
    "id": "bucaneiro-en-garde",
    "nome": "En Garde",
    "classe": "bucaneiro",
    "texto": "Você pode gastar uma ação de movimento e 1 PM para assumir postura de luta. Até o fim da cena, se estiver usando uma arma corpo a corpo leve ou ágil, você recebe +2 na margem de ameaça com essas armas e +2 na Defesa.",
    "prerequisitos": "Esgrimista."
   },
   {
    "id": "bucaneiro-esgrimista",
    "nome": "Esgrimista",
    "classe": "bucaneiro",
    "texto": "Quando usa uma arma corpo a corpo leve ou ágil, você soma sua Inteligência nas rolagens de dano (limitado pelo seu nível).",
    "prerequisitos": "Int 1."
   },
   {
    "id": "bucaneiro-flagelo-dos-mares",
    "nome": "Flagelo dos Mares",
    "classe": "bucaneiro",
    "texto": "Você aprende e pode lançar Amedrontar (atributo-chave Carisma). Esta não é uma habilidade mágica e provém de sua capacidade de incutir medo em seus inimigos.",
    "prerequisitos": "treinado em Intimidação."
   },
   {
    "id": "bucaneiro-foliao",
    "nome": "Folião",
    "classe": "bucaneiro",
    "texto": "Você sabe fazer amizades durante festas, de noitadas em tavernas a bailes na corte. Nesses locais, você recebe +2 em testes de perícias de Carisma e a atitude de todas as pessoas em relação a você melhora em uma categoria.",
    "prerequisitos": "Car 1."
   },
   {
    "id": "bucaneiro-grudar-o-cano",
    "nome": "Grudar o Cano",
    "classe": "bucaneiro",
    "texto": "Quando faz um ataque à distância com uma arma de fogo contra um oponente adjacente, você não sofre a penalidade de –5 no teste de ataque e aumenta seu dano em um passo.",
    "prerequisitos": "treinado em Luta, Pistoleiro."
   },
   {
    "id": "bucaneiro-pernas-do-mar",
    "nome": "Pernas do Mar",
    "classe": "bucaneiro",
    "texto": "ocê recebe +2 em Acrobacia e Atletismo. Além disso, quando está se equilibrando ou escalando, você não fica desprevenido e seu deslocamento não é reduzido à metade.",
    "prerequisitos": ""
   },
   {
    "id": "bucaneiro-pistoleiro",
    "nome": "Pistoleiro",
    "classe": "bucaneiro",
    "texto": "Você recebe proficiência com armas de fogo e +2 nas rolagens de dano com essas armas.",
    "prerequisitos": ""
   },
   {
    "id": "bucaneiro-presenca-paralisante",
    "nome": "Presença Paralisante",
    "classe": "bucaneiro",
    "texto": "Você soma seu Carisma em Iniciativa e, se for o primeiro na iniciativa, ganha uma ação padrão extra na primeira rodada.",
    "prerequisitos": "Car 1, 4º nível de bucaneiro."
   },
   {
    "id": "bucaneiro-ripostar",
    "nome": "Ripostar",
    "classe": "bucaneiro",
    "texto": "Quando usa a habilidade aparar e evita o ataque, você pode gastar 1 PM. Se fizer isso, pode fazer um ataque corpo a corpo imediato contra inimigo que o atacou (se ele estiver em alcance).",
    "prerequisitos": "Aparar, 12º nível de bucaneiro."
   },
   {
    "id": "bucaneiro-touche",
    "nome": "Touché",
    "classe": "bucaneiro",
    "texto": "Quando se aproxima de um inimigo e ataca com uma arma corpo a corpo leve ou ágil no mesmo turno, você pode gastar 2 PM para aumentar seu dano em um passo e receber +5 na margem de ameaça neste ataque.",
    "prerequisitos": "Esgrimista, 10º nível de bucaneiro."
   }
  ]
 },
 {
  "id": "cacador",
  "nome": "Caçador",
  "pvInicial": 16,
  "pvNivel": 4,
  "pmNivel": 4,
  "pericias": "Luta (For) ou Pontaria (Des), Sobrevivência (Sab), mais 6 a sua escolha entre Adestramento (Car), Atletismo (For), Cavalgar (Des), Cura (Sab), Fortitude (Con), Furtividade (Des), Iniciativa (Des), Investigação (Int), Luta (For), Ofício (Int), Percepção (Sab), Pontaria (Des) e Reflexos (Des). fi",
  "proficiencias": "Armas marciais e escudos. -",
  "tabela": {
   "1": "Marca da presa +1d4, rastreador",
   "2": "Poder de caçador",
   "3": "Explorador, poder de caçador",
   "4": "Poder de caçador",
   "5": "Caminho do explorador, marca da presa +1d8, poder de caçador",
   "6": "Poder de caçador",
   "7": "Explorador, poder de caçador",
   "8": "Poder de caçador",
   "9": "Marca da presa +1d12, poder de caçador",
   "10": "Poder de caçador",
   "11": "Explorador, poder de caçador",
   "12": "Poder de caçador",
   "13": "Marca da presa +2d8, poder de caçador",
   "14": "Poder de caçador",
   "15": "Explorador, poder de caçador fi",
   "16": "Poder de caçador",
   "17": "Marca da presa +2d10, poder de caçador",
   "18": "Poder de caçador",
   "19": "Explorador, poder de caçador",
   "20": "Mestre caçador, poder de caçador Características de Classe"
  },
  "habilidades": [
   {
    "nome": "Marca da Presa",
    "texto": "Você pode gastar uma ação de movimento e 1 PM para analisar uma criatura em alcance curto. Até o fim da cena, você recebe +1d4 nas rolagens de dano contra essa criatura. A cada quatro níveis, você pode gastar +1 PM para aumentar o bônus de dano (veja a tabela da classe). -"
   },
   {
    "nome": "Rastreador",
    "texto": "Você recebe +2 em Sobrevivência. Além disso, pode se mover com seu deslocamento normal enquanto rastreia sem sofrer penalidades no teste de Sobrevivência."
   },
   {
    "nome": "Poder de Caçador",
    "texto": "No 2º nível, e a cada nível seguinte, você recebe uma habilidade da lista a seguir."
   },
   {
    "nome": "Explorador",
    "texto": "No 3º nível, escolha um tipo de terreno entre aquático, ártico, colina, deserto, floresta, montanha, pântano, planície, subterrâneo ou urbano. A partir do 11º nível, você também pode escolher área de Tormenta. Quando estiver no tipo de terreno escolhido, você soma sua Sabedoria (mínimo +1) na Defesa e nos testes de Acrobacia, Atletismo, Furtividade, Percepção e Sobrevivência. . A cada quatro níveis, escolha outro tipo de terreno para receber o bônus ou aumente o bônus em um tipo de terreno já escolhido em +2. - Caminho do Explorador. No 5º nível, você pode atravessar terrenos difíceis sem sofrer redução , em seu deslocamento e a CD para rastrear você aumenta em +10. Esta habilidade só funciona em terrenos nos quais você tenha a habilidade Explorador."
   },
   {
    "nome": "Mestre Caçador",
    "texto": "No 20º nível, você pode usar a habilidade Marca da Presa como uma ação , livre. Além disso, quando usa a habilidade, pode pagar 5 PM para aumentar sua margem de ameaça contra a criatura em +2. Se você reduz uma criatura contra a qual usou Marca da Presa a 0 pontos de vida, recupera 5 PM."
   }
  ],
  "poderes": [
   {
    "id": "cacador-ambidestria",
    "nome": "Ambidestria",
    "classe": "cacador",
    "texto": "Se estiver empunhando duas armas (e pelo menos uma delas for leve) e fizer a ação agredir, você pode fazer dois ataques, um com cada arma. Se fizer isso, sofre –2 em todos os testes de ataque até o seu próximo turno.",
    "prerequisitos": "Des 2."
   },
   {
    "id": "cacador-armadilha-arataca",
    "nome": "Armadilha: Arataca",
    "classe": "cacador",
    "texto": "A vítima sofre 2d6 pontos de dano de perfuração e fica agarrada. Uma criatura agarrada pode escapar com uma ação padrão e um teste de Força ou Acrobacia (CD Sab).",
    "prerequisitos": ""
   },
   {
    "id": "cacador-armadilha-espinhos",
    "nome": "Armadilha: Espinhos",
    "classe": "cacador",
    "texto": "A vítima sofre 6d6 pontos de dano de perfuração. Um teste de Reflexos (CD Sab) reduz o dano à metade.",
    "prerequisitos": ""
   },
   {
    "id": "cacador-armadilha-laco",
    "nome": "Armadilha: Laço",
    "classe": "cacador",
    "texto": "A vítima deve fazer um teste de Reflexos (CD Sab). Se passar, fica caída. Se falhar, fica agarrada. Uma criatura agarrada pode se soltar com uma ação padrão e um teste de Força ou Acrobacia (CD Sab).",
    "prerequisitos": ""
   },
   {
    "id": "cacador-armadilha-rede",
    "nome": "Armadilha: Rede",
    "classe": "cacador",
    "texto": "Todas as criaturas na área ficam enredadas e não podem sair da área. Uma vítima pode se libertar com uma ação padrão e um teste de Força ou Acrobacia (CD 25). Além disso, a área ocupada pela rede é considerada terreno difícil. Nesta armadilha você escolhe quantas criaturas precisam estar na área para ativá-la.",
    "prerequisitos": ""
   },
   {
    "id": "cacador-armadilheiro",
    "nome": "Armadilheiro",
    "classe": "cacador",
    "texto": "A CD para encontrar e resistir às suas armadilhas aumenta em +5 e você soma sua Sabedoria ao dano delas.",
    "prerequisitos": "um poder de armadilha, 5º nível de caçador."
   },
   {
    "id": "cacador-arqueiro",
    "nome": "Arqueiro",
    "classe": "cacador",
    "texto": "Se estiver usando uma arma de ataque distância, você soma sua Sabedoria nas rolagens de dano (limitado pelo seu nível).",
    "prerequisitos": "Sab 1."
   },
   {
    "id": "cacador-aumento-de-atributo",
    "nome": "Aumento de Atributo",
    "classe": "cacador",
    "texto": "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
    "prerequisitos": ""
   },
   {
    "id": "cacador-bote",
    "nome": "Bote",
    "classe": "cacador",
    "texto": "Se estiver empunhando duas armas e fizer uma investida, você pode pagar 1 PM para fazer um ataque adicional com sua arma secundária. Pré- -requisito: Ambidestria, 6º nível de caçador.",
    "prerequisitos": ""
   },
   {
    "id": "cacador-camuflagem",
    "nome": "Camuflagem",
    "classe": "cacador",
    "texto": "Você pode gastar 2 PM para se esconder mesmo sem camuflagem ou cobertura disponível.",
    "prerequisitos": "6º nível de caçador."
   },
   {
    "id": "cacador-chuva-de-laminas",
    "nome": "Chuva de Lâminas",
    "classe": "cacador",
    "texto": "Uma vez por rodada, quando usa Ambidestria, você pode pagar 2 PM para fazer um ataque adicional com sua arma primária. Pré- -requisitos: Des 4, Ambidestria, 12º nível de caçador.",
    "prerequisitos": ""
   },
   {
    "id": "cacador-companheiro-animal",
    "nome": "Companheiro Animal",
    "classe": "cacador",
    "texto": "Você recebe um companheiro animal. Veja o quadro na página 62.",
    "prerequisitos": "Car 1, treinado em Adestramento."
   },
   {
    "id": "cacador-elo-com-a-natureza",
    "nome": "Elo com a Natureza",
    "classe": "cacador",
    "texto": "Você soma sua Sabedoria em seu total de pontos de mana e aprende e pode lançar Caminhos da Natureza (atributo-chave Sabedoria).",
    "prerequisitos": "Sab 1, 3º nível de caçador."
   },
   {
    "id": "cacador-emboscar",
    "nome": "Emboscar",
    "classe": "cacador",
    "texto": "Você pode gastar 2 PM para realizar uma ação padrão adicional em seu turno. Você só pode usar este poder na primeira rodada de um combate.",
    "prerequisitos": "treinado em Furtividade."
   },
   {
    "id": "cacador-empatia-selvagem",
    "nome": "Empatia Selvagem",
    "classe": "cacador",
    "texto": "Você pode se comunicar com animais por meio de linguagem corporal e vocalizações. Você pode usar Adestramento com animais para mudar atitude e persuasão (veja Diplomacia, na página 118).",
    "prerequisitos": ""
   },
   {
    "id": "cacador-escaramuca",
    "nome": "Escaramuça",
    "classe": "cacador",
    "texto": "Quando se move 6m ou mais, você recebe +2 na Defesa e Reflexos e +1d8 nas rolagens de dano de ataques corpo a corpo e à distância em alcance curto até o início de seu próximo turno. Você não pode usar esta habilidade se estiver vestindo armadura pesada.",
    "prerequisitos": "Des 2, 6º nível de caçador."
   },
   {
    "id": "cacador-escaramuca-superior",
    "nome": "Escaramuça Superior",
    "classe": "cacador",
    "texto": "Quando usa Escaramuça, seus bônus aumentam para +5 na Defesa e Reflexos e +1d12 em rolagens de dano.",
    "prerequisitos": "Escaramuça, 12º nível de caçador."
   },
   {
    "id": "cacador-espreitar",
    "nome": "Espreitar",
    "classe": "cacador",
    "texto": "Quando usa a habilidade Marca da Presa, você recebe um bônus de +1 em testes de perícia contra a criatura marcada. Esse bônus aumenta em +1 para cada PM adicional gasto na habilidade também dobra com a habilidade Inimigo.",
    "prerequisitos": ""
   },
   {
    "id": "cacador-ervas-curativas",
    "nome": "Ervas Curativas",
    "classe": "cacador",
    "texto": "Você pode gastar uma ação completa e uma quantidade de PM a sua escolha (limitado por sua Sabedoria) para aplicar ervas que curam ou desintoxicam em você ou num aliado adjacente. Para cada PM que gastar, cura 2d6 PV ou remove uma condição envenenado afetando o alvo.",
    "prerequisitos": ""
   },
   {
    "id": "cacador-impeto",
    "nome": "Ímpeto",
    "classe": "cacador",
    "texto": "Você pode gastar 1 PM para aumentar seu deslocamento em +6m por uma rodada.",
    "prerequisitos": ""
   },
   {
    "id": "cacador-inimigo-de-criatura",
    "nome": "Inimigo de (Criatura)",
    "classe": "cacador",
    "texto": "Escolha um tipo de criatura entre animal, construto, espírito, monstro ou morto-vivo, ou duas raças humanoides (por exemplo, orcs e gnolls, ou elfos e qareen). Quando você usa a habilidade Marca da Presa contra uma criatura do tipo ou da raça escolhida, dobra os dados de bônus no dano. O nome desta habilidade varia de acordo com o tipo de criatura escolhida (Inimigo de Monstros, Inimigo de Mortos-Vivos etc.). Você pode escolher este poder outras vezes para inimigos diferentes.",
    "prerequisitos": ""
   },
   {
    "id": "cacador-olho-do-falcao",
    "nome": "Olho do Falcão",
    "classe": "cacador",
    "texto": "Você pode usar a habilidade Marca da Presa em criaturas em alcance longo. Armadilhas - - Alguns poderes do caçador são Armadilhas. Esses poderes compartilham as seguintes regras. - Preparar uma armadilha gasta uma ação . completa e 3 PM. Uma armadilha afeta uma área de 3m de lado adjacente a você e é acionada pela primeira criatura que entrar na área. Uma criatura que o veja preparando a armadilha saberá que ela está lá. Uma criatura que não o veja preparando aarmadilha pode encontrá-la se gastar uma ação padrão procurando e passar em um teste de Investigação (CD Sab). É possível aplicar veneno a uma armadilha, como se ela fosse uma arma. Você não precisa de nenhum item para criar a armadilha, pois usa materiais naturais, como galhos e cipós. Porém, precisa estarem um ambiente propício, como uma r. floresta, um beco repleto de entulhos etc. , -",
    "prerequisitos": ""
   },
   {
    "id": "cacador-ponto-fraco",
    "nome": "Ponto Fraco",
    "classe": "cacador",
    "texto": "Quando usa a habilidade Marca da Presa, seus ataques contra a criatura marcada recebem +2 na margem de ameaça. Esse bônus dobracom a habilidade Inimigo.",
    "prerequisitos": ""
   }
  ]
 },
 {
  "id": "cavaleiro",
  "nome": "Cavaleiro",
  "pvInicial": 20,
  "pvNivel": 5,
  "pmNivel": 3,
  "pericias": "Fortitude (Con) e Luta (For), mais 2 a sua escolha entre Adestramento (Car), Atletismo (For), Cavalgar (Des), Diplomacia (Car), Guerra (Int), Iniciativa (Des), Intimidação (Car), Nobreza (Int), Percepção (Sab) e Vontade (Sab).",
  "proficiencias": "Armas marciais, armaduras pesadas e escudos.",
  "tabela": {
   "1": "Baluarte +2, código de honra",
   "2": "Duelo +2, poder de cavaleiro",
   "3": "Poder de cavaleiro",
   "4": "Poder de cavaleiro",
   "5": "Caminho do cavaleiro, baluarte +4, poder de cavaleiro",
   "6": "Poder de cavaleiro",
   "7": "nível, quando usa esta habilidade, você pode gastar 2 PM adicionais para fornecer mesmo bônus a todos os aliados adjacentes. Por exemplo, pode gastar 4 PM ao todo para receber +4 na Defesa e nos testes de resistência e fornecer estemesmo bônus aos outros. A partir do",
   "8": "Poder de cavaleiro",
   "9": "Baluarte +6, poder de cavaleiro",
   "10": "Poder de cavaleiro",
   "11": "Poder de cavaleiro, resoluto",
   "12": "Duelo +4, poder de cavaleiro",
   "13": "Baluarte +8, poder de cavaleiro",
   "14": "Poder de cavaleiro",
   "15": "nível, você pode gastar 5 PM adicionais para fornecer o mesmo bônus a todos os aliados em alcance curto.",
   "16": "Poder de cavaleiro",
   "17": "Baluarte +10, duelo +5, poder de cavaleiro",
   "18": "Poder de cavaleiro",
   "19": "Poder de cavaleiro",
   "20": "Bravura final, poder de cavaleiro A partir do"
  },
  "habilidades": [
   {
    "nome": "Código de Honra",
    "texto": "Cavaleiros distinguem-se de meros combatentes por seguir um código de conduta. Fazem isto para mostrar que estão acima dos mercenários e bandoleiros que infestam os campos de batalha. Você não pode atacar um oponente pelas costas (em termos de jogo, não pode se beneficiar do bônus de flanquear), caído, desprevenido ou incapaz de lutar. Se violar o código, você perde todos os seus PM e só pode recuperá-los a partir do próximo dia. Rebaixar-se ao nível dos covardes e desesperados abala a autoconfiança que eleva o cavaleiro."
   },
   {
    "nome": "Baluarte",
    "texto": "Quando sofre um ataque ou faz um teste de resistência, você pode gastar 1 PM para receber +2 na Defesa e nos testes de resistência até o início do seu próximo turno. A cada quatro níveis, pode gastar +1 PM para aumentar o bônus em +2."
   },
   {
    "nome": "Duelo",
    "texto": "A partir do 2º nível, você pode gastar 2 PM para escolher um oponente em alcance curto receber +2 em testes de ataque e rolagens de dano contra ele até o fim da cena. Se atacar outro oponen - . te, o bônus termina. A cada cinco níveis, você pode gastar +1 PM para aumentar o bônus em +1."
   },
   {
    "nome": "Poder de Cavaleiro",
    "texto": "No 2º nível, e a cada nível seguinte, você escolhe um dos poderes a seguir."
   },
   {
    "nome": "Caminho do Cavaleiro",
    "texto": "No 5º nível, escolha entre Bastião ou Montaria."
   },
   {
    "nome": "Resoluto",
    "texto": "A partir do 11º nível, você pode gastar 1 PM para refazer um teste de resistência contra uma condição (como abalado, paralisado etc.) que esteja o afetando. O segundo teste recebe um bônus de +5 e, se você passar, cancela o efeito. Você só pode usar esta habilidade uma vez por efeito."
   },
   {
    "nome": "Bravura Final",
    "texto": "No 20º nível, sua virtude vence a morte. Se for reduzido a 0 ou menos PV, pode gastar 3 PM para continuar consciente e de pé. Esta habilidade tem duração sustentada. Quando se encerra, você sofre os efeitos de seus PV atuais, podendo cair inconsciente ou mesmo morrer. As Ordens de Cavalaria de Arton Ordens de cavalaria são organizações hierárquicas, , criadas para unir indivíduos dispostos a vivere morrer em nome de sua retidão. Sob os ideais da honra, tornam seus integrantes mais fortes. Pétreos, eu diria. Cavaleiros e suas ordens são parte integral de Arton. É difícil imaginar como seria a história do mundo sem considerar o papel exercido por essas instituições. . A primeira dessas organizações que vem à mente é a Ordem da Luz, com suas linhagens ancestrais e seus enormes castelos em Bielefeld. Liderados por Sir Alenn Toren Greenfeld, os Cavaleiros da Luz carregam seus estandartes em nome da honra, . da justiça e da tradição. As normas de condutada instituição servem de modelo a cidadãos do Reinado que buscam se comportar de forma correta não só por sua história, mas também por seu papel em conflitos como a batalha contra a Tormenta e a Guerra Artoniana. A Ordem da Luz é irmã da Ordem de Khalmyr, e ambas foram fundadas por dois amigos e companheiros de batalhas. Porém, as semelhanças param por aí. Escondida nos confins das Montanhas Lannestull, a Ordem de Khalmyr , possui tradição monástica — seus membros não se importam com títulos ou honrarias, apenas em seguir os mandamentos do Deus da Justiça. Os irmãos da ordem são os cavaleiros mais puros de Arton... Ou tolos congelados num tempo em que a vida era mais simples. Entre essas duas, há uma miríade de ordens menores espalhadas pelo Reinado e além. Algumas preocupam-se com a segurança de um feudo ou . reino específico; outras, em manter sua estirpe. É bom lembrar que nem tudo é pureza: ordem traz poder, poder traz glória, e a glória leva à corrupção. Alguns veem os Cavaleiros do Corvo como um exemplo dessa degradação. Apesar de terem tido papel fundamental na derrota da Tormenta em Tamu-ra, esses renegados da Ordem ) da Luz usam métodos questionáveis e são vistos com profunda desconfiança pelos tradicionalistas. Ordens de cavalaria são irmandades baseadas em honra e ideais. Cada uma é como uma família estendida, um reino próprio. Mas pertencer a V, uma delas não depende de nascimento — é uma . recompensa que só os merecedores conquistam. , — Sete Notas, moreau do gato, bardo"
   }
  ],
  "poderes": [
   {
    "id": "cavaleiro-armadura-da-honra",
    "nome": "Armadura da Honra",
    "classe": "cavaleiro",
    "texto": "No início de cada cena, - você recebe uma quantidade de pontos de vida temporários igual a seu nível + seu Carisma. Os PV temporários duram até o final da cena. Assumir uma postura gasta uma ação de movimento e 2 PM. Os efeitos de uma postura duram até o final da cena, a menos que sua descrição diga o contrário. Você só pode manter uma postura por vez.",
    "prerequisitos": ""
   },
   {
    "id": "cavaleiro-aumento-de-atributo",
    "nome": "Aumento de Atributo",
    "classe": "cavaleiro",
    "texto": "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
    "prerequisitos": ""
   },
   {
    "id": "cavaleiro-autoridade-feudal",
    "nome": "Autoridade Feudal",
    "classe": "cavaleiro",
    "texto": "Você pode gastar uma hora 2 PM para conclamar o povo a ajudá-lo (qualquer pessoa sem um título de nobreza ou uma posição numa igreja reconhecida pelo seu reino). Em termos de jogo, essas pessoas contam como um parceiro iniciante de um tipo a sua escolha (aprovado pelo mestre) que lhe acompanha até o fim da aventura. + Esta habilidade só pode ser usada em locais onde sua posição carregue alguma influência (a critério do mestre) .",
    "prerequisitos": "6º nível de cavaleiro."
   },
   {
    "id": "cavaleiro-desprezar-os-covardes",
    "nome": "Desprezar os Covardes",
    "classe": "cavaleiro",
    "texto": "Você recebe redução de dano 5 se estiver caído, desprevenido ou flanqueado.",
    "prerequisitos": ""
   },
   {
    "id": "cavaleiro-escudeiro",
    "nome": "Escudeiro",
    "classe": "cavaleiro",
    "texto": "Você recebe os serviços de um escudeiro, um parceiro especial que cuida de seu equipamento. Suas armas fornecem +1 em rolagens ( de dano e sua armadura concede +1 na Defesa. Além disso, você pode pagar 1 PM para receber ajuda do escudeiro em combate. Você recebe uma ação de movimento que pode usar para se levantar, sacar um item ou trazer sua montaria. O escudeiro não conta em seu limite de parceiros. Caso ele morra, você pode treinar outro com um mês de trabalho.",
    "prerequisitos": ""
   },
   {
    "id": "cavaleiro-especializacao-em-armadura",
    "nome": "Especialização em Armadura",
    "classe": "cavaleiro",
    "texto": "Se estiver usando armadura pesada, você recebe redução de dano 5 (cumulativa com a RD fornecida por Bastião).",
    "prerequisitos": "12º nível de cavaleiro."
   },
   {
    "id": "cavaleiro-estandarte",
    "nome": "Estandarte",
    "classe": "cavaleiro",
    "texto": "Sua flâmula torna-se um símbolo de inspiração. No início de cada cena, você e todos os aliados que possam ver seu estandarte recebem um número de PM temporários igual ao seu Carisma (mínimo 1). Esses pontos temporários desaparecem no final da cena.",
    "prerequisitos": "Título, 14º nível de cavaleiro."
   },
   {
    "id": "cavaleiro-etiqueta",
    "nome": "Etiqueta",
    "classe": "cavaleiro",
    "texto": "Você recebe +2 Diplomacia ou Nobreza e pode gastar 1 PM para rolar novamente um teste recém realizado de uma dessas perícias.",
    "prerequisitos": ""
   },
   {
    "id": "cavaleiro-investida-destruidora",
    "nome": "Investida Destruidora",
    "classe": "cavaleiro",
    "texto": "Quando faz a ação investida, você pode gastar 2 PM. Se fizer isso, causa +2d8 pontos de dano. Você deve usar esta habilidade antes de rolar o ataque.",
    "prerequisitos": ""
   },
   {
    "id": "cavaleiro-montaria-corajosa",
    "nome": "Montaria Corajosa",
    "classe": "cavaleiro",
    "texto": "Sua montaria concede +1d6 em rolagens de dano corpo a corpo (cumulativo com qualquer bônus que ela já forneça como parceiro).",
    "prerequisitos": "Montaria."
   },
   {
    "id": "cavaleiro-pajem",
    "nome": "Pajem",
    "classe": "cavaleiro",
    "texto": "Você recebe os serviços de um pajem, um parceiro que o auxilia em pequenos afazeres. Você recebe +2 em Diplomacia, por estar sempre aprumado, e sua condição de descanso é uma categoria acima do padrão pela situação (veja a página 106). O pajem pode executar pequenas tarefas, como entregar mensagens e comprar itens, e não conta em seu limite de parceiros. Caso ele morra, você pode treinar outro com uma semana de trabalho.",
    "prerequisitos": ""
   },
   {
    "id": "cavaleiro-postura-de-combate-ariete-implacavel",
    "nome": "Postura de Combate: Aríete Implacável",
    "classe": "cavaleiro",
    "texto": "Ao assumir esta postura, você aumenta o bônus de ataque em investidas em +2. Para cada 2 PM adicionais que gastar quando assumir a postura, aumenta o bônus de ataque em +1. Além disso, se fizer uma investida contra um construto ou objeto, causa +2d8 de dano. Você precisa se deslocar todos os turnos para manter esta postura ativa. Postura de Combate: Castigo de Ferro. Sempre que um aliado adjacente sofrer um ataque corpo a corpo, você pode gastar 1 PM para fazer um ataque na criatura que o atacou. Postura de Combate: Foco de Batalha. Sempre que um inimigo atacá-lo, você recebe 1 PM temporário (cumulativos). Você pode ganhar um máximo de PM temporários por cena igual ao seu nível. Esses pontos temporários desaparecem no final da cena.",
    "prerequisitos": ""
   },
   {
    "id": "cavaleiro-postura-de-combate-muralha-intransponivel",
    "nome": "Postura de Combate: Muralha Intransponível",
    "classe": "cavaleiro",
    "texto": "Para assumir esta postura você precisa estar empunhando um escudo. Você recebe +1 na Defesa e em Reflexos. Além disso, quando sofre um efeito que permite um teste de Reflexos para reduzir o dano metade, não sofre nenhum dano se passar. Para cada 2 PM adicionais que gastar quando assumir postura, aumente esse bônus em +1. Por fim, enquanto mantiver esta postura, seu deslocamento reduzido para 3m.",
    "prerequisitos": ""
   },
   {
    "id": "cavaleiro-postura-de-combate-provocacao-petulante",
    "nome": "Postura de Combate: Provocação Petulante",
    "classe": "cavaleiro",
    "texto": "Enquanto esta postura estiver ativa, todos os inimigos que iniciarem seus turnos em alcance curto devem fazer um teste de Vontade (CD Car). Se falharem, qualquer ação hostil que realizarem deve ter você como alvo (mas suas outras ações não têm esta restrição). Ações hostis incluem ataques e outras ações que causem dano e/ou condições negativas. Mental .",
    "prerequisitos": ""
   },
   {
    "id": "cavaleiro-postura-de-combate-torre-inabalavel",
    "nome": "Postura de Combate: Torre Inabalável",
    "classe": "cavaleiro",
    "texto": "Você assume uma postura defensiva que o torna imune a qualquer tentativa de tirá-lo do lugar, de forma mundana ou mágica. Enquanto mantiver a postura, você não pode se deslocar, mas soma sua Constituição na Defesa e pode substituir testes de Reflexos Vontade por testes de Fortitude.",
    "prerequisitos": ""
   },
   {
    "id": "cavaleiro-solidez",
    "nome": "Solidez",
    "classe": "cavaleiro",
    "texto": "Se estiver usando um escudo, você soma o bônus na Defesa recebido pelo escudo em testes de resistência.",
    "prerequisitos": ""
   },
   {
    "id": "cavaleiro-titulo",
    "nome": "Título",
    "classe": "cavaleiro",
    "texto": "Você adquire um título de nobreza. Converse com o mestre para definir os benefícios exatos de seu título. Como regra geral, no início de cada aventura você recebe 20 TO por nível de cavaleiro (rendimentos dos impostos) ou a ajuda de um parceiro veterano (um membro de sua corte).",
    "prerequisitos": "Autoridade Feudal, 10º nível de cavaleiro, ter conquistado terras ou realizado um serviço para um nobre que possa se tornar seu suserano."
   },
   {
    "id": "cavaleiro-torre-armada",
    "nome": "Torre Armada",
    "classe": "cavaleiro",
    "texto": "Quando um inimigo erra um ataque contra você, você pode gastar 1 PM. Se fizer isso, recebe +5 em rolagens de dano contra esse inimigo até o fim de seu próximo turno.",
    "prerequisitos": ""
   }
  ]
 },
 {
  "id": "clerigo",
  "nome": "Clérigo",
  "pvInicial": 16,
  "pvNivel": 4,
  "pmNivel": 5,
  "pericias": "Religião (Sab) e Vontade (Sab), mais 2 a sua escolha entre Conhecimento (Int), Cura (Sab), Diplomacia (Car), Fortitude (Con), Iniciativa (Des), Intuição (Sab), Luta (For), Misticismo (Int), Nobreza (Int), Ofício (Int) e Percepção (Sab).",
  "proficiencias": "Armaduras pesadas e escudos.",
  "tabela": {
   "1": "círculo) +",
   "2": "círculo), poder de clérigo",
   "3": "círculo), poder de clérigo",
   "4": "círculo), poder de clérigo",
   "5": "círculo), poder de clérigo",
   "6": "Poder de clérigo",
   "7": "Poder de clérigo",
   "8": "Poder de clérigo",
   "9": "Magias (",
   "10": "Poder de clérigo",
   "11": "Poder de clérigo",
   "12": "Poder de clérigo",
   "13": "Magias (",
   "14": "Poder de clérigo",
   "15": "Poder de clérigo",
   "16": "Poder de clérigo",
   "17": "Magias (",
   "18": "Poder de clérigo",
   "19": "Poder de clérigo",
   "20": "Mão da divindade, poder de clérigo . atributo padrão (não cumulativo com efeitos que somam este atributo)."
  },
  "habilidades": [
   {
    "nome": "Devoto Fiel",
    "texto": "Você se torna devoto de um deus maior. Veja as regras de devotos na página 96. Ao contrário de devotos normais, você recebe dois poderes concedidos por se tornar devoto, em vez de apenas um. Como alternativa, você pode cultuar o Panteão como um todo. Não recebe nenhum Poder Concedido, mas sua única obrigação e restrição é não usar armas cortantes ou perfurantes (porque derramam sangue, algo que clérigos do Panteão consideram proibido). Sua arma preferida é a maça e você pode canalizar energia positiva ou negativa a sua escolha (uma vez feita, essa escolha não pode ser mudada). Cultuar o Panteão conta como sua devoção."
   },
   {
    "nome": "Magias",
    "texto": "Você pode lançar magias divinas de 1º círculo. A cada quatro níveis, pode lançar magias de um círculo maior (2º círculo no 5º nível, 3º círculo no 9º nível e assim por diante). Você começa com três magias de 1º círculo. A cada nível, aprende uma magia de qualquer círculo que possa lançar. Seu atributo-chave para lançar magias é Sabedoria e você soma sua Sabedoria no seu total de PM. Veja"
   },
   {
    "nome": "Poder de Clérigo",
    "texto": "No 2º nível, e a cada nível seguinte, você escolhe um dos poderes a seguir."
   },
   {
    "nome": "Mão da Divindade",
    "texto": "No 20º nível, você pode gastar uma ação completa e 15 PM para canalizar energia divina. Ao fazer isso, você lança três magias divinas quaisquer (de qualquer círculo, incluindo magias que você não conhece), como uma ação livre sem gastar PM (mas ainda precisa pagar outros custos). Você pode aplicar aprimoramentos, mas precisa pagar por eles. Após usar esta habilidade, você fica atordoado por 1d4 rodadas (mesmo se for imune a esta condição). Corpos mortais não foram feitos para lidar com tanto poder."
   }
  ],
  "poderes": [
   {
    "id": "clerigo-abencoar-arma",
    "nome": "Abençoar Arma",
    "classe": "clerigo",
    "texto": "Você se torna proficiente na arma preferida de sua divindade. Se estiver empunhando essa arma, pode gastar uma ação de movimento e 3 PM para infundi-la com poder divino. Até o final da cena, a arma é considerada mágica e emite luz dourada ou púrpura (como uma tocha). Além disso, o dano da arma aumenta em um passo e você pode usar sua Sabedoria em testes de ataque e rolagens de dano com ela, em vez do",
    "prerequisitos": ""
   },
   {
    "id": "clerigo-aumento-de-atributo",
    "nome": "Aumento de Atributo",
    "classe": "clerigo",
    "texto": "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
    "prerequisitos": ""
   },
   {
    "id": "clerigo-autoridade-eclesiastica",
    "nome": "Autoridade Eclesiástica",
    "classe": "clerigo",
    "texto": "Você possui uma posição formal em uma igreja reconhecida pelos outros membros de sua fé. Os efeitos deste poder variam de acordo com a igreja e o deus — clérigos de Khalmyr, por exemplo, possuem autoridade como juízes no Reinado — e ficam a cargo do mestre. Como regra geral, você recebe +5 em testes de Diplomacia ou Intimidação ao lidar com devotos de sua divindade paga metade do preço de itens alquímicos, poções serviços em templos de sua divindade.",
    "prerequisitos": "5º nível de clérigo, devoto de um deus maior."
   },
   {
    "id": "clerigo-canalizar-energia-positiva-negativa",
    "nome": "Canalizar Energia Positiva/Negativa",
    "classe": "clerigo",
    "texto": "Você pode gastar uma ação padrão e PM para liberar uma onda de luz (se sua divindade canaliza energia positiva) ou trevas (se canaliza energia negativa) que afeta criaturas a sua escolha em alcance curto. Para cada PM que gastar, luz cura 1d6 PV em criaturas vivas e causa 1d6 pontos de dano de luz em mortos-vivos Rezar uma Missa exige uma hora e o gasto de materiais especiais (como velas, incensos, água benta...) no valor de T$ 25. Um mesmo celebrante pode aplicar mais de um poder de Missa na mesma celebração. Cada poder adicional aumenta o custo da Missa em T$ 25. Uma Missa afeta um número máximo de pessoas igual a 1 + sua Sabedoria. Todas as pessoas precisam estar presentes durante toda a Missa. Os efeitos de uma Missa duram um dia. Uma mesma criatura só pode receber os benefícios da mesma Missa uma vez por dia. (Vontade CD Sab reduz o dano à metade). Trevas tem efeito inverso — causa dano de trevas a criaturas vivas e cura mortos-vivos. +",
    "prerequisitos": ""
   },
   {
    "id": "clerigo-canalizar-amplo",
    "nome": "Canalizar Amplo",
    "classe": "clerigo",
    "texto": "Quando você usa a habilidade Canalizar Energia, pode gastar +2 PM para aumentar o alcance dela para médio.",
    "prerequisitos": "Canalizar Energia Positiva ou Negativa."
   },
   {
    "id": "clerigo-comunhao-vital",
    "nome": "Comunhão Vital",
    "classe": "clerigo",
    "texto": "Quando lança uma magia que cure uma criatura, você pode pagar +2 PM para que outra criatura em alcance curto (incluindo você mesmo) recupere uma quantidade de pontos de vida igual à metade dos PV da cura original.",
    "prerequisitos": ""
   },
   {
    "id": "clerigo-conhecimento-magico",
    "nome": "Conhecimento Mágico",
    "classe": "clerigo",
    "texto": "Você aprende duas magias divinas de qualquer círculo que possa lançar. Você pode escolher este poder quantas vezes quiser.",
    "prerequisitos": ""
   },
   {
    "id": "clerigo-expulsar-comandar-mortos-vivos",
    "nome": "Expulsar/Comandar Mortos-Vivos",
    "classe": "clerigo",
    "texto": "Você pode gastar uma ação padrão e 3 PM para expulsar (se sua divindade canaliza energia positiva) ou comandar (se canaliza energia negativa) todos os mortos-vivos em alcance curto. Mortos-vivos expulsos ficam apavorados por 1d6 rodadas. Mortos-vivos comandados não inteligentes (Int –4 ou menor) ficam sob suas ordens por um dia (até um limite de ND somados igual a seu nível +3; dar uma ordem a todos eles é uma ação de movimento) e mortos-vivos comandados inteligentes ficam fascinados por uma rodada. Mortos-vivos têm direito a um teste de Vontade (CD Sab) para evitar qualquer destes efeitos.",
    "prerequisitos": "Canalizar Energia Positiva ou Negativa."
   },
   {
    "id": "clerigo-liturgia-magica",
    "nome": "Liturgia Mágica",
    "classe": "clerigo",
    "texto": "Você pode gastar uma ação de movimento para executar uma breve liturgia de sua fé. Se fizer isso, a CD para resistir à sua próxima habilidade de clérigo (desde que usada até o final de seu próximo turno) aumenta em +2.",
    "prerequisitos": ""
   },
   {
    "id": "clerigo-magia-sagrada-profana",
    "nome": "Magia Sagrada/Profana",
    "classe": "clerigo",
    "texto": "Quando lança uma magia divina que causa dano, você pode gastar +1 PM. Se fizer isso, muda o tipo de dano da magia para luz (se sua divindade canaliza energia positiva) ou trevas (se canaliza energia negativa).",
    "prerequisitos": ""
   },
   {
    "id": "clerigo-mestre-celebrante",
    "nome": "Mestre Celebrante",
    "classe": "clerigo",
    "texto": "O número de pessoas que você afeta com uma missa aumenta em dez vezes e os benefícios que elas recebem dobram .",
    "prerequisitos": "qualquer poder de Missa, 12º nível de clérigo."
   },
   {
    "id": "clerigo-missa-bencao-da-vida",
    "nome": "Missa: Bênção da Vida",
    "classe": "clerigo",
    "texto": "Os participantes recebem pontos de vida temporários em um valor igual ao seu nível + sua Sabedoria.",
    "prerequisitos": ""
   },
   {
    "id": "clerigo-missa-chamado-as-armas",
    "nome": "Missa: Chamado às Armas",
    "classe": "clerigo",
    "texto": "Os participantes recebem +1 em testes de ataque e rolagens de dano.",
    "prerequisitos": ""
   },
   {
    "id": "clerigo-missa-elevacao-do-espirito",
    "nome": "Missa: Elevação do Espírito",
    "classe": "clerigo",
    "texto": "Os participantes recebem pontos de mana temporários em um valor igual a sua Sabedoria.",
    "prerequisitos": ""
   },
   {
    "id": "clerigo-missa-escudo-divino",
    "nome": "Missa: Escudo Divino",
    "classe": "clerigo",
    "texto": "Os participantes recebem +1 na Defesa e testes de resistência.",
    "prerequisitos": ""
   },
   {
    "id": "clerigo-missa-superar-as-limitacoes",
    "nome": "Missa: Superar as Limitações",
    "classe": "clerigo",
    "texto": "Cada participante recebe +1d6 num único teste a sua escolha e pode usá-lo mesmo após rolar o dado.",
    "prerequisitos": ""
   },
   {
    "id": "clerigo-prece-de-combate",
    "nome": "Prece de Combate",
    "classe": "clerigo",
    "texto": "Quando lança uma magia divina com tempo de conjuração de uma ação padrão em si mesmo, você pode gastar +2 PM para lançá-la como uma ação de movimento.",
    "prerequisitos": ""
   },
   {
    "id": "clerigo-simbolo-sagrado-energizado",
    "nome": "Símbolo Sagrado Energizado",
    "classe": "clerigo",
    "texto": "Você pode gastar uma ação de movimento e 1 PM para fazer uma prece energizar seu símbolo sagrado até o fim da cena. Um símbolo sagrado energizado emite uma luz dourada ou prateada (se sua divindade canaliza energia positiva) ou púrpura ou avermelhada (se canaliza energia negativa) que ilumina como uma tocha. Enquanto você estiver empunhando um símbolo sagrado energizado, o custo em PM para lançar suas magias divinas diminui em 1.",
    "prerequisitos": ""
   }
  ]
 },
 {
  "id": "druida",
  "nome": "Druida",
  "pvInicial": 16,
  "pvNivel": 4,
  "pmNivel": 4,
  "pericias": "Sobrevivência (Sab) e Vontade (Sab), mais 4 a sua escolha entre Adestramento (Car) Atletismo (For), Cavalgar (Des), Conhecimento (Int), Cura (Sab), Fortitude (Con), Iniciativa (Des), Intuição (Sab), Luta (For), Misticismo (Int), Ofício (Int), Percepção (Sab) e Religião (Sab).",
  "proficiencias": "Escudos.",
  "tabela": {
   "1": "círculo)",
   "2": "círculo), poder de druida",
   "3": "círculo), poder de druida",
   "4": "círculo), poder de druida",
   "5": "Poder de druida",
   "6": "Magias (",
   "7": "Poder de druida",
   "8": "Poder de druida",
   "9": "Poder de druida",
   "10": "Magias (",
   "11": "Poder de druida",
   "12": "Poder de druida",
   "13": "Poder de druida",
   "14": "Magias (",
   "15": "Poder de druida",
   "16": "Poder de druida",
   "17": "Poder de druida",
   "18": "Poder de druida",
   "19": "Poder de druida",
   "20": "Força da natureza, poder de druida - • Aspecto da Primavera. Você aprende e pode lan- , çar uma magia de encantamento ou ilusão, arcana ou divina, de qualquer círculo que possa lançar. Além disso, escolha uma quantidade de magias igual ao seu Carisma (mínimo 1). O custo dessas magias reduzido em −1 PM."
  },
  "habilidades": [
   {
    "nome": "Devoto Fiel",
    "texto": "Você se torna devoto de um deus disponível para druidas (Allihanna, Megalokk ou Oceano). Veja as regras de devotos na página 96. Ao contrário de devotos normais, você recebe dois poderes concedidos por se tornar devoto, em vez de apenas um."
   },
   {
    "nome": "Empatia Selvagem",
    "texto": "Você pode se comunicar com animais por meio de linguagem corporal e vocalizações. Você pode usar Adestramento com animais para mudar atitude e persuasão (veja a página 118)."
   },
   {
    "nome": "Magias",
    "texto": "Escolha três escolas de magia. Uma vez feita, essa escolha não pode ser mudada. Você pode lançar magias divinas de 1º círculo que pertençam essas escolas. À medida que sobe de nível, pode lançar magias de círculos maiores (2º círculo no 6º nível, 3º círculo no 10º nível e 4º círculo no 14º nível). Você começa com duas magias de 1º círculo. A cada nível par (2º, 4º etc.), aprende uma magia de qualquer círculo e escola que possa lançar. Seu atributo-chave para lançar magias é Sabedoria e você soma sua Sabedoria no seu total de PM. Veja o Capítulo 4 para as regras de magia."
   },
   {
    "nome": "Poder de Druida",
    "texto": "No 2º nível, e a cada nível seguinte, você escolhe um dos poderes a seguir."
   },
   {
    "nome": "Caminho dos Ermos",
    "texto": "No 2º nível, você pode atravessar terrenos difíceis sem sofrer redução em seu deslocamento e a CD para rastreá-lo aumenta em +10. Esta habilidade só funciona em terrenos naturais."
   },
   {
    "nome": "Força da Natureza",
    "texto": "No 20º nível, você diminui o custo de todas as suas magias em –2 PM e aumenta a CD delas em +2. Os bônus dobram (–4 PM e +4 na CD) se você estiver em terrenos naturais. Forma Selvagem Você pode gastar uma ação completa e 3 PM para adquirir a forma de uma criatura selvagem. Em termos de jogo, quando usa esta habilidade você adquire os modificadores de uma das formas abaixo. Características não mencionadas não mudam. Na forma selvagem você não pode falar, empunhar itens ou lançar magias. Seu equipamento desaparece (mas você mantém os benefícios de quaisquer itens vestidos), ressurgindo quando você volta ao normal. Outras criaturas podem fazer um teste de Percepção oposto pelo seu teste de Enganação para perceber que você não é um animal comum (você recebe +10 neste teste). Cada transformação dura pelo tempo que você quiser, mas você reverte à forma normal se ficar inconsciente ou morrer. Forma Ágil Você recebe Destreza +2 e duas armas naturais que causam 1d6 pontos de dano e possuem margem de ameaça 19. Se atacar com ambas, sofre –2 em todos os testes de ataque até o seu próximo turno."
   }
  ],
  "poderes": [
   {
    "id": "druida-aspecto-do-inverno",
    "nome": "Aspecto do Inverno",
    "classe": "druida",
    "texto": "Você aprende e pode lançar uma magia de convocação ou evocação, arcana ou divina, de qualquer círculo que possa lançar. Além disso, recebe redução de frio 5 e suas magias que causam dano de frio causam +1 ponto de dano por dado .",
    "prerequisitos": ""
   },
   {
    "id": "druida-aspecto-do-outono",
    "nome": "Aspecto do Outono",
    "classe": "druida",
    "texto": "Você aprende e pode lançar uma magia de necromancia, arcana ou divina, de qualquer círculo que possa lançar. Além disso, pode gastar 1 PM para impor uma penalidade de –2 nos testes de resistência de todos os inimigos em alcance curto até o início do seu próximo turno.",
    "prerequisitos": ""
   },
   {
    "id": "druida-aspecto-do-verao",
    "nome": "Aspecto do Verão",
    "classe": "druida",
    "texto": "Você aprende e pode lançaruma magia de transmutação, arcana ou divina, de . qualquer círculo que possa lançar. Além disso, pode gastar 1 PM para cobrir uma de suas armas com chamas até o fim da cena. A arma causa +1d6 pontos de dano de fogo. Sempre que você acertar um ataque com ela, recebe 1 PM temporário. Você pode ganharum máximo de PM temporários por cena igual ao seu , nível e eles desaparecem no final da cena.",
    "prerequisitos": ""
   },
   {
    "id": "druida-aumento-de-atributo",
    "nome": "Aumento de Atributo",
    "classe": "druida",
    "texto": "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
    "prerequisitos": ""
   },
   {
    "id": "druida-companheiro-animal",
    "nome": "Companheiro Animal",
    "classe": "druida",
    "texto": "Você recebe um companheiro animal. Veja o quadro para detalhes. Você pode escolher este poder quantas vezes quiser, mas deve escolher companheiros diferentes e ainda está sujeito",
    "prerequisitos": ""
   },
   {
    "id": "druida-companheiro-animal-aprimorado",
    "nome": "Companheiro Animal Aprimorado",
    "classe": "druida",
    "texto": "Escolha um de seus companheiros animais. Ele recebe um segundo tipo, ganhando os bônus de seu nível. Por exemplo, se você tiver um companheiro guardião veterano, pode adicionar o tipo fortão a ele, tornando-o um guardião fortão veterano que concede +3 na Defesa e fl +1d12 em uma rolagem de dano corpo a corpo. Pré- -requisitos: Companheiro Animal, 6º nível de druida.",
    "prerequisitos": ""
   },
   {
    "id": "druida-companheiro-animal-lendario",
    "nome": "Companheiro Animal Lendário",
    "classe": "druida",
    "texto": "Escolha um de seus companheiros animais. Esse animal passa a dobrar os bônus concedidos de seu tipo original. Pré- -requisitos: Companheiro Animal, 18º nível de druida.",
    "prerequisitos": ""
   },
   {
    "id": "druida-companheiro-animal-magico",
    "nome": "Companheiro Animal Mágico",
    "classe": "druida",
    "texto": "Escolha um de seus companheiros animais. Ele recebe um segundo tipo diferente, entre adepto, destruidor, magivocador ou médico, ganhando os bônus de seu nível.",
    "prerequisitos": "Companheiro Animal, 8º nível de druida."
   },
   {
    "id": "druida-coracao-da-selva",
    "nome": "Coração da Selva",
    "classe": "druida",
    "texto": "A CD para resistir a seus efeitos de veneno aumenta em +2 e estes efeitos causam +1 de perda de vida por dado.",
    "prerequisitos": ""
   },
   {
    "id": "druida-espirito-dos-equinocios",
    "nome": "Espírito dos Equinócios",
    "classe": "druida",
    "texto": "Você pode gastar 4 PM para ficar em equilíbrio com o mundo. Até o final da cena, quando rola um dado, pode rolar novamente qualquer resultado 1.",
    "prerequisitos": "Aspecto da Primavera, Aspecto do Outono, 10º nível de druida."
   },
   {
    "id": "druida-espirito-dos-solsticios",
    "nome": "Espírito dos Solstícios",
    "classe": "druida",
    "texto": "Você transita entre os extremos do mundo natural. Quando lança uma magia, pode gastar +4 PM para maximizar os efeitos numéricos variáveis dela. Por exemplo, uma magia Curar Ferimentos aprimorada para curar 5d8+5 PV irá curar automaticamente 45 PV, sem a necessidade de rolar dados. Uma magia sem efeitos variáveis não pode ser afetada por este poder.",
    "prerequisitos": "Aspecto do Inverno, Aspecto do Verão, 10º nível de druida."
   },
   {
    "id": "druida-forca-dos-penhascos",
    "nome": "Força dos Penhascos",
    "classe": "druida",
    "texto": "Você recebe +2 em Fortitude. Quando sofre dano enquanto em contato com solo ou uma superfície de pedra, pode gastar uma quantidade de PM limitada por sua Sabedoria. Para cada PM gasto, reduz esse dano em 10.",
    "prerequisitos": "4º nível de druida."
   },
   {
    "id": "druida-forma-primal",
    "nome": "Forma Primal",
    "classe": "druida",
    "texto": "Quando usa Forma Selvagem, você pode se transformar em uma fera primal. Você recebe os benefícios de dois tipos de animais (bônus iguais não se acumulam; use o que você quiser de cada tipo).",
    "prerequisitos": "18º nível de druida."
   },
   {
    "id": "druida-forma-selvagem",
    "nome": "Forma Selvagem",
    "classe": "druida",
    "texto": "Você pode se transformar em animais (veja a seguir).",
    "prerequisitos": ""
   },
   {
    "id": "druida-forma-selvagem-aprimorada",
    "nome": "Forma Selvagem Aprimorada",
    "classe": "druida",
    "texto": "Quando usa Forma Selvagem, você pode gastar 6 PM ao todo para assumir uma forma aprimorada.",
    "prerequisitos": "Forma Selvagem, 6º nível de druida."
   },
   {
    "id": "druida-forma-selvagem-superior",
    "nome": "Forma Selvagem Superior",
    "classe": "druida",
    "texto": "Quando usa Forma Selvagem, você pode gastar 10 PM ao todo para assumir uma forma superior.",
    "prerequisitos": "Forma Selvagem Aprimorada, 12º nível de druida."
   },
   {
    "id": "druida-liberdade-da-pradaria",
    "nome": "Liberdade da Pradaria",
    "classe": "druida",
    "texto": "Você recebe +2 em Reflexos. Se estiver ao ar livre, sempre que lança uma magia, pode gastar 1 PM para aumentar o alcance dela em um passo (de toque para curto, de curto para médio ou de médio para longo).",
    "prerequisitos": ""
   },
   {
    "id": "druida-magia-natural",
    "nome": "Magia Natural",
    "classe": "druida",
    "texto": "Em forma selvagem, você pode lançar magias e empunhar catalisadores e esotéricos.",
    "prerequisitos": "Forma Selvagem."
   },
   {
    "id": "druida-presas-afiadas",
    "nome": "Presas Afiadas",
    "classe": "druida",
    "texto": "A margem de ameaça de suas armas naturais aumenta em +2.",
    "prerequisitos": ""
   },
   {
    "id": "druida-segredos-da-natureza",
    "nome": "Segredos da Natureza",
    "classe": "druida",
    "texto": "Você aprende duas magias de qualquer círculo que possa lançar. Elas devem pertencer às escolas que você sabe usar, mas podem ser arcanas ou divinas. Você pode escolher este poder quantas vezes quiser.",
    "prerequisitos": ""
   },
   {
    "id": "druida-tranquilidade-dos-lagos",
    "nome": "Tranquilidade dos Lagos",
    "classe": "druida",
    "texto": "Você recebe +2 em Vontade. Se estiver portando um recipiente com água (não precisa estar empunhando), uma vez por rodada, quando faz um teste de resistência, pode pagar 1 PM para refazer a rolagem.",
    "prerequisitos": ""
   }
  ]
 },
 {
  "id": "guerreiro",
  "nome": "Guerreiro",
  "pvInicial": 20,
  "pvNivel": 5,
  "pmNivel": 3,
  "pericias": "Luta (For) ou Pontaria (Des), Fortitude (Con), mais 2 a sua escolha entre Adestramento (Car), Atletismo (For), Cavalgar (Des), Guerra (Int), Iniciativa (Des), Intimidação (Car), Luta (For), Ofício (Int), Percepção (Sab), Pontaria (Des) e Reflexos (Des).",
  "proficiencias": "Armas marciais, armaduras pesadas e escudos.",
  "tabela": {
   "1": "Ataque especial +4 +",
   "2": "Poder de guerreiro",
   "3": "Durão, poder de guerreiro",
   "4": "Poder de guerreiro",
   "5": "Ataque especial +8, poder de guerreiro",
   "6": "Ataque extra, poder de guerreiro -",
   "7": "Poder de guerreiro",
   "8": "Poder de guerreiro",
   "9": "Ataque especial +12, poder de guerreiro",
   "10": "Poder de guerreiro",
   "11": "Poder de guerreiro",
   "12": "Poder de guerreiro",
   "13": "Ataque especial +16, poder de guerreiro",
   "14": "Poder de guerreiro",
   "15": "Poder de guerreiro",
   "16": "Poder de guerreiro",
   "17": "Ataque especial +20, poder de guerreiro",
   "18": "Poder de guerreiro",
   "19": "Poder de guerreiro",
   "20": "Campeão, poder de guerreiro"
  },
  "habilidades": [
   {
    "nome": "Ataque Especial",
    "texto": "Quando faz um ataque, você pode gastar 1 PM para receber +4 no teste de ataque ou na rolagem de dano. A cada quatro níveis, pode gastar +1 PM para aumentar o bônus em +4. Você pode dividir os bônus igualmente. Por exemplo, no 17º nível, pode gastar 5 PM para receber +20 no ataque, +20 no dano ou +10 no ataque e +10 no dano."
   },
   {
    "nome": "Poder de Guerreiro",
    "texto": "No 2º nível, e a cada nível seguinte, você escolhe um dos poderes a seguir."
   },
   {
    "nome": "Durão",
    "texto": "A partir do 3ª nível, sua rijeza muscular permite que você absorva ferimentos. Sempre que sofre dano, você pode gastar 3 PM para reduzir esse dano à metade."
   },
   {
    "nome": "Ataque Extra",
    "texto": "A partir do 6º nível, quando usa a ação agredir, você pode gastar 2 PM para realizar um ataque adicional uma vez por rodada."
   },
   {
    "nome": "Campeão",
    "texto": "No 20º nível, o dano de todos os seus ataques aumenta em um passo. Além disso, sempre que você faz um Ataque Especial ou um Golpe Pessoal e acerta o ataque, recupera metade dos PM gastos nele. Por exemplo, se fizer um Ataque Especial gastando 5 PM para ganhar +20 nas rolagens de dano e acertar o ataque, recupera 2 PM."
   }
  ],
  "poderes": [
   {
    "id": "guerreiro-ambidestria",
    "nome": "Ambidestria",
    "classe": "guerreiro",
    "texto": "Se estiver empunhando duas armas (e pelo menos uma delas for leve) e fizer a ação agredir, você pode fazer dois ataques, um com cada arma. Se fizer isso, sofre –2 em todos os testes de ataque até o seu próximo turno.",
    "prerequisitos": "Des 2."
   },
   {
    "id": "guerreiro-arqueiro",
    "nome": "Arqueiro",
    "classe": "guerreiro",
    "texto": "Se estiver usando uma arma de ataque à distância, você soma sua Sabedoria em rolagens de dano (limitado pelo seu nível).",
    "prerequisitos": "Sab 1."
   },
   {
    "id": "guerreiro-ataque-reflexo",
    "nome": "Ataque Reflexo",
    "classe": "guerreiro",
    "texto": "Se um alvo em alcance de seus ataques corpo a corpo ficar desprevenido ou se mover voluntariamente para fora do seu alcance, você pode gastar 1 PM para fazer um ataque corpo a corpo contra esse alvo (apenas uma vez por alvo a cada rodada).",
    "prerequisitos": "Des 1."
   },
   {
    "id": "guerreiro-aumento-de-atributo",
    "nome": "Aumento de Atributo",
    "classe": "guerreiro",
    "texto": "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
    "prerequisitos": ""
   },
   {
    "id": "guerreiro-bater-e-correr",
    "nome": "Bater e Correr",
    "classe": "guerreiro",
    "texto": "Quando faz uma investida, você pode continuar se movendo após o ataque, até limite de seu deslocamento. Se gastar 2 PM, pode fazer uma investida sobre terreno difícil e sem sofrer a penalidade de Defesa.",
    "prerequisitos": ""
   },
   {
    "id": "guerreiro-destruidor",
    "nome": "Destruidor",
    "classe": "guerreiro",
    "texto": "Quando causa dano com uma arma corpo a corpo de duas mãos, você pode rolar novamente qualquer resultado 1 ou 2 da rolagem de dano da arma.",
    "prerequisitos": "For 1."
   },
   {
    "id": "guerreiro-esgrimista",
    "nome": "Esgrimista",
    "classe": "guerreiro",
    "texto": "Quando usa uma arma corpo a corpo leve ou ágil, você soma sua Inteligência em rolagens de dano (limitado pelo seu nível).",
    "prerequisitos": "Int 1."
   },
   {
    "id": "guerreiro-especializacao-em-arma",
    "nome": "Especialização em Arma",
    "classe": "guerreiro",
    "texto": "Escolha uma arma. Você recebe +2 em rolagens de dano com essa arma. Você pode escolher este poder outras vezes para armas diferentes. -",
    "prerequisitos": ""
   },
   {
    "id": "guerreiro-especializacao-em-armadura",
    "nome": "Especialização em Armadura",
    "classe": "guerreiro",
    "texto": "Você recebe redução de dano 5 se estiver usando uma armadura pesada.",
    "prerequisitos": "12º nível de guerreiro."
   },
   {
    "id": "guerreiro-golpe-de-raspao",
    "nome": "Golpe de Raspão",
    "classe": "guerreiro",
    "texto": "Uma vez por rodada, quando erra um ataque, você pode gastar 2 PM. Se fizerisso, causa metade do dano que causaria (ignorando efeitos que se aplicariam caso o ataque acertasse). .",
    "prerequisitos": ""
   },
   {
    "id": "guerreiro-golpe-demolidor",
    "nome": "Golpe Demolidor",
    "classe": "guerreiro",
    "texto": "Quando usa a manobra quebrar ou ataca um objeto, você pode gastar 2 PM para ignorar a redução de dano dele.",
    "prerequisitos": ""
   },
   {
    "id": "guerreiro-golpe-pessoal",
    "nome": "Golpe Pessoal",
    "classe": "guerreiro",
    "texto": "Quando faz um ataque, você pode desferir seu Golpe Pessoal, uma técnica única, com efeitos determinados por você. Você constróiseu Golpe Pessoal escolhendo efeitos da lista seguir. Cada efeito possui um custo; a soma deles será o custo do Golpe Pessoal (mínimo 1 PM). Amplo (+3 PM). Seu ataque atinge todas as criaturas em alcance curto (incluindo aliados, mas não você mesmo). Faça um único teste de ataque e compare com a Defesa de cada criatura. Atordoante (+2 PM). Uma criatura que sofra dano do ataque fica atordoada por uma rodada (apenas uma vez por cena; Fortitude CD For anula). Brutal (+1 PM). Fornece um dado extra de dano do mesmo tipo. Conjurador (Custo da Magia + 1 PM). Escolha uma magia de 1º ou 2º círculos que tenha como alvo uma criatura ou que afete uma área. Se acertar seu golpe, você lança a magia como uma ação livre, tendo como alvo a criatura atingida ou como centro de sua área o ponto atingido pelo ataque (atributo-chave é um mental a sua escolha). Considere que a mão da arma está livre para lançar esta magia. Destruidor (+2 PM). Aumenta o multiplicador de crítico em +1. Distante (+1 PM). Aumenta o alcance em um passo (de corpo a corpo para curto, médio e longo). Outras características não mudam (um ataque corpo corpo com alcance curto continua usando Luta e somando sua Força no dano). Elemental (+2 PM). Causa +2d6 pontos de dano de ácido, eletricidade, fogo ou frio. Você pode escolher este efeito mais vezes para aumentar o dano em +2d6 (do mesmo tipo ou de outro), por +2 PM cada vez. Impactante (+1 PM). Empurra o alvo 1,5m para cada 10 pontos de dano causado (arredondado para baixo). Por exemplo, 3m para 22 pontos de dano. Letal (+2 PM). Aumenta a margem de ameaça em +2. Você pode escolher este efeito duas vezes para aumentar a margem de ameaça em +5. Penetrante (+1 PM). Ignora 10 pontos de RD. Preciso (+1 PM). Quando faz o teste de ataque, você rola dois dados e usa o melhor resultado. Qualquer Arma (+1 PM). Você pode usar seu Golpe Pessoal com qualquer tipo de arma. Ricocheteante (+1 PM). A arma volta pra você após o ataque. Só pode ser usado com armas de arremesso. Teleguiado (+1 PM). Ignora penalidades por camuflagem ou cobertura leves. Lento (–2 PM). Seu ataque exige uma ação completa para ser usado. Perto da Morte (–2 PM). O ataque só pode ser usado se você estiver com um quarto de seus PV ou menos. Sacrifício (–2 PM). Sempre que usa seu Golpe Pessoal, você perde 10 PV. Golpe Pessoal só pode ser usado com uma arma específica (por exemplo, apenas espadas longas). Quando sobe de nível, você pode reconstruir seu Golpe Pessoal e alterar a arma que ele usa. Você pode escolher este poder outras vezes para golpes diferentes e não pode gastar mais PM em golpes pessoais em uma mesma rodada do que seu limite de PM.",
    "prerequisitos": "5º nível de guerreiro."
   },
   {
    "id": "guerreiro-impeto",
    "nome": "Ímpeto",
    "classe": "guerreiro",
    "texto": "Você pode gastar 1 PM para aumentar seu deslocamento em +6m por uma rodada.",
    "prerequisitos": ""
   },
   {
    "id": "guerreiro-mestre-em-arma",
    "nome": "Mestre em Arma",
    "classe": "guerreiro",
    "texto": "Escolha uma arma. Com esta arma, seu dano aumenta em um passo e você pode gastar 2 PM para rolar novamente um teste de ataque recém realizado.",
    "prerequisitos": "Especialização em Arma com a arma escolhida, 12º nível de guerreiro."
   },
   {
    "id": "guerreiro-planejamento-marcial",
    "nome": "Planejamento Marcial",
    "classe": "guerreiro",
    "texto": "Uma vez por dia, você pode gastar uma hora e 3 PM para escolher um poder de guerreiro ou de combate cujos pré-requisitos cumpra. Você recebe os benefícios desse poder até o próximo dia.",
    "prerequisitos": "treinado em Guerra, 10º nível de guerreiro."
   },
   {
    "id": "guerreiro-romper-resistencias",
    "nome": "Romper Resistências",
    "classe": "guerreiro",
    "texto": "Quando faz um Ataque Especial, você pode gastar 1 PM adicional para ignorar 10 pontos de redução de dano.",
    "prerequisitos": ""
   },
   {
    "id": "guerreiro-solidez",
    "nome": "Solidez",
    "classe": "guerreiro",
    "texto": "Se estiver usando um escudo, você aplica o bônus na Defesa recebido pelo escudo em testes de resistência.",
    "prerequisitos": ""
   },
   {
    "id": "guerreiro-tornado-de-dor",
    "nome": "Tornado de Dor",
    "classe": "guerreiro",
    "texto": "Você pode gastar uma ação padrão e 2 PM para desferir uma série de golpes giratórios. Faça um ataque corpo a corpo e compare-o com a Defesa de cada inimigo em seu alcance natural. Então faça uma rolagem de dano com um bônus cumulativo de +2 para cada acerto e aplique-a em cada inimigo atingido.",
    "prerequisitos": "6º nível de guerreiro."
   },
   {
    "id": "guerreiro-valentao",
    "nome": "Valentão",
    "classe": "guerreiro",
    "texto": "Você recebe +2 em testes de ataque rolagens de dano contra oponentes caídos, desprevenidos, flanqueados ou indefesos.",
    "prerequisitos": ""
   }
  ]
 },
 {
  "id": "inventor",
  "nome": "Inventor",
  "pvInicial": 12,
  "pvNivel": 3,
  "pmNivel": 4,
  "pericias": "Ofício (Int) e Vontade (Sab), mais 4 sua escolha entre Conhecimento (Int), Cura (Sab), Diplomacia (Car), Fortitude (Con), Iniciativa (Des), Investigação (Int), Luta (For), Misticismo (Int), Ofício (Int), Pilotagem (Des), Percepção (Sab) e Pontaria (Des).",
  "proficiencias": "Nenhuma.",
  "tabela": {
   "1": "Engenhosidade, protótipo",
   "2": "Fabricar item superior (1 melhoria), poder de inventor",
   "3": "Comerciante, poder de inventor",
   "4": "Poder de inventor",
   "5": "Fabricar item superior (2 melhorias), poder de inventor",
   "6": "Poder de inventor",
   "7": "Encontrar fraqueza, poder de inventor",
   "8": "Fabricar item superior (3 melhorias), poder de inventor",
   "9": "Fabricar item mágico (menor), poder de inventor",
   "10": "Olho do dragão, poder de inventor",
   "11": "Fabricar item superior (4 melhorias), poder de inventor",
   "12": "Poder de inventor",
   "13": "Fabricar item mágico (médio), poder de inventor",
   "14": "Poder de inventor",
   "15": "Poder de inventor",
   "16": "Poder de inventor",
   "17": "Fabricar item mágico (maior), poder de inventor",
   "18": "Poder de inventor",
   "19": "Poder de inventor",
   "20": "Obra-prima, poder de inventor fi Características de Classe"
  },
  "habilidades": [
   {
    "nome": "Engenhosidade",
    "texto": "Quando faz um teste de perícia, você pode gastar 2 PM para somar a sua Inteligência no teste. Você não pode usar esta habilidade em testes de ataque."
   },
   {
    "nome": "Protótipo",
    "texto": "Você começa o jogo com um item superior, ou com 10 itens alquímicos, com preço total de até T$ 500. Veja o Capítulo 3: Equipamento para a lista de itens."
   },
   {
    "nome": "Fabricar Item Superior",
    "texto": "No 2º nível, você recebe um item superior com preço de até T$ 2.000 passa a poder fabricar itens superiores com uma melhoria. Veja o Capítulo 3: Equipamento para lista de melhorias. Nos níveis 5, 8 e 11, você pode substituir esse item por um item superior com duas, três e quatro melhorias, respectivamente, e passa a poder fabricar itens superiores com essa quantidade de melhorias. Considera-se que você estava trabalhando nos itens você não gasta dinheiro ou tempo neles (mas gasta em itens que fabricar futuramente)."
   },
   {
    "nome": "Poder de Inventor",
    "texto": "No 2º nível, e a cada nível seguinte, você escolhe um dos poderes a seguir."
   },
   {
    "nome": "Comerciante",
    "texto": "No 3º nível, você pode vender itens 10% mais caro (não cumulativo com barganha)."
   },
   {
    "nome": "Encontrar Fraqueza",
    "texto": "A partir do 7º nível, você pode gastar uma ação de movimento e 2 PM para analisar um objeto em alcance curto. Se fizer isso, ignora a redução de dano dele. Você também pode usar esta habilidade para encontrar uma fraqueza em um inimigo. Se ele estiver de armadura ou for um construto, você recebe +2 em seus testes de ataque contra ele. Os benefícios desta habilidade duram até o fim da cena."
   },
   {
    "nome": "Fabricar Item Mágico",
    "texto": "No 9º nível, você recebe um item mágico menor e passa a poder fabricar itens mágicos menores. Veja o Capítulo 8:"
   },
   {
    "nome": "Recompensas",
    "texto": "para as regras de itens mágicos. Nos níveis 13 e 17, você pode substituir esse item por um item mágico médio e maior, respectivamente, e passa a poder fabricar itens mágicos dessas categorias. Considera-se que você estava trabalhando nos itens que recebe e você não gasta dinheiro, tempo ou pontos de mana neles (mas gasta em itens que fabricar futuramente)."
   },
   {
    "nome": "Olho do Dragão",
    "texto": "A partir do 10º nível, você pode gastar uma ação completa para analisar um item. Você automaticamente descobre se o item é mágico, suas propriedades e como utilizá-las."
   },
   {
    "nome": "Obra-Prima",
    "texto": "No 20º nível, você fabrica sua obra-prima, aquela pela qual seu nome será lembrado em eras futuras. Você é livre para criar as regras do item, mas ele deve ser aprovado pelo mestre. Como linha geral, ele pode ter benefícios equivalentes a de um item com cinco melhorias e quatro encantos. Considera-se que você estava trabalhando no item e você não gasta dinheiro, tempo ou PM nele. Engenhocas Uma engenhoca é uma invenção que simula o efeito de uma magia. Exemplos incluem um canhão (simula o efeito da magia Bola de Fogo ), uma arma de raios ( Relâmpago ), um casaco blindado ( Armadura Arcana ), um emplastro curativo ( Curar Ferimentos ), um guarda-costas mecânico ( Conjurar Monstro ), um projetor de imagens ( Criar Ilusão ), um veículo a vapor ( Montaria Arcana ) etc. Uma engenhoca é um item mundano Minúsculo que ocupa 1 espaço e possui Defesa 15, pontos de vida iguais à metade dos PV de seu fabricante e RD 5. Quando é fabricada, escolha se ela será empunhada (precisa estar na sua mão para ser ativada) ou vestida (precisa estar vestida para ser ativada, conta para seu limite de itens vestidos). Ao ser ativada, uma engenhoca pode assumir outra forma. Por exemplo, uma engenhoca que simula Montaria Arcana pode ser uma caixinha de engrenagens que se desdobra na forma de uma moto de madeira. Suas estatísticas não mudam."
   },
   {
    "nome": "Fabricação",
    "texto": "Para fabricar uma engenhoca, escolha uma magia arcana ou divina de 1º círculo. Essa será a magia que a engenhoca irá simular. A partir do 6º nível, você pode criar engenhocas com magias de 2º círculo e, a cada quatro níveis, pode criar engenhocas de um círculo maior. O custo de fabricação da engenhoca é T$ 100 x custo em PM da magia que ela simula e a CD do teste é 20 + o custo em PM da magia. Assim, para fabricar uma engenhoca que simula o efeito de uma magia de 2º círculo (3 PM) você precisa gastar T$ 300 e passar em um teste de Ofício (engenhoqueiro) contra CD 23. O tempo de fabricação é uma semana. Limite de Engenhocas. Engenhocas são itens complexos e delicados, que exigem manutenção constante. O máximo de engenhocas que você pode ter ao mesmo tempo é igual a sua Inteligência."
   },
   {
    "nome": "Ativação",
    "texto": "Apenas o fabricante de uma engenhoca pode ativá-la. Ativar uma engenhoca exige uma ação padrão (ou a execução da magia, o que for maior) e um teste de Ofício (engenhoqueiro) contra CD 15 + custo em PM da magia. Se você passar, a engenhoca gera o efeito da magia (atributo-chave Int). Se falhar, ela enguiça e não pode ser utilizada até ser consertada, o que exige uma hora de trabalho. Cada nova ativação da engenhoca no mesmo dia aumenta a CD do teste de Ofício em +5. Quando ativa uma engenhoca, você pode usar quaisquer aprimoramentos da magia que ela simula, até um custo igual a sua Inteligência. A CD para ativar a engenhoca aumenta em +1 por PM e você paga o custo em PM dos aprimoramentos. Se a engenhoca simula o efeito de uma magia com custo especial, esse custo deve ser pago cada ativação. Para outros custos e limitações, efeito gerado pela engenhoca funciona como uma magia. Por exemplo, para manter um efeito com duração sustentada gerado por uma engenhoca, inventor deve pagar 1 PM no início de cada um de seus turnos. Da mesma forma, só pode manter umefeito sustentado de engenhoca por vez. Se a magiasimulada exigir um teste de Misticismo, use Ofício (engenhoqueiro) em seu lugar."
   },
   {
    "nome": "Efeito Mundano",
    "texto": "O efeito de uma engenho- - ca não é mágico. Isso significa que ele não pode ser dissipado, funciona em áreas de antimagia etc."
   },
   {
    "nome": "Penalidade de Armadura",
    "texto": "A ativação deuma engenhoca exige movimentos rápidos e preci- . sos. Por isso, o teste de Ofício (engenhoqueiro) para ativar engenhocas sofre penalidade de armadura. Porém, você pode ativar engenhocas que geram magias arcanas enquanto usa armadura sem precisar fazer testes de Misticismo."
   },
   {
    "nome": "Efeitos que Impedem Conjuração",
    "texto": "Um efeito que especificamente impeça um personagem , de lançar magias (como a Fúria de um bárbaro ou magia Transformação de Guerra ) também impede um inventor de ativar engenhocas. CCaallmmaa,, LLootthhaarr!! OO PPiimmpp ppiiffoouu,, mmaass jjáá vvaaii ffiiccaarr bbeemm"
   }
  ],
  "poderes": [
   {
    "id": "inventor-agite-antes-de-usar",
    "nome": "Agite Antes de Usar",
    "classe": "inventor",
    "texto": "Quando usa um preparado alquímico que cause dano, você pode gastar uma quantidade de PM a sua escolha (limitado por sua Inteligência). Para cada PM que gastar, o item causa um dado extra de dano do mesmo tipo.",
    "prerequisitos": "treinado em Ofício (alquimista)."
   },
   {
    "id": "inventor-ajuste-de-mira",
    "nome": "Ajuste de Mira",
    "classe": "inventor",
    "texto": "Você pode gastar uma ação padrão e uma quantidade de PM a sua escolha (limitado pela sua Inteligência) para aprimorar uma arma de ataque à distância. Para cada PM que gastar, você recebe +1 em rolagens de dano com a arma até o final da cena.",
    "prerequisitos": "Balística."
   },
   {
    "id": "inventor-alquimista-de-batalha",
    "nome": "Alquimista de Batalha",
    "classe": "inventor",
    "texto": "Quando usa um preparado alquímico ou poção que cause dano, você soma sua Inteligência na rolagem de dano.",
    "prerequisitos": "Alquimista Iniciado."
   },
   {
    "id": "inventor-alquimista-iniciado",
    "nome": "Alquimista Iniciado",
    "classe": "inventor",
    "texto": "Você recebe um livro de fórmulas e pode fabricar poções com fórmulas que conheça de 1º e 2º círculos. Veja as páginas 333 e 341 para as regras de poções.",
    "prerequisitos": "Int 1, Sab 1, treinado em Ofício (alquimista)."
   },
   {
    "id": "inventor-armeiro",
    "nome": "Armeiro",
    "classe": "inventor",
    "texto": "Você recebe proficiência com armas marciais corpo a corpo. Quando empunha uma arma corpo a corpo, pode usar sua Inteligência em vez de Força nos testes de ataque e rolagens de dano.",
    "prerequisitos": "treinado em Luta e Ofício (armeiro)."
   },
   {
    "id": "inventor-ativacao-rapida",
    "nome": "Ativação Rápida",
    "classe": "inventor",
    "texto": "Ao ativar uma engenhoca com ação padrão, você pode pagar 2 PM para ativá-la com uma ação de movimento, em vez disto.",
    "prerequisitos": "Engenhoqueiro, 7º nível de inventor."
   },
   {
    "id": "inventor-aumento-de-atributo",
    "nome": "Aumento de Atributo",
    "classe": "inventor",
    "texto": "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
    "prerequisitos": ""
   },
   {
    "id": "inventor-automato",
    "nome": "Autômato",
    "classe": "inventor",
    "texto": "Você fabrica um autômato, um construto que obedece a seus comandos. Ele é um parceiro iniciante de um tipo a sua escolha entre ajudante, assassino, atirador, combatente, guardião, montaria ou vigilante. No 7º nível, ele muda para veterano e, no 15º nível, para mestre. Se o autômato for destruído, você pode fabricar um novo com uma semana de trabalho e T$ 100.",
    "prerequisitos": "Engenhoqueiro."
   },
   {
    "id": "inventor-automato-prototipado",
    "nome": "Autômato Prototipado",
    "classe": "inventor",
    "texto": "Você pode gastar uma ação padrão e 2 PM para ativar uma melhoria experimental em seu autômato. Role 1d6. Em um resultado 2 a 6, você aumenta o nível de parceiro do autômato em um passo (até mestre), ou concede a ele a habilidade iniciante de outro de seus tipos, até o fim da cena. Em um resultado 1, o autômato enguiça como uma engenhoca.",
    "prerequisitos": "Autômato."
   },
   {
    "id": "inventor-balistica",
    "nome": "Balística",
    "classe": "inventor",
    "texto": "Você recebe proficiência com armas marciais de ataque à distância ou com armas de fogo. Quando usa uma arma de ataque à distância, pode usar sua Inteligência em vez de Destreza nos testes de ataque (e, caso possua o poder Estilo de Disparo, nas rolagens de dano).",
    "prerequisitos": "treinado em Pontaria e Ofício (armeiro)."
   },
   {
    "id": "inventor-blindagem",
    "nome": "Blindagem",
    "classe": "inventor",
    "texto": "Você pode usar sua Inteligência na Defesa quando usa armadura pesada. Se fizer isso, não pode somar sua Destreza, mesmo que outras habilidades ou efeitos permitam isso.",
    "prerequisitos": "Couraceiro, 8º nível de inventor."
   },
   {
    "id": "inventor-cano-raiado",
    "nome": "Cano Raiado",
    "classe": "inventor",
    "texto": "Quando usa uma arma de disparo feita por você mesmo, ela recebe +1 na margem de ameaça.",
    "prerequisitos": "Balística, 5º nível de inventor."
   },
   {
    "id": "inventor-catalisador-instavel",
    "nome": "Catalisador Instável",
    "classe": "inventor",
    "texto": "Você pode gastar uma ação completa e 3 PM para fabricar um preparado alquímico ou poção cuja fórmula conheça instantaneamente. O custo do item é reduzido à metade e você não precisa fazer o teste de Ofício (alquimista), mas ele só dura até o fim da cena.",
    "prerequisitos": "Alquimista Iniciado."
   },
   {
    "id": "inventor-chutes-e-palavroes",
    "nome": "Chutes e Palavrões",
    "classe": "inventor",
    "texto": "Uma vez por rodada, você pode pagar 1 PM para repetir um teste de Ofício (engenhoqueiro) recém realizado para ativar uma engenhoca.",
    "prerequisitos": "Engenhoqueiro."
   },
   {
    "id": "inventor-conhecimento-de-formulas",
    "nome": "Conhecimento de Fórmulas",
    "classe": "inventor",
    "texto": "Você aprende três fórmulas de quaisquer círculos que possa aprender. Você pode escolher este poder quantas vezes quiser.",
    "prerequisitos": "Alquimista Iniciado."
   },
   {
    "id": "inventor-couraceiro",
    "nome": "Couraceiro",
    "classe": "inventor",
    "texto": "Você recebe proficiência com armaduras pesadas e escudos. Quando usa armadura, pode usar sua Inteligência em vez de Destreza na Defesa (mas continua não podendo somar um atributo na Defesa quando usa armadura pesada).",
    "prerequisitos": "treinado em Ofício (armeiro). - • Engenhoqueiro. Você pode fabricar engenhocas. Veja as regras para isso na página 70. Pré-requisitos: , Int 3, treinado em Ofício (engenhoqueiro)."
   },
   {
    "id": "inventor-farmaceutico",
    "nome": "Farmacêutico",
    "classe": "inventor",
    "texto": "Quando usa um item alquímico que cure pontos de vida, você pode gastar uma , quantidade de PM a sua escolha (limitado por sua Inteligência). Para cada PM que gastar, o item cura um dado extra do mesmo tipo.",
    "prerequisitos": "Sab 1, treinado em Ofício (alquimista). -"
   },
   {
    "id": "inventor-ferreiro",
    "nome": "Ferreiro",
    "classe": "inventor",
    "texto": "Quando usa uma arma corpo a corpo feita por você mesmo, o dano dela aumenta em um passo.",
    "prerequisitos": "Armeiro, 5º nível de inventor. -"
   },
   {
    "id": "inventor-granadeiro",
    "nome": "Granadeiro",
    "classe": "inventor",
    "texto": "Você pode arremessar itens alquímicos e poções em alcance médio. Você pode usar sua Inteligência em vez de Destreza para calcular CD do teste de resistência desses itens.",
    "prerequisitos": "Alquimista de Batalha. ."
   },
   {
    "id": "inventor-homunculo",
    "nome": "Homúnculo",
    "classe": "inventor",
    "texto": "Você possui um homúnculo, uma criatura Minúscula feita de alquimia. Vocês podem se comunicar telepaticamente em alcance longo , ele obedece a suas ordens, mas ainda está limitado ao que uma criatura de seu tamanho pode fazer. Um homúnculo é um parceiro ajudante iniciante. Você pode perder 1d6 pontos de vida para seu homúnculo , assumir uma forma capaz de protegê-lo e se tornar também um parceiro guardião iniciante até o fim da : cena.",
    "prerequisitos": "Alquimista Iniciado."
   },
   {
    "id": "inventor-invencao-potente",
    "nome": "Invenção Potente",
    "classe": "inventor",
    "texto": "Quando usa um item ou engenhoca fabricado por você mesmo, você pode pagar 1 PM para aumentar em +2 a CD para resistir a ele.",
    "prerequisitos": ""
   },
   {
    "id": "inventor-maestria-em-pericia",
    "nome": "Maestria em Perícia",
    "classe": "inventor",
    "texto": "Escolha um número de perícias treinadas igual a sua Inteligência, exceto bônus temporários. Com essas perícias, você pode gastar 1 PM para escolher 10 em qualquer situação, exceto testes de ataque.",
    "prerequisitos": ""
   },
   {
    "id": "inventor-manutencao-eficiente",
    "nome": "Manutenção Eficiente",
    "classe": "inventor",
    "texto": "A quantidade de engenhocas que você pode manter aumenta em +3. Além disso, cada engenhoca passa a ocupar meio espaço.",
    "prerequisitos": "Engenhoqueiro, 5º nível de inventor."
   },
   {
    "id": "inventor-mestre-alquimista",
    "nome": "Mestre Alquimista",
    "classe": "inventor",
    "texto": "Você pode fabricar poções com fórmulas que conheça de qualquer círculo. Pré- -requisitos: Int 3, Sab 3, Alquimista Iniciado, 10º nível . de inventor. .",
    "prerequisitos": ""
   },
   {
    "id": "inventor-mestre-cuca",
    "nome": "Mestre Cuca",
    "classe": "inventor",
    "texto": "Todas as comidas que você cozinha têm seu bônus numérico aumentado em +1. -",
    "prerequisitos": "treinado em Ofício (cozinheiro)."
   },
   {
    "id": "inventor-mistura-fervilhante",
    "nome": "Mistura Fervilhante",
    "classe": "inventor",
    "texto": "Quando usa um item alquímico ou poção, você pode gastar 2 PM para do- : brar a área de efeito dele.",
    "prerequisitos": "Alquimista Iniciado, 5º nível de inventor."
   },
   {
    "id": "inventor-oficina-de-campo",
    "nome": "Oficina de Campo",
    "classe": "inventor",
    "texto": "Você pode gastar uma hora 2 PM para fazer a manutenção do equipamento de seu grupo. Cada membro do grupo escolhe uma arma, armadura ou escudo para manutenção. Armas recebem +1 em testes de ataque, armaduras e escudos aumentam seu bônus na Defesa em +1. Os benefícios duram um dia.",
    "prerequisitos": "treinado em Ofício (armeiro). ("
   },
   {
    "id": "inventor-pedra-de-amolar",
    "nome": "Pedra de Amolar",
    "classe": "inventor",
    "texto": "Você pode gastar uma ação de movimento e uma quantidade de PM a sua escolha (limitado por sua Inteligência) para aprimorar uma arma corpo a corpo que esteja empunhando. Para cada PM que gastar, você recebe +1 em rolagens de dano com a arma até o final da cena.",
    "prerequisitos": "Armeiro."
   },
   {
    "id": "inventor-sintese-rapida",
    "nome": "Síntese Rápida",
    "classe": "inventor",
    "texto": "Quando fabrica um item alquímico ou poção, você pode fabricar o dobro de doses no mesmo tempo (pagando o custo de matéria-prima de cada uma).",
    "prerequisitos": "Alquimista Iniciado."
   }
  ]
 },
 {
  "id": "ladino",
  "nome": "Ladino",
  "pvInicial": 12,
  "pvNivel": 3,
  "pmNivel": 4,
  "pericias": "Ladinagem (Des) e Reflexos (Des), mais 8 a sua escolha entre Acrobacia (Des), Atletismo (For), Atuação (Car), Cavalgar (Des), Conhecimento (Int), Diplomacia (Car), Enganação (Car), Furtividade (Des), Iniciativa (Des), Intimidação (Car), Intuição (Sab), Investigação (Int), Jogatina (Car), Luta (For), Ofício (Int), Percepção (Sab), Pilotagem (Des) e Pontaria (Des).",
  "proficiencias": "Nenhuma.",
  "tabela": {
   "1": "Ataque furtivo +1d6, especialista +",
   "2": "Evasão, poder de ladino",
   "3": "Ataque furtivo +2d6, poder de ladino",
   "4": "Esquiva sobrenatural, poder de ladino",
   "5": "Ataque furtivo +3d6, poder de ladino",
   "6": "Poder de ladino",
   "7": "Ataque furtivo +4d6, poder de ladino",
   "8": "Olhos nas costas, poder de ladino",
   "9": "Ataque furtivo +5d6, poder de ladino",
   "10": "Evasão aprimorada, poder de ladino",
   "11": "Ataque furtivo +6d6, poder de ladino",
   "12": "Poder de ladino",
   "13": "Ataque furtivo +7d6, poder de ladino",
   "14": "Poder de ladino",
   "15": "Ataque furtivo +8d6, poder de ladino",
   "16": "Poder de ladino",
   "17": "Ataque furtivo +9d6, poder de ladino",
   "18": "Poder de ladino",
   "19": "Ataque furtivo +10d6, poder de ladino",
   "20": "A pessoa certa para o trabalho, poder de ladino"
  },
  "habilidades": [
   {
    "nome": "Ataque Furtivo",
    "texto": "Você sabe atingir os pontos vitais de inimigos distraídos. Uma vez por rodada, quando atinge uma criatura desprevenida com um ataque corpo a corpo ou em alcance curto, ou uma criatura que esteja flanqueando, você causa 1d6 pontos de dano extra. A cada dois níveis, esse dano extra aumenta em +1d6. Uma criatura imune a acertos críticos também é imune a ataques furtivos."
   },
   {
    "nome": "Especialista",
    "texto": "Escolha um número de perícias treinadas igual a sua Inteligência, exceto bônus temporários (mínimo 1). Ao fazer um teste de uma dessas perícias, você pode gastar 1 PM para dobrar seu bônus de treinamento. Você não pode usar esta habilidade em testes de ataque."
   },
   {
    "nome": "Evasão",
    "texto": "A partir do 2º nível, quando sofre um efeito que permite um teste de Reflexos para reduzir o dano à metade, você não sofre dano algum se passar. Você ainda sofre dano normal se falhar no teste de Reflexos. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou na condição imóvel."
   },
   {
    "nome": "Poder de Ladino",
    "texto": "No 2º nível, e a cada nível seguinte, você escolhe um dos poderes a seguir."
   },
   {
    "nome": "Esquiva Sobrenatural",
    "texto": "No 4º nível, seus instintos são tão apurados que você consegue reagir ao perigo antes que seus sentidos percebam. Você nunca fica surpreendido."
   },
   {
    "nome": "Olhos nas Costas",
    "texto": "A partir do 8º nível, você consegue lutar contra diversos inimigos como se fossem apenas um. Você não pode ser flanqueado."
   },
   {
    "nome": "Evasão Aprimorada",
    "texto": "No 10º nível, quando sofre um efeito que permite um teste de Reflexos para reduzir o dano à metade, você não sofre dano algum se passar e sofre apenas metade do dano se falhar. Esta habilidade exige liberdade de movimentos; você não pode usá- -la se estiver de armadura pesada ou na condição imóvel."
   },
   {
    "nome": "A Pessoa Certa para",
    "texto": ""
   },
   {
    "nome": "o Trabalho",
    "texto": "No 20º nível, você se torna um mestre da ladinagem. Ao fazer um ataque furtivo ou usar uma perícia da lista de ladino, você pode gastar 5 PM para receber +10 no teste."
   }
  ],
  "poderes": [
   {
    "id": "ladino-assassinar",
    "nome": "Assassinar",
    "classe": "ladino",
    "texto": "Você pode gastar uma ação de movimento e 3 PM para analisar uma criatura em alcance curto. Até o fim de seu próximo turno, seu primeiro Ataque Furtivo que causar dano a ela tem seus dados de dano extras dessa habilidade dobrados.",
    "prerequisitos": "5º nível de ladino."
   },
   {
    "id": "ladino-aumento-de-atributo",
    "nome": "Aumento de Atributo",
    "classe": "ladino",
    "texto": "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
    "prerequisitos": ""
   },
   {
    "id": "ladino-contatos-no-submundo",
    "nome": "Contatos no Submundo",
    "classe": "ladino",
    "texto": "Quando chega em uma comunidade equivalente a uma vila ou maior, você pode gastar 2 PM para fazer um teste de Carisma (CD 10). Se passar, enquanto estiver nessa comunidade, recebe +5 em testes de Investigação para interrogar, pode comprar itens mundanos, poções pergaminhos com 20% de desconto (não cumulativo com barganha e outros descontos) e, de acordo com o mestre, tem acesso a itens e serviços proibidos (como armas de pólvora e venenos).",
    "prerequisitos": ""
   },
   {
    "id": "ladino-emboscar",
    "nome": "Emboscar",
    "classe": "ladino",
    "texto": "Na primeira rodada de cada combate, você pode gastar 2 PM para executar uma ação padrão adicional em seu turno.",
    "prerequisitos": "treinado em Furtividade."
   },
   {
    "id": "ladino-escapista",
    "nome": "Escapista",
    "classe": "ladino",
    "texto": "Você recebe +5 em testes de Acrobacia para escapar, passar por espaço apertado passar por inimigo e em testes para resistir a efeitos de movimento. .",
    "prerequisitos": ""
   },
   {
    "id": "ladino-fuga-formidavel",
    "nome": "Fuga Formidável",
    "classe": "ladino",
    "texto": "Você pode gastar uma ação completa e 1 PM para analisar o lugar no qual está - (um castelo, um porto, a praça de uma cidade...). Até o fim da cena, recebe +3m em seu desloca - . mento, +5 em Acrobacia e Atletismo e ignora",
    "prerequisitos": ""
   },
   {
    "id": "ladino-gatuno",
    "nome": "Gatuno",
    "classe": "ladino",
    "texto": "Você recebe +2 em Atletismo. Quando escala, não fica desprevenido e avança seu deslocamento normal, em vez de metade dele.",
    "prerequisitos": ""
   },
   {
    "id": "ladino-ladrao-arcano",
    "nome": "Ladrão Arcano",
    "classe": "ladino",
    "texto": "Quando causa dano com um ataque furtivo em uma criatura capaz de lançar ma- – gias, você pode “roubar” uma magia que já a tenha visto lançar. Você precisa pagar 1 PM por círculo da magia e pode roubar magias de até 4º círculo. Até fim da cena, você pode lançar a magia roubada (atributo-chave Inteligência).",
    "prerequisitos": "Roubo de Mana, 13º nível de ladino."
   },
   {
    "id": "ladino-mao-na-boca",
    "nome": "Mão na Boca",
    "classe": "ladino",
    "texto": "Você recebe +2 em testes de agarrar. Quando acerta um ataque furtivo contra uma criatura desprevenida, você pode fazer um teste de agarrar como uma ação livre. Se agarrar criatura, ela não poderá falar enquanto estiver agarrada.",
    "prerequisitos": "treinado em Luta."
   },
   {
    "id": "ladino-maos-rapidas",
    "nome": "Mãos Rápidas",
    "classe": "ladino",
    "texto": "Uma vez por rodada, ao fazer um teste de Ladinagem para abrir fechaduras, ocultar item, punga ou sabotar, você pode pagar 1 PM para fazê-lo como uma ação livre.",
    "prerequisitos": "Des 2, treinado em Ladinagem."
   },
   {
    "id": "ladino-mente-criminosa",
    "nome": "Mente Criminosa",
    "classe": "ladino",
    "texto": "Você soma sua Inteligência em Ladinagem e Furtividade.",
    "prerequisitos": "Int 1."
   },
   {
    "id": "ladino-oportunismo",
    "nome": "Oportunismo",
    "classe": "ladino",
    "texto": "Uma vez por rodada, quando um inimigo adjacente sofre dano de um de seus aliados, você pode gastar 2 PM para fazer um ataque corpo a corpo contra este inimigo.",
    "prerequisitos": "6º nível de ladino."
   },
   {
    "id": "ladino-rolamento-defensivo",
    "nome": "Rolamento Defensivo",
    "classe": "ladino",
    "texto": "Sempre que sofre dano, você pode gastar 2 PM para reduzir esse dano à metade. Após usar este poder, você fica caído.",
    "prerequisitos": "treinado em Reflexos."
   },
   {
    "id": "ladino-roubo-de-mana",
    "nome": "Roubo de Mana",
    "classe": "ladino",
    "texto": "Quando você causa dano com um ataque furtivo, para cada 1d6 de dano de seu ataque furtivo, você recebe 1 PM temporário e a criatura perde 1 ponto de mana (se tiver). Você só pode usar este poder uma vez por cena contra uma mesma criatura.",
    "prerequisitos": "Truque Mágico, 7º nível de ladino."
   },
   {
    "id": "ladino-saqueador-de-tumbas",
    "nome": "Saqueador de Tumbas",
    "classe": "ladino",
    "texto": "Você recebe +5 em testes de Investigação para encontrar armadilhas e em testes de resistência contra elas. Além disso, gasta uma ação padrão para desabilitar mecanismos, em vez de 1d4 rodadas (veja a perícia Ladinagem).",
    "prerequisitos": ""
   },
   {
    "id": "ladino-sombra",
    "nome": "Sombra",
    "classe": "ladino",
    "texto": "Você recebe +2 em Furtividade, não sofre penalidade em testes de Furtividade por se mover no seu deslocamento normal e reduz a penalidade por atacar e fazer outras ações chamativas para –10.",
    "prerequisitos": "treinado em Furtividade."
   },
   {
    "id": "ladino-truque-magico",
    "nome": "Truque Mágico",
    "classe": "ladino",
    "texto": "Você aprende e pode lançar uma magia arcana de 1º círculo a sua escolha, pagando seu custo normal em PM. Seu atributo-chave para esta magia é Inteligência. Você pode escolher este poder quantas vezes quiser.",
    "prerequisitos": "Int 1."
   },
   {
    "id": "ladino-velocidade-ladina",
    "nome": "Velocidade Ladina",
    "classe": "ladino",
    "texto": "Uma vez por rodada, você pode gastar 2 PM para realizar uma ação de movimento adicional em seu turno.",
    "prerequisitos": "Des 2, treinado em Iniciativa."
   },
   {
    "id": "ladino-veneno-persistente",
    "nome": "Veneno Persistente",
    "classe": "ladino",
    "texto": "Quando aplica uma dose de veneno a uma arma, este veneno dura por três ataques (em vez de apenas um).",
    "prerequisitos": "Veneno Potente, 8º nível de ladino."
   },
   {
    "id": "ladino-veneno-potente",
    "nome": "Veneno Potente",
    "classe": "ladino",
    "texto": "A CD para resistir aos venenos que você usa aumenta em +5.",
    "prerequisitos": "treinado em Ofício (alquimista)."
   }
  ]
 },
 {
  "id": "lutador",
  "nome": "Lutador",
  "pvInicial": 20,
  "pvNivel": 5,
  "pmNivel": 3,
  "pericias": "Fortitude (Con) e Luta (For), mais 4 sua escolha entre Acrobacia (Des), Adestramento (Car), Atletismo (For), Enganação (Car), Furtividade (Des), Iniciativa (Des), Intimidação (Car), Ofício (Int), Percepção (Sab), Pontaria (Des) e Reflexos (Des).",
  "proficiencias": "Nenhuma.",
  "tabela": {
   "1": "Briga (1d6), golpe relâmpago",
   "2": "Poder de lutador",
   "3": "Casca grossa (Con), poder de lutador",
   "4": "Poder de lutador",
   "5": "Briga (1d8), golpe cruel, poder de lutador",
   "6": "Poder de lutador",
   "7": "Casca grossa (Con+1), poder de lutador",
   "8": "Poder de lutador",
   "9": "Briga (1d10), golpe violento, poder de lutador",
   "10": "Poder de lutador",
   "11": "Casca grossa (Con+2), poder de lutador",
   "12": "Poder de lutador",
   "13": "Briga (2d6), poder de lutador",
   "14": "Poder de lutador",
   "15": "Casca grossa (Con+3), poder de lutador",
   "16": "Poder de lutador",
   "17": "Briga (2d8), poder de lutador",
   "18": "Poder de lutador",
   "19": "Casca grossa (Con+4), poder de lutador",
   "20": "Dono da rua (2d10), poder de lutador Características de Classe"
  },
  "habilidades": [
   {
    "nome": "Briga",
    "texto": "Seus ataques desarmados causam 1d6 pontos de dano e podem causar dano letal ou não letal (sem penalidades). A cada quatro níveis, seu dano desarmado aumenta, conforme a tabela. O dano na tabela é para criaturas Pequenas e Médias. Criaturas Minúsculas diminuem esse dano em um passo, Grandes e Enormes aumentam em um passo e Colossais aumentam em dois passos."
   },
   {
    "nome": "Golpe Relâmpago",
    "texto": "Quando usa a ação agredir para fazer um ataque desarmado, você pode gastar 1 PM para realizar um ataque desarmado adicional."
   },
   {
    "nome": "Poder de Lutador",
    "texto": "No 2º nível, e a cada nível seguinte, você escolhe um dos poderes a seguir."
   },
   {
    "nome": "Casca Grossa",
    "texto": "No 3º nível, você soma sua . Constituição na Defesa, limitado pelo seu nível apenas se não estiver usando armadura pesada. Além disso, no 7º nível, e a cada quatro níveis, você recebe +1 na Defesa."
   },
   {
    "nome": "Golpe Cruel",
    "texto": "No 5º nível, você acerta onde dói. Sua margem de ameaça com ataques desarmados aumenta em +1."
   },
   {
    "nome": "Golpe Violento",
    "texto": "No 9º nível, você bate com muita força. Seu multiplicador de crítico com ataques desarmados aumenta em +1."
   },
   {
    "nome": "Dono da Rua",
    "texto": "No 20º nível, seu dano desar- . mado aumenta para 2d10 (para criaturas Médias). Além disso, quando usa a ação agredir para fazerum ataque desarmado, você pode fazer dois ataques, em vez de um (podendo usar Golpe Relâmpago para fazer um terceiro)."
   }
  ],
  "poderes": [
   {
    "id": "lutador-arma-improvisada",
    "nome": "Arma Improvisada",
    "classe": "lutador",
    "texto": "Para você, atacar com armas improvisadas conta como fazer um ataque desarmado, mas seu dano aumenta em um passo. Você pode gastar uma ação de movimento para procurar uma pedra, cadeira, garrafa ou qualquer coisa que possa usar como arma. Faça um teste de Percepção (CD 20). Se você passar, encontra uma arma improvisada. Armas improvisadas são frágeis; se você errar um ataque e o resultado do d20 for um número ímpar, a arma quebra.",
    "prerequisitos": ""
   },
   {
    "id": "lutador-ate-acertar",
    "nome": "Até Acertar",
    "classe": "lutador",
    "texto": "Se você errar um ataque desarmado, recebe um bônus cumulativo de +2 em testes de ataque e rolagens de dano desarmado contra o mesmo oponente. Os bônus terminam quando você acertar um ataque ou no fim da cena, que acontecer primeiro.",
    "prerequisitos": ""
   },
   {
    "id": "lutador-aumento-de-atributo",
    "nome": "Aumento de Atributo",
    "classe": "lutador",
    "texto": "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
    "prerequisitos": ""
   },
   {
    "id": "lutador-bracos-calejados",
    "nome": "Braços Calejados",
    "classe": "lutador",
    "texto": "Se você não estiver usando armadura, soma sua Força na Defesa, limitado pelo seu nível.",
    "prerequisitos": ""
   },
   {
    "id": "lutador-cabecada",
    "nome": "Cabeçada",
    "classe": "lutador",
    "texto": "Quando faz um ataque desarmado, você pode gastar 2 PM. Se fizer isso, o oponente fica desprevenido contra este ataque. Você só pode usar este poder uma vez por cena contra um mesmo alvo.",
    "prerequisitos": ""
   },
   {
    "id": "lutador-chave",
    "nome": "Chave",
    "classe": "lutador",
    "texto": "Se estiver agarrando uma criatura e fizer um teste de manobra contra ela para causar dano, o dano desarmado aumenta em um passo. Pré- -requisitos: Int 1, Lutador de Chão, 4º nível de lutador.",
    "prerequisitos": ""
   },
   {
    "id": "lutador-confianca-dos-ringues",
    "nome": "Confiança dos Ringues",
    "classe": "lutador",
    "texto": "Quando um inimigo erra um ataque corpo a corpo contra você, você recebe 2 PM temporários (cumulativos). Você pode ganhar um máximo de PM temporários por cena igual ao seu nível. Esses pontos temporários desaparecem no final da cena.",
    "prerequisitos": "8º nível de lutador."
   },
   {
    "id": "lutador-convencido",
    "nome": "Convencido",
    "classe": "lutador",
    "texto": "Acostumado a contar apenas com seus músculos, você adquiriu certo desdém por artes mais sofisticadas. Você recebe resistência a medo e mental +5.",
    "prerequisitos": ""
   },
   {
    "id": "lutador-golpe-baixo",
    "nome": "Golpe Baixo",
    "classe": "lutador",
    "texto": "Quando faz um ataque desarmado, você pode gastar 2 PM. Se fizer isso e acertar o ataque, o oponente deve fazer um teste de Fortitude (CD For). Se ele falhar, fica atordoado por uma rodada (apenas uma vez por cena).",
    "prerequisitos": ""
   },
   {
    "id": "lutador-golpe-imprudente",
    "nome": "Golpe Imprudente",
    "classe": "lutador",
    "texto": "Quando usa Golpe Relâmpago, você pode atacar de forma impulsiva. Se fizer isso, seus ataques desarmados recebem um dado de dano extra do mesmo tipo (por exemplo, se o seu dano é 2d6, você causa 3d6), mas você sofre –5 na Defesa até o início de seu próximo turno.",
    "prerequisitos": ""
   },
   {
    "id": "lutador-imobilizacao",
    "nome": "Imobilização",
    "classe": "lutador",
    "texto": "Se estiver agarrando uma criatura, você pode gastar uma ação completa para imobilizá-la. Faça um teste de manobra contra ela. Se você passar, imobiliza a criatura — ela fica indefesa e não pode realizar nenhuma ação, exceto tentar se soltar (o que exige um teste de manobra). Se a criatura se soltar da imobilização, ainda fica agarrada. Enquanto estiver imobilizando uma criatura, você sofre as penalidades de agarrar.",
    "prerequisitos": "Chave, 8º nível de lutador."
   },
   {
    "id": "lutador-lingua-dos-becos",
    "nome": "Língua dos Becos",
    "classe": "lutador",
    "texto": "Você pode pagar 1 PM para usar sua Força no lugar de Carisma em um teste de perícia baseada em Carisma.",
    "prerequisitos": "For 1, treinado em Intimidação."
   },
   {
    "id": "lutador-lutador-de-chao",
    "nome": "Lutador de Chão",
    "classe": "lutador",
    "texto": "Você recebe +2 em testes de ataque para agarrar e derrubar. Quando agarra uma criatura, pode gastar 1 PM para fazer uma manobra derrubar contra ela como uma ação livre.",
    "prerequisitos": ""
   },
   {
    "id": "lutador-nome-na-arena",
    "nome": "Nome na Arena",
    "classe": "lutador",
    "texto": "Você construiu uma reputação no circuito de lutas de Arton. Uma vez por cena, pode gastar uma ação completa para fazer um teste de Luta (CD 10) e impressionar os presentes. Se passar, você recebe +2 em todos os seus testes de perícias originalmente baseadas em Carisma até fim da cena e a atitude de qualquer pessoa que seja fã de lutas aumenta em uma categoria em relação você (veja a página 259). Esse bônus aumenta em +2 para cada 10 pontos pelos quais o resultado do teste exceder a CD (+4 para um resultado 20, +6 para 30 e assim por diante).",
    "prerequisitos": "11º nível de lutador."
   },
   {
    "id": "lutador-punhos-de-adamante",
    "nome": "Punhos de Adamante",
    "classe": "lutador",
    "texto": "Seus ataques desarmados ignoram 10 pontos de redução de dano do alvo, se houver.",
    "prerequisitos": "8º nível de lutador."
   },
   {
    "id": "lutador-rasteira",
    "nome": "Rasteira",
    "classe": "lutador",
    "texto": "Quando faz um ataque desarmado contra uma criatura até uma categoria de tamanho maior que a sua, você pode gastar 2 PM. Se fizer isso e acertar o ataque, a criatura fica caída.",
    "prerequisitos": ""
   },
   {
    "id": "lutador-sarado",
    "nome": "Sarado",
    "classe": "lutador",
    "texto": "Você soma sua Força no seu total de pontos de vida e em Fortitude. Você pode usar Força em vez de Carisma em testes de Diplomacia com pessoas que se atraiam por físicos bem definidos.",
    "prerequisitos": "For 3."
   },
   {
    "id": "lutador-sequencia-destruidora",
    "nome": "Sequência Destruidora",
    "classe": "lutador",
    "texto": "No início do seu turno, você pode gastar 2 PM para dizer um número (no mínimo 2). Se fizer e acertar uma quantidade deataques igual ao número dito, o último recebe um bônus cumulativo de +4 na rolagem de dano por ataque feito. Por exemplo, se você falar “três” e fizer e acertar três ataques, o último ataque (o terceiro) receberá +12 na rolagem de dano.",
    "prerequisitos": "Trocação, 12º nível de lutador. -"
   },
   {
    "id": "lutador-trincado",
    "nome": "Trincado",
    "classe": "lutador",
    "texto": "Esculpido à exaustão, seu corpo setornou uma máquina. Você soma sua Constituição nas rolagens de dano desarmado.",
    "prerequisitos": "Con 3, Sarado, 10º nível de lutador."
   },
   {
    "id": "lutador-trocacao",
    "nome": "Trocação",
    "classe": "lutador",
    "texto": "Quando você começa a bater, nãopara mais. Ao acertar um ataque desarmado, pode . fazer outro ataque desarmado contra o mesmo alvo, pagando uma quantidade de PM igual à quantidade , de ataques já realizados no turno. Ou seja, pode fazer o primeiro ataque extra gastando 1 PM, um segundo ataque extra gastando mais 2 PM e assim por diante, até errar um ataque ou não ter mais pontos de mana.",
    "prerequisitos": "6º nível de lutador."
   },
   {
    "id": "lutador-trocacao-tumultuosa",
    "nome": "Trocação Tumultuosa",
    "classe": "lutador",
    "texto": "Quando usa a ação agredir para fazer um ataque desarmado, você pode gastar 2 PM para atingir todas as criaturas adjacentes — incluindo aliados! Você deve usar este poder antes de rolar o ataque e compara o resultado de seu teste contra a Defesa de cada criatura.",
    "prerequisitos": "Troca- , ção, 8º nível de lutador."
   },
   {
    "id": "lutador-valentao",
    "nome": "Valentão",
    "classe": "lutador",
    "texto": "Você recebe +2 em testes de ataque e rolagens de dano contra oponentes caídos, desprevenidos, flanqueados ou indefesos.",
    "prerequisitos": ""
   },
   {
    "id": "lutador-voadora",
    "nome": "Voadora",
    "classe": "lutador",
    "texto": "Quando faz uma investida desarmada, você pode gastar 2 PM. Se fizer isso, recebe +1d6 no dano para cada 3m que se deslocar até chegar ao oponente, limitado pelo seu nível.",
    "prerequisitos": ""
   }
  ]
 },
 {
  "id": "nobre",
  "nome": "Nobre",
  "pvInicial": 16,
  "pvNivel": 4,
  "pmNivel": 4,
  "pericias": "Diplomacia (Car) ou Intimidação (Car), Vontade (Sab), mais 4 a sua escolha entre Adestramento (Car), Atuação (Car), Cavalgar (Des), Conhecimento (Int), Diplomacia (Car), Enganação (Car), Fortitude (Con), Guerra (Int), Iniciativa (Des), Intimidação (Car), Intuição (Sab), Investigação (Int), Jogatina (Car), Luta (For), Nobreza (Int), Ofício (Int), Percepção (Sab) e Pontaria (Des).",
  "proficiencias": "Armas marciais, armaduras pesadas e escudos.",
  "tabela": {
   "1": "Autoconfiança, espólio, orgulho +",
   "2": "Palavras afiadas (2d6), poder de nobre",
   "3": "Poder de nobre, riqueza",
   "4": "Gritar ordens, poder de nobre",
   "5": "Poder de nobre, presença aristocrática",
   "6": "Palavras afiadas (4d6), poder de nobre",
   "7": "Poder de nobre",
   "8": "Poder de nobre",
   "9": "Poder de nobre",
   "10": "Palavras afiadas (6d6), poder de nobre",
   "11": "Poder de nobre",
   "12": "Poder de nobre",
   "13": "Poder de nobre",
   "14": "Palavras afiadas (8d6), poder de nobre",
   "15": "Poder de nobre",
   "16": "Poder de nobre",
   "17": "Poder de nobre",
   "18": "Palavras afiadas (10d6), poder de nobre",
   "19": "Poder de nobre",
   "20": "Realeza, poder de nobre ,"
  },
  "habilidades": [
   {
    "nome": "Autoconfiança",
    "texto": "Você pode usar seu Carisma em vez de Destreza na Defesa (mas continua não podendo somar um atributo na Defesa quando usa armadura pesada)."
   },
   {
    "nome": "Espólio",
    "texto": "Você recebe um item a sua escolha com preço de até T$ 2.000."
   },
   {
    "nome": "Orgulho",
    "texto": "Quando faz um teste de perícia, você pode gastar uma quantidade de PM a sua escolha (limitado pelo seu Carisma). Para cada PM que gastar, recebe +2 no teste."
   },
   {
    "nome": "Poder de Nobre",
    "texto": "No 2º nível, e a cada nível seguinte, você escolhe um dos poderes a seguir."
   },
   {
    "nome": "Palavras Afiadas",
    "texto": "Você pode gastar uma ação padrão e 1 PM para fazer um teste de Diplomacia ou Intimidação oposto ao teste de Vontade de uma criatura inteligente (Int –3 ou maior) em alcance curto. Se vencer, você causa 2d6 pontos de dano psíquico não letal à criatura. Se perder, causa metade deste dano. Se a criatura for reduzida a 0 ou menos PV, em vez de cair inconsciente, ela se rende (se você usou Diplomacia) ou fica apavorada e foge de você da maneira mais eficiente possível (se usou Intimidação). cada quatro níveis, você pode gastar +1 PM para aumentar o dano (veja a tabela da classe). Mental."
   },
   {
    "nome": "Riqueza",
    "texto": "No 3º nível, você passa a receber dinheiro de sua família, patrono ou negócios. Uma vez por aventura, pode fazer um teste de Carisma com um bônus igual ao seu nível de nobre. Você recebe um número de Tibares de ouro igual ao resultado do teste. Assim, um nobre de 5º nível com Carisma 4 que role 13 no dado recebe 22 TO. O uso desta habilidade é condicionado a sua relação com sua família, patrono ou negócios e a onde você está. Por exemplo, um nobre viajando pelos ermos, isolado da civilização, dificilmente teria como receber dinheiro."
   },
   {
    "nome": "Gritar Ordens",
    "texto": "A partir do 4º nível, você pode gastar uma quantidade de PM a sua escolha (limitado pelo seu Carisma). Até o início de seu próximo turno, todos os seus aliados em alcance curto recebem um bônus nos testes de perícia igual quantidade de PM que você gastou."
   },
   {
    "nome": "Presença Aristocrática",
    "texto": "A partir do 5º nível, sempre que uma criatura inteligente tentar machucá-lo (causar dano com um ataque, magia ou habilidade) você pode gastar 2 PM. Se fizer isso, a criatura deve fazer um teste de Vontade (CD Car). Se falhar, não conseguirá machucá-lo e perderá a ação. Você só pode usar esta habilidade uma vez por cena contra cada criatura."
   },
   {
    "nome": "Realeza",
    "texto": "No 20º nível, a CD para resistir a sua Presença Aristocrática aumenta em +5 e uma criatura que falhe no teste de Vontade por 10 ou mais se arrepende tanto de ter tentado machucá-lo que passa a lutar ao seu lado (e seguir suas ordens, se puder entendê-lo) pelo resto da cena. Além disso, uma criatura que seja reduzida a 0 PV por Palavras Afiadas não sofre este dano; em vez disso, passa a lutar ao seu lado pelo resto da cena."
   }
  ],
  "poderes": [
   {
    "id": "nobre-armadura-brilhante",
    "nome": "Armadura Brilhante",
    "classe": "nobre",
    "texto": "Você pode usar seu Carisma na Defesa quando usa armadura pesada. Se fizer isso, não pode somar sua Destreza, mesmo que outras habilidades ou efeitos permitam isso.",
    "prerequisitos": "8º nível de nobre."
   },
   {
    "id": "nobre-aumento-de-atributo",
    "nome": "Aumento de Atributo",
    "classe": "nobre",
    "texto": "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
    "prerequisitos": ""
   },
   {
    "id": "nobre-autoridade-feudal",
    "nome": "Autoridade Feudal",
    "classe": "nobre",
    "texto": "Você pode gastar uma hora e 2 PM para conclamar o povo a ajudá-lo (qualquer pessoa sem um título de nobreza ou uma posição numa igreja reconhecida pelo seu reino). Em termos de jogo, essas pessoas contam como um parceiro iniciante de um tipo a sua escolha (aprovado pelo mestre) que lhe acompanha até o fim da aventura. Esta habilidade só pode ser usada em locais onde sua posição carregue alguma influência (a critério do mestre) .",
    "prerequisitos": "6º nível de nobre."
   },
   {
    "id": "nobre-educacao-privilegiada",
    "nome": "Educação Privilegiada",
    "classe": "nobre",
    "texto": "Você se torna treinado em duas perícias de nobre a sua escolha.",
    "prerequisitos": ""
   },
   {
    "id": "nobre-estrategista",
    "nome": "Estrategista",
    "classe": "nobre",
    "texto": "Você pode direcionar aliados em alcance curto. Gaste uma ação padrão e 1 PM por aliado que quiser direcionar (limitado pelo seu Ca- - risma). No próximo turno do aliado, ele ganha uma ação de movimento.",
    "prerequisitos": "Int 1, treinado em Guerra, 6º nível de nobre. ."
   },
   {
    "id": "nobre-favor",
    "nome": "Favor",
    "classe": "nobre",
    "texto": "Você pode usar sua influência para pedir favores a pessoas poderosas. Isso gasta 5 PM e umahora de conversa e bajulação, ou mais, de acordo com o mestre, e funciona como o uso persuasão de . Diplomacia (veja a página 118). Porém, você pode pedir favores ainda mais caros, difíceis ou perigosos — um convite para uma festa particular, uma carona de barco até Galrasia ou mesmo acesso aos planos militares do reino. Se você falhar, não pode pedir mesmo favor por pelo menos uma semana.",
    "prerequisitos": ""
   },
   {
    "id": "nobre-general",
    "nome": "General",
    "classe": "nobre",
    "texto": "Quando você usa o poder Estrategista, . aliados direcionados recebem 1d4 PM temporários. Esses PM duram até o fim do turno do aliado e não podem ser usados em efeitos que concedam PM.",
    "prerequisitos": "Estrategista, 12º nível de nobre."
   },
   {
    "id": "nobre-grito-tiranico",
    "nome": "Grito Tirânico",
    "classe": "nobre",
    "texto": "Você pode usar Palavras Afiadas como uma ação completa, em vez de padrão. Se fizer isso, seus dados de dano aumentam para d8 você atinge todos os inimigos em alcance curto.",
    "prerequisitos": "8º nível de nobre."
   },
   {
    "id": "nobre-inspirar-confianca",
    "nome": "Inspirar Confiança",
    "classe": "nobre",
    "texto": "Sua presença faz as pessoas darem o melhor de si. Quando um aliado em alcance curto faz um teste, você pode gastar 2 PM para fazer com que ele possa rolar esse teste novamente.",
    "prerequisitos": ""
   },
   {
    "id": "nobre-inspirar-gloria",
    "nome": "Inspirar Glória",
    "classe": "nobre",
    "texto": "A presença de um nobre motiva as pessoas a realizarem grandes façanhas. Uma vez por rodada, você pode gastar 5 PM para fazer um aliado em alcance curto ganhar uma ação padrão adicional no próximo turno dele. Você só pode usar esta habilidade uma vez por cena em cada aliado.",
    "prerequisitos": "Inspirar Confiança, 8º nível de nobre."
   },
   {
    "id": "nobre-jogo-da-corte",
    "nome": "Jogo da Corte",
    "classe": "nobre",
    "texto": "Você pode gastar 1 PM para rolar novamente um teste recém realizado de Diplomacia, Intuição ou Nobreza.",
    "prerequisitos": ""
   },
   {
    "id": "nobre-liderar-pelo-exemplo",
    "nome": "Liderar pelo Exemplo",
    "classe": "nobre",
    "texto": "Você pode gastar 2 PM para servir de inspiração. Até o início de seu próximo turno, sempre que você passar em um teste de perícia, aliados em alcance curto que fizerem um teste da mesma perícia podem usar o resultado do seu teste em vez de fazer o seu próprio.",
    "prerequisitos": "6º nível de nobre."
   },
   {
    "id": "nobre-lingua-de-ouro",
    "nome": "Língua de Ouro",
    "classe": "nobre",
    "texto": "Você pode gastar uma ação padrão e 4 PM para gerar o efeito da magia Enfeitiçar com os aprimoramentos de sugerir ação e afetar todas as criaturas dentro do alcance (CD Car). Esta não uma habilidade mágica e provém de sua capacidade de influenciar outras pessoas.",
    "prerequisitos": "Língua ( de Prata, 8º nível de nobre."
   },
   {
    "id": "nobre-lingua-de-prata",
    "nome": "Língua de Prata",
    "classe": "nobre",
    "texto": "Quando faz um teste de perícia baseada em Carisma, você pode gastar 2 PM para receber um bônus no teste igual a metade do seu nível.",
    "prerequisitos": ""
   },
   {
    "id": "nobre-lingua-rapida",
    "nome": "Língua Rápida",
    "classe": "nobre",
    "texto": "Quando faz um teste de Diplomacia para mudar atitude como uma ação completa, você sofre uma penalidade de –5, em vez de –10.",
    "prerequisitos": ""
   },
   {
    "id": "nobre-presenca-majestosa",
    "nome": "Presença Majestosa",
    "classe": "nobre",
    "texto": "Sua Presença Aristocrática passa a funcionar contra qualquer criatura com valor de Inteligência (passa a afetar até mesmo animais, embora continue não funcionando contra criaturas sem Int). Além disso, você pode usá-la mais de uma vez contra uma mesma criatura na mesma cena.",
    "prerequisitos": "16º nível de nobre."
   },
   {
    "id": "nobre-titulo",
    "nome": "Título",
    "classe": "nobre",
    "texto": "Você adquire um título de nobreza. Converse com o mestre para definir os benefícios exatos de seu título. Como regra geral, no início de cada aventura você recebe 20 TO por nível de nobre (rendimentos dos impostos) ou a ajuda de um parceiro veterano (um membro de sua corte).",
    "prerequisitos": "Autoridade Feudal, 10º nível de nobre, ter conquistado terras ou realizado um serviço para um nobre que possa se tornar seu suserano."
   },
   {
    "id": "nobre-voz-poderosa",
    "nome": "Voz Poderosa",
    "classe": "nobre",
    "texto": "Você recebe +2 em Diplomacia e Intimidação. Suas habilidades de nobre com alcance curto passam para alcance médio.",
    "prerequisitos": ""
   }
  ]
 },
 {
  "id": "paladino",
  "nome": "Paladino",
  "pvInicial": 20,
  "pvNivel": 5,
  "pmNivel": 3,
  "pericias": "Luta (For) e Vontade (Sab) mais 2 sua escolha entre Adestramento (Car), Atletismo (For), Cavalgar (Des), Cura (Sab), Diplomacia (Car), Fortitude (Con), Guerra (Int), Iniciativa (Des), Intuição (Sab), Nobreza (Int), Percepção (Sab) e Religião (Sab).",
  "proficiencias": "Armas marciais, armaduras pesadas e escudos.",
  "tabela": {
   "1": "Abençoado, código do herói, golpe divino (+1d8)",
   "2": "Cura pelas mãos (1d8+1 PV), poder de paladino",
   "3": "Aura sagrada, poder de paladino",
   "4": "Poder de paladino",
   "5": "Bênção da justiça, golpe divino (+2d8), poder de paladino",
   "6": "Cura pelas mãos (2d8+2 PV), poder de paladino &",
   "7": "Poder de paladino",
   "8": "Poder de paladino",
   "9": "Golpe divino (+3d8), poder de paladino",
   "10": "Cura pelas mãos (3d8+3 PV), poder de paladino",
   "11": "Poder de paladino",
   "12": "Poder de paladino",
   "13": "Golpe divino (+4d8), poder de paladino",
   "14": "Cura pelas mãos (4d8+4 PV), poder de paladino",
   "15": "Poder de paladino",
   "16": "Poder de paladino",
   "17": "Golpe divino (+5d8), poder de paladino",
   "18": "Cura pelas mãos (5d8+5 PV), poder de paladino",
   "19": "Poder de paladino",
   "20": "Poder de paladino, vingador sagrado Características de Classe"
  },
  "habilidades": [
   {
    "nome": "Abençoado",
    "texto": "Você soma seu Carisma no seu total de pontos de mana no 1º nível. Além disso, torna-se devoto de um deus disponível para paladinos (Azgher, Khalmyr, Lena, Lin-Wu, Marah, Tanna-Toh, Thyatis, Valkaria). Veja as regras de devotos na página 96. Ao contrário de devotos normais, você recebe dois poderes concedidos por se tornar devoto, em vez de apenas um. Como alternativa, você pode ser um paladino do bem, lutando em prol da bondade e da justiça como um todo. Não recebe nenhum Poder Concedido, mas não precisa seguir nenhuma Obrigação & Restrição (além do Código do Herói, abaixo). Cultuar o bem conta como sua devoção."
   },
   {
    "nome": "Código do Herói",
    "texto": "Você deve sempre manter sua palavra e nunca pode recusar um pedido de ajuda de alguém inocente. Além disso, nunca pode mentir, trapacear ou roubar. Se violar o código, você perde todos os seus PM e só pode recuperá-los a partir do próximo dia."
   },
   {
    "nome": "Golpe Divino",
    "texto": "Quando faz um ataque corpo a corpo, você pode gastar 2 PM para desferir um golpe destruidor. Você soma seu Carisma no teste de ataque +1d8 na rolagem de dano. A cada quatro níveis, pode gastar +1 PM para aumentar o dano em +1d8."
   },
   {
    "nome": "Cura pelas Mãos",
    "texto": "A partir do 2º nível, você pode gastar uma ação de movimento e 1 PM para curar 1d8+1 pontos de vida de um alvo em alcance corpo a corpo (incluindo você). A cada quatro níveis, você pode gastar +1 PM para aumentar os PV curados em +1d8+1. Esta habilidade pode causar dano de luz a mortos-vivos, exigindo um ataque desarmado. A partir do 6º nível, você pode gastar +1 PM quando usa Cura pelas Mãos para anular uma condição afetando o alvo, entre abalado, apavorado, atordoado, cego, doente, exausto, fatigado ou surdo."
   },
   {
    "nome": "Poder de Paladino",
    "texto": "No 2º nível, e a cada nível seguinte, você escolhe um dos poderes a seguir."
   },
   {
    "nome": "Aura Sagrada",
    "texto": "No 3º nível, você pode gastar 1 PM para gerar uma aura com 9m de raio a partir Montaria Sagrada e fica até o fim da desaparece de volta Um paladino de 5º nível pode mundo divino de on receber uma montaria sagrada, Como opção para ca designada pelos deuses. Este mais realistas, a mo animal vai atuar como um sagrada pode ser um fiel companheiro de batalhas. mundano, em vez Normalmente será um cavalo Neste caso, você nu de guerra para paladinos gastar uma ação ou de tamanho Médio ou um ter a montaria — qu pônei para Pequenos, mas com você. Por outro suplementos futuros trarão animal pode não se outras opções de montarias. acompanhá-lo em Para invocar sua montaria você lugares (um cavalo, gasta uma ação de movimento não conseguirá entr 2 PM. Ela aparece com um túnel apertado ou brilho de luz dourada ao seu lado montanha). de você e duração sustentada. A aura emite uma luz dourada e agradável. Além disso, você e os aliados dentro da aura somam seu Carisma nos testes de resistência."
   },
   {
    "nome": "Bênção da Justiça",
    "texto": "No 5º nível, escolha entre égide sagrada e montaria sagrada. Uma vez feita, esta escolha não pode ser mudada."
   },
   {
    "nome": "Vingador Sagrado",
    "texto": "No 20º nível, você pode gastar uma ação completa e 10 PM para se cobrir de energia divina, assumindo a forma de um vingador sagrado até o fim da cena. Nesta forma, você recebe deslocamento de voo 18m e redução de dano 20. Além disso, seu Golpe Divino tem seu custo é reduzido à metade e causa mais dois dados de dano. cena, quando Você e sua montaria têm um para o vínculo mental, sendo sempre nde veio. capazes de entender um ao outro (não é preciso fazer ampanhas testes de Adestramento). Ela ontaria fornece os benefícios de um animal parceiro veterano de seu tipo. de invocado. No 11º nível, passa a fornecer unca precisa os benefícios de um parceiro PM para mestre. Veja a lista de parceiros ue já estará na página 260. Uma montaria lado, o cumpre qualquer ordem sua, er capaz de mesmo que signifique arriscar todos os a vida. Se a montaria sagrada , por exemplo, morrer, você fica atordoado por rar num uma rodada. Você pode invocar escalar uma uma nova montaria após um dia de prece e meditação."
   }
  ],
  "poderes": [
   {
    "id": "paladino-arma-sagrada",
    "nome": "Arma Sagrada",
    "classe": "paladino",
    "texto": "Quando usa Golpe Divino para atacar com a arma preferida de sua divindade, o dado de dano que você rola por Golpe Divino aumenta para d12.",
    "prerequisitos": "devoto de uma divindade (exceto Lena e Marah)."
   },
   {
    "id": "paladino-aumento-de-atributo",
    "nome": "Aumento de Atributo",
    "classe": "paladino",
    "texto": "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
    "prerequisitos": ""
   },
   {
    "id": "paladino-aura-antimagia",
    "nome": "Aura Antimagia",
    "classe": "paladino",
    "texto": "Enquanto sua aura estiver ativa, você e os aliados dentro da aura podem rolar novamente qualquer teste de resistência contra magia recém realizado.",
    "prerequisitos": "14° nível de paladino."
   },
   {
    "id": "paladino-aura-ardente",
    "nome": "Aura Ardente",
    "classe": "paladino",
    "texto": "Enquanto sua aura estiver ativa, no início de cada um de seus turnos, espíritos mortos-vivos a sua escolha dentro dela sofrem dano de luz igual a 5 + seu Carisma.",
    "prerequisitos": "10° nível de paladino."
   },
   {
    "id": "paladino-aura-de-cura",
    "nome": "Aura de Cura",
    "classe": "paladino",
    "texto": "Enquanto sua aura estiver ativa, no início de seus turnos, você e os aliados a sua escolha dentro dela curam um número de PV igual a 5 + seu Carisma.",
    "prerequisitos": "6° nível de paladino."
   },
   {
    "id": "paladino-aura-de-invencibilidade",
    "nome": "Aura de Invencibilidade",
    "classe": "paladino",
    "texto": "Enquanto sua aura estiver ativa, você ignora o primeiro dano que sofrer na cena. O mesmo se aplica a seus aliados dentro da aura.",
    "prerequisitos": "18° nível de paladino."
   },
   {
    "id": "paladino-aura-poderosa",
    "nome": "Aura Poderosa",
    "classe": "paladino",
    "texto": "O raio da sua aura aumenta para 30m.",
    "prerequisitos": "6° nível de paladino."
   },
   {
    "id": "paladino-fulgor-divino",
    "nome": "Fulgor Divino",
    "classe": "paladino",
    "texto": "Quando usa Golpe Divino, todos os inimigos em alcance curto ficam ofuscados até início do seu próximo turno.",
    "prerequisitos": ""
   },
   {
    "id": "paladino-julgamento-divino-arrependimento",
    "nome": "Julgamento Divino: Arrependimento",
    "classe": "paladino",
    "texto": "Você pode gastar 2 PM para marcar um inimigo em alcance curto. Na próxima vez que esse inimigo acertar um ataque em você ou em um de seus aliados, deve fazer um teste de Vontade (CD Car). Se falhar, fica atordoado no próximo turno dele (apenas uma vez por cena).",
    "prerequisitos": ""
   },
   {
    "id": "paladino-julgamento-divino-autoridade",
    "nome": "Julgamento Divino: Autoridade",
    "classe": "paladino",
    "texto": "Você pode gastar 1 PM para comandar uma criatura em alcance curto. Faça um teste de Diplomacia oposto pelo teste de Vontade do alvo. Se você vencer, ele obedece a um comando simples, como “pare” ou “largue a arma” (apenas uma vez por cena). Mental .",
    "prerequisitos": ""
   },
   {
    "id": "paladino-julgamento-divino-coragem",
    "nome": "Julgamento Divino: Coragem",
    "classe": "paladino",
    "texto": "Você pode gastar 2 PM para inspirar coragem em uma criatura em alcance curto, incluindo você mesmo. A criatura fica imune a efeitos de medo e recebe +2 em testes de ataque contra o inimigo com maior ND na cena.",
    "prerequisitos": ""
   },
   {
    "id": "paladino-julgamento-divino-iluminacao",
    "nome": "Julgamento Divino: Iluminação",
    "classe": "paladino",
    "texto": "Você pode marcar um inimigo em alcance curto. Quando acerta um ataque corpo a corpo nesse inimigo, você recebe 2 PM temporários. Você só pode proferir este julgamento uma vez por cena.",
    "prerequisitos": ""
   },
   {
    "id": "paladino-julgamento-divino-justica",
    "nome": "Julgamento Divino: Justiça",
    "classe": "paladino",
    "texto": "Você pode gastar 2 PM para marcar um inimigo em alcance curto. A próxima vez que esse inimigo causar dano em você ou em um de seus aliados, deve fazer um teste de Vontade (CD Car). Se falhar, sofre dano de luz igual à metade do dano que causou.",
    "prerequisitos": ""
   },
   {
    "id": "paladino-julgamento-divino-libertacao",
    "nome": "Julgamento Divino: Libertação",
    "classe": "paladino",
    "texto": "Você pode gastar 5 PM para cancelar uma condição negativa qualquer (como abalado, paralisado etc.) que esteja afetando uma criatura em alcance curto. Julgamentos Divinos , Alguns poderes do paladino são Julgamentos Divinos. Esses poderes compartilham as seguintes regras. Proferir um julgamento gasta uma ação de , movimento, a menos que a descrição diga ocontrário. + Julgamentos que não têm um efeito instantâneo duram até o fim da cena. Uma mesma criatura pode ser alvo de vários julgamentos diferentes, mas efeitos do mesmo julgamento não se acumulam.",
    "prerequisitos": ""
   },
   {
    "id": "paladino-julgamento-divino-salvacao",
    "nome": "Julgamento Divino: Salvação",
    "classe": "paladino",
    "texto": "Você pode gastar 2 PM para marcar um inimigo em alcance curto. Até fim da cena, quando você acerta um ataque corpo corpo nesse inimigo, recupera 5 pontos de vida.",
    "prerequisitos": ""
   },
   {
    "id": "paladino-julgamento-divino-vindicacao",
    "nome": "Julgamento Divino: Vindicação",
    "classe": "paladino",
    "texto": "Você pode gastar 2 PM para marcar um inimigo que tenha causado dano a você ou a seus aliados na cena. Você recebe +1 em testes de ataque e +1d8 em rolagens de dano contra o inimigo escolhido, mas sofre –5 em testes de ataque contra quaisquer outros alvos. No 5º nível, e a cada cinco níveis seguintes, você pode pagar +1 PM para aumentar o bônus de ataque em . +1 e o bônus de dano em +1d8. O efeito termina caso o alvo fique inconsciente.",
    "prerequisitos": ""
   },
   {
    "id": "paladino-julgamento-divino-zelo",
    "nome": "Julgamento Divino: Zelo",
    "classe": "paladino",
    "texto": "Você pode gastar 1 PM ” para marcar um alvo em alcance longo. Pelo restante da cena, sempre que se mover na direção desse alvo, você se move com o dobro de seu deslocamento.",
    "prerequisitos": ""
   },
   {
    "id": "paladino-orar",
    "nome": "Orar",
    "classe": "paladino",
    "texto": "Você aprende e pode lançar uma magia divina de 1º círculo a sua escolha. Seu atributo-chave para esta magia é Sabedoria. Você pode escolher este poder quantas vezes quiser. -",
    "prerequisitos": ""
   },
   {
    "id": "paladino-virtude-paladinesca-caridade",
    "nome": "Virtude Paladinesca: Caridade",
    "classe": "paladino",
    "texto": "O custo de suas habilidades de paladino que tenham um aliado como alvo é reduzido em –1 PM.",
    "prerequisitos": ""
   },
   {
    "id": "paladino-virtude-paladinesca-castidade",
    "nome": "Virtude Paladinesca: Castidade",
    "classe": "paladino",
    "texto": "Você se torna imune a efeitos de encantamento e recebe +5 em testes de Intuição para perceber blefes.",
    "prerequisitos": ""
   },
   {
    "id": "paladino-virtude-paladinesca-compaixao",
    "nome": "Virtude Paladinesca: Compaixão",
    "classe": "paladino",
    "texto": "Você pode usar Cura pelas Mãos em alcance curto e, para cada PM que gastar, cura 2d6+1 (em vez de 1d8+1).",
    "prerequisitos": ""
   },
   {
    "id": "paladino-virtude-paladinesca-humildade",
    "nome": "Virtude Paladinesca: Humildade",
    "classe": "paladino",
    "texto": "Na primeira rodada de um combate, você pode gastar uma ação completa para rezar e pedir orientação. Você recebe uma quantidade de PM temporários igual ao seu Carisma (duram até o fim da cena).",
    "prerequisitos": ""
   },
   {
    "id": "paladino-virtude-paladinesca-temperanca",
    "nome": "Virtude Paladinesca: Temperança",
    "classe": "paladino",
    "texto": "Quando ingere um alimento, item alquímico ou poção, você consome apenas metade do item. Na prática, cada item desses rende duas “doses” para você.",
    "prerequisitos": ""
   }
  ]
 }
];
