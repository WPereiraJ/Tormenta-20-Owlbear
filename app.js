import OBR from "https://cdn.jsdelivr.net/npm/@owlbear-rodeo/sdk@3/+esm";
import { rolar, descrever, pareceRolagem } from "./dice.js";
import {
  ATRIBUTOS, PERICIAS, ataquePadrao, bonusPericia, bonusTreino,
  defesa, fichaPadrao, meioNivel, mesclarFicha, pvPmMaximos,
} from "./t20.js";
import { CLASSES } from "./dados/classes.js";
import { PODERES_GERAIS } from "./dados/poderes-gerais.js";
import { disponiveis, ativos, resolver, expressaoDano } from "./motor.js";

const CANAL = "br.tormenta20.owlbear/chat";
const META = "br.tormenta20.owlbear/ficha-";

const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const sinalNum = (n) => (n >= 0 ? `+${n}` : `−${Math.abs(n)}`);
const exprBonus = (n) => (n >= 0 ? `+${n}` : `${n}`);
const sigla = (id) => ATRIBUTOS.find((a) => a.id === id).sigla;
const slug = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const intervalo = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

const eu = { id: "local", nome: "Aventureiro", cor: "#d1a954", sala: "local" };
let ficha = fichaPadrao();
let mensagens = [];

/* ---------- Catálogo (classes, poderes de classe e poderes gerais) ---------- */

const ROTULO_CATEGORIA = {
  combate: "Poder de combate", destino: "Poder de destino", magia: "Poder de magia",
  concedidos: "Poder concedido", tormenta: "Poder da Tormenta",
};
const CATALOGO = [];
for (const c of CLASSES) {
  for (const h of c.habilidades) {
    CATALOGO.push({ id: `${c.id}-hab-${slug(h.nome)}`, nome: h.nome, tipo: "habilidade", grupo: `classe:${c.id}`,
      origem: `${c.nome}, habilidade de classe`, texto: h.texto, prereq: "" });
  }
  for (const p of c.poderes) {
    CATALOGO.push({ id: p.id, nome: p.nome, tipo: "poder", grupo: `classe:${c.id}`,
      origem: `${c.nome}, poder de classe`, texto: p.texto, prereq: p.prerequisitos });
  }
}
for (const p of PODERES_GERAIS) {
  CATALOGO.push({ id: p.id, nome: p.nome, tipo: "poder", grupo: `geral:${p.categoria}`,
    origem: ROTULO_CATEGORIA[p.categoria] + (p.deuses ? ` (${p.deuses})` : ""), texto: p.texto, prereq: p.prerequisitos });
}
const POR_ID = new Map(CATALOGO.map((i) => [i.id, i]));
const classeAtual = () => CLASSES.find((c) => c.id === ficha.classeId);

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
    tipo: ["rolagem", "poder"].includes(m.tipo) ? m.tipo : "texto",
    rotulo: s(m.rotulo, 80),
    expr: s(m.expr, 120),
    detalhe: s(m.detalhe, 300),
    mult: num(m.mult) || 1,
    total: num(m.total),
    natural: m.natural == null ? null : num(m.natural),
    critico: !!m.critico,
    ataque: !!m.ataque,
    texto: s(m.texto, 700),
    extra: Array.isArray(m.extra) ? m.extra.slice(0, 8).map((e) => s(e, 200)) : [],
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
  } else if (m.tipo === "poder") {
    li.append(criar("div", "msg-titulo", m.rotulo));
    if (m.detalhe) li.append(criar("div", "msg-detalhe", m.detalhe));
    li.append(criar("p", "msg-texto", m.texto));
  } else {
    const linha = criar("div", "msg-rolagem");
    linha.append(criar("span", "msg-rotulo", m.rotulo || m.expr), criar("strong", "msg-total", String(m.total)));
    li.append(linha);
    li.append(criar("div", "msg-detalhe", m.mult > 1 ? `(${m.detalhe}) × ${m.mult}` : m.detalhe));
    const tag = etiqueta(m);
    if (tag) li.append(criar("span", "msg-tag", tag));
  }
  for (const e of m.extra) li.append(criar("p", "msg-extra", e));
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
  $("#log").append(criar("li", "msg aviso", texto));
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
function rolarEPublicar(expr, rotulo, { margem = null, multiplicar = 1, ataque = false, extra = [] } = {}) {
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
    extra,
  });
}

/* ---------- Abas ---------- */

function ativarAba(nome) {
  for (const b of document.querySelectorAll("[role=tab]")) {
    b.setAttribute("aria-selected", String(b.id === `aba-${nome}`));
  }
  for (const painel of ["chat", "ficha", "compendio"]) $(`#painel-${painel}`).hidden = painel !== nome;
  if (nome === "chat") {
    $("#aba-chat").classList.remove("novo");
    rolarParaFim();
  }
}

/* ---------- Janela de escolhas ---------- */

function abrirJanela({ titulo, subtitulo = "", corpo, rotulo, aoMontar, aoConfirmar }) {
  const janela = $("#janela");
  $("#janela-titulo").textContent = titulo;
  $("#janela-sub").textContent = subtitulo;
  $("#janela-corpo").innerHTML = corpo;
  $("#janela-erro").textContent = "";
  $("#janela-ok").textContent = rotulo;
  if (aoMontar) aoMontar($("#janela-corpo"));
  $("#janela-ok").onclick = () => {
    const erro = aoConfirmar($("#janela-corpo"));
    if (erro) { $("#janela-erro").textContent = erro; return; }
    janela.close();
  };
  $("#janela-cancelar").onclick = () => janela.close();
  janela.showModal();
}

function corpoOpcoes(ops, listaAtivos) {
  const linhas = ops.map((m) => {
    const c = m.custo(ficha);
    const variavel = c.max > c.min;
    const pm = variavel
      ? `<select data-pm="${m.id}" aria-label="PM para ${esc(m.nome)}">${intervalo(c.min, c.max).map((n) => `<option value="${n}">${n} PM</option>`).join("")}</select>`
      : `<span class="custo">${c.min > 0 ? `${c.min} PM` : "grátis"}</span>`;
    const modos = m.modos
      ? `<select data-modo="${m.id}" aria-label="Como dividir o bônus">${m.modos.map((o) => `<option value="${o.id}">${esc(o.rotulo)}</option>`).join("")}</select>`
      : "";
    return `
      <div class="opcao">
        <label class="opcao-nome"><input type="checkbox" data-op="${m.id}">
          <b>${esc(m.nome)}</b> <small>${esc(m.origem)}${m.sustentado ? ", dura a cena" : ""}</small></label>
        <div class="opcao-extra">${pm}${modos}</div>
        ${m.condicao ? `<p class="condicao">Só vale se: ${esc(m.condicao)}</p>` : ""}
      </div>`;
  }).join("");
  const ja = listaAtivos.length
    ? `<p class="resumo">Já ativos neste ataque: ${listaAtivos.map((e) => esc(`${e.nome} (${e.desc})`)).join("; ")}.</p>`
    : "";
  return `${ja}${linhas}<p class="total-pm" id="total-pm"></p>`;
}

function lerEscolhas(raiz, ops) {
  const escolhas = {};
  for (const m of ops) {
    if (!$(`[data-op="${m.id}"]`, raiz).checked) continue;
    const pm = $(`[data-pm="${m.id}"]`, raiz);
    const modo = $(`[data-modo="${m.id}"]`, raiz);
    escolhas[m.id] = { pm: pm ? Number(pm.value) : m.custo(ficha).min, modo: modo ? modo.value : undefined };
  }
  return escolhas;
}

function montarOpcoes(raiz, ops) {
  const atualizar = () => {
    for (const m of ops) {
      if (!m.requer) continue;
      const pai = $(`[data-op="${m.requer}"]`, raiz);
      const cb = $(`[data-op="${m.id}"]`, raiz);
      cb.disabled = !pai || !pai.checked;
      if (cb.disabled) cb.checked = false;
    }
    const total = resolver(ficha, "ataque", lerEscolhas(raiz, ops)).pm;
    $("#total-pm", raiz).textContent = `PM a gastar: ${total} de ${ficha.pm.atual}`;
  };
  raiz.onchange = atualizar;   // substitui o ouvinte anterior (a janela é reaproveitada)
  atualizar();
}

/* ---------- Ataque e dano ---------- */

const periciaDe = (id) => PERICIAS.find((p) => p.id === id);
const nomeAtaque = (a) => a.nome.trim() || "Ataque";

function bonusAtaque(a) {
  return bonusPericia(ficha, periciaDe(a.pericia)) + (Number(a.bonus) || 0);
}

function gastarPM(n) {
  ficha.pm.atual = Math.max(0, ficha.pm.atual - n);
  sincronizarCampos();
}

function guardarEfeitos(lista) {
  for (const e of lista) ficha.efeitos[e.id] = e;
}

function atacar(i) {
  const a = ficha.ataques[i];
  const ops = disponiveis(ficha, "ataque", a.pericia);
  if (!ops.length) return executarAtaque(i, resolver(ficha, "ataque", {}));
  abrirJanela({
    titulo: `Ataque: ${nomeAtaque(a)}`,
    subtitulo: `${periciaDe(a.pericia).nome}. PM atuais: ${ficha.pm.atual}`,
    corpo: corpoOpcoes(ops, ativos(ficha, a.pericia)),
    rotulo: "Rolar ataque",
    aoMontar: (raiz) => montarOpcoes(raiz, ops),
    aoConfirmar: (raiz) => {
      const r = resolver(ficha, "ataque", lerEscolhas(raiz, ops));
      if (r.pm > ficha.pm.atual) return `PM insuficientes: você tem ${ficha.pm.atual} e a escolha custa ${r.pm}.`;
      executarAtaque(i, r);
      return null;
    },
  });
}

function executarAtaque(i, r) {
  const a = ficha.ataques[i];
  const jaAtivos = ativos(ficha, a.pericia);           // efeitos que já estavam ativos
  guardarEfeitos(r.ativar);
  gastarPM(r.pm);
  const bonus = bonusAtaque(a) + r.atq + jaAtivos.reduce((s, e) => s + e.atq, 0);
  const margem = Math.max(2, (Number(a.margem) || 20) - r.margem);
  a.pendente = r.dano || r.danoDados.length || r.extraDadoArma
    ? { dano: r.dano, danoDados: r.danoDados, extraDadoArma: r.extraDadoArma } : null;
  const extra = [...jaAtivos.map((e) => `${e.nome} (ativo): ${e.desc}`), ...r.resumo];
  renderPoderes();
  renderAtaques();
  salvarFicha();
  rolarEPublicar(`1d20${exprBonus(bonus)}`, `Ataque: ${nomeAtaque(a)}`, { ataque: true, margem, extra });
}

function dano(i, critico) {
  const a = ficha.ataques[i];
  const ops = disponiveis(ficha, "dano", a.pericia);
  if (!ops.length) return executarDano(i, critico, resolver(ficha, "dano", {}));
  abrirJanela({
    titulo: `${critico ? "Dano crítico" : "Dano"}: ${nomeAtaque(a)}`,
    subtitulo: `PM atuais: ${ficha.pm.atual}`,
    corpo: corpoOpcoes(ops, []),
    rotulo: "Rolar dano",
    aoMontar: (raiz) => montarOpcoes(raiz, ops),
    aoConfirmar: (raiz) => {
      const r = resolver(ficha, "dano", lerEscolhas(raiz, ops));
      if (r.pm > ficha.pm.atual) return `PM insuficientes: você tem ${ficha.pm.atual} e a escolha custa ${r.pm}.`;
      executarDano(i, critico, r);
      return null;
    },
  });
}

function executarDano(i, critico, r) {
  const a = ficha.ataques[i];
  const jaAtivos = ativos(ficha, a.pericia);
  const pend = a.pendente || {};
  guardarEfeitos(r.ativar);
  gastarPM(r.pm);
  const soma = {
    dano: (pend.dano || 0) + r.dano + jaAtivos.reduce((s, e) => s + e.dano, 0),
    danoDados: [...(pend.danoDados || []), ...r.danoDados, ...jaAtivos.flatMap((e) => e.danoDados)],
    extraDadoArma: (pend.extraDadoArma || 0) + r.extraDadoArma,
  };
  a.pendente = null;
  const extra = [...jaAtivos.filter((e) => e.dano || e.danoDados.length).map((e) => `${e.nome} (ativo): ${e.desc}`), ...r.resumo];
  renderPoderes();
  renderAtaques();
  salvarFicha();
  rolarEPublicar(expressaoDano(a.dano, soma), `${critico ? "Dano crítico" : "Dano"}: ${nomeAtaque(a)}`, {
    multiplicar: critico ? Math.max(2, Number(a.mult) || 2) : 1,
    extra,
  });
}

/* ---------- Usar um poder qualquer ---------- */

function usarPoder(id) {
  const it = POR_ID.get(id);
  if (!it) return;
  const sugerido = Number((it.texto.match(/(?:gastar|pagar)\s+(\d+)\s*PM/i) || [])[1]) || 0;
  abrirJanela({
    titulo: `Usar: ${it.nome}`,
    subtitulo: `PM atuais: ${ficha.pm.atual}`,
    corpo: `<label class="campo">PM gastos<input type="number" id="uso-pm" min="0" value="${sugerido}"></label>
            <p class="sub">${esc(it.texto.slice(0, 260))}${it.texto.length > 260 ? "…" : ""}</p>`,
    rotulo: "Usar",
    aoConfirmar: (raiz) => {
      const pm = Math.max(0, Number($("#uso-pm", raiz).value) || 0);
      if (pm > ficha.pm.atual) return `PM insuficientes: você tem ${ficha.pm.atual}.`;
      gastarPM(pm);
      salvarFicha();
      publicar({
        ...base(), tipo: "poder", rotulo: it.nome, detalhe: pm ? `${pm} PM gastos` : "sem custo em PM",
        texto: it.texto.slice(0, 600),
      });
      ativarAba("chat");
      return null;
    },
  });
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

const obter = (obj, caminho) => caminho.split(".").reduce((o, c) => (o == null ? o : o[c]), obj);

/** Atualiza os campos da tela com os valores da ficha (menos o campo que está sendo digitado). */
function sincronizarCampos() {
  for (const el of document.querySelectorAll("#painel-ficha [data-caminho]")) {
    if (el === document.activeElement) continue;
    const v = obter(ficha, el.dataset.caminho);
    if (el.type === "checkbox") el.checked = !!v;
    else if (v !== undefined && v !== null) el.value = v;
  }
  atualizarDerivados();
}

function htmlAtaques() {
  if (!ficha.ataques.length) {
    return `<p class="vazio">Nenhum ataque ainda. Adicione sua arma ou ataque natural.</p>`;
  }
  return `<ul class="ataques">${ficha.ataques.map((a, i) => `
    <li class="ataque" data-i="${i}">
      <input type="text" class="a-nome" data-caminho="ataques.${i}.nome" value="${esc(a.nome)}" placeholder="Nome do ataque" aria-label="Nome do ataque">
      <div class="a-campos">
        <label>Perícia<select data-caminho="ataques.${i}.pericia">
          <option value="luta" ${a.pericia === "luta" ? "selected" : ""}>Luta</option>
          <option value="pontaria" ${a.pericia === "pontaria" ? "selected" : ""}>Pontaria</option></select></label>
        <label>Bônus extra<input type="number" inputmode="numeric" data-caminho="ataques.${i}.bonus" value="${esc(a.bonus)}"></label>
        <label>Margem<input type="number" inputmode="numeric" data-caminho="ataques.${i}.margem" value="${esc(a.margem)}"></label>
        <label>Mult.<input type="number" inputmode="numeric" data-caminho="ataques.${i}.mult" value="${esc(a.mult)}"></label>
      </div>
      <label class="campo">Dano (inclua o atributo, ex.: 1d8+3)<input type="text" data-caminho="ataques.${i}.dano" value="${esc(a.dano)}" placeholder="1d8+3"></label>
      <span class="a-bonus-total" data-total-ataque="${i}"></span>
      ${a.pendente ? `<p class="pendente">Bônus guardado para o próximo dano deste ataque.</p>` : ""}
      <div class="a-botoes">
        <button type="button" data-acao="atacar">Atacar</button>
        <button type="button" data-acao="dano">Dano</button>
        <button type="button" data-acao="critico">Dano crítico</button>
        <button type="button" class="perigo" data-acao="remover">Remover</button>
      </div>
    </li>`).join("")}</ul>`;
}

function renderAtaques() {
  $("#lista-ataques").innerHTML = htmlAtaques();
  atualizarDerivados();
}

/** Nível em que uma habilidade aparece na tabela da classe (ou null). */
function nivelDaHabilidade(classe, nome) {
  const chave = slug(nome);
  for (let n = 1; n <= 20; n++) if (slug(classe.tabela[n] || "").includes(chave)) return n;
  return null;
}

function renderPoderes() {
  const c = classeAtual();
  const nivel = Math.max(1, Math.min(20, Number(ficha.nivel) || 1));
  const partes = [];

  const efeitos = Object.values(ficha.efeitos);
  if (efeitos.length) {
    partes.push(`<div class="chips">${efeitos.map((e) =>
      `<span class="chip">${esc(e.nome)}: ${esc(e.desc)}<button type="button" data-encerrar="${esc(e.id)}" aria-label="Encerrar ${esc(e.nome)}">×</button></span>`).join("")}</div>
      <button type="button" data-encerrar-todos>Encerrar efeitos (fim da cena)</button>`);
  }

  if (c) {
    let escondidas = 0;
    const itens = c.habilidades.filter((h) => {
      const n = nivelDaHabilidade(c, h.nome);
      if (n && n > nivel) { escondidas++; return false; }
      return true;
    }).map((h) => {
      const n = nivelDaHabilidade(c, h.nome);
      return `<details><summary>${esc(h.nome)}${n ? `<small>nível ${n}</small>` : ""}</summary><p>${esc(h.texto)}</p></details>`;
    });
    partes.push(`<h3 class="sub">Habilidades de ${esc(c.nome)}</h3><div class="habilidades">${itens.join("")}</div>
      ${escondidas ? `<p class="sub">Mais ${escondidas} habilidade(s) em níveis maiores.</p>` : ""}`);
  } else {
    partes.push(`<p class="vazio">Escolha uma classe em Personagem para ver as habilidades.</p>`);
  }

  partes.push(`<h3 class="sub">Poderes escolhidos</h3>`);
  if (!ficha.poderes.length) {
    partes.push(`<p class="vazio">Nenhum poder ainda. Abra a aba Compêndio e use Adicionar à ficha.</p>`);
  } else {
    partes.push(`<ul class="lista-poderes">${ficha.poderes.map((id, idx) => {
      const it = POR_ID.get(id);
      if (!it) return "";
      return `<li class="poder"><details><summary>${esc(it.nome)}</summary>
        ${it.prereq ? `<p class="sub">Pré-requisito: ${esc(it.prereq)}</p>` : ""}<p>${esc(it.texto)}</p></details>
        <div class="poder-botoes"><button type="button" data-usar="${esc(id)}">Usar</button>
        <button type="button" class="perigo" data-remover="${idx}" aria-label="Remover ${esc(it.nome)}">×</button></div></li>`;
    }).join("")}</ul>`);
  }
  $("#area-poderes").innerHTML = partes.join("");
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

  const classes = CLASSES.map((c) => `<option value="${c.id}" ${c.id === f.classeId ? "selected" : ""}>${c.nome}</option>`).join("");

  $("#painel-ficha").innerHTML = `
    <section class="bloco">
      <h2>Personagem</h2>
      <div class="grade id">
        <label class="campo">Nome<input type="text" data-caminho="nome" value="${esc(f.nome)}"></label>
        <label class="campo">Raça<input type="text" data-caminho="raca" value="${esc(f.raca)}"></label>
        <label class="campo">Classe<select data-caminho="classeId"><option value="">Escolher</option>${classes}</select></label>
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
      <p class="resumo"><button type="button" id="calc-pvpm">Calcular PV e PM máximos</button><br>
        Usa a classe, o nível e a Constituição. Não inclui bônus de raça, origem ou poderes, nem o atributo-chave de conjuradores.</p>
    </section>

    <section class="bloco">
      <h2>Atributos</h2>
      <div class="atributos">${atributos}</div>
      <p class="resumo" id="resumo-nivel"></p>
    </section>

    <section class="bloco">
      <h2>Classe e poderes</h2>
      <div id="area-poderes"></div>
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
      <div id="lista-ataques"></div>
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
  renderPoderes();
  renderAtaques();
}

function atualizarDerivados() {
  if (!$("#defesa")) return;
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
  ficha.ataques.forEach((a, i) => {
    const alvo = $(`[data-total-ataque="${i}"]`);
    if (alvo) alvo.textContent = `Teste de ataque: 1d20 ${sinalNum(bonusAtaque(a))} (${periciaDe(a.pericia).nome} + bônus extra)`;
  });
}

function acaoAtaque(acao, i) {
  if (!ficha.ataques[i]) return;
  if (acao === "remover") {
    ficha.ataques.splice(i, 1);
    renderAtaques();
    salvarFicha();
  } else if (acao === "atacar") atacar(i);
  else if (acao === "dano") dano(i, false);
  else if (acao === "critico") dano(i, true);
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
    if (caminho === "classeId") {
      const c = classeAtual();
      ficha.classe = c ? c.nome : "";
    }
    if (caminho === "classeId" || caminho === "nivel") renderPoderes();
    if (caminho.startsWith("ataques.") && caminho.endsWith(".pericia")) atualizarDerivados();
    atualizarDerivados();
    salvarFicha();
  });

  painel.addEventListener("click", (e) => {
    const botao = e.target.closest("button");
    if (!botao) return;

    if (botao.dataset.pericia) {
      const p = periciaDe(botao.dataset.pericia);
      rolarEPublicar(`1d20${exprBonus(bonusPericia(ficha, p))}`, p.nome);
    } else if (botao.dataset.acao) {
      acaoAtaque(botao.dataset.acao, Number(botao.closest(".ataque").dataset.i));
    } else if (botao.id === "novo-ataque") {
      ficha.ataques.push(ataquePadrao());
      renderAtaques();
      salvarFicha();
    } else if (botao.id === "calc-pvpm") {
      const c = classeAtual();
      if (!c) { avisar("Escolha uma classe para calcular PV e PM."); ativarAba("chat"); return; }
      const { pv, pm } = pvPmMaximos(ficha, c);
      ficha.pv = { atual: pv, max: pv };
      ficha.pm = { atual: pm, max: pm };
      sincronizarCampos();
      salvarFicha();
    } else if (botao.dataset.usar) {
      usarPoder(botao.dataset.usar);
    } else if (botao.dataset.remover) {
      ficha.poderes.splice(Number(botao.dataset.remover), 1);
      renderPoderes();
      salvarFicha();
    } else if (botao.dataset.encerrar) {
      delete ficha.efeitos[botao.dataset.encerrar];
      renderPoderes();
      salvarFicha();
    } else if (botao.hasAttribute("data-encerrar-todos")) {
      ficha.efeitos = {};
      renderPoderes();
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

/* ---------- Compêndio ---------- */

const LIMITE_LISTA = 60;

function montarFiltro() {
  const grupos = [`<option value="">Tudo</option>`];
  grupos.push(`<optgroup label="Classes">${CLASSES.map((c) => `<option value="classe:${c.id}">${c.nome}</option>`).join("")}</optgroup>`);
  grupos.push(`<optgroup label="Poderes gerais">${Object.entries(ROTULO_CATEGORIA).map(([k, v]) => `<option value="geral:${k}">${v}</option>`).join("")}</optgroup>`);
  $("#filtro").innerHTML = grupos.join("");
}

function renderCompendio() {
  const termo = slug($("#busca").value);
  const filtro = $("#filtro").value;
  const achados = CATALOGO.filter((i) =>
    (!filtro || i.grupo === filtro) && (!termo || slug(i.nome).includes(termo)));
  const visiveis = achados.slice(0, LIMITE_LISTA);
  $("#lista-compendio").innerHTML = visiveis.map((i) => `
    <li class="item"><details>
      <summary>${esc(i.nome)}<small>${esc(i.origem)}</small></summary>
      ${i.prereq ? `<p class="prereq">Pré-requisito: ${esc(i.prereq)}</p>` : ""}
      <p>${esc(i.texto)}</p>
      <div class="item-botoes">
        <button type="button" data-chat="${esc(i.id)}">Enviar ao chat</button>
        ${i.tipo === "poder" ? `<button type="button" data-add="${esc(i.id)}">Adicionar à ficha</button>` : ""}
      </div></details></li>`).join("") +
    (achados.length > LIMITE_LISTA ? `<li class="mais">Mostrando ${LIMITE_LISTA} de ${achados.length}. Refine a busca.</li>` : "") +
    (!achados.length ? `<li class="mais">Nada encontrado.</li>` : "");
}

function ligarEventosCompendio() {
  montarFiltro();
  $("#busca").addEventListener("input", renderCompendio);
  $("#filtro").addEventListener("change", renderCompendio);
  $("#lista-compendio").addEventListener("click", (e) => {
    const botao = e.target.closest("button");
    if (!botao) return;
    if (botao.dataset.chat) {
      const i = POR_ID.get(botao.dataset.chat);
      publicar({
        ...base(), tipo: "poder", rotulo: i.nome, detalhe: i.origem,
        texto: (i.prereq ? `Pré-requisito: ${i.prereq}. ` : "") + i.texto.slice(0, 560),
      });
      ativarAba("chat");
    } else if (botao.dataset.add) {
      const i = POR_ID.get(botao.dataset.add);
      const repetivel = /outras vezes|várias vezes/i.test(i.texto);
      if (ficha.poderes.includes(i.id) && !repetivel) {
        botao.textContent = "Já está na ficha";
        return;
      }
      ficha.poderes.push(i.id);
      renderPoderes();
      salvarFicha();
      botao.textContent = "Adicionado";
    }
  });
  renderCompendio();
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
  ligarEventosCompendio();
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
