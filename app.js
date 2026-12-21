import OBR from "https://cdn.jsdelivr.net/npm/@owlbear-rodeo/sdk@3/+esm";
import { rolar, descrever, pareceRolagem } from "./dice.js";
import {
  ATRIBUTOS, PERICIAS, ataquePadrao, attrDaPericia, bonusPericia, bonusTreino,
  defesa, fichaPadrao, meioNivel, mesclarFicha, pvPmMaximos,
} from "./t20.js";
import { CLASSES } from "./dados/classes.js";
import { PODERES_GERAIS } from "./dados/poderes-gerais.js";
import { RACAS } from "./dados/racas.js";
import { ITENS } from "./dados/itens.js";
import { MAGIAS } from "./dados/magias.js";
import {
  disponiveis, ativos, resolver, expressaoDano, CUSTO_MAGIA, cdMagia, ATRIBUTO_MAGIA,
  limitePMMagia, parseAprimoramento, limiteItensVestidos, podeUsarHabilidade,
  marcarUsosCena, encerrarUsosCena, bonusPericiaItens,
  limiteEspacos, espacoItem, situacaoCarga, bonusCarga, bonusDefesaPoderes, pmMaximoPoderes,
} from "./motor.js";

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
let subabaAtiva = "personagem";

/* ---------- Catálogo (classes, poderes de classe e poderes gerais) ---------- */

const ROTULO_CATEGORIA = {
  combate: "Poder de combate", destino: "Poder de destino", magia: "Poder de magia",
  concedidos: "Poder concedido", tormenta: "Poder da Tormenta",
};
const ROTULO_ITEM = {
  arma: "Arma", armadura: "Armadura", escudo: "Escudo", "item-geral": "Item geral",
  "item-superior": "Item superior", pocao: "Poção", pergaminho: "Pergaminho",
  acessorio: "Acessório", "item-magico": "Item mágico", artefato: "Artefato",
};
const ROTULO_MAGIA = { arcana: "Magia arcana", divina: "Magia divina", ambas: "Magia arcana e divina" };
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
for (const m of MAGIAS) {
  CATALOGO.push({ id: `magia-${m.id}`, nome: m.nome, tipo: "magia", grupo: `magia:${m.tipo}`,
    origem: `${ROTULO_MAGIA[m.tipo] || "Magia"} ${m.circulo}º círculo${m.escola ? ` • ${m.escola}` : ""}`,
    texto: m.texto || m.resumo || "", prereq: "", circulo: m.circulo,
    custo: CUSTO_MAGIA[m.circulo - 1] || 1, aprimoramentos: m.aprimoramentos || [] });
}
for (const i of ITENS) {
  CATALOGO.push({ id: `item-${i.id}`, nome: i.nome, tipo: "item", grupo: `item:${i.categoria}`,
    origem: `${ROTULO_ITEM[i.categoria] || i.categoria}${i.preco ? ` • ${i.preco}` : ""}${i.subcategoria ? ` • ${i.subcategoria}` : ""}`,
    texto: i.descricao || "", prereq: "", espaco: i.espaco, preco: i.preco, categoria: i.categoria });
}
const POR_ID = new Map(CATALOGO.map((i) => [i.id, i]));
const RACA_POR_ID = new Map(RACAS.map((r) => [r.id, r]));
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
  for (const b of document.querySelectorAll(".abas [role=tab]")) {
    b.setAttribute("aria-selected", String(b.id === `aba-${nome}`));
  }
  for (const painel of ["chat", "ficha", "compendio"]) $(`#painel-${painel}`).hidden = painel !== nome;
  if (nome === "chat") {
    $("#aba-chat").classList.remove("novo");
    rolarParaFim();
  }
}

function ativarSubaba(nome) {
  subabaAtiva = nome;
  for (const b of document.querySelectorAll(".subabas [role=tab]")) {
    b.setAttribute("aria-selected", String(b.id === `subaba-${nome}`));
  }
  for (const painel of ["personagem", "poderes", "equipamento"]) {
    $(`#sub-${painel}`).hidden = painel !== nome;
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

function montarOpcoes(raiz, ops, fase = "ataque") {
  const atualizar = () => {
    for (const m of ops) {
      if (!m.requer) continue;
      const pai = $(`[data-op="${m.requer}"]`, raiz);
      const cb = $(`[data-op="${m.id}"]`, raiz);
      cb.disabled = !pai || !pai.checked;
      if (cb.disabled) cb.checked = false;
    }
    const total = resolver(ficha, fase, lerEscolhas(raiz, ops)).pm;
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
  marcarUsosCena(ficha, r.usos);
  const bonus = bonusAtaque(a) + r.atq + jaAtivos.reduce((s, e) => s + e.atq, 0);
  const margem = Math.max(2, (Number(a.margem) || 20) - r.margem);
  a.pendente = r.dano || r.danoDados.length || r.extraDadoArma || r.mult
    ? { dano: r.dano, danoDados: r.danoDados, extraDadoArma: r.extraDadoArma, mult: r.mult } : null;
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
  marcarUsosCena(ficha, r.usos);
  const soma = {
    dano: (pend.dano || 0) + r.dano + jaAtivos.reduce((s, e) => s + e.dano, 0),
    danoDados: [...(pend.danoDados || []), ...r.danoDados, ...jaAtivos.flatMap((e) => e.danoDados)],
    extraDadoArma: (pend.extraDadoArma || 0) + r.extraDadoArma,
  };
  const multExtra = (pend.mult || 0) + r.mult + jaAtivos.reduce((s, e) => s + (e.mult || 0), 0);
  a.pendente = null;
  const extra = [...jaAtivos.filter((e) => e.dano || e.danoDados.length).map((e) => `${e.nome} (ativo): ${e.desc}`), ...r.resumo];
  renderPoderes();
  renderAtaques();
  salvarFicha();
  rolarEPublicar(expressaoDano(a.dano, soma), `${critico ? "Dano crítico" : "Dano"}: ${nomeAtaque(a)}`, {
    multiplicar: critico ? Math.max(2, (Number(a.mult) || 2) + multExtra) : 1,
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
      if (!podeUsarHabilidade(ficha, id, pm)) {
        return "No 1º nível, habilidades com 2 ou mais PM só podem ser usadas uma vez por cena.";
      }
      gastarPM(pm);
      marcarUsosCena(ficha, [{ id, pm }]);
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
  return `<div class="tabela-ataques">
    <div class="ataques-cab"><span>Nome do Ataque</span><span>Bônus no Teste de Ataque</span><span>Dano</span><span>Crítico</span><span>Tipo</span><span>Alcance</span></div>
    <ul class="ataques">${ficha.ataques.map((a, i) => `
      <li class="ataque" data-i="${i}">
        <input type="text" class="a-nome" data-caminho="ataques.${i}.nome" value="${esc(a.nome)}" placeholder="Nome do ataque" aria-label="Nome do ataque">
        <div class="a-teste">
          <span class="a-bonus-total" data-total-ataque="${i}"></span>
          <div class="a-campos">
            <label>Perícia<select data-caminho="ataques.${i}.pericia">
              <option value="luta" ${a.pericia === "luta" ? "selected" : ""}>Luta</option>
              <option value="pontaria" ${a.pericia === "pontaria" ? "selected" : ""}>Pontaria</option></select></label>
            <label>Extra<input type="number" inputmode="numeric" data-caminho="ataques.${i}.bonus" value="${esc(a.bonus)}"></label>
          </div>
        </div>
        <input type="text" class="a-dano" data-caminho="ataques.${i}.dano" value="${esc(a.dano)}" placeholder="1d8+3" aria-label="Dano">
        <div class="a-critico">
          <input type="number" inputmode="numeric" data-caminho="ataques.${i}.margem" value="${esc(a.margem)}" aria-label="Margem de ameaça">
          <span>×<input type="number" inputmode="numeric" data-caminho="ataques.${i}.mult" value="${esc(a.mult)}" aria-label="Multiplicador de crítico"></span>
        </div>
        <input type="text" class="a-tipo" data-caminho="ataques.${i}.tipo" value="${esc(a.tipo || "")}" placeholder="Cortante" aria-label="Tipo de dano">
        <input type="text" class="a-alcance" data-caminho="ataques.${i}.alcance" value="${esc(a.alcance || "")}" placeholder="Corpo a corpo" aria-label="Alcance">
        ${a.pendente ? `<p class="pendente">Bônus guardado para o próximo dano deste ataque.</p>` : ""}
        <div class="a-botoes">
          <button type="button" data-acao="atacar">Atacar</button>
          <button type="button" data-acao="dano">Dano</button>
          <button type="button" data-acao="critico">Dano crítico</button>
          <button type="button" class="perigo" data-acao="remover">Remover</button>
        </div>
      </li>`).join("")}</ul>
  </div>`;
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

  const escolhidos = ficha.poderes.map((id, idx) => ({ id, idx, it: POR_ID.get(id) })).filter((x) => x.it);
  if (!escolhidos.length) {
    partes.push(`<h3 class="sub">Poderes escolhidos</h3>
      <p class="vazio">Nenhum poder ainda. Abra a aba Compêndio e use Adicionar à ficha.</p>`);
  } else {
    const linha = ({ id, idx, it }) => `<li class="poder"><details><summary>${esc(it.nome)}</summary>
        ${it.prereq ? `<p class="sub">Pré-requisito: ${esc(it.prereq)}</p>` : ""}<p>${esc(it.texto)}</p></details>
        <div class="poder-botoes"><button type="button" data-usar="${esc(id)}">Usar</button>
        <button type="button" class="perigo" data-remover="${idx}" aria-label="Remover ${esc(it.nome)}">×</button></div></li>`;
    const grupos = [
      { titulo: "Poderes de Classe", teste: (i) => i.grupo.startsWith("classe:") },
      { titulo: "Poderes Gerais", teste: (i) => ["geral:combate", "geral:destino", "geral:magia"].includes(i.grupo) },
      { titulo: "Poderes Concedidos", teste: (i) => i.grupo === "geral:concedidos" },
      { titulo: "Poderes da Tormenta", teste: (i) => i.grupo === "geral:tormenta" },
    ];
    for (const g of grupos) {
      const itens = escolhidos.filter((x) => g.teste(x.it));
      if (itens.length) partes.push(`<h3 class="sub">${g.titulo}</h3><ul class="lista-poderes">${itens.map(linha).join("")}</ul>`);
    }
    const outros = escolhidos.filter((x) => !grupos.some((g) => g.teste(x.it)));
    if (outros.length) partes.push(`<h3 class="sub">Outros poderes</h3><ul class="lista-poderes">${outros.map(linha).join("")}</ul>`);
  }
  $("#area-poderes").innerHTML = partes.join("");
}

/* ---------- Raça, magias e inventário ---------- */

const fmtNum = (n) => String(Math.round(Number(n) * 100) / 100);

function renderRaca() {
  const r = RACA_POR_ID.get(ficha.racaId);
  if (!r) {
    $("#area-raca").innerHTML = `<p class="vazio">Escolha uma raça em Personagem. Ajustes de atributo com escolha livre devem ser feitos manualmente nos campos de atributo.</p>`;
    return;
  }
  $("#area-raca").innerHTML = `
    <h3 class="sub">${esc(r.nome)} <small>p. ${esc(r.pagina)}</small></h3>
    <p class="resumo">Atributos: ${esc(r.ajusteTexto || "sem escolha livre")}.</p>
    <div class="habilidades">${r.habilidades.map((h) =>
      `<details><summary>${esc(h.nome)}</summary><p>${esc(h.texto)}</p></details>`).join("")}</div>
    <button type="button" id="aplicar-raca">Aplicar ajustes fixos de atributo</button>`;
}

function renderMagias() {
  const attrId = ATRIBUTO_MAGIA[ficha.classeId];
  const mod = attrId ? (Number(ficha.atributos[attrId]) || 0) : 0;
  const cd = cdMagia(ficha);
  const ilimitada = ficha.poderes.includes("geral-magia-ilimitada") ? " (Magia Ilimitada)" : "";
  const cabecalho = `<div class="magias-cab">
    <span>Atributo-chave: <b>${attrId ? esc(sigla(attrId)) : "—"}</b></span>
    <span>Mod: <b>${sinalNum(mod)}</b></span>
    <span>Teste de Resistência (CD): <b>${cd !== null ? cd : "—"}</b></span>
    <span>Limite de PM: <b id="limite-pm-valor">${limitePMMagia(ficha)}</b>${ilimitada}
      <small>outros: <input type="number" class="limite-extra" data-caminho="limitePMBonus" value="${esc(ficha.limitePMBonus || 0)}" aria-label="Bônus extra de limite de PM"></small></span>
  </div>`;
  const grupos = [1, 2, 3, 4, 5].map((circulo) => ({
    circulo,
    itens: ficha.magias.map((id) => POR_ID.get(id)).filter((i) => i && i.tipo === "magia" && i.circulo === circulo),
  })).filter((g) => g.itens.length);

  if (!grupos.length) {
    $("#area-magias").innerHTML = cabecalho +
      `<p class="vazio">Nenhuma magia ainda. Abra o Compêndio, filtre por magia e use “Adicionar à ficha”.</p>`;
    return;
  }
  $("#area-magias").innerHTML = cabecalho + grupos.map((g) => `
    <details class="circulo" open>
      <summary>${g.circulo}º círculo <small>${g.itens.length} magia(s) • ${g.itens[0].custo} PM cada</small></summary>
      <ul class="lista-poderes">${g.itens.map((i) => `
        <li class="poder"><details><summary>${esc(i.nome)} <small>${i.custo} PM</small></summary>
          ${i.prereq ? `<p class="sub">Pré-requisito: ${esc(i.prereq)}</p>` : ""}
          <p>${esc(i.texto)}</p>
          ${i.aprimoramentos && i.aprimoramentos.length
            ? `<p class="sub">Aprimoramentos</p><ul class="aprimoramentos">${i.aprimoramentos.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>` : ""}
          </details>
          <div class="poder-botoes">
            <button type="button" data-lancar="${esc(i.id)}">Lançar</button>
            <button type="button" class="perigo" data-remover-magia="${esc(i.id)}" aria-label="Remover ${esc(i.nome)}">×</button>
          </div></li>`).join("")}</ul>
    </details>`).join("") + `<p class="resumo">Custo padrão: 1º 1 PM, 2º 3 PM, 3º 6 PM, 4º 10 PM, 5º 15 PM.</p>`;
}

/** Lê as escolhas de aprimoramentos: custo total e linhas para o chat. */
function lerAprimoramentos(raiz, apr, custoBase) {
  const truque = apr.findIndex((a, i) => a.truque && $(`[data-apr="${i}"]`, raiz)?.checked);
  if (truque >= 0) return { total: 0, linhas: [`Truque: ${apr[truque].descricao}`] };
  let total = custoBase;
  const linhas = [];
  apr.forEach((a, i) => {
    const cb = $(`[data-apr="${i}"]`, raiz);
    if (!cb || !cb.checked) return;
    const qtdEl = a.cumulativo ? $(`[data-qtd="${i}"]`, raiz) : null;
    const qtd = a.cumulativo ? Math.max(1, Number(qtdEl && qtdEl.value) || 1) : 1;
    total += a.custo * qtd;
    linhas.push(`${qtd > 1 ? `${qtd}× ` : ""}+${a.custo} PM: ${a.descricao}`);
  });
  return { total, linhas };
}

function atualizarAprimoramentos(raiz, apr, custoBase, limite) {
  const escolhido = lerAprimoramentos(raiz, apr, custoBase);
  const temTruque = apr.some((a, i) => a.truque && $(`[data-apr="${i}"]`, raiz)?.checked);
  for (let i = 0; i < apr.length; i++) {
    const cb = $(`[data-apr="${i}"]`, raiz);
    if (!cb) continue;
    cb.disabled = temTruque && !apr[i].truque;
    if (cb.disabled) cb.checked = false;
  }
  const aviso = escolhido.total > limite
    ? ` — acima do limite de ${limite} PM`
    : escolhido.total > ficha.pm.atual ? ` — você tem só ${ficha.pm.atual} PM` : "";
  $("#total-pm-magia", raiz).textContent = `PM a gastar: ${escolhido.total} de ${ficha.pm.atual}${aviso}`;
}

function lancarMagia(id) {
  const m = POR_ID.get(id);
  if (!m || m.tipo !== "magia") return;
  const cd = cdMagia(ficha);
  const limite = limitePMMagia(ficha);
  const apr = (m.aprimoramentos || []).map(parseAprimoramento);
  const linhas = apr.length ? apr.map((a, i) => {
    const max = a.cumulativo ? Math.max(1, Math.floor(Math.max(0, limite - m.custo) / a.custo)) : 1;
    return `<div class="opcao">
      <label class="opcao-nome"><input type="checkbox" data-apr="${i}" ${a.truque ? "data-truque" : ""}>
        <b>${a.truque ? "Truque" : `+${a.custo} PM`}</b> <small>${a.cumulativo ? "cumulativo" : ""}</small></label>
      <p class="condicao">${esc(a.descricao)}</p>
      ${a.cumulativo ? `<label class="campo">Vezes<input type="number" min="1" max="${max}" value="1" data-qtd="${i}"></label>` : ""}
    </div>`;
  }).join("") : `<p class="sub">Esta magia não tem aprimoramentos.</p>`;

  abrirJanela({
    titulo: `Lançar: ${m.nome}`,
    subtitulo: `${m.origem}${cd !== null ? ` • CD ${cd}` : ""}. PM atuais: ${ficha.pm.atual}`,
    corpo: `<p class="sub">Custo base: <b>${m.custo} PM</b> (${m.circulo}º círculo). Limite: <b>${limite} PM</b>.</p>
      ${linhas}<p class="total-pm" id="total-pm-magia"></p>
      <p class="sub">${esc(m.texto.slice(0, 260))}${m.texto.length > 260 ? "…" : ""}</p>`,
    rotulo: "Lançar magia",
    aoMontar: (raiz) => {
      atualizarAprimoramentos(raiz, apr, m.custo, limite);
      raiz.onchange = () => atualizarAprimoramentos(raiz, apr, m.custo, limite);
    },
    aoConfirmar: (raiz) => {
      const escolhido = lerAprimoramentos(raiz, apr, m.custo);
      if (escolhido.total > limite) return `Limite de PM nesta magia: ${limite}.`;
      if (escolhido.total > ficha.pm.atual) return `PM insuficientes: você tem ${ficha.pm.atual}.`;
      gastarPM(escolhido.total);
      salvarFicha();
      publicar({
        ...base(), tipo: "poder", rotulo: `${m.nome} (${m.circulo}º círculo)`,
        detalhe: `${escolhido.total} PM gastos${cd !== null ? ` • CD ${cd}` : ""}`,
        texto: [m.texto, ...escolhido.linhas].join("\n").slice(0, 700),
      });
      ativarAba("chat");
      return null;
    },
  });
}

function renderInventario() {
  const coluna = (local) => {
    const itens = ficha.inventario.map((it, idx) => ({ it, idx }))
      .filter(({ it }) => (it.local || "carregado") === local);
    return `<div class="equip-col">
      <h3>${local === "carregado" ? "Itens Carregados" : "Itens Guardados"}</h3>
      ${itens.length ? `<ul class="inventario">${itens.map(({ it, idx }) => {
        const cat = POR_ID.get(it.id);
        const nome = it.nome || (cat && cat.nome) || it.id;
        const espaco = espacoItem(ficha, it.espaco);
        const total = espaco * (Number(it.quantidade) || 1);
        return `<li class="item-inventario" data-i="${idx}">
          <input type="text" class="i-nome" data-caminho="inventario.${idx}.nome" value="${esc(nome)}" aria-label="Nome do item">
          <label>Qtd.<input type="number" min="1" inputmode="numeric" data-caminho="inventario.${idx}.quantidade" value="${esc(it.quantidade || 1)}"></label>
          <label>Slots<input type="number" min="0" step="0.25" inputmode="decimal" data-caminho="inventario.${idx}.espaco" value="${esc(it.espaco || 1)}"></label>
          <label>Local<select data-caminho="inventario.${idx}.local">
            <option value="carregado" ${(it.local || "carregado") === "carregado" ? "selected" : ""}>Carregado</option>
            <option value="guardado" ${it.local === "guardado" ? "selected" : ""}>Guardado</option></select></label>
          <span class="i-espaco">${fmtNum(espaco)} espaço(s) cada • ${fmtNum(total)} no total</span>
          <div class="i-botoes">
            <button type="button" data-usar-item="${idx}">Usar</button>
            <button type="button" class="perigo" data-remover-item="${idx}" aria-label="Remover ${esc(nome)}">×</button>
          </div></li>`;
      }).join("")}</ul>` : `<p class="vazio">Nenhum item ${local}.</p>`}
      <button type="button" data-novo-item="${local}">Adicionar item ${local}</button>
    </div>`;
  };
  $("#area-inventario").innerHTML = `<div class="equipamento">${coluna("carregado")}${coluna("guardado")}</div>
    <p class="resumo">Regra: 1 item = 1 espaço. Muito leves (meio espaço), duas mãos/armaduras leves (2),
      armaduras pesadas (5), enormes (10), 1000 moedas (1). <b>Inventário Organizado</b> soma a Int ao limite e faz
      itens de meio espaço ocuparem 1/4. Itens guardados não contam para a carga atual.</p>`;
}

function atualizarTotaisInventario() {
  for (const el of document.querySelectorAll(".item-inventario")) {
    const it = ficha.inventario[Number(el.dataset.i)];
    if (!it) continue;
    const espaco = espacoItem(ficha, it.espaco);
    const total = espaco * (Number(it.quantidade) || 1);
    const alvo = $(".i-espaco", el);
    if (alvo) alvo.textContent = `${fmtNum(espaco)} espaço(s) cada • ${fmtNum(total)} no total`;
  }
}

function usarItem(idx) {
  const it = ficha.inventario[idx];
  if (!it) return;
  const cat = POR_ID.get(it.id);
  const nome = it.nome || (cat && cat.nome) || it.id;
  const texto = it.descricao || (cat && cat.texto) || "";
  publicar({ ...base(), tipo: "poder", rotulo: nome, detalhe: "Item", texto: texto.slice(0, 600) });
  ativarAba("chat");
}

function renderPericias() {
  const meio = meioNivel(ficha.nivel);
  const treino = bonusTreino(ficha.nivel);
  $("#area-pericias").innerHTML = `
    <ul class="pericias">
      <li class="pericias-cab"><span></span><span>Perícia</span><span>Total</span><span>½ Nível</span><span>Atributo</span><span>Treino</span><span>Outros</span><span>Rolar</span></li>
      ${PERICIAS.map((p) => {
        const s = ficha.pericias[p.id] || {};
        const attrId = attrDaPericia(ficha, p);
        const attrValor = Number(ficha.atributos[attrId]) || 0;
        const treinada = !!s.treinada;
        const total = meio + attrValor + (treinada ? treino : 0) + (Number(s.outros) || 0);
        const opcoesAttr = ATRIBUTOS.map((a) =>
          `<option value="${a.id}" ${a.id === attrId ? "selected" : ""}>${a.sigla}</option>`).join("");
        return `<li class="pericia" data-id="${p.id}">
          <input type="checkbox" data-caminho="pericias.${p.id}.treinada" ${treinada ? "checked" : ""} aria-label="Treinado em ${p.nome}">
          <span class="p-nome">${p.nome}${p.id.startsWith("oficio")
            ? `: <input type="text" class="p-oficio" data-caminho="pericias.${p.id}.rotulo" value="${esc(s.rotulo || "")}" placeholder="especialidade" aria-label="Especialidade de Ofício">`
            : p.somenteTreinada ? " *" : ""}</span>
          <span class="p-col p-total">${sinalNum(total)}</span>
          <span class="p-col p-meio">+${meio}</span>
          <select class="p-attr" data-caminho="pericias.${p.id}.attr" aria-label="Atributo de ${p.nome}">${opcoesAttr}</select>
          <span class="p-col p-treino">${treinada ? `+${treino}` : "—"}</span>
          <input type="number" class="p-outros" inputmode="numeric" data-caminho="pericias.${p.id}.outros" value="${esc(s.outros || 0)}" aria-label="Outros bônus de ${p.nome}">
          <button type="button" class="p-rolar" data-pericia="${p.id}" aria-label="Rolar ${p.nome}">${sinalNum(total)}</button>
        </li>`;
      }).join("")}
    </ul>`;
}

function renderAliados() {
  if (!ficha.aliados.length) {
    $("#area-aliados").innerHTML = `<p class="vazio">Nenhum aliado anotado.</p>`;
    return;
  }
  $("#area-aliados").innerHTML = `<ul class="lista-simples">${ficha.aliados.map((a, i) => `
    <li><input type="text" data-caminho="aliados.${i}.nome" value="${esc(a.nome || "")}" placeholder="Nome do aliado">
      <input type="text" data-caminho="aliados.${i}.origem" value="${esc(a.origem || "")}" placeholder="Poder/magia e tipo">
      <button type="button" class="perigo" data-remover-aliado="${i}" aria-label="Remover aliado">×</button></li>`).join("")}</ul>`;
}

function renderVestidos() {
  const limite = limiteItensVestidos(ficha);
  const itens = ficha.itensVestidos.map((item, i) => {
    const bonus = Array.isArray(item.bonus) ? item.bonus : [];
    return `<li class="vestido">
      <details>
        <summary><input type="text" class="v-nome" data-caminho="itensVestidos.${i}.nome" value="${esc(item.nome || "")}" placeholder="Nome do item vestido" aria-label="Nome do item"></summary>
        <div class="v-bonus">
          ${bonus.length ? `<ul class="lista-bonus">${bonus.map((b, j) => {
            const ehOficio = String(b.pericia || "").startsWith("oficio");
            return `<li>
              <select data-caminho="itensVestidos.${i}.bonus.${j}.pericia" aria-label="Perícia">
                ${PERICIAS.map((p) => `<option value="${p.id}" ${b.pericia === p.id ? "selected" : ""}>${p.nome}${p.id.startsWith("oficio") ? ` (${esc((ficha.pericias[p.id] || {}).rotulo || "—")})` : ""}</option>`).join("")}
              </select>
              <input type="number" class="v-valor" data-caminho="itensVestidos.${i}.bonus.${j}.valor" value="${esc(b.valor ?? 1)}" aria-label="Bônus">
              ${ehOficio ? `<input type="text" class="v-oficio" data-caminho="itensVestidos.${i}.bonus.${j}.oficio" value="${esc(b.oficio || "")}" placeholder="Ofício específico">` : ""}
              <button type="button" class="perigo" data-remover-bonus="${i}-${j}" aria-label="Remover bônus">×</button>
            </li>`;
          }).join("")}</ul>` : `<p class="sub">Nenhum bônus de perícia anotado. Clique abaixo para adicionar.</p>`}
          <button type="button" data-novo-bonus="${i}">Adicionar bônus de perícia</button>
        </div>
      </details>
      <button type="button" class="perigo" data-remover-vestido="${i}" aria-label="Remover item vestido">×</button>
    </li>`;
  }).join("");
  $("#area-vestidos").innerHTML = `<p class="sub">Limite: ${limite} itens com benefício${ficha.poderes.includes("geral-costas-largas") ? " (Costas Largas)" : ""}. ${ficha.itensVestidos.length} anotado(s).</p>
    ${ficha.itensVestidos.length > limite ? `<p class="msg aviso">Acima do limite: só ${limite} itens fornecem benefício.</p>` : ""}
    <ul class="lista-vestidos">${itens}</ul>`;
}

function montarFicha() {
  const f = ficha;
  const atributos = ATRIBUTOS.map((a) => `
    <label class="attr"><span>${a.sigla}</span>
      <input type="number" inputmode="numeric" data-caminho="atributos.${a.id}" value="${esc(f.atributos[a.id])}" aria-label="${a.nome}">
    </label>`).join("");

  const classes = CLASSES.map((c) => `<option value="${c.id}" ${c.id === f.classeId ? "selected" : ""}>${c.nome}</option>`).join("");
  const racas = RACAS.map((r) => `<option value="${r.id}" ${r.id === f.racaId ? "selected" : ""}>${r.nome}</option>`).join("");

  $("#painel-ficha").innerHTML = `
    <nav class="subabas" role="tablist" aria-label="Partes da ficha">
      <button type="button" role="tab" id="subaba-personagem" aria-selected="${subabaAtiva === "personagem"}" aria-controls="sub-personagem">Personagem</button>
      <button type="button" role="tab" id="subaba-poderes" aria-selected="${subabaAtiva === "poderes"}" aria-controls="sub-poderes">Poderes &amp; Magias</button>
      <button type="button" role="tab" id="subaba-equipamento" aria-selected="${subabaAtiva === "equipamento"}" aria-controls="sub-equipamento">Equipamento</button>
    </nav>
    <div id="sub-personagem" class="sub-painel" ${subabaAtiva === "personagem" ? "" : "hidden"}>
      <section class="bloco">
        <h2>Personagem</h2>
        <div class="grade id">
          <label class="campo">Nome<input type="text" data-caminho="nome" value="${esc(f.nome)}"></label>
          <label class="campo">Jogador(a)<input type="text" data-caminho="jogador" value="${esc(f.jogador)}"></label>
          <label class="campo">Raça<select data-caminho="racaId"><option value="">Escolher</option>${racas}</select></label>
          <label class="campo">Origem<input type="text" data-caminho="origem" value="${esc(f.origem)}"></label>
          <label class="campo">Classe<select data-caminho="classeId"><option value="">Escolher</option>${classes}</select></label>
          <label class="campo nivel">Nível<input type="number" min="1" max="20" inputmode="numeric" data-caminho="nivel" value="${esc(f.nivel)}"></label>
          <label class="campo">Divindade<input type="text" data-caminho="divindade" value="${esc(f.divindade)}"></label>
        </div>
      </section>

      <section class="bloco">
        <h2>Atributos</h2>
        <div class="atributos">${atributos}</div>
        <p class="resumo" id="resumo-nivel"></p>
      </section>

      <section class="bloco">
        <h2>Pontos de Vida e Mana</h2>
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
        </div>
        <p class="resumo"><button type="button" id="calc-pvpm">Calcular PV e PM máximos</button><br>
          Usa a classe, o nível e a Constituição, e inclui poderes que aumentam PM. Não inclui bônus de raça, origem ou o atributo-chave de conjuradores.</p>
      </section>

      <section class="bloco">
        <h2>Ataques</h2>
        <div id="lista-ataques"></div>
        <button type="button" id="novo-ataque">Adicionar ataque</button>
      </section>

      <section class="bloco">
        <h2>Defesa e outras características</h2>
        <div class="defesa-linha">
          <div class="recurso defesa-caixa">
            <b>Defesa</b><div class="defesa-valor" id="defesa"></div>
            <label class="defesa-ajuste">Atributo (Des)<span id="defesa-attr"></span></label>
            <label class="defesa-ajuste">Outros<input type="number" inputmode="numeric" data-caminho="defesaBonus" value="${esc(f.defesaBonus)}"></label>
          </div>
          <label class="campo">Tamanho<input type="text" data-caminho="tamanho" value="${esc(f.tamanho)}"></label>
          <label class="campo">Desloc. atual<input type="number" inputmode="numeric" data-caminho="deslocamento" value="${esc(f.deslocamento)}"> m</label>
          <label class="campo">Distinção<input type="text" data-caminho="distincao" value="${esc(f.distincao)}"></label>
        </div>
        <label class="campo">Proficiências &amp; Outras Características<textarea data-caminho="proficiencias" aria-label="Proficiências e outras características">${esc(f.proficiencias)}</textarea></label>
      </section>

      <section class="bloco">
        <h2>Perícias</h2>
        <div id="area-pericias"></div>
      </section>
    </div>

    <div id="sub-poderes" class="sub-painel" ${subabaAtiva === "poderes" ? "" : "hidden"}>
      <section class="bloco">
        <h2>Habilidades de Raça e Origem</h2>
        <div id="area-raca"></div>
        <p class="sub">Poderes de origem: serão adicionados em breve.</p>
      </section>
      <section class="bloco">
        <h2>Defeitos</h2>
        <textarea data-caminho="defeitosTexto" aria-label="Defeitos" placeholder="Um defeito por linha">${esc(f.defeitosTexto)}</textarea>
      </section>
      <section class="bloco">
        <h2>Habilidades de Classe e Poderes</h2>
        <div id="area-poderes"></div>
      </section>
      <section class="bloco">
        <h2>Magias</h2>
        <div id="area-magias"></div>
      </section>
      <section class="bloco">
        <h2>Aliados</h2>
        <div id="area-aliados"></div>
        <button type="button" id="novo-aliado">Adicionar aliado</button>
      </section>
      <section class="bloco">
        <h2>Informações Adicionais</h2>
        <label class="campo">Benefícios<textarea data-caminho="beneficiosTexto" aria-label="Benefícios">${esc(f.beneficiosTexto)}</textarea></label>
        <label class="campo">Deveres<textarea data-caminho="deveresTexto" aria-label="Deveres">${esc(f.deveresTexto)}</textarea></label>
        <label class="campo">Obrigações &amp; Restrições da divindade<textarea data-caminho="obrigacoesTexto" aria-label="Obrigações e restrições">${esc(f.obrigacoesTexto)}</textarea></label>
        <p class="sub">A ligação com deuses e origens será feita em atualização futura.</p>
      </section>
    </div>

    <div id="sub-equipamento" class="sub-painel" ${subabaAtiva === "equipamento" ? "" : "hidden"}>
      <section class="bloco">
        <h2>Itens Vestidos</h2>
        <div id="area-vestidos"></div>
        <button type="button" id="novo-vestido">Adicionar item vestido</button>
      </section>
      <section class="bloco">
        <h2>Anotações Extras</h2>
        <textarea data-caminho="notas" aria-label="Anotações extras">${esc(f.notas)}</textarea>
      </section>
      <section class="bloco">
        <h2>Equipamento</h2>
        <div class="equipamento-total"><label class="campo">T$<input type="number" inputmode="numeric" data-caminho="dinheiro" value="${esc(f.dinheiro)}"></label></div>
        <div id="area-inventario"></div>
        <div class="carga">
          <div><b>Carga atual</b> <span id="carga-atual"></span></div>
          <div><b>Sobrecarga</b> <span id="carga-sobrecarga"></span></div>
          <div><b>Limite de carga</b> <span id="carga-limite"></span></div>
          <div><b>Bônus de carga</b> <span id="carga-bonus"></span></div>
          <div class="barra" id="barra-carga"><i></i></div>
          <p class="resumo" id="carga-resumo"></p>
        </div>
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
      </section>
    </div>`;
  renderPericias();
  renderPoderes();
  renderRaca();
  renderMagias();
  renderAliados();
  renderVestidos();
  renderInventario();
  renderAtaques();
  atualizarDerivados();
}

function atualizarDerivados() {
  if (!$("#defesa")) return;
  const defDes = Number(ficha.atributos.des) || 0;
  $("#defesa").textContent = defesa(ficha) + bonusDefesaPoderes(ficha);
  $("#defesa-attr").textContent = sinalNum(defDes);
  $("#resumo-nivel").textContent =
    `Meio nível: ${meioNivel(ficha.nivel)}. Bônus de treino: ${sinalNum(bonusTreino(ficha.nivel))}.`;

  const meio = meioNivel(ficha.nivel);
  const treino = bonusTreino(ficha.nivel);
  for (const p of PERICIAS) {
    const li = $(`.pericia[data-id="${p.id}"]`);
    if (!li) continue;
    const s = ficha.pericias[p.id] || {};
    const treinada = !!s.treinada;
    const attrId = attrDaPericia(ficha, p);
    const attrValor = Number(ficha.atributos[attrId]) || 0;
    const total = meio + attrValor + (treinada ? treino : 0) + (Number(s.outros) || 0);
    li.classList.toggle("treinada", treinada);
    const totalEl = $(".p-total", li);
    const meioEl = $(".p-meio", li);
    const attrEl = $(".p-attr", li);
    const treinoEl = $(".p-treino", li);
    if (totalEl) totalEl.textContent = sinalNum(total);
    if (meioEl) meioEl.textContent = `+${meio}`;
    if (attrEl) attrEl.title = `${sigla(attrId)} ${sinalNum(attrValor)}`;
    if (treinoEl) treinoEl.textContent = treinada ? `+${treino}` : "—";
    const botao = $(".p-rolar", li);
    botao.textContent = sinalNum(total);
    botao.disabled = !!p.somenteTreinada && !treinada;
    botao.title = botao.disabled ? "Esta perícia exige treino" : `Rolar ${p.nome}`;
  }
  for (const k of ["pv", "pm"]) {
    const { atual, max } = ficha[k];
    const pct = max > 0 ? Math.max(0, Math.min(100, (atual / max) * 100)) : 0;
    $(`#barra-${k} i`).style.width = `${pct}%`;
  }
  const carga = situacaoCarga(ficha);
  const pctCarga = carga.limite > 0 ? Math.max(0, Math.min(100, (carga.ocupados / carga.limite) * 100)) : 0;
  $("#barra-carga i").style.width = `${pctCarga}%`;
  $("#carga-atual").textContent = fmtNum(carga.ocupados);
  $("#carga-sobrecarga").textContent = fmtNum(carga.limite);
  $("#carga-limite").textContent = fmtNum(carga.maximo);
  $("#carga-bonus").textContent = sinalNum(bonusCarga(ficha));
  $("#carga-resumo").textContent = carga.aviso || "";
  $("#barra-carga i").classList.toggle("sobrecarregado", carga.sobrecarregado);
  atualizarTotaisInventario();
  ficha.ataques.forEach((a, i) => {
    const alvo = $(`[data-total-ataque="${i}"]`);
    if (alvo) alvo.textContent = `1d20 ${sinalNum(bonusAtaque(a))}`;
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

/* ---------- Teste de perícia com escolha de poderes ---------- */

function rolarPericia(id) {
  const p = periciaDe(id);
  if (!p) return;
  const ops = disponiveis(ficha, "pericia", null); // Engenhosidade nunca aparece em ataque (fase diferente).
  if (!ops.length) return executarPericia(p, resolver(ficha, "pericia", {}));
  abrirJanela({
    titulo: `Perícia: ${p.nome}`,
    subtitulo: `PM atuais: ${ficha.pm.atual}`,
    corpo: corpoOpcoes(ops, []),
    rotulo: "Rolar perícia",
    aoMontar: (raiz) => montarOpcoes(raiz, ops, "pericia"),
    aoConfirmar: (raiz) => {
      const r = resolver(ficha, "pericia", lerEscolhas(raiz, ops));
      if (r.pm > ficha.pm.atual) return `PM insuficientes: você tem ${ficha.pm.atual} e a escolha custa ${r.pm}.`;
      executarPericia(p, r);
      return null;
    },
  });
}

function executarPericia(p, r) {
  const bonusItens = p.id.startsWith("oficio")
    ? ["oficio", "oficio2", "oficio3"].reduce((s, id) => s + bonusPericiaItens(ficha, id), 0)
    : bonusPericiaItens(ficha, p.id);
  gastarPM(r.pm);
  marcarUsosCena(ficha, r.usos);
  const bonus = bonusPericia(ficha, p) + r.pericia + bonusItens;
  const extra = [...r.resumo];
  if (bonusItens) extra.push(`Itens vestidos: ${sinalNum(bonusItens)}`);
  salvarFicha();
  rolarEPublicar(`1d20${exprBonus(bonus)}`, p.nome, { extra });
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
    if (caminho === "racaId") {
      const r = RACA_POR_ID.get(ficha.racaId);
      if (r && !ficha.raca) ficha.raca = r.nome;
      renderRaca();
    }
    if (caminho === "classeId" || caminho === "nivel") {
      renderPericias();
      renderPoderes();
      renderMagias();
    }
    if (caminho.startsWith("ataques.") && caminho.endsWith(".pericia")) atualizarDerivados();
    if (caminho.startsWith("inventario.") && caminho.endsWith(".local")) renderInventario();
    if (caminho === "limitePMBonus") $("#limite-pm-valor").textContent = limitePMMagia(ficha);
    if (/^itensVestidos\.\d+\.bonus\.\d+\.pericia$/.test(caminho)) renderVestidos();
    atualizarDerivados();
    salvarFicha();
  });

  painel.addEventListener("click", (e) => {
    const botao = e.target.closest("button");
    if (!botao) return;

    const subaba = botao.closest(".subabas [role=tab]");
    if (subaba) {
      ativarSubaba(subaba.id.replace("subaba-", ""));
      return;
    }

    if (botao.dataset.pericia) {
      rolarPericia(botao.dataset.pericia);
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
      const pmMax = pmMaximoPoderes(ficha, pm);
      ficha.pv = { atual: pv, max: pv };
      ficha.pm = { atual: pmMax, max: pmMax };
      sincronizarCampos();
      salvarFicha();
    } else if (botao.id === "aplicar-raca") {
      const r = RACA_POR_ID.get(ficha.racaId);
      if (!r) return;
      let fixos = 0;
      for (const [attrId, valor] of Object.entries(r.atributos || {})) {
        const v = Number(valor) || 0;
        if (v) {
          ficha.atributos[attrId] = (Number(ficha.atributos[attrId]) || 0) + v;
          fixos++;
        }
      }
      if (!ficha.raca) ficha.raca = r.nome;
      sincronizarCampos();
      salvarFicha();
      avisar(fixos
        ? `Ajustes fixos de ${r.nome} aplicados. Ajustes com escolha livre devem ser feitos à mão.`
        : `${r.nome} não tem ajustes fixos: aplique ${r.ajusteTexto || "os ajustes da raça"} manualmente nos atributos.`);
    } else if (botao.dataset.usar) {
      usarPoder(botao.dataset.usar);
    } else if (botao.dataset.remover) {
      ficha.poderes.splice(Number(botao.dataset.remover), 1);
      renderPoderes();
      salvarFicha();
    } else if (botao.dataset.lancar) {
      lancarMagia(botao.dataset.lancar);
    } else if (botao.dataset.removerMagia) {
      ficha.magias = ficha.magias.filter((id) => id !== botao.dataset.removerMagia);
      renderMagias();
      salvarFicha();
    } else if (botao.dataset.novoItem) {
      ficha.inventario.push({ id: "item-custom", nome: "Novo item", espaco: 1, quantidade: 1, descricao: "", local: botao.dataset.novoItem });
      renderInventario();
      atualizarDerivados();
      salvarFicha();
    } else if (botao.id === "novo-aliado") {
      ficha.aliados.push({ nome: "", origem: "" });
      renderAliados();
      salvarFicha();
    } else if (botao.dataset.removerAliado) {
      ficha.aliados.splice(Number(botao.dataset.removerAliado), 1);
      renderAliados();
      salvarFicha();
    } else if (botao.id === "novo-vestido") {
      ficha.itensVestidos.push({ nome: "", bonus: [] });
      renderVestidos();
      salvarFicha();
    } else if (botao.dataset.novoBonus !== undefined) {
      const item = ficha.itensVestidos[Number(botao.dataset.novoBonus)];
      if (item) {
        item.bonus = Array.isArray(item.bonus) ? item.bonus : [];
        item.bonus.push({ pericia: "luta", valor: 1 });
      }
      renderVestidos();
      salvarFicha();
    } else if (botao.dataset.removerBonus) {
      const [i, j] = botao.dataset.removerBonus.split("-").map(Number);
      const item = ficha.itensVestidos[i];
      if (item && Array.isArray(item.bonus)) item.bonus.splice(j, 1);
      renderVestidos();
      salvarFicha();
    } else if (botao.dataset.removerVestido) {
      ficha.itensVestidos.splice(Number(botao.dataset.removerVestido), 1);
      renderVestidos();
      salvarFicha();
    } else if (botao.dataset.usarItem) {
      usarItem(Number(botao.dataset.usarItem));
    } else if (botao.dataset.removerItem) {
      ficha.inventario.splice(Number(botao.dataset.removerItem), 1);
      renderInventario();
      atualizarDerivados();
      salvarFicha();
    } else if (botao.dataset.encerrar) {
      delete ficha.efeitos[botao.dataset.encerrar];
      renderPoderes();
      salvarFicha();
    } else if (botao.hasAttribute("data-encerrar-todos")) {
      ficha.efeitos = {};
      encerrarUsosCena(ficha);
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
  grupos.push(`<optgroup label="Magias">${Object.entries(ROTULO_MAGIA).map(([k, v]) => `<option value="magia:${k}">${v}</option>`).join("")}</optgroup>`);
  const catsItem = [...new Set(ITENS.map((i) => i.categoria))];
  grupos.push(`<optgroup label="Itens">${catsItem.map((k) => `<option value="item:${k}">${ROTULO_ITEM[k] || k}</option>`).join("")}</optgroup>`);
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
      ${i.aprimoramentos && i.aprimoramentos.length
        ? `<p class="sub">Aprimoramentos</p><ul class="aprimoramentos">${i.aprimoramentos.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>` : ""}
      <div class="item-botoes">
        <button type="button" data-chat="${esc(i.id)}">Enviar ao chat</button>
        ${i.tipo !== "habilidade" ? `<button type="button" data-add="${esc(i.id)}">Adicionar à ficha</button>` : ""}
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
        texto: ((i.prereq ? `Pré-requisito: ${i.prereq}. ` : "") + i.texto +
          (i.aprimoramentos && i.aprimoramentos.length ? `\nAprimoramentos: ${i.aprimoramentos.join(" ")}` : "")).slice(0, 700),
      });
      ativarAba("chat");
    } else if (botao.dataset.add) {
      const i = POR_ID.get(botao.dataset.add);
      if (i.tipo === "magia") {
        if (ficha.magias.includes(i.id)) {
          botao.textContent = "Já está na ficha";
          return;
        }
        ficha.magias.push(i.id);
        renderMagias();
        salvarFicha();
        botao.textContent = "Adicionada";
      } else if (i.tipo === "item") {
        if (ficha.inventario.some((it) => it.id === i.id)) {
          botao.textContent = "Já está no inventário";
          return;
        }
        ficha.inventario.push({ id: i.id, nome: i.nome, espaco: i.espaco, quantidade: 1, descricao: i.texto, local: "guardado" });
        renderInventario();
        atualizarDerivados();
        salvarFicha();
        botao.textContent = "Adicionado";
      } else {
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
    }
  });
  renderCompendio();
}

/* ---------- Início ---------- */

function ligarEventosChat() {
  for (const b of document.querySelectorAll(".abas [role=tab]")) {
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
