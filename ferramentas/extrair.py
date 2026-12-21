import pdfplumber, re, json, sys

PDF = "/mnt/user-data/uploads/jamboeditora-t20-jogo-do_1.pdf"

def eh_negrito(fonte):
    f = fonte.lower()
    return ("bold" in f or "black" in f) and "iowan" in f

def linhas_da_pagina(pagina):
    """Lê a página em duas colunas e devolve linhas [(negrito?, texto)] na ordem de leitura."""
    w, h = pagina.width, pagina.height
    saida = []
    for x0, x1 in ((0, w / 2), (w / 2, w)):
        col = pagina.crop((x0, 0, x1, h), strict=False)
        palavras = [p for p in col.extract_words(extra_attrs=["fontname", "size", "upright"], keep_blank_chars=False, use_text_flow=False) if p["upright"] and re.search(r"Iowan|Tormenta20|SourceSans", p["fontname"])]
        palavras = [p for p in palavras if not (
            len(p["text"]) == 1 and p["text"].isalpha() and
            ((286 <= p["x0"] <= 294) or p["x0"] < 56 or p["x1"] > w - 56))]
        linhas = {}
        for p in palavras:
            linhas.setdefault(round(p["top"] / 2), []).append(p)
        for chave in sorted(linhas):
            ps = sorted(linhas[chave], key=lambda p: p["x0"])
            partes = []
            for p in ps:
                partes.append((eh_negrito(p["fontname"]), p["text"], p["size"]))
            saida.append((ps[0]["top"], partes))
    return saida

def paragrafos(pdf, pg_ini, pg_fim):
    """pg_ini/pg_fim: índices de página do PDF (1-based). Devolve lista de parágrafos com marcação de negrito."""
    paras = []
    atual = None
    for n in range(pg_ini, pg_fim + 1):
        pagina = pdf.pages[n - 1]
        for _, partes in linhas_da_pagina(pagina):
            texto = " ".join(t for _, t, _ in partes)
            if len(texto.strip()) == 1 and texto.strip().isalpha():
                continue
            if re.fullmatch(r"\d{1,3}|Capítulo \w+|Perícias & Poderes|Magia|Equipamento", texto.strip()):
                continue
            inicia_bullet = texto.startswith("•")
            negrito_inicial = partes[0][0] and not inicia_bullet
            # constrói texto com marcação **negrito**
            marcado = []
            em_neg = False
            for neg, t, _ in partes:
                if neg and not em_neg:
                    marcado.append("**" + t); em_neg = True
                elif not neg and em_neg:
                    marcado[-1] += "**"; marcado.append(t); em_neg = False
                else:
                    marcado.append(t)
            if em_neg:
                marcado[-1] += "**"
            linha = " ".join(marcado)
            if inicia_bullet or negrito_inicial or atual is None:
                atual = {"bullet": inicia_bullet, "linhas": [linha], "pagina": n}
                paras.append(atual)
            else:
                atual["linhas"].append(linha)
    for p in paras:
        t = " ".join(p["linhas"])
        t = t.replace("** **", " ").replace("**  **", " ")
        t = re.sub(r"(?<=[a-zà-ú])\s?-\s(?=[a-zà-ú])", "", t)
        p["texto"] = re.sub(r"\s+", " ", t).strip()
        del p["linhas"]
    return paras

if __name__ == "__main__":
    a, b = int(sys.argv[1]), int(sys.argv[2])
    with pdfplumber.open(PDF) as pdf:
        for p in paragrafos(pdf, a, b):
            print(("• " if p["bullet"] else "¶ ") + p["texto"][:220])
