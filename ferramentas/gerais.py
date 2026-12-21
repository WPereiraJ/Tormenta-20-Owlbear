import pdfplumber, re, json, sys
sys.path.insert(0, "/tmp/t20")
from extrair import PDF

PRIMEIRO_DE = {  # primeiro poder de cada grupo
    "Acuidade com Arma": "combate", "Acrobático": "destino", "Celebrar Ritual": "magia",
    "Afinidade com": "concedidos", "Anatomia Insana": "tormenta",
}

def linhas(pagina):
    w, h = pagina.width, pagina.height
    for x0, x1 in ((0, w / 2), (w / 2, w)):
        col = pagina.crop((x0, 0, x1, h), strict=False)
        ps = [p for p in col.extract_words(extra_attrs=["fontname", "size", "upright"])
              if p["upright"] and re.search(r"Iowan|Tormenta20|SourceSans", p["fontname"])]
        ps = [p for p in ps if not (eh_t20(p) and len(p["text"]) == 1 and (p["size"] < 14 or len(ps) < 2))]
        ps = [p for p in ps if not (len(p["text"]) == 1 and not p["text"].isdigit() and (289 <= p["x0"] <= 294 or p["x0"] < 62 and x0 == 0 or p["x1"] > w - 62 and x0 > 0))]
        por_linha = {}
        for p in ps:
            por_linha.setdefault(round(p["top"] / 2), []).append(p)
        for k in sorted(por_linha):
            yield sorted(por_linha[k], key=lambda p: p["x0"])

def eh_t20(p): return p["fontname"].endswith("Tormenta20-Regular")
def eh_titulo(p): return eh_t20(p) and p["size"] >= 14
def eh_deus(p): return eh_t20(p) and p["size"] < 14
def eh_lateral(p): return p["fontname"].endswith("SourceSansPro-Bold")

def ler(pg_ini, pg_fim):
    entradas, atual, em_tabela = [], None, False
    with pdfplumber.open(PDF) as pdf:
        for n in range(pg_ini, pg_fim + 1):
            for ps in linhas(pdf.pages[n - 1]):
                texto = " ".join(p["text"] for p in ps)
                if len(ps) == 1 and len(ps[0]["text"]) == 1:
                    continue
                if re.fullmatch(r"\d{1,3}|Capítulo \w+|Perícias & Poderes", texto.strip()):
                    continue
                tit = [p for p in ps if eh_titulo(p)]
                if tit and len(ps) - len(tit) <= 1:
                    nome = " ".join(p["text"] for p in tit)
                    if len(nome) == 1:
                        continue
                    if atual and atual["_aberto"] and not atual["nome"].startswith("Poderes"):
                        atual["nome"] += " " + nome
                    else:
                        atual = {"nome": nome, "texto": "", "deuses": "", "pagina": n, "_aberto": True}
                        entradas.append(atual)
                    em_tabela = False
                    continue
                if any(eh_lateral(p) for p in ps):      # caixas laterais
                    atual = None
                    continue
                if atual is None:
                    continue
                if all(eh_deus(p) for p in ps):
                    atual["deuses"] += " " + " ".join(p["text"] for p in ps if eh_deus(p))
                    continue
                atual["_aberto"] = False
                if ps[0]["fontname"].endswith("Bold") and re.match(r"(Poder|Nível)", texto):
                    em_tabela = True
                if em_tabela:
                    continue
                atual["texto"] += " " + texto
    saida, cat = [], None
    for e in entradas:
        t = re.sub(r"(?<=[a-zà-ú])\s?-\s(?=[a-zà-ú])", "", e["texto"])
        t = re.sub(r"\s+", " ", t).strip()
        nome = re.sub(r"\s+", " ", e["nome"]).strip()
        nome = re.sub(r"^(de Combate|gerais|de Destino|e Magia|de Magia|Concedidos|da Tormenta)\s+", "", nome)
        for primeiro, grupo in PRIMEIRO_DE.items():
            if primeiro in nome: cat = grupo
        if cat is None or not t or nome.startswith("Poderes") or nome in ("Escolhendo", "Grupos de", "Concedidos", "da Tormenta"): continue
        saida.append({"nome": nome, "categoria": cat, "texto": t,
                      "deuses": re.sub(r"\s+", " ", e["deuses"]).strip(), "pagina_livro": e["pagina"] - 6})
    return saida

if __name__ == "__main__":
    es = ler(130, 143)
    json.dump(es, open("/tmp/t20/gerais.json", "w"), ensure_ascii=False, indent=1)
    print(len(es))
    import collections
    print(collections.Counter(e["categoria"] for e in es))
    for e in es:
        print(e["categoria"][:4], "|", e["nome"], "|", e["deuses"], "|", len(e["texto"]), "|", e["texto"][:60], "...", e["texto"][-50:])
