import json, re, unicodedata

paras = json.load(open("/tmp/t20/paras.json"))
RUIDO = re.compile(r"^(Tabela|Nível|Construção|Capítulo|Características|Habilidades de Classe)")

def slug(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")

def limpar(t):
    t = re.sub(r"\*\*", "", t)
    t = re.sub(r"^(• )+", "", t)
    t = re.sub(r"(?<=[a-zà-ú])\s?-\s(?=[a-zà-ú])", "", t)
    return re.sub(r"\s+", " ", t).strip()

def nome_e_texto(t):
    m = re.match(r"([^.]{2,60}?)\.\s+(.*)$", t)
    return (m.group(1).strip(), m.group(2).strip()) if m else (None, t)

def separar_prereq(texto):
    m = re.search(r"\s*Pré-requisitos?:\s*(.+)$", texto)
    if not m: return texto, ""
    return texto[:m.start()].strip(), m.group(1).strip()

def tabela(ps):
    for p in ps:
        if p["texto"].startswith("**Nível Habilidades"):
            t = re.sub(r"\*\*", "", p["texto"]).replace("Nível Habilidades de Classe", "")
            partes = re.split(r"(?<!\d)(\d{1,2})º\s", " " + t)
            niveis = {}
            for i in range(1, len(partes) - 1, 2):
                niveis[int(partes[i])] = re.sub(r"\s+[a-z,.\-]$", "", partes[i + 1].strip())
            return niveis
    return {}

def stats(ps, nome):
    d = {}
    for p in ps:
        t = limpar(p["texto"])
        if t.startswith("Pontos de Vida."): d["pv_texto"] = t.split(".", 1)[1].strip()
        elif t.startswith("Pontos de Mana."): d["pm_texto"] = t.split(".", 1)[1].strip()
        elif t.startswith("Perícias."): d["pericias_texto"] = t.split(".", 1)[1].strip()
        elif t.startswith("Proficiências."):
            d["proficiencias_texto"] = re.sub(r"\s*Habilidades de Classe.*$", "", t.split(".", 1)[1].strip())
    m = re.search(r"começa com\s*(\d+)\s*pontos de vida.*?ganha\s*(\d+)\s*PV", d.get("pv_texto", "") if False else " ".join(limpar(p["texto"]) for p in ps if "Pontos de Vida" in p["texto"][:20]))
    if m: d["pv_inicial"], d["pv_nivel"] = int(m.group(1)), int(m.group(2))
    m = re.search(r"(\d+)\s*PM por n", d.get("pm_texto", ""))
    if m: d["pm_nivel"] = int(m.group(1))
    return d

classes = {}
for nome, ps in paras.items():
    tab = tabela(ps)
    nomes_tabela = {slug(re.sub(r"\s*\+\d+$", "", v2.strip())) for v in tab.values() for v2 in re.split(r",\s*", v)}
    # marcador da lista de poderes
    ini = next((i for i, p in enumerate(ps) if not p["bullet"] and re.match(r"\*\*Poder de ", p["texto"])), None)
    if ini is None:  # Arcanista
        ini = next(i for i, p in enumerate(ps) if p["bullet"] and "Arcano de Batalha" in p["texto"]) - 1
    poderes, habilidades = [], []
    parando = False
    for i, p in enumerate(ps):
        t = limpar(p["texto"])
        if p["bullet"]:
            if i <= ini or parando or p["texto"].startswith("**•") or p["texto"].startswith("• **•"):
                continue
            n, resto = nome_e_texto(t)
            if n is None or len(n.split()) > 5 or n in ("Básica", "Aprimorada", "Superior"):
                if poderes: poderes[-1]["texto"] += " " + t
                continue
            poderes.append({"nome": n, "texto": resto})
        else:
            if RUIDO.match(t) or "Famosos." in t[:40]: continue
            m = re.match(r"\*\*(.+?)\*\*\s*(.*)", p["texto"])
            if not m: continue
            n = limpar(m.group(1)).rstrip(".")
            if n.startswith(("Pontos de ", "Perícias", "Proficiências")): continue
            texto = limpar(m.group(2))
            if i > ini and not parando and poderes and re.search(r"\(.*PM\)$|\(Custo", n):
                poderes[-1]["texto"] += f" {n}. {texto}"
                continue
            if i == ini:
                habilidades.append({"nome": n, "texto": texto}); continue
            if i > ini and not parando and slug(n) in nomes_tabela:
                parando = True
            habilidades.append({"nome": n, "texto": texto})
    for p in poderes:
        p["texto"], p["prerequisitos"] = separar_prereq(p["texto"])
        p["id"] = f"{slug(nome)}-{slug(p['nome'])}"
        p["classe"] = slug(nome)
    classes[nome] = {"id": slug(nome), "nome": nome, **stats(ps, nome), "tabela": tab, "habilidades": habilidades, "poderes": poderes}

json.dump(classes, open("/tmp/t20/classes.json", "w"), ensure_ascii=False, indent=1)
for n, c in classes.items():
    print(f"{n:10} PV {c.get('pv_inicial')}/{c.get('pv_nivel')} PM/nv {c.get('pm_nivel')} níveis:{len(c['tabela'])} habilidades:{len(c['habilidades'])} poderes:{len(c['poderes'])}")
