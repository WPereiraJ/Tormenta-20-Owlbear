// Regras básicas de Tormenta 20 usadas pela ficha.
// Aqui ficam só as mecânicas (cálculos). Poderes, classes e magias entram depois.

export const ATRIBUTOS = [
  { id: "for", nome: "Força", sigla: "FOR" },
  { id: "des", nome: "Destreza", sigla: "DES" },
  { id: "con", nome: "Constituição", sigla: "CON" },
  { id: "int", nome: "Inteligência", sigla: "INT" },
  { id: "sab", nome: "Sabedoria", sigla: "SAB" },
  { id: "car", nome: "Carisma", sigla: "CAR" },
];

// somenteTreinada: só pode ser testada por quem é treinado na perícia.
export const PERICIAS = [
  { id: "acrobacia", nome: "Acrobacia", attr: "des" },
  { id: "adestramento", nome: "Adestramento", attr: "car", somenteTreinada: true },
  { id: "atletismo", nome: "Atletismo", attr: "for" },
  { id: "atuacao", nome: "Atuação", attr: "car" },
  { id: "cavalgar", nome: "Cavalgar", attr: "des" },
  { id: "conhecimento", nome: "Conhecimento", attr: "int", somenteTreinada: true },
  { id: "cura", nome: "Cura", attr: "sab" },
  { id: "diplomacia", nome: "Diplomacia", attr: "car" },
  { id: "enganacao", nome: "Enganação", attr: "car" },
  { id: "fortitude", nome: "Fortitude", attr: "con" },
  { id: "furtividade", nome: "Furtividade", attr: "des" },
  { id: "guerra", nome: "Guerra", attr: "int", somenteTreinada: true },
  { id: "iniciativa", nome: "Iniciativa", attr: "des" },
  { id: "intimidacao", nome: "Intimidação", attr: "car" },
  { id: "intuicao", nome: "Intuição", attr: "sab" },
  { id: "investigacao", nome: "Investigação", attr: "int" },
  { id: "jogatina", nome: "Jogatina", attr: "car", somenteTreinada: true },
  { id: "ladinagem", nome: "Ladinagem", attr: "des", somenteTreinada: true },
  { id: "luta", nome: "Luta", attr: "for" },
  { id: "misticismo", nome: "Misticismo", attr: "int", somenteTreinada: true },
  { id: "nobreza", nome: "Nobreza", attr: "int", somenteTreinada: true },
  { id: "oficio", nome: "Ofício", attr: "int", somenteTreinada: true },
  { id: "oficio2", nome: "Ofício", attr: "int", somenteTreinada: true },
  { id: "oficio3", nome: "Ofício", attr: "int", somenteTreinada: true },
  { id: "percepcao", nome: "Percepção", attr: "sab" },
  { id: "pilotagem", nome: "Pilotagem", attr: "des", somenteTreinada: true },
  { id: "pontaria", nome: "Pontaria", attr: "des" },
  { id: "reflexos", nome: "Reflexos", attr: "des" },
  { id: "religiao", nome: "Religião", attr: "sab", somenteTreinada: true },
  { id: "sobrevivencia", nome: "Sobrevivência", attr: "sab" },
  { id: "vontade", nome: "Vontade", attr: "sab" },
];

export const meioNivel = (nivel) => Math.floor((Number(nivel) || 1) / 2);

export function bonusTreino(nivel) {
  const n = Number(nivel) || 1;
  if (n >= 15) return 6;
  if (n >= 7) return 4;
  return 2;
}

/** Atributo usado na perícia: o padrão, ou a substituição escolhida na ficha. */
export function attrDaPericia(ficha, pericia) {
  return (ficha.pericias && ficha.pericias[pericia.id] && ficha.pericias[pericia.id].attr) || pericia.attr;
}

/** Bônus de teste = meio nível + atributo + treino + outros */
export function bonusPericia(ficha, pericia) {
  const estado = ficha.pericias[pericia.id] || {};
  const attr = Number(ficha.atributos[attrDaPericia(ficha, pericia)]) || 0;
  const treino = estado.treinada ? bonusTreino(ficha.nivel) : 0;
  return meioNivel(ficha.nivel) + attr + treino + (Number(estado.outros) || 0);
}

/** Defesa = 10 + Destreza + bônus de armadura, escudo e outros */
export function defesa(ficha) {
  return 10 + (Number(ficha.atributos.des) || 0) + (Number(ficha.defesaBonus) || 0);
}

export const ataquePadrao = () => ({
  nome: "", pericia: "luta", bonus: 0, dano: "1d6", margem: 20, mult: 2,
  tipo: "", alcance: "", pendente: null,
});

export function fichaPadrao() {
  return {
    nome: "",
    jogador: "",
    raca: "",
    racaId: "",
    origem: "",
    classe: "",
    classeId: "",
    nivel: 1,
    divindade: "",
    tamanho: "Médio",
    deslocamento: 9,
    distincao: "",
    proficiencias: "",
    atributos: { for: 0, des: 0, con: 0, int: 0, sab: 0, car: 0 },
    pv: { atual: 0, max: 0 },
    pm: { atual: 0, max: 0 },
    defesaBonus: 0,
    pericias: {},
    usosCena: {},
    ataques: [],
    poderes: [],
    efeitos: {},
    magias: [],
    inventario: [],
    aliados: [],
    itensVestidos: [],
    defeitosTexto: "",
    beneficiosTexto: "",
    deveresTexto: "",
    obrigacoesTexto: "",
    dinheiro: 0,
    limitePMBonus: 0,
    notas: "",
  };
}

/** Junta uma ficha salva com os valores padrão (protege contra campos que faltam). */
export function mesclarFicha(salva) {
  const base = fichaPadrao();
  if (!salva || typeof salva !== "object") return base;
  const f = { ...base, ...salva };
  f.atributos = { ...base.atributos, ...(salva.atributos || {}) };
  f.pv = { ...base.pv, ...(salva.pv || {}) };
  f.pm = { ...base.pm, ...(salva.pm || {}) };
  f.pericias = salva.pericias && typeof salva.pericias === "object" ? salva.pericias : {};
  f.poderes = Array.isArray(salva.poderes) ? salva.poderes.filter((p) => typeof p === "string") : [];
  f.efeitos = salva.efeitos && typeof salva.efeitos === "object" ? salva.efeitos : {};
  f.usosCena = salva.usosCena && typeof salva.usosCena === "object" ? salva.usosCena : {};
  f.magias = Array.isArray(salva.magias) ? salva.magias.filter((m) => typeof m === "string") : [];
  f.inventario = Array.isArray(salva.inventario) ? salva.inventario.filter((i) => i && typeof i.id === "string") : [];
  f.aliados = Array.isArray(salva.aliados) ? salva.aliados.filter((a) => a && typeof a === "object") : [];
  f.itensVestidos = Array.isArray(salva.itensVestidos)
    ? salva.itensVestidos.map((i) => typeof i === "string" ? { nome: i, bonus: [] } : (i && typeof i === "object" ? { ...i, bonus: Array.isArray(i.bonus) ? i.bonus : [] } : null)).filter(Boolean)
    : [];
  f.ataques = Array.isArray(salva.ataques)
    ? salva.ataques.map((a) => ({ ...ataquePadrao(), ...a }))
    : [];
  return f;
}

/** PV e PM máximos a partir da classe (PM sem o atributo-chave de conjuradores). */
export function pvPmMaximos(ficha, classe) {
  const n = Math.max(1, Math.min(20, Math.round(Number(ficha.nivel)) || 1));
  const con = Number(ficha.atributos.con) || 0;
  return {
    pv: classe.pvInicial + con + (n - 1) * (classe.pvNivel + con),
    pm: classe.pmNivel * n,
  };
}
