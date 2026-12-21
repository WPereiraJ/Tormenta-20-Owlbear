# Tormenta 20 para Owlbear Rodeo

Extensão com **chat de rolagens**, **ficha**, **compêndio de poderes** e **janelas de uso de poderes**
(como as do Foundry), tudo dentro do Owlbear. Não precisa de build: são arquivos estáticos.

## O que já tem

- **Chat**: rolagens em tempo real para todos os jogadores. Botões de d4 a d100, `2d6+3` ou `/r 1d20+5`.
- **Ficha**: personagem, PV/PM, Defesa, atributos, 29 perícias, ataques e anotações.
  - Escolha a **classe** e o **nível**; o botão "Calcular PV e PM máximos" usa a tabela da classe.
  - Mostra as **habilidades de classe** liberadas até o nível atual.
  - Cada ataque usa **Luta ou Pontaria** (o bônus da perícia é somado sozinho) e tem botões Atacar, Dano e Dano crítico.
- **Compêndio**: 14 classes (habilidades e 290 poderes de classe) e 162 poderes gerais
  (combate, destino, magia, concedidos e Tormenta). Busca, filtro, "Enviar ao chat" e "Adicionar à ficha".
- **Janela de poderes**: ao atacar, aparecem só os poderes que se aplicam àquele ataque (pela classe, nível,
  poderes escolhidos e perícia usada). Você marca os que vai usar, escolhe quantos PM gastar e o PM é descontado.
  - Poderes que duram a cena (Fúria, Duelo, Marca da Presa) ficam ativos na ficha e entram sozinhos nos próximos
    ataques e danos, até você encerrar.
  - Bônus de dano escolhidos no ataque (ex.: Ataque Especial no dano, Golpe Divino) ficam guardados e entram no
    próximo clique em Dano daquele ataque.
- **Usar** (botão em qualquer poder da ficha): gasta os PM e manda o poder para o chat.

### Poderes com automação (ver `motor.js`)

Ataque Especial e Romper Resistências (Guerreiro), Golpe Divino (Paladino), Fúria e Golpe Poderoso (Bárbaro),
Duelo, Investida Destruidora (Cavaleiro), Touché (Bucaneiro), Marca da Presa (Caçador), Ataque Furtivo (Ladino),
Ataque Poderoso, Combate Defensivo e Carga de Cavalaria (poderes gerais).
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
| `dados/` | Classes e poderes gerais |
| `ferramentas/` | Scripts que extraíram os dados do PDF |
| `OGL.txt` | Licença citada no livro (opcional) |

## Próximos passos

- Ficha ligada ao token (menu de contexto "Abrir ficha", PV e PM sobre o token).
- Magias, raças e itens; mais poderes automatizados; iniciativa e combate.
