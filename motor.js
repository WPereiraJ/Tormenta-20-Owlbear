// Motor de poderes: decide quais poderes aparecem numa rolagem e calcula seus efeitos.
// Cada mecânica descreve QUANDO aparece (classe, nível, poder escolhido, perícia do ataque,
// fase "ataque" ou "dano") e O QUE faz (bônus, dados extras, margem de ameaça, custo em PM).
// Poderes sem mecânica aqui continuam na ficha e podem ser usados pelo botão "Usar" (texto no chat).

export const nivelDe = (f) => Math.max(1, Math.min(20, Math.round(Number(f.nivel)) || 1));
const doClasse = (f, id, min = 1) => f.classeId === id && nivelDe(f) >= min;
const tem = (f, id) => Array.isArray(f.poderes) && f.poderes.includes(id);
const attr = (f, a) => Number(f.atributos?.[a]) || 0;
const faixa = (min, max) => ({ min, max: Math.max(min, max) });
const sinal = (n) => (n >= 0 ? `+${n}` : `−${Math.abs(n)}`);
const MARCA_DA_PRESA = ["1d4", "1d8", "1d12", "2d8", "2d10"];

// Poderes da Tormenta (para bônus que escalam com a quantidade deles).
const PODERES_TORMENTA = [
  "geral-anatomia-insana", "geral-antenas", "geral-armamento-aberrante", "geral-articulacoes-flexiveis",
  "geral-asas-insetoides", "geral-carapaca", "geral-corpo-aberrante", "geral-cuspir-enxame",
  "geral-dentes-afiados", "geral-desprezar-a-realidade", "geral-empunhadura-rubra", "geral-fome-de-mana",
  "geral-larva-explosiva", "geral-legiao-aberrante", "geral-maos-membranosas", "geral-membros-estendidos",
  "geral-membros-extras", "geral-mente-aberrante", "geral-olhos-vermelhos", "geral-pele-corrompida",
  "geral-sangue-acido", "geral-visco-rubro",
];
const poderesTormenta = (f) => PODERES_TORMENTA.filter((id) => tem(f, id)).length;

export const MECANICAS = [
  {
    id: "ataque-especial", nome: "Ataque Especial", origem: "Guerreiro", fase: "ataque",
    pericias: ["luta", "pontaria"],
    disponivel: (f) => doClasse(f, "guerreiro"),
    custo: (f) => faixa(1, 1 + Math.floor((nivelDe(f) - 1) / 4)),
    modos: [
      { id: "ataque", rotulo: "Tudo no ataque" },
      { id: "dano", rotulo: "Tudo no dano" },
      { id: "dividir", rotulo: "Dividir igualmente" },
    ],
    aplicar: (f, { pm, modo }) => {
      const total = 4 * pm;
      if (modo === "dano") return { dano: total, desc: `${sinal(total)} no dano` };
      if (modo === "dividir") return { atq: total / 2, dano: total / 2, desc: `${sinal(total / 2)} no ataque e ${sinal(total / 2)} no dano` };
      return { atq: total, desc: `${sinal(total)} no ataque` };
    },
  },
  {
    id: "romper-resistencias", nome: "Romper Resistências", origem: "Guerreiro", fase: "ataque",
    pericias: ["luta", "pontaria"], requer: "ataque-especial",
    disponivel: (f) => doClasse(f, "guerreiro") && tem(f, "guerreiro-romper-resistencias"),
    custo: () => faixa(1, 1),
    aplicar: () => ({ desc: "ignora 10 pontos de redução de dano" }),
  },
  {
    id: "golpe-divino", nome: "Golpe Divino", origem: "Paladino", fase: "ataque", pericias: ["luta"],
    disponivel: (f) => doClasse(f, "paladino"),
    custo: (f) => faixa(2, 2 + Math.floor((nivelDe(f) - 1) / 4)),
    aplicar: (f, { pm }) => ({
      atq: attr(f, "car"), danoDados: [`${pm - 1}d8`],
      desc: `${sinal(attr(f, "car"))} (Carisma) no ataque e +${pm - 1}d8 no dano`,
    }),
  },
  {
    id: "furia", nome: "Fúria", origem: "Bárbaro", fase: "ataque", pericias: ["luta"], sustentado: true,
    disponivel: (f) => doClasse(f, "barbaro"),
    custo: (f) => faixa(2, 2 + Math.floor((nivelDe(f) - 1) / 5)),
    aplicar: (f, { pm }) => ({ atq: pm, dano: pm, desc: `${sinal(pm)} em ataque e dano corpo a corpo` }),
  },
  {
    id: "golpe-poderoso", nome: "Golpe Poderoso", origem: "Bárbaro", fase: "dano", pericias: ["luta", "pontaria"],
    condicao: "Acertou um ataque corpo a corpo ou de arremesso",
    disponivel: (f) => doClasse(f, "barbaro") && tem(f, "barbaro-golpe-poderoso"),
    custo: () => faixa(1, 1),
    aplicar: () => ({ extraDadoArma: 1, desc: "+1 dado de dano da arma" }),
  },
  {
    id: "duelo", nome: "Duelo", origem: "Cavaleiro", fase: "ataque", pericias: null, sustentado: true,
    disponivel: (f) => doClasse(f, "cavaleiro", 2),
    custo: (f) => faixa(2, 2 + Math.floor((nivelDe(f) - 2) / 5)),
    aplicar: (f, { pm }) => ({ atq: pm, dano: pm, desc: `${sinal(pm)} em ataque e dano contra o oponente escolhido` }),
  },
  {
    id: "investida-destruidora", nome: "Investida Destruidora", origem: "Cavaleiro", fase: "ataque", pericias: ["luta"],
    condicao: "Está fazendo uma investida",
    disponivel: (f) => doClasse(f, "cavaleiro") && tem(f, "cavaleiro-investida-destruidora"),
    custo: () => faixa(2, 2),
    aplicar: () => ({ danoDados: ["2d8"], desc: "+2d8 de dano" }),
  },
  {
    id: "touche", nome: "Touché", origem: "Bucaneiro", fase: "ataque", pericias: ["luta"],
    condicao: "Aproximou-se do inimigo e usa arma corpo a corpo leve ou ágil",
    disponivel: (f) => doClasse(f, "bucaneiro") && tem(f, "bucaneiro-touche"),
    custo: () => faixa(2, 2),
    aplicar: () => ({ margem: 5, desc: "+5 na margem de ameaça e dano +1 passo (aplique no dano)" }),
  },
  {
    id: "marca-da-presa", nome: "Marca da Presa", origem: "Caçador", fase: "dano", pericias: null, sustentado: true,
    disponivel: (f) => doClasse(f, "cacador"),
    custo: (f) => faixa(1, Math.min(MARCA_DA_PRESA.length, 1 + Math.floor((nivelDe(f) - 1) / 4))),
    aplicar: (f, { pm }) => ({ danoDados: [MARCA_DA_PRESA[pm - 1]], desc: `+${MARCA_DA_PRESA[pm - 1]} de dano contra a criatura marcada` }),
  },
  {
    id: "ataque-furtivo", nome: "Ataque Furtivo", origem: "Ladino", fase: "dano", pericias: null,
    condicao: "Alvo desprevenido ou flanqueado (uma vez por rodada)",
    disponivel: (f) => doClasse(f, "ladino"),
    custo: () => faixa(0, 0),
    aplicar: (f) => {
      const n = Math.ceil(nivelDe(f) / 2);
      return { danoDados: [`${n}d6`], desc: `+${n}d6 de dano` };
    },
  },
  {
    id: "ataque-poderoso", nome: "Ataque Poderoso", origem: "Poder geral", fase: "ataque", pericias: ["luta"],
    disponivel: (f) => tem(f, "geral-ataque-poderoso"),
    custo: () => faixa(0, 0),
    aplicar: () => ({ atq: -2, dano: 5, desc: "−2 no ataque e +5 no dano" }),
  },
  {
    id: "combate-defensivo", nome: "Combate Defensivo", origem: "Poder geral", fase: "ataque", pericias: null,
    disponivel: (f) => tem(f, "geral-combate-defensivo"),
    custo: () => faixa(0, 0),
    aplicar: () => ({ atq: -2, desc: "−2 nos ataques e +5 na Defesa até o seu próximo turno" }),
  },
  {
    id: "carga-de-cavalaria", nome: "Carga de Cavalaria", origem: "Poder geral", fase: "ataque", pericias: ["luta"],
    condicao: "Está fazendo uma investida montada",
    disponivel: (f) => tem(f, "geral-carga-de-cavalaria"),
    custo: () => faixa(0, 0),
    aplicar: () => ({ danoDados: ["2d8"], desc: "+2d8 de dano" }),
  },

  /* ---------- Poderes automatizados adicionais ---------- */

  {
    id: "esgrimista", nome: "Esgrimista", origem: "Guerreiro / Bucaneiro", fase: "dano", pericias: ["luta"],
    condicao: "Usando arma corpo a corpo leve ou ágil",
    disponivel: (f) => tem(f, "guerreiro-esgrimista") || tem(f, "bucaneiro-esgrimista"),
    custo: () => faixa(0, 0),
    aplicar: (f) => {
      const b = Math.min(attr(f, "int"), nivelDe(f));
      return { dano: b, desc: `${sinal(b)} no dano (Inteligência, limitado ao nível)` };
    },
  },
  {
    id: "arqueiro", nome: "Arqueiro", origem: "Caçador / Guerreiro", fase: "dano", pericias: ["pontaria"],
    condicao: "Usando arma de ataque à distância",
    disponivel: (f) => tem(f, "cacador-arqueiro") || tem(f, "guerreiro-arqueiro"),
    custo: () => faixa(0, 0),
    aplicar: (f) => {
      const b = Math.min(attr(f, "sab"), nivelDe(f));
      return { dano: b, desc: `${sinal(b)} no dano (Sabedoria, limitado ao nível)` };
    },
  },
  {
    id: "estilo-de-disparo", nome: "Estilo de Disparo", origem: "Poder geral", fase: "dano", pericias: ["pontaria"],
    condicao: "Usando arma de disparo",
    disponivel: (f) => tem(f, "geral-estilo-de-disparo"),
    custo: () => faixa(0, 0),
    aplicar: (f) => ({ dano: attr(f, "des"), desc: `${sinal(attr(f, "des"))} no dano (Destreza)` }),
  },
  {
    id: "estilo-de-duas-maos", nome: "Estilo de Duas Mãos", origem: "Poder geral", fase: "dano", pericias: ["luta"],
    condicao: "Usando arma corpo a corpo com as duas mãos (não vale para armas leves)",
    disponivel: (f) => tem(f, "geral-estilo-de-duas-maos"),
    custo: () => faixa(0, 0),
    aplicar: () => ({ dano: 5, desc: "+5 no dano" }),
  },
  {
    id: "estilo-de-uma-arma", nome: "Estilo de Uma Arma", origem: "Poder geral", fase: "ataque", pericias: ["luta"],
    condicao: "Uma arma corpo a corpo em uma mão e nada na outra",
    disponivel: (f) => tem(f, "geral-estilo-de-uma-arma"),
    custo: () => faixa(0, 0),
    aplicar: () => ({ atq: 2, desc: "+2 no ataque e +2 na Defesa" }),
  },
  {
    id: "ataque-preciso", nome: "Ataque Preciso", origem: "Poder geral", fase: "ataque", pericias: ["luta"],
    condicao: "Uma arma corpo a corpo em uma mão e nada na outra",
    disponivel: (f) => tem(f, "geral-ataque-preciso"),
    custo: () => faixa(0, 0),
    aplicar: () => ({ margem: 2, mult: 1, desc: "+2 na margem de ameaça e +1 no multiplicador de crítico" }),
  },
  {
    id: "critico-brutal", nome: "Crítico Brutal", origem: "Bárbaro", fase: "ataque", pericias: ["luta", "pontaria"],
    disponivel: (f) => doClasse(f, "barbaro") && tem(f, "barbaro-critico-brutal"),
    custo: () => faixa(0, 0),
    aplicar: () => ({ mult: 1, desc: "+1 no multiplicador de crítico" }),
  },
  {
    id: "valentao", nome: "Valentão", origem: "Guerreiro / Lutador", fase: "ataque", pericias: ["luta", "pontaria"],
    condicao: "Oponente caído, desprevenido, flanqueado ou indefeso",
    disponivel: (f) => tem(f, "guerreiro-valentao") || tem(f, "lutador-valentao"),
    custo: () => faixa(0, 0),
    aplicar: () => ({ atq: 2, dano: 2, desc: "+2 no ataque e +2 no dano" }),
  },
  {
    id: "escaramuca", nome: "Escaramuça", origem: "Caçador", fase: "dano", pericias: ["luta", "pontaria"],
    condicao: "Moveu 6m ou mais desde o último turno",
    disponivel: (f) => doClasse(f, "cacador") && tem(f, "cacador-escaramuca"),
    custo: () => faixa(0, 0),
    aplicar: (f) => {
      const dados = tem(f, "cacador-escaramuca-superior") ? "1d12" : "1d8";
      return { danoDados: [dados], desc: `+${dados} de dano` };
    },
  },
  {
    id: "investida-imprudente", nome: "Investida Imprudente", origem: "Bárbaro", fase: "ataque", pericias: ["luta"],
    condicao: "Está fazendo uma investida (Defesa –5 nesta rodada)",
    disponivel: (f) => doClasse(f, "barbaro") && tem(f, "barbaro-investida-imprudente"),
    custo: () => faixa(0, 0),
    aplicar: () => ({ danoDados: ["1d12"], desc: "+1d12 de dano" }),
  },
  {
    id: "pistoleiro", nome: "Pistoleiro", origem: "Bucaneiro", fase: "dano", pericias: ["pontaria"],
    condicao: "Usando arma de fogo",
    disponivel: (f) => doClasse(f, "bucaneiro") && tem(f, "bucaneiro-pistoleiro"),
    custo: () => faixa(0, 0),
    aplicar: () => ({ dano: 2, desc: "+2 no dano" }),
  },
  {
    id: "montaria-corajosa", nome: "Montaria Corajosa", origem: "Cavaleiro", fase: "dano", pericias: ["luta"],
    condicao: "Está montado",
    disponivel: (f) => doClasse(f, "cavaleiro") && tem(f, "cavaleiro-montaria-corajosa"),
    custo: () => faixa(0, 0),
    aplicar: () => ({ danoDados: ["1d6"], desc: "+1d6 de dano corpo a corpo" }),
  },
  {
    id: "torre-armada", nome: "Torre Armada", origem: "Cavaleiro", fase: "dano", pericias: ["luta", "pontaria"],
    condicao: "Um inimigo errou um ataque contra você nesta rodada",
    disponivel: (f) => doClasse(f, "cavaleiro") && tem(f, "cavaleiro-torre-armada"),
    custo: () => faixa(1, 1),
    aplicar: () => ({ dano: 5, desc: "+5 no dano contra esse inimigo" }),
  },
  {
    id: "ariete-implacavel", nome: "Postura: Aríete Implacável", origem: "Cavaleiro", fase: "ataque", pericias: ["luta"],
    condicao: "Está fazendo uma investida",
    disponivel: (f) => doClasse(f, "cavaleiro") && tem(f, "cavaleiro-postura-de-combate-ariete-implacavel"),
    custo: (f) => faixa(2, 2 + Math.floor(nivelDe(f) / 2)),
    aplicar: (f, { pm }) => {
      const b = 2 + Math.floor((pm - 2) / 2);
      return { atq: b, desc: `${sinal(b)} no ataque em investida` };
    },
  },
  {
    id: "aspecto-do-verao", nome: "Aspecto do Verão", origem: "Druida", fase: "ataque", pericias: ["luta", "pontaria"],
    sustentado: true,
    disponivel: (f) => doClasse(f, "druida") && tem(f, "druida-aspecto-do-verao"),
    custo: () => faixa(1, 1),
    aplicar: () => ({ danoDados: ["1d6"], desc: "+1d6 de dano por fogo na arma" }),
  },
  {
    id: "furia-divina", nome: "Fúria Divina", origem: "Poder concedido", fase: "ataque", pericias: ["luta"], sustentado: true,
    disponivel: (f) => tem(f, "geral-furia-divina"),
    custo: () => faixa(2, 2),
    aplicar: () => ({ atq: 2, dano: 2, desc: "+2 em ataque e dano corpo a corpo" }),
  },
  {
    id: "sangue-de-ferro", nome: "Sangue de Ferro", origem: "Poder concedido", fase: "ataque", pericias: ["luta", "pontaria"], sustentado: true,
    disponivel: (f) => tem(f, "geral-sangue-de-ferro"),
    custo: () => faixa(3, 3),
    aplicar: () => ({ dano: 2, desc: "+2 no dano e RD 5 (a RD não é calculada)" }),
  },
  {
    id: "espada-solar", nome: "Espada Solar", origem: "Poder concedido", fase: "ataque", pericias: ["luta"], sustentado: true,
    condicao: "Usando arma corpo a corpo de corte",
    disponivel: (f) => tem(f, "geral-espada-solar"),
    custo: () => faixa(1, 1),
    aplicar: () => ({ danoDados: ["1d6"], desc: "+1d6 de dano por fogo" }),
  },
  {
    id: "urro-divino", nome: "Urro Divino", origem: "Poder concedido", fase: "dano", pericias: ["luta", "pontaria"],
    disponivel: (f) => tem(f, "geral-urro-divino"),
    custo: () => faixa(1, 1),
    aplicar: (f) => {
      const b = Math.max(1, attr(f, "con"));
      return { dano: b, desc: `${sinal(b)} no dano (Constituição, mínimo +1)` };
    },
  },
  {
    id: "conjurar-arma", nome: "Conjurar Arma", origem: "Poder concedido", fase: "ataque", pericias: ["luta", "pontaria"], sustentado: true,
    disponivel: (f) => tem(f, "geral-conjurar-arma"),
    custo: () => faixa(1, 1),
    aplicar: () => ({ atq: 1, dano: 1, desc: "+1 no ataque e +1 no dano" }),
  },
  {
    id: "visco-rubro", nome: "Visco Rubro", origem: "Poder da Tormenta", fase: "ataque", pericias: ["luta"], sustentado: true,
    disponivel: (f) => tem(f, "geral-visco-rubro"),
    custo: () => faixa(1, 1),
    aplicar: (f) => {
      const b = 1 + Math.floor(Math.max(0, poderesTormenta(f) - 1) / 2);
      return { dano: b, desc: `${sinal(b)} no dano corpo a corpo` };
    },
  },
  {
    id: "empunhadura-rubra", nome: "Empunhadura Rubra", origem: "Poder da Tormenta", fase: "ataque", pericias: ["luta"], sustentado: true,
    disponivel: (f) => tem(f, "geral-empunhadura-rubra"),
    custo: () => faixa(1, 1),
    aplicar: (f) => {
      const b = 1 + Math.floor(Math.max(0, poderesTormenta(f) - 1) / 2);
      return { atq: b, desc: `${sinal(b)} em Luta` };
    },
  },
  {
    id: "armas-da-ambicao", nome: "Armas da Ambição", origem: "Poder da Tormenta", fase: "ataque", pericias: ["luta", "pontaria"],
    disponivel: (f) => tem(f, "geral-armas-da-ambicao"),
    custo: () => faixa(0, 0),
    aplicar: () => ({ atq: 1, margem: 1, desc: "+1 no ataque e +1 na margem de ameaça" }),
  },
  {
    id: "mira-apurada", nome: "Mira Apurada", origem: "Poder geral", fase: "ataque", pericias: ["pontaria"],
    condicao: "Usou a ação mirar",
    disponivel: (f) => tem(f, "geral-mira-apurada"),
    custo: () => faixa(0, 0),
    aplicar: () => ({ atq: 2, margem: 2, desc: "+2 no ataque e +2 na margem de ameaça" }),
  },

  /* Fase "pericia": poderes que só valem em testes de perícia — nunca em testes de ataque. */
  {
    id: "engenhosidade", nome: "Engenhosidade", origem: "Inventor / Kliren", fase: "pericia", pericias: null,
    disponivel: (f) => f.classeId === "inventor" || f.racaId === "kliren",
    custo: (f) => {
      const fontes = (f.classeId === "inventor" ? 1 : 0) + (f.racaId === "kliren" ? 1 : 0);
      const custo = fontes > 1 ? 1 : 2;
      return faixa(custo, custo);
    },
    aplicar: (f) => {
      const b = attr(f, "int");
      return { pericia: b, desc: `${sinal(b)} no teste (Inteligência)` };
    },
  },
  {
    id: "audacia", nome: "Audácia", origem: "Bucaneiro", fase: "pericia", pericias: null,
    disponivel: (f) => doClasse(f, "bucaneiro"),
    custo: () => faixa(2, 2),
    aplicar: (f) => {
      const b = attr(f, "car");
      return { pericia: b, desc: `${sinal(b)} no teste (Carisma)` };
    },
  },
];

const porId = (id) => MECANICAS.find((m) => m.id === id);

/** Mecânicas que o personagem pode escolher nesta fase (exclui efeitos sustentados já ativos). */
export function disponiveis(ficha, fase, pericia) {
  const ativos = ficha.efeitos || {};
  return MECANICAS.filter(
    (m) => m.fase === fase && m.disponivel(ficha) &&
      (!m.pericias || m.pericias.includes(pericia)) && !ativos[m.id] &&
      podeUsarHabilidade(ficha, m.id, m.custo(ficha).min)
  );
}

/** Efeitos sustentados (Fúria, Duelo, Marca da Presa...) que valem para esta perícia. */
export function ativos(ficha, pericia) {
  return Object.values(ficha.efeitos || {}).filter((e) => !e.pericias || e.pericias.includes(pericia));
}

/** Soma os efeitos escolhidos. escolhas = { [idMecanica]: { pm, modo } } */
export function resolver(ficha, fase, escolhas) {
  const r = { pm: 0, atq: 0, margem: 0, mult: 0, pericia: 0, dano: 0, danoDados: [], extraDadoArma: 0, resumo: [], ativar: [], usos: [] };
  for (const [id, esc] of Object.entries(escolhas)) {
    const m = porId(id);
    if (!m) continue;
    const pm = esc.pm ?? m.custo(ficha).min;
    const e = { atq: 0, dano: 0, margem: 0, mult: 0, pericia: 0, danoDados: [], extraDadoArma: 0, ...m.aplicar(ficha, { pm, modo: esc.modo }) };
    r.pm += pm;
    if (pm >= 2) r.usos.push({ id, pm });
    r.atq += e.atq;
    r.margem += e.margem;
    r.mult += e.mult;
    r.pericia += e.pericia;
    r.resumo.push(`${m.nome}${pm ? ` (${pm} PM)` : ""}: ${e.desc}`);
    if (m.sustentado) {
      r.ativar.push({ id, nome: m.nome, pm, atq: e.atq, dano: e.dano, mult: e.mult, danoDados: e.danoDados, desc: e.desc, pericias: m.pericias });
      // dano de efeito sustentado só entra agora se ele foi ativado na fase de dano
      if (fase === "dano") { r.dano += e.dano; r.danoDados.push(...e.danoDados); }
    } else {
      r.dano += e.dano;
      r.danoDados.push(...e.danoDados);
      r.extraDadoArma += e.extraDadoArma;
    }
  }
  return r;
}

/** Monta a expressão de dano final, ex.: "1d8+3" + extras => "1d8+3+1d8+4" */
export function expressaoDano(base, { dano = 0, danoDados = [], extraDadoArma = 0 } = {}) {
  const expr = String(base || "").replace(/\s+/g, "") || "0";
  const primeiro = expr.match(/(\d*)d(\d+)/);
  const partes = [expr];
  if (primeiro) for (let i = 0; i < extraDadoArma; i++) partes.push(`+1d${primeiro[2]}`);
  for (const d of danoDados) partes.push(`+${d}`);
  if (dano) partes.push(dano > 0 ? `+${dano}` : String(dano));
  return partes.join("");
}

/* ---------- Limite de uso por cena (1º nível, habilidades de 2+ PM) ---------- */

/** No 1º nível, habilidades que custam 2 ou mais PM só podem ser usadas uma vez por cena. */
export function podeUsarHabilidade(ficha, id, custo) {
  if (nivelDe(ficha) > 1 || (Number(custo) || 0) < 2) return true;
  return !((ficha.usosCena || {})[id]);
}

/** Registra os usos de 2+ PM feitos nesta cena (lista de { id, pm } de resolver). */
export function marcarUsosCena(ficha, usos) {
  if (nivelDe(ficha) > 1 || !Array.isArray(usos)) return;
  ficha.usosCena = ficha.usosCena || {};
  for (const uso of usos) {
    if ((Number(uso.pm) || 0) >= 2) ficha.usosCena[uso.id] = true;
  }
}

export const encerrarUsosCena = (ficha) => { ficha.usosCena = {}; };

/** Bônus de perícia fornecido por itens vestidos (por ID de perícia). */
export function bonusPericiaItens(ficha, periciaId) {
  const alvo = String(periciaId);
  return (Array.isArray(ficha.itensVestidos) ? ficha.itensVestidos : []).reduce((total, item) => {
    if (!item || !Array.isArray(item.bonus)) return total;
    return total + item.bonus.reduce((s, b) => {
      if (!b || b.pericia !== alvo) return s;
      return s + (Number(b.valor) || 0);
    }, 0);
  }, 0);
}

/* ---------- Regras derivadas de poderes (fora de ataque/dano) ---------- */

/** Custo em PM para lançar uma magia de cada círculo (Tabela 4-1 do livro). */
export const CUSTO_MAGIA = [1, 3, 6, 10, 15];

/** Bônus de carga de poderes/origens (ex.: Inventário Organizado, Mochileiro). */
export function bonusCarga(ficha) {
  let bonus = 0;
  if (tem(ficha, "geral-inventario-organizado")) bonus += attr(ficha, "int");
  if (tem(ficha, "origem-mochileiro")) bonus += 5;
  if (tem(ficha, "geral-costas-largas")) bonus += 5;
  return bonus;
}

/** Itens vestidos que fornecem benefício: 4, ou 5 com Costas Largas. */
export const limiteItensVestidos = (ficha) => 4 + (tem(ficha, "geral-costas-largas") ? 1 : 0);

/** Limite de carga em espaços: 10 + 2 por Força (–1 por Força negativa) + bônus. */
export function limiteEspacos(ficha) {
  const forca = attr(ficha, "for");
  const base = 10 + (forca >= 0 ? 2 * forca : forca);
  return Math.max(0, base + bonusCarga(ficha));
}

/** Inventário Organizado faz itens muito leves (meio espaço) ocuparem 1/4. */
export function espacoItem(ficha, espaco) {
  const valor = Number(espaco);
  const spaces = Number.isFinite(valor) && valor > 0 ? valor : 1;
  return tem(ficha, "geral-inventario-organizado") && spaces === 0.5 ? 0.25 : spaces;
}

/** Soma dos espaços ocupados, considerando a quantidade de cada item. */
export function espacosOcupados(ficha) {
  return (Array.isArray(ficha.inventario) ? ficha.inventario : [])
    .filter((item) => (item.local || "carregado") !== "guardado")
    .reduce((total, item) => total + espacoItem(ficha, item.espaco) * (Number(item.quantidade) || 1), 0);
}

/** Situação da carga: normal, sobrecarregado ou acima do dobro do limite. */
export function situacaoCarga(ficha) {
  const limite = limiteEspacos(ficha);
  const ocupados = espacosOcupados(ficha);
  const sobrecarregado = ocupados > limite;
  return {
    limite,
    ocupados,
    maximo: limite * 2,
    sobrecarregado,
    excedeMaximo: ocupados > limite * 2,
    aviso: ocupados > limite * 2
      ? "Carga impossível: você não pode carregar mais que o dobro do seu limite."
      : sobrecarregado
        ? "Sobrecarregado: –5 na Defesa e –3m de deslocamento."
        : "",
  };
}

/** Bônus de Defesa automático de poderes que sempre se aplicam. */
export function bonusDefesaPoderes(ficha) {
  let b = 0;
  if (tem(ficha, "geral-esquiva")) b += 2;
  if (tem(ficha, "geral-escamas-draconicas")) b += 2;
  if (tem(ficha, "geral-estilo-de-uma-arma")) b += 2;
  if (tem(ficha, "cavaleiro-escudeiro")) b += 1;
  if (tem(ficha, "geral-carapaca")) b += 1 + Math.floor(Math.max(0, poderesTormenta(ficha) - 1) / 2);
  return b;
}

/** PM máximos extras de poderes que aumentam a reserva. */
export function pmMaximoPoderes(ficha, base) {
  const n = nivelDe(ficha);
  let extra = 0;
  if (ficha.classeId === "arcanista" && tem(ficha, "arcanista-poder-magico")) extra += n;
  if (tem(ficha, "geral-vontade-de-ferro")) extra += Math.floor(n / 2);
  if (tem(ficha, "geral-bencao-do-mana")) extra += Math.ceil(n / 2);
  return (Number(base) || 0) + extra;
}

/** Atributo-chave para CD de magias, conforme a classe. */
export const ATRIBUTO_MAGIA = {
  arcanista: "int", bardo: "car", clerigo: "sab", druida: "sab",
};
export function cdMagia(ficha) {
  const attrId = ATRIBUTO_MAGIA[ficha.classeId];
  if (!attrId) return null;
  return 10 + Math.floor(nivelDe(ficha) / 2) + attr(ficha, attrId);
}

/** Limite de PM gastos numa magia: nível + atributo-chave com Magia Ilimitada + extras. */
export function limitePMMagia(ficha) {
  let limite = nivelDe(ficha);
  if (tem(ficha, "geral-magia-ilimitada")) {
    const attrId = ATRIBUTO_MAGIA[ficha.classeId];
    if (attrId) limite += attr(ficha, attrId);
  }
  limite += Number(ficha.limitePMBonus) || 0;
  return Math.max(0, limite);
}

/** Interpreta um aprimoramento: custo, descrição e se é cumulativo (texto começa com "aumenta"). */
export function parseAprimoramento(texto) {
  const bruto = String(texto || "").trim();
  const m = /^\+(\d+)\s*PM\s*:\s*(.*)$/i.exec(bruto);
  if (m) {
    const descricao = m[2].trim();
    return { custo: Number(m[1]), descricao, cumulativo: /^aumenta\b/i.test(descricao), truque: false, bruto };
  }
  if (/^Truque\s*:/i.test(bruto)) {
    return { custo: 0, descricao: bruto.replace(/^Truque\s*:\s*/i, ""), cumulativo: false, truque: true, bruto };
  }
  return { custo: 0, descricao: bruto, cumulativo: false, truque: false, bruto };
}
