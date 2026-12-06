"""Fill actual/result/date of automated rows in docs/tests.csv from docs/evidence/auto-check-results.json.
Rows are linked to checks through the 'evidence' column (auto-check-results.json#Axx[+Ayy]).
Manual and deployed-site rows are not touched."""
import csv, json, re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
res = json.loads((root / "docs/evidence/auto-check-results.json").read_text(encoding="utf-8"))
by = {r["id"]: r for r in res["results"]}
date = res["date"][:10]
p = root / "docs/tests.csv"
rows = list(csv.DictReader(p.open(encoding="utf-8")))
for r in rows:
    m = re.search(r"auto-check-results\.json#([A0-9+]+)", r["evidence"])
    if not m:
        continue
    ids = m.group(1).split("+")
    rs = [by[i] for i in ids if i in by]
    if len(rs) != len(ids):
        continue
    ok = all(x["result"] == "PASS" for x in rs)
    r["result"] = "PASS" if ok else "FAIL"
    r["actual"] = " | ".join(f'{x["id"]} {x["result"]}: {x["detail"][:140]}' for x in rs).replace("\n", " ")
    r["date"] = date
with p.open("w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=["test_id","ac_id","category","steps","expected","actual","result","date","evidence","fix"])
    w.writeheader(); w.writerows(rows)
print("updated", p)
