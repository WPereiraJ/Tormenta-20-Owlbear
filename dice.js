// Rolagem de dados: expressões como "1d20+5", "2d6+3", "d8-1".

const RE_TERMO = /[+-]?(?:\d*d\d+|\d+)/g;
const RE_EXPR = /^[+-]?(?:\d*d\d+|\d+)(?:[+-](?:\d*d\d+|\d+))*$/;

function sortear(lados) {
  const buf = new Uint32Array(1);
  const limite = Math.floor(0x100000000 / lados) * lados;
  do {
    crypto.getRandomValues(buf);
  } while (buf[0] >= limite);
  return (buf[0] % lados) + 1;
}

const limpar = (txt) => String(txt).replace(/\s+/g, "").toLowerCase();

/** true se o texto é uma expressão de dados (precisa ter pelo menos um "d"). */
export function pareceRolagem(texto) {
  const t = limpar(texto);
  return t.length > 0 && t.includes("d") && RE_EXPR.test(t);
}

/** Rola a expressão. Retorna { expr, total, termos, natural }. */
export function rolar(expr) {
  const limpa = limpar(expr);
  if (!RE_EXPR.test(limpa)) {
    throw new Error(`Expressão inválida: "${expr}". Exemplo: 2d6+3`);
  }
  const termos = [];
  let total = 0;
  let natural = null; // resultado do primeiro 1d20, se houver

  for (const bruto of limpa.match(RE_TERMO)) {
    const sinal = bruto.startsWith("-") ? -1 : 1;
    const corpo = bruto.replace(/^[+-]/, "");

    if (corpo.includes("d")) {
      const [q, l] = corpo.split("d");
      const qtd = q === "" ? 1 : Number(q);
      const lados = Number(l);
      if (qtd < 1 || qtd > 50 || lados < 2 || lados > 1000) {
        throw new Error("Use de 1 a 50 dados, com 2 a 1000 lados.");
      }
      const dados = Array.from({ length: qtd }, () => sortear(lados));
      total += sinal * dados.reduce((a, b) => a + b, 0);
      if (natural === null && qtd === 1 && lados === 20 && sinal === 1) {
        natural = dados[0];
      }
      termos.push({ sinal, qtd, lados, dados });
    } else {
      const valor = Number(corpo);
      total += sinal * valor;
      termos.push({ sinal, valor });
    }
  }
  return { expr: limpa, total, termos, natural };
}

/** Texto legível: "1d20 [14] + 5" */
export function descrever(termos) {
  return termos
    .map((t, i) => {
      const corpo = t.dados ? `${t.qtd}d${t.lados} [${t.dados.join(", ")}]` : String(t.valor);
      if (i === 0) return (t.sinal < 0 ? "− " : "") + corpo;
      return (t.sinal < 0 ? "− " : "+ ") + corpo;
    })
    .join(" ");
}
