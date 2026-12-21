# Tormenta 20 para Owlbear Rodeo

Extensão com **chat de rolagens**, **ficha**, **compêndio de poderes** e **janelas de uso de poderes**
(como as do Foundry), tudo dentro do Owlbear. Não precisa de build: são arquivos estáticos.

## O que já tem

- **Chat**: rolagens em tempo real para todos os jogadores. Botões de d4 a d100, `2d6+3` ou `/r 1d20+5`.
- **Ficha** em três sub-abas, seguindo o modelo da ficha impressa:
  - **Personagem**: nome, jogador, raça, origem, classe, nível e divindade; atributos, PV/PM,
    ataques (nome, bônus, dano, crítico, tipo, alcance), Defesa, tamanho, deslocamento, distinção,
    proficiências e as 29 perícias com total, ½ nível, atributo, treino e outros.
    O botão "Calcular PV e PM máximos" usa a tabela da classe e poderes que aumentam PM.
  - **Poderes & Magias**: habilidades de raça/origem, defeitos, habilidades de classe e poderes
    (de classe, gerais, concedidos e da Tormenta), magias e aliados. Informações adicionais
    (benefícios, deveres e obrigações) estão preparadas para ligação futura com deuses.
  - **Equipamento**: itens vestidos, anotações extras, itens carregados/guardados com T$ e
    carga atual, sobrecarga, limite e bônus de carga. Cada item vestido pode ser aberto para
    anotar quantos bônus de perícia quiser (perícia + valor; para Ofício há campo de texto
    da especialidade). **Costas Largas** automatiza +1 item vestido e +5 espaços de carga.
  - Cada ataque usa **Luta ou Pontaria** (o bônus da perícia é somado sozinho) e tem botões Atacar, Dano e Dano crítico.
- **Compêndio**: 14 classes (habilidades e poderes de classe), poderes gerais
  (combate, destino, magia, concedidos e Tormenta), magias arcanas/divinas e itens.
  Busca, filtro, "Enviar ao chat" e "Adicionar à ficha".
- **Raças**: as 17 raças do livro, com ajustes de atributo e habilidades raciais. O botão
  "Aplicar ajustes fixos de atributo" soma os modificadores fixos; escolhas livres são manuais.
- **Magias**: seção separada por círculos (1º a 5º), CD calculada pelo atributo-chave da classe.
  "Lançar" usa o **custo fixo da Tabela 4-1** (1/3/6/10/15 PM) e abre a lista de aprimoramentos:
  cada `+N PM` pode ser marcado, os que começam com "aumenta" aceitam aplicações cumulativas
  (com quantidades) e **Truque** zera o custo e impede outros aprimoramentos.
  O limite de PM por magia é o **nível do personagem**; **Magia Ilimitada** soma o atributo-chave
  (ex.: arcanista 5º com Int 4 → 9 PM). Um campo "outros" na aba de magias permite incluir bônus
  de itens e habilidades que aumentam esse limite. O gasto é validado antes de descontar os PM.
- **Inventário**: itens com quantidade e espaços, limite de carga (10 + 2 por Força,
  –1 por Força negativa), aviso de sobrecarga e teto do dobro do limite.
  **Inventário Organizado** é automático: soma a Inteligência ao limite e faz itens de
  meio espaço ocuparem 1/4 de espaço.
- **Janela de poderes**: ao atacar, aparecem só os poderes que se aplicam àquele ataque (pela classe, nível,
  poderes escolhidos e perícia usada). Você marca os que vai usar, escolhe quantos PM gastar e o PM é descontado.
  - Poderes que duram a cena (Fúria, Duelo, Marca da Presa) ficam ativos na ficha e entram sozinhos nos próximos
    ataques e danos, até você encerrar.
  - Bônus de dano escolhidos no ataque (ex.: Ataque Especial no dano, Golpe Divino) ficam guardados e entram no
    próximo clique em Dano daquele ataque.
- **Testes de perícia**: ao clicar em "Rolar" na aba de perícias, abre uma janela de escolha de poderes,
  igual à de ataque. **Engenhosidade** (Inventor e/ou Kliren) soma a Inteligência ao teste por 2 PM
  (1 PM se você tiver as duas fontes) e **Audácia** (Bucaneiro, soma o Carisma) — nenhuma das duas
  aparece em testes de ataque. A coluna de atributo da perícia mostra o padrão, mas pode ser alterada,
  e há **três linhas de Ofício** com campo para escrever a especialidade (itens podem dar bônus a só um ofício).
  No **1º nível**, habilidades com custo de 2 ou mais PM só podem ser usadas **uma vez por cena**
  (o botão "Encerrar efeitos" libera os usos). Magia Ilimitada afeta apenas magias, nunca habilidades.
- **Usar** (botão em qualquer poder da ficha): gasta os PM e manda o poder para o chat.

### Poderes com automação (ver `motor.js`)

Ataque Especial e Romper Resistências (Guerreiro), Golpe Divino (Paladino), Fúria, Golpe Poderoso,
Crítico Brutal e Investida Imprudente (Bárbaro), Duelo, Investida Destruidora, Montaria Corajosa,
Torre Armada e Aríete Implacável (Cavaleiro), Touché, Esgrimista e Pistoleiro (Bucaneiro),
Marca da Presa, Arqueiro e Escaramuça (Caçador), Ataque Furtivo (Ladino), Aspecto do Verão (Druida),
Valentão (Guerreiro/Lutador), Esgrimista e Arqueiro (Guerreiro), e poderes gerais/concedidos/da Tormenta:
Ataque Poderoso, Combate Defensivo, Carga de Cavalaria, Estilo de Disparo/Duas Mãos/Uma Arma,
Ataque Preciso, Mira Apurada, Fúria Divina, Sangue de Ferro, Espada Solar, Urro Divino,
Conjurar Arma, Armas da Ambição, Visco Rubro e Empunhadura Rubra.

Além disso, `motor.js` calcula automaticamente: limite de carga e espaços (Inventário Organizado),
bônus de Defesa de poderes fixos (Esquiva, Escamas Dracônicas, Carapaça, Escudeiro,
Estilo de Uma Arma) e PM extras
de Poder Mágico, Vontade de Ferro e Bênção do Mana.

Os demais poderes aparecem na ficha e no chat pelo botão **Usar**. Para automatizar outro, copie um bloco de
`MECANICAS` em `motor.js` e ajuste: quando aparece (`disponivel`, `pericias`, `fase`), quanto custa (`custo`)
e o que faz (`aplicar`).

Aproximações a conferir: "dano +1 passo" (Touché, Campeão, Mestre em Arma) não é calculado, só avisado no chat;
o dano crítico multiplica o total rolado.

## Como colocar no ar

Hospede a pasta em um endereço público (HTTPS), na **raiz** do domínio: Vercel, Netlify ou Cloudflare Pages
(`vercel.json` e `_headers` já liberam o CORS que o Owlbear exige). Em subcaminho, troque os caminhos do
`manifest.json` por URLs completas.

No Owlbear: perfil, Extensions, Add Extension e cole `https://seu-site/manifest.json`.
Cada jogador precisa instalar. Para testar local: `python3 -m http.server 8000` e use `http://localhost:8000/manifest.json`.

## Conteúdo do livro

Projeto para uso pessoal, com o seu grupo. Os dados de classes e poderes vêm do texto de regras do livro
Tormenta20 Jogo do Ano. O arquivo `OGL.txt` guarda a licença que o próprio livro cita; pode deixar na pasta.

## Qualidade do texto extraído

Os textos foram extraídos automaticamente das páginas em duas colunas (`ferramentas/`). Foram conferidos contra
o texto bruto do livro, mas podem restar pequenas falhas (uma letra solta, um "a" ou "e" perdido). Se notar algo,
corrija em `dados/classes.js` ou `dados/poderes-gerais.js`. Pré-requisitos, nomes e níveis foram separados por regra
e merecem uma passada de olho.

## Estrutura

| Arquivo | Função |
| --- | --- |
| `manifest.json`, `icon.svg` | Registro da extensão no Owlbear |
| `index.html`, `style.css` | Interface (Chat, Ficha, Compêndio e janela de poderes) |
| `app.js` | Interface, chat (broadcast) e integração com o SDK |
| `motor.js` | Motor de poderes (quando aparecem e o que fazem) |
| `dice.js` | Rolagem de dados |
| `t20.js` | Regras básicas (atributos, perícias, cálculos) |
| `dados/classes.js`, `dados/poderes-gerais.js` | Classes e poderes gerais |
| `dados/racas.js`, `dados/itens.js`, `dados/magias.js` | Raças, equipamento/tesouros e magias |
| `ferramentas/` | Scripts que extraíram os dados do PDF |
| `OGL.txt` | Licença citada no livro (opcional) |

## Próximos passos

- Ficha ligada ao token (menu de contexto "Abrir ficha", PV e PM sobre o token).
- Origem e divindade; rolagens de magia com dano/CD; iniciativa e combate.
