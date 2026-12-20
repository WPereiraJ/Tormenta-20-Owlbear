import OBR from "https://cdn.jsdelivr.net/npm/@owlbear-rodeo/sdk@3/+esm";
import { rolar, descrever, pareceRolagem } from "./dice.js";
import {
  ATRIBUTOS, PERICIAS, ataquePadrao, bonusPericia, bonusTreino,
  defesa, fichaPadrao, meioNivel, mesclarFicha,
} from "./t20.js";

const CANAL = "br.tormenta20.owlbear/chat";
const META = "br.tormenta20.owlbear/ficha-";

const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const sinalNum = (n) => (n >= 0 ? `+${n}` : `−${Math.abs(n)}`);
const exprBonus = (n) => (n >= 0 ? `+${n}` : `${n}`);
const sigla = (id) => ATRIBUTOS.find((a) => a.id === id).sigla;

const eu = { id: "local", nome: "Aventureiro", cor: "#d1a954", sala: "local" };
let ficha = fichaPadrao();
let mensagens = [];

/* ---------- Armazenamento ---------- */

const guardar = (chave, valor) => { try { localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* sem acesso */ } };
const ler = (chave) => { try { return JSON.parse(localStorage.getItem(chave)); } catch { return null; } };
const chaveChat = () => `t20:chat:${eu.sala}`;
const chaveFicha = () => `t20:ficha:${eu.sala}:${eu.id}`;

let temporizador;
function salvarFicha() {
  clearTimeout(temporizador);
  temporizador = setTimeout(() => {
    guardar(chaveFicha(), ficha);
    // Cópia na sala (se o Owlbear permitir), para recuperar a ficha em outro navegador.
    if (OBR.isAvailable) OBR.room.setMetadata({ [META + eu.id]: ficha }).catch(() => {});
  }, 600);
}

async function carregarFicha() {
  let salva = ler(chaveFicha());
  if (!salva && OBR.isAvailable) {
    try { salva = (await OBR.room.getMetadata())[META + eu.id]; } catch { /* ignora */ }
  }
  ficha = mesclarFicha(salva);
}

/* ---------- Chat ---------- */

function sanitizar(m) {
  if (!m || typeof m !== "object") return null;
  const s = (v, n) => String(v ?? "").slice(0, n);
  const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
  const id = s(m.id, 64);
  if (!id) return null;
  return {
    id,
    jogadorId: s(m.jogadorId, 64),
    nome: s(m.nome, 40) || "?",
    cor: /^#[0-9a-f]{3,8}$/i.test(m.cor) ? m.cor : "#d1a954",
    ts: num(m.ts) || Date.now(),
    tipo: m.tipo === "rolagem" ? "rolagem" : "texto",
    rotulo: s(m.rotulo, 60),
    expr: s(m.expr, 80),
    detalhe: s(m.detalhe, 300),
    mult: num(m.mult) || 1,
    total: num(m.total),
    natural: m.natural == null ? null : num(m.natural),
    critico: !!m.critico,
    ataque: !!m.ataque,
    texto: s(m.texto, 500),
  };
}

function etiqueta(m) {
  if (m.critico) return "Crítico!";
  if (m.natural === 1) return "1 natural";
  if (m.natural === 20 && !m.ataque) return "20 natural";
  return "";
}

function criar(tag, classe, texto) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

function renderMensagem(m) {
  const li = criar("li", `msg ${m.tipo}${m.critico ? " critico" : ""}`);
  li.style.setProperty("--cor", m.cor);

  const cab = criar("div", "msg-cab");
  const hora = criar("time", "", new Date(m.ts).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }));
  cab.append(criar("span", "msg-nome", m.nome), hora);
  li.append(cab);

  if (m.tipo === "texto") {
    li.append(criar("p", "msg-texto", m.texto));
  } else {
    const linha = criar("div", "msg-rolagem");
    linha.append(criar("span", "msg-rotulo", m.rotulo || m.expr), criar("strong", "msg-total", String(m.total)));
    li.append(linha);
    li.append(criar("div", "msg-detalhe", m.mult > 1 ? `(${m.detalhe}) × ${m.mult}` : m.detalhe));
    const tag = etiqueta(m);
    if (tag) li.append(criar("span", "msg-tag", tag));
  }
  $("#log").append(li);
  rolarParaFim();
}

function rolarParaFim() {
  const log = $("#log");
  log.scrollTop = log.scrollHeight;
}

function adicionarMensagem(bruta) {
  const m = sanitizar(bruta);
  if (!m || mensagens.some((x) => x.id === m.id)) return;
  mensagens = [...mensagens, m].slice(-100);
  guardar(chaveChat(), mensagens);
  renderMensagem(m);
  if ($("#painel-chat").hidden) $("#aba-chat").classList.add("novo");
}

function publicar(m) {
  adicionarMensagem(m);
  if (OBR.isAvailable) OBR.broadcast.sendMessage(CANAL, m).catch(() => {});
}

function avisar(texto) {
  const li = criar("li", "msg aviso", texto);
  $("#log").append(li);
  rolarParaFim();
}

const base = () => ({
  id: crypto.randomUUID(),
  jogadorId: eu.id,
  nome: ficha.nome.trim() || eu.nome,
  cor: eu.cor,
  ts: Date.now(),
});

/** Rola, monta a mensagem e envia para todos. */
function rolarEPublicar(expr, rotulo, { margem = null, multiplicar = 1, ataque = false } = {}) {
  let r;
  try {
    r = rolar(expr);
  } catch (erro) {
    ativarAba("chat");
    avisar(erro.message);
    return;
  }
  ativarAba("chat");
  publicar({
    ...base(),
    tipo: "rolagem",
    rotulo: rotulo || r.expr,
    expr: r.expr,
    detalhe: descrever(r.termos),
    mult: multiplicar,
    total: r.total * multiplicar,
    natural: r.natural,
    ataque,
    critico: ataque && margem !== null && r.natural !== null && r.natural >= margem,
  });
}

/* ---------- Abas ---------- */

function ativarAba(nome) {
  for (const b of document.querySelectorAll("[role=tab]")) {
    b.setAttribute("aria-selected", String(b.id === `aba-${nome}`));
  }
  $("#painel-chat").hidden = nome !== "chat";
  $("#painel-ficha").hidden = nome !== "ficha";
  if (nome === "chat") {
    $("#aba-chat").classList.remove("novo");
    rolarParaFim();
  }
}

/* ---------- Ficha ---------- */

function definir(obj, caminho, valor) {
  const chaves = caminho.split(".");
  const ultima = chaves.pop();
  let atual = obj;
  for (const c of chaves) {
    if (typeof atual[c] !== "object" || atual[c] === null) atual[c] = {};
    atual = atual[c];
  }
  atual[ultima] = valor;
}

function htmlAtaques() {
  if (!ficha.ataques.length) {
    return `<p class="vazio">Nenhum ataque ainda. Adicione sua arma ou ataque natural.</p>`;
  }
  return `<ul class="ataques">${ficha.ataques.map((a, i) => `
    <li class="ataque" data-i="${i}">
      <input type="text" class="a-nome" data-caminho="ataques.${i}.nome" value="${esc(a.nome)}" placeholder="Nome do ataque" aria-label="Nome do ataque">
      <div class="a-campos">
        <label>Ataque<input type="number" inputmode="numeric" data-caminho="ataques.${i}.bonus" value="${esc(a.bonus)}"></label>
        <label>Dano<input type="text" data-caminho="ataques.${i}.dano" value="${esc(a.dano)}" placeholder="1d8+2"></label>
        <label>Margem<input type="number" inputmode="numeric" data-caminho="ataques.${i}.margem" value="${esc(a.margem)}"></label>
        <label>Mult.<input type="number" inputmode="numeric" data-caminho="ataques.${i}.mult" value="${esc(a.mult)}"></label>
      </div>
      <div class="a-botoes">
        <button type="button" data-acao="atacar">Atacar</button>
        <button type="button" data-acao="dano">Dano</button>
        <button type="button" data-acao="critico">Dano crítico</button>
        <button type="button" class="perigo" data-acao="remover">Remover</button>
      </div>
    </li>`).join("")}</ul>`;
}

function montarFicha() {
  const f = ficha;
  const atributos = ATRIBUTOS.map((a) => `
    <label class="attr"><span>${a.sigla}</span>
      <input type="number" inputmode="numeric" data-caminho="atributos.${a.id}" value="${esc(f.atributos[a.id])}" aria-label="${a.nome}">
    </label>`).join("");

  const pericias = PERICIAS.map((p) => {
    const s = f.pericias[p.id] || {};
    return `
      <li class="pericia" data-id="${p.id}">
        <input type="checkbox" data-caminho="pericias.${p.id}.treinada" ${s.treinada ? "checked" : ""} aria-label="Treinado em ${p.nome}">
        <span class="p-nome">${p.nome}<small>${sigla(p.attr)}${p.somenteTreinada ? ", exige treino" : ""}</small></span>
        <input type="number" class="p-outros" inputmode="numeric" data-caminho="pericias.${p.id}.outros" value="${esc(s.outros || 0)}" aria-label="Outros bônus de ${p.nome}">
        <button type="button" class="p-rolar" data-pericia="${p.id}" aria-label="Rolar ${p.nome}"></button>
      </li>`;
  }).join("");

  $("#painel-ficha").innerHTML = `
    <section class="bloco">
      <h2>Personagem</h2>
      <div class="grade id">
        <label class="campo">Nome<input type="text" data-caminho="nome" value="${esc(f.nome)}"></label>
        <label class="campo">Raça<input type="text" data-caminho="raca" value="${esc(f.raca)}"></label>
        <label class="campo">Classe<input type="text" data-caminho="classe" value="${esc(f.classe)}"></label>
        <label class="campo nivel">Nível<input type="number" min="1" max="20" inputmode="numeric" data-caminho="nivel" value="${esc(f.nivel)}"></label>
      </div>
    </section>

    <section class="bloco">
      <h2>Recursos</h2>
      <div class="recursos">
        <div class="recurso">
          <b>PV</b>
          <div class="par"><input type="number" inputmode="numeric" data-caminho="pv.atual" value="${esc(f.pv.atual)}" aria-label="PV atuais">/<input type="number" inputmode="numeric" data-caminho="pv.max" value="${esc(f.pv.max)}" aria-label="PV máximos"></div>
          <div class="barra" id="barra-pv"><i></i></div>
        </div>
        <div class="recurso">
          <b>PM</b>
          <div class="par"><input type="number" inputmode="numeric" data-caminho="pm.atual" value="${esc(f.pm.atual)}" aria-label="PM atuais">/<input type="number" inputmode="numeric" data-caminho="pm.max" value="${esc(f.pm.max)}" aria-label="PM máximos"></div>
          <div class="barra" id="barra-pm"><i></i></div>
        </div>
        <div class="recurso">
          <b>Defesa</b>
          <div class="defesa-valor" id="defesa"></div>
          <label class="defesa-ajuste">Armadura e outros<input type="number" inputmode="numeric" data-caminho="defesaBonus" value="${esc(f.defesaBonus)}"></label>
        </div>
      </div>
    </section>

    <section class="bloco">
      <h2>Atributos</h2>
      <div class="atributos">${atributos}</div>
      <p class="resumo" id="resumo-nivel"></p>
    </section>

    <section class="bloco">
      <h2>Perícias</h2>
      <ul class="pericias">
        <li class="pericias-cab"><span></span><span>Perícia</span><span>Outros</span><span>Rolar</span></li>
        ${pericias}
      </ul>
    </section>

    <section class="bloco">
      <h2>Ataques</h2>
      <div id="lista-ataques">${htmlAtaques()}</div>
      <button type="button" id="novo-ataque">Adicionar ataque</button>
    </section>

    <section class="bloco">
      <h2>Anotações</h2>
      <textarea data-caminho="notas" aria-label="Anotações">${esc(f.notas)}</textarea>
    </section>

    <section class="bloco">
      <details>
        <summary>Backup da ficha</summary>
        <div class="backup-botoes">
          <button type="button" id="exportar">Exportar</button>
          <button type="button" id="importar">Importar</button>
        </div>
        <textarea id="backup" aria-label="Texto do backup" placeholder="Exporte para copiar a ficha. Cole aqui e clique em Importar para restaurar."></textarea>
      </details>
    </section>`;
  atualizarDerivados();
}

function atualizarDerivados() {
  $("#defesa").textContent = defesa(ficha);
  $("#resumo-nivel").textContent =
    `Meio nível: ${meioNivel(ficha.nivel)}. Bônus de treino: ${sinalNum(bonusTreino(ficha.nivel))}.`;

  for (const p of PERICIAS) {
    const li = $(`.pericia[data-id="${p.id}"]`);
    const treinada = !!(ficha.pericias[p.id] && ficha.pericias[p.id].treinada);
    li.classList.toggle("treinada", treinada);
    const botao = $(".p-rolar", li);
    botao.textContent = sinalNum(bonusPericia(ficha, p));
    botao.disabled = !!p.somenteTreinada && !treinada;
    botao.title = botao.disabled ? "Esta perícia exige treino" : `Rolar ${p.nome}`;
  }
  for (const k of ["pv", "pm"]) {
    const { atual, max } = ficha[k];
    const pct = max > 0 ? Math.max(0, Math.min(100, (atual / max) * 100)) : 0;
    $(`#barra-${k} i`).style.width = `${pct}%`;
  }
}

function acaoAtaque(acao, i) {
  const a = ficha.ataques[i];
  if (!a) return;
  const nome = a.nome.trim() || "Ataque";
  if (acao === "remover") {
    ficha.ataques.splice(i, 1);
    $("#lista-ataques").innerHTML = htmlAtaques();
    salvarFicha();
  } else if (acao === "atacar") {
    rolarEPublicar(`1d20${exprBonus(Number(a.bonus) || 0)}`, `Ataque: ${nome}`, {
      ataque: true,
      margem: Number(a.margem) || 20,
    });
  } else if (acao === "dano") {
    rolarEPublicar(a.dano, `Dano: ${nome}`);
  } else if (acao === "critico") {
    rolarEPublicar(a.dano, `Dano crítico: ${nome}`, { multiplicar: Math.max(2, Number(a.mult) || 2) });
  }
}

function ligarEventosFicha() {
  const painel = $("#painel-ficha");

  painel.addEventListener("input", (e) => {
    const el = e.target;
    const caminho = el.dataset.caminho;
    if (!caminho) return;
    let valor;
    if (el.type === "checkbox") valor = el.checked;
    else if (el.type === "number") valor = el.value === "" ? 0 : Number(el.value);
    else valor = el.value;
    if (caminho === "nivel") valor = Math.min(20, Math.max(1, Math.round(valor) || 1));
    definir(ficha, caminho, valor);
    atualizarDerivados();
    salvarFicha();
  });

  painel.addEventListener("click", (e) => {
    const botao = e.target.closest("button");
    if (!botao) return;

    if (botao.dataset.pericia) {
      const p = PERICIAS.find((x) => x.id === botao.dataset.pericia);
      rolarEPublicar(`1d20${exprBonus(bonusPericia(ficha, p))}`, p.nome);
    } else if (botao.dataset.acao) {
      acaoAtaque(botao.dataset.acao, Number(botao.closest(".ataque").dataset.i));
    } else if (botao.id === "novo-ataque") {
      ficha.ataques.push(ataquePadrao());
      $("#lista-ataques").innerHTML = htmlAtaques();
      salvarFicha();
    } else if (botao.id === "exportar") {
      $("#backup").value = JSON.stringify(ficha, null, 2);
    } else if (botao.id === "importar") {
      try {
        ficha = mesclarFicha(JSON.parse($("#backup").value));
        montarFicha();
        salvarFicha();
      } catch {
        $("#backup").value = "Não foi possível ler este texto. Cole o backup completo exportado antes.";
      }
    }
  });
}

/* ---------- Início ---------- */

function ligarEventosChat() {
  for (const b of document.querySelectorAll("[role=tab]")) {
    b.addEventListener("click", () => ativarAba(b.id.replace("aba-", "")));
  }

  for (const b of document.querySelectorAll("[data-dado]")) {
    b.addEventListener("click", () => rolarEPublicar(`1d${b.dataset.dado}`, `d${b.dataset.dado}`));
  }

  $("#form-chat").addEventListener("submit", (e) => {
    e.preventDefault();
    const campo = $("#entrada");
    const texto = campo.value.trim();
    if (!texto) return;
    campo.value = "";
    const comando = texto.match(/^\/(?:r|roll)\s+(.+)$/i);
    if (comando) rolarEPublicar(comando[1]);
    else if (pareceRolagem(texto)) rolarEPublicar(texto);
    else publicar({ ...base(), tipo: "texto", texto });
  });
}

async function iniciar() {
  await carregarFicha();
  mensagens = (ler(chaveChat()) || []).map(sanitizar).filter(Boolean);
  mensagens.forEach(renderMensagem);
  montarFicha();
  ligarEventosChat();
  ligarEventosFicha();
  ativarAba("chat");
}

if (OBR.isAvailable) {
  OBR.onReady(async () => {
    eu.id = OBR.player.id;
    eu.nome = await OBR.player.getName();
    eu.cor = await OBR.player.getColor();
    eu.sala = OBR.room.id;
    OBR.player.onChange((jogador) => {
      eu.nome = jogador.name;
      eu.cor = jogador.color;
    });
    OBR.broadcast.onMessage(CANAL, (evento) => adicionarMensagem(evento.data));
    iniciar();
  });
} else {
  // Fora do Owlbear (para testar o visual): funciona só localmente.
  iniciar();
}
