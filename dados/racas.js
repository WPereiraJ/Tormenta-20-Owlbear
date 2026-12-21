// Gerado a partir do texto de regras de Tormenta20 (Jogo do Ano), Conteúdo Open Game. Veja OGL.txt.
export const RACAS = [
  {
    "id": "humano",
    "nome": "Humano",
    "atributos": { "for": 0, "des": 0, "con": 0, "int": 0, "sab": 0, "car": 0 },
    "ajusteTexto": "+1 em três atributos diferentes",
    "habilidades": [
      { "nome": "+1 em Três Atributos Diferentes", "texto": "Filhos de Valkaria, Deusa da Ambição, humanos podem se destacar em qualquer caminho que escolherem." },
      { "nome": "Versátil", "texto": "Você se torna treinado em duas perícias a sua escolha (não precisam ser da sua classe). Você pode trocar uma dessas perícias por um poder geral a sua escolha." }
    ],
    "pagina": 19
  },
  {
    "id": "anao",
    "nome": "Anão",
    "atributos": { "for": 0, "des": -1, "con": 2, "int": 0, "sab": 1, "car": 0 },
    "ajusteTexto": "",
    "habilidades": [
      { "nome": "Conhecimento das Rochas", "texto": "Você recebe visão no escuro e +2 em testes de Percepção e Sobrevivência realizados no subterrâneo." },
      { "nome": "Devagar e Sempre", "texto": "Seu deslocamento é 6m (em vez de 9m). Porém, seu deslocamento não é reduzido por uso de armadura ou excesso de carga." },
      { "nome": "Duro como Pedra", "texto": "Você recebe +3 pontos de vida no 1º nível e +1 por nível seguinte." },
      { "nome": "Tradição de Heredrimm", "texto": "Você é perito nas armas tradicionais anãs, seja por ter treinado com elas, seja por usá-las como ferramentas de ofício. Para você, todos os machados, martelos, marretas e picaretas são armas simples. Você recebe +2 em ataques com essas armas." }
    ],
    "pagina": 20
  },
  {
    "id": "dahllan",
    "nome": "Dahllan",
    "atributos": { "for": 0, "des": 1, "con": 0, "int": -1, "sab": 2, "car": 0 },
    "ajusteTexto": "",
    "habilidades": [
      { "nome": "Amiga das Plantas", "texto": "Você pode lançar a magia Controlar Plantas (atributo-chave Sabedoria). Caso aprenda novamente essa magia, seu custo diminui em –1 PM." },
      { "nome": "Armadura de Allihanna", "texto": "Você pode gastar uma ação de movimento e 1 PM para transformar sua pele em casca de árvore, recebendo +2 na Defesa até o fim da cena." },
      { "nome": "Empatia Selvagem", "texto": "Você pode se comunicar com animais por meio de linguagem corporal e vocalizações. Você pode usar Adestramento para mudar atitude e persuasão com animais (veja Diplomacia, na página 118). Caso receba esta habilidade novamente, recebe +2 em Adestramento." }
    ],
    "pagina": 21
  },
  {
    "id": "elfo",
    "nome": "Elfo",
    "atributos": { "for": 0, "des": 1, "con": -1, "int": 2, "sab": 0, "car": 0 },
    "ajusteTexto": "",
    "habilidades": [
      { "nome": "Graça de Glórienn", "texto": "Seu deslocamento é 12m (em vez de 9m)." },
      { "nome": "Sangue Mágico", "texto": "Você recebe +1 ponto de mana por nível." },
      { "nome": "Sentidos Élficos", "texto": "Você recebe visão na penumbra e +2 em Misticismo e Percepção." }
    ],
    "pagina": 22
  },
  {
    "id": "goblin",
    "nome": "Goblin",
    "atributos": { "for": 0, "des": 2, "con": 0, "int": 1, "sab": 0, "car": -1 },
    "ajusteTexto": "",
    "habilidades": [
      { "nome": "Engenhoso", "texto": "Você não sofre penalidades em testes de perícia por não usar ferramentas. Se usar a ferramenta necessária, recebe +2 no teste de perícia." },
      { "nome": "Espelunqueiro", "texto": "Você recebe visão no escuro e deslocamento de escalada igual ao seu deslocamento terrestre." },
      { "nome": "Peste Esguia", "texto": "Seu tamanho é Pequeno (veja a página 106), mas seu deslocamento se mantém 9m." },
      { "nome": "Rato das Ruas", "texto": "Você recebe +2 em Fortitude e sua recuperação de PV e PM nunca é inferior ao seu nível." }
    ],
    "pagina": 23
  },
  {
    "id": "lefou",
    "nome": "Lefou",
    "atributos": { "for": 0, "des": 0, "con": 0, "int": 0, "sab": 0, "car": -1 },
    "ajusteTexto": "+1 em três atributos diferentes (exceto Carisma)",
    "habilidades": [
      { "nome": "Cria da Tormenta", "texto": "Você é uma criatura do tipo monstro e recebe +5 em testes de resistência contra efeitos causados por lefeu e pela Tormenta." },
      { "nome": "Deformidade", "texto": "Todo lefou possui defeitos físicos que, embora desagradáveis, conferem certas vantagens. Você recebe +2 em duas perícias a sua escolha. Cada um desses bônus conta como um poder da Tormenta (exceto para perda de Crisma). Você pode trocar um desses bônus por um poder da Tormenta a sua escolha (ele também não conta para perda de Carisma)." }
    ],
    "pagina": 24
  },
  {
    "id": "minotauro",
    "nome": "Minotauro",
    "atributos": { "for": 2, "des": 0, "con": 1, "int": 0, "sab": -1, "car": 0 },
    "ajusteTexto": "",
    "habilidades": [
      { "nome": "Chifres", "texto": "Você possui uma arma natural de chifres (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com os chifres." },
      { "nome": "Couro Rígido", "texto": "Sua pele é dura como a de um touro. Você recebe +1 na Defesa." },
      { "nome": "Faro", "texto": "Você tem olfato apurado. Contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha." },
      { "nome": "Medo de Altura", "texto": "Se estiver adjacente a uma queda de 3m ou mais de altura (como um buraco ou penhasco), você fica abalado." }
    ],
    "pagina": 25
  },
  {
    "id": "qareen",
    "nome": "Qareen",
    "atributos": { "for": 0, "des": 0, "con": 0, "int": 1, "sab": -1, "car": 2 },
    "ajusteTexto": "",
    "habilidades": [
      { "nome": "Desejos", "texto": "Se lançar uma magia que alguém tenha pedido desde seu último turno, o custo da magia diminui em –1 PM. Fazer um desejo ao qareen é uma ação livre." },
      { "nome": "Resistência Elemental", "texto": "Conforme sua ascendência, você recebe redução 10 a um tipo de dano. Escolha uma: frio (qareen da água), eletricidade (do ar), fogo (do fogo), ácido (da terra), luz (da luz) ou trevas (qareen das trevas)." },
      { "nome": "Tatuagem Mística", "texto": "Você pode lançar uma magia de 1º círculo a sua escolha (atributo-chave Carisma). Caso aprenda novamente essa magia, seu custo diminui em –1 PM." }
    ],
    "pagina": 26
  },
  {
    "id": "golem",
    "nome": "Golem",
    "atributos": { "for": 2, "des": 0, "con": 1, "int": 0, "sab": 0, "car": -1 },
    "ajusteTexto": "",
    "habilidades": [
      { "nome": "Chassi", "texto": "Seu corpo artificial é resistente, mas rígido. Seu deslocamento é 6m, mas não é reduzido por uso de armadura ou excesso de carga. Você recebe +2 na Defesa, mas possui penalidade de armadura –2. Você leva um dia para vestir ou remover uma armadura (pois precisa acoplar as peças dela a seu chassi). Por ser acoplada, sua armadura não conta no limite de itens que você pode usar (mas você continua só podendo usar uma armadura)." },
      { "nome": "Criatura Artificial", "texto": "Você é uma criatura do tipo construto. Recebe visão no escuro e imunidade a efeitos de cansaço, metabólicos e de veneno. Além disso, não precisa respirar, alimentar-se ou dormir, mas não se beneficia de cura mundana e de itens da categoria alimentação. Você precisa ficar inerte por oito horas por dia para recarregar sua fonte de energia. Se fizer isso, recupera PV e PM por descanso em condições normais (golens não são afetados por condições boas ou ruins de descanso). Por fim, a perícia Cura não funciona em você, mas Ofício (artesão) pode ser usada no lugar dela." },
      { "nome": "Propósito de Criação", "texto": "Você foi construído “pronto” para um propósito específico e não teve uma infância. Você não tem direito a escolher uma origem, mas recebe um poder geral a sua escolha." },
      { "nome": "Fonte Elemental", "texto": "Você possui um espírito elemental preso em seu corpo. Escolha entre água (frio), ar (eletricidade), fogo (fogo) e terra (ácido). Você é imune a dano desse tipo. Se fosse sofrer dano mágico desse tipo, em vez disso cura PV em quantidade igual à metade do dano. Por exemplo, se um golem com espírito elemental do fogo é atingido por uma Bola de Fogo que causa 30 pontos de dano, em vez de sofrer esse dano, ele recupera 15 PV." }
    ],
    "pagina": 27
  },
  {
    "id": "hynne",
    "nome": "Hynne",
    "atributos": { "for": -1, "des": 2, "con": 0, "int": 0, "sab": 0, "car": 1 },
    "ajusteTexto": "",
    "habilidades": [
      { "nome": "Arremessador", "texto": "Quando faz um ataque à distância com uma funda ou uma arma de arremesso, seu dano aumenta em um passo." },
      { "nome": "Pequeno e Rechonchudo", "texto": "Seu tamanho é Pequeno (veja a página 106) e seu deslocamento é 6m. Você recebe +2 em Enganação e pode usar Destreza como atributo-chave de Atletismo (em vez de Força)." },
      { "nome": "Sorte Salvadora", "texto": "Quando faz um teste de resistência, você pode gastar 1 PM para rolar este teste novamente." }
    ],
    "pagina": 27
  },
  {
    "id": "kliren",
    "nome": "Kliren",
    "atributos": { "for": -1, "des": 0, "con": 0, "int": 2, "sab": 0, "car": 1 },
    "ajusteTexto": "",
    "habilidades": [
      { "nome": "Híbrido", "texto": "Sua natureza multifacetada fez com que você aprendesse conhecimentos variados. Você se torna treinado em uma perícia a sua escolha (não precisa ser da sua classe)." },
      { "nome": "Engenhosidade", "texto": "Quando faz um teste de perícia, você pode gastar 2 PM para somar sua Inteligência no teste. Você não pode usar esta habilidade em testes de ataque. Caso receba esta habilidade novamente, seu custo é reduzido em –1 PM." },
      { "nome": "Ossos Frágeis", "texto": "Você sofre 1 ponto de dano adicional por dado de dano de impacto. Por exemplo, se for atingido por uma clava (dano 1d6), sofre 1d6+1 pontos de dano. Se cair de 3m de altura (dano 2d6), sofre 2d6+2 pontos de dano." },
      { "nome": "Vanguardista", "texto": "Você recebe proficiência em armas de fogo e +2 em Ofício (um qualquer, a sua escolha)." }
    ],
    "pagina": 28
  },
  {
    "id": "medusa",
    "nome": "Medusa",
    "atributos": { "for": 0, "des": 2, "con": 0, "int": 0, "sab": 0, "car": 1 },
    "ajusteTexto": "",
    "habilidades": [
      { "nome": "Cria de Megalokk", "texto": "Você é uma criatura do tipo monstro e recebe visão no escuro." },
      { "nome": "Natureza Venenosa", "texto": "Você recebe resistência a veneno +5 e pode gastar uma ação de movimento e 1 PM para envenenar uma arma que esteja usando. A arma causa perda de 1d12 pontos de vida. O veneno dura até você acertar um ataque ou até o fim da cena (o que acontecer primeiro). Veneno." },
      { "nome": "Olhar Atordoante", "texto": "Você pode gastar uma ação de movimento e 1 PM para forçar uma criatura em alcance curto a fazer um teste de Fortitude (CD Car). Se a criatura falhar, fica atordoada por uma rodada (apenas uma vez por cena)." }
    ],
    "pagina": 28
  },
  {
    "id": "osteon",
    "nome": "Osteon",
    "atributos": { "for": 0, "des": 0, "con": -1, "int": 0, "sab": 0, "car": 0 },
    "ajusteTexto": "+1 em três atributos diferentes (exceto Constituição)",
    "habilidades": [
      { "nome": "Armadura Óssea", "texto": "Você recebe redução de corte, frio e perfuração 5." },
      { "nome": "Memória Póstuma", "texto": "Você se torna treinado em uma perícia (não precisa ser da sua classe) ou recebe um poder geral a sua escolha. Como alternativa, você pode ser um osteon de outra raça humanoide que não humano. Neste caso, você ganha uma habilidade dessa raça a sua escolha. Se a raça era de tamanho diferente de Médio, você também possui sua categoria de tamanho." },
      { "nome": "Natureza Esquelética", "texto": "Você é uma criatura do tipo morto-vivo. Recebe visão no escuro e imunidade a efeitos de cansaço, metabólicos, de trevas e de veneno. Além disso, não precisa respirar, alimentar-se ou dormir. Por fim, efeitos mágicos de cura de luz causam dano a você e você não se beneficia de itens da categoria alimentação, mas dano de trevas recupera seus PV." },
      { "nome": "Preço da Não Vida", "texto": "Você precisa passar oito horas sob a luz de estrelas ou no subterrâneo. Se fizer isso, recupera PV e PM por descanso em condições normais (osteon não são afetados por condições boas ou ruins de descanso). Caso contrário, sofre os efeitos de fome." }
    ],
    "pagina": 29
  },
  {
    "id": "sereia-tritao",
    "nome": "Sereia/Tritão",
    "atributos": { "for": 0, "des": 0, "con": 0, "int": 0, "sab": 0, "car": 0 },
    "ajusteTexto": "+1 em três atributos diferentes",
    "habilidades": [
      { "nome": "Canção dos Mares", "texto": "Você pode lançar duas das magias a seguir: Amedrontar, Comando, Despedaçar, Enfeitiçar, Hipnotismo ou Sono (atributo-chave Carisma). Caso aprenda novamente uma dessas magias, seu custo diminui em –1 PM." },
      { "nome": "Mestre do Tridente", "texto": "Para você, o tridente é uma arma simples. Além disso, você recebe +2 em rolagens de dano com azagaias, lanças e tridentes." },
      { "nome": "Transformação Anfíbia", "texto": "Você pode respirar debaixo d’água e possui uma cauda que fornece deslocamento de natação 12m. Quando fora d’água, sua cauda desaparece e dá lugar a pernas (deslocamento 9m). Se permanecer mais de um dia sem contato com água, você não recupera PM com descanso até voltar para a água (ou, pelo menos, tomar um bom banho!)." }
    ],
    "pagina": 29
  },
  {
    "id": "silfide",
    "nome": "Sílfide",
    "atributos": { "for": -2, "des": 1, "con": 0, "int": 0, "sab": 0, "car": 2 },
    "ajusteTexto": "",
    "habilidades": [
      { "nome": "Asas de Borboleta", "texto": "Seu tamanho é Minúsculo. Você pode pairar a 1,5m do chão com deslocamento 9m. Isso permite que você ignore terreno difícil e o torna imune a dano por queda (a menos que esteja inconsciente). Você pode gastar 1 PM por rodada para voar com deslocamento de 12m." },
      { "nome": "Espírito da Natureza", "texto": "Você é uma criatura do tipo espírito, recebe visão na penumbra e pode falar com animais livremente." },
      { "nome": "Magia das Fadas", "texto": "Você pode lançar duas das magias a seguir (atributo-chave Carisma): Criar Ilusão, Enfeitiçar, Luz (como uma magia arcana) e Sono. Caso aprenda novamente uma dessas magias, seu custo diminui em –1 PM." }
    ],
    "pagina": 30
  },
  {
    "id": "suraggel",
    "nome": "Suraggel",
    "atributos": { "for": 0, "des": 0, "con": 0, "int": 0, "sab": 0, "car": 0 },
    "ajusteTexto": "Sabedoria +2, Carisma +1 (Aggelus) ou Destreza +2, Inteligência +1 (Sulfure)",
    "habilidades": [
      { "nome": "Herança Divina", "texto": "Você é uma criatura do tipo espírito e recebe visão no escuro." },
      { "nome": "Luz Sagrada (Aggelus)", "texto": "Você recebe +2 em Diplomacia e Intuição. Além disso, pode lançar Luz (como uma magia divina; atributo-chave Carisma). Caso aprenda novamente essa magia, seu custo diminui em –1 PM." },
      { "nome": "Sombras Profanas (Sulfure)", "texto": "Você recebe +2 em Enganação e Furtividade. Além disso, pode lançar Escuridão (como uma magia divina; atributo-chave Inteligência). Caso aprenda novamente essa magia, seu custo diminui em –1 PM." }
    ],
    "pagina": 30
  },
  {
    "id": "trog",
    "nome": "Trog",
    "atributos": { "for": 1, "des": 0, "con": 2, "int": -1, "sab": 0, "car": 0 },
    "ajusteTexto": "",
    "habilidades": [
      { "nome": "Mau Cheiro", "texto": "Você pode gastar uma ação padrão e 2 PM para expelir um gás fétido. Todas as criaturas (exceto trogs) em alcance curto devem passar em um teste de Fortitude contra veneno (CD Con) ou ficarão enjoadas durante 1d6 rodadas. Uma criatura que passe no teste de resistência fica imune a esta habilidade por um dia." },
      { "nome": "Mordida", "texto": "Você possui uma arma natural de mordida (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida." },
      { "nome": "Reptiliano", "texto": "Você é uma criatura do tipo monstro e recebe visão no escuro, +1 na Defesa e, se estiver sem armadura ou roupas pesadas, +5 em Furtividade." },
      { "nome": "Sangue Frio", "texto": "Você sofre 1 ponto de dano adicional por dado de dano de frio." }
    ],
    "pagina": 31
  }
];
