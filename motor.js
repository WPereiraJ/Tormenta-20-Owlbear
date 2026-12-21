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
];

const porId = (id) => MECANICAS.find((m) => m.id === id);

/** Mecânicas que o personagem pode escolher nesta fase (exclui efeitos sustentados já ativos). */
export function disponiveis(ficha, fase, pericia) {
  const ativos = ficha.efeitos || {};
  return MECANICAS.filter(
    (m) => m.fase === fase && m.disponivel(ficha) &&
      (!m.pericias || m.pericias.includes(pericia)) && !ativos[m.id]
  );
}

/** Efeitos sustentados (Fúria, Duelo, Marca da Presa...) que valem para esta perícia. */
export function ativos(ficha, pericia) {
  return Object.values(ficha.efeitos || {}).filter((e) => !e.pericias || e.pericias.includes(pericia));
}

/** Soma os efeitos escolhidos. escolhas = { [idMecanica]: { pm, modo } } */
export function resolver(ficha, fase, escolhas) {
  const r = { pm: 0, atq: 0, margem: 0, dano: 0, danoDados: [], extraDadoArma: 0, resumo: [], ativar: [] };
  for (const [id, esc] of Object.entries(escolhas)) {
    const m = porId(id);
    if (!m) continue;
    const pm = esc.pm ?? m.custo(ficha).min;
    const e = { atq: 0, dano: 0, margem: 0, danoDados: [], extraDadoArma: 0, ...m.aplicar(ficha, { pm, modo: esc.modo }) };
    r.pm += pm;
    r.atq += e.atq;
    r.margem += e.margem;
    r.resumo.push(`${m.nome}${pm ? ` (${pm} PM)` : ""}: ${e.desc}`);
    if (m.sustentado) {
      r.ativar.push({ id, nome: m.nome, pm, atq: e.atq, dano: e.dano, danoDados: e.danoDados, desc: e.desc, pericias: m.pericias });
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
