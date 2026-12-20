# Tormenta 20 para Owlbear Rodeo

Extensão com **chat de rolagens** e **ficha de Tormenta 20**, sem sair do Owlbear.
Não precisa de build: são arquivos estáticos (HTML, CSS e JS).

## O que já tem

- **Chat**: todos os jogadores veem as rolagens em tempo real, com o nome e a cor de cada um.
  - Botões de d4 a d100.
  - Digite `2d6+3` (ou `/r 1d20+5`) para rolar. Qualquer outro texto vira mensagem normal.
- **Ficha**: nome, raça, classe, nível, PV, PM, Defesa, 6 atributos, 29 perícias, ataques e anotações.
  - Teste de perícia = 1d20 + meio nível + atributo + treino (+2, +4 ou +6) + outros.
  - Clique no bônus de uma perícia para rolar direto no chat.
  - Ataques: **Atacar** (1d20 + bônus, com aviso de crítico pela margem), **Dano** e **Dano crítico** (multiplica o total pelo multiplicador).
  - A ficha é salva no navegador e também na sala (quando o Owlbear permite). Há backup por texto (Exportar/Importar).

## Como colocar no ar

A extensão precisa estar hospedada em um endereço público (HTTPS).
O jeito mais simples é Vercel, Netlify ou Cloudflare Pages: arraste esta pasta ou conecte um repositório do GitHub.
Os arquivos `vercel.json` e `_headers` já liberam o acesso do Owlbear (CORS).

Hospede na **raiz** do domínio. Se for usar um subcaminho (ex.: `usuario.github.io/projeto/`),
troque os caminhos do `manifest.json` (`/icon.svg`, `/index.html`) pelas URLs completas.

## Como instalar no Owlbear

1. No Owlbear Rodeo, abra o perfil e vá em **Extensions**.
2. Clique em **Add Extension** e cole a URL do manifest, por exemplo `https://seu-site.vercel.app/manifest.json`.
3. Entre na sala: o ícone do d20 aparece na barra de ações. Cada jogador precisa instalar a extensão.

Para testar localmente: `python3 -m http.server 8000` nesta pasta e use `http://localhost:8000/manifest.json`.

## Estrutura

| Arquivo | Função |
| --- | --- |
| `manifest.json` | Registro da extensão no Owlbear |
| `index.html`, `style.css` | Interface (abas Chat e Ficha) |
| `app.js` | Chat (broadcast), ficha e integração com o SDK |
| `dice.js` | Rolagem de dados e leitura de expressões |
| `t20.js` | Regras e dados de Tormenta 20 (atributos, perícias, cálculos) |

## Próximos passos

- `t20.js` é o lugar para poderes, classes e magias (um arquivo de dados por categoria + busca no app).
- Sobre o conteúdo do livro: textos e tabelas são da Jambô Editora, então confira a política de licença
  antes de publicar a extensão com esse conteúdo.
