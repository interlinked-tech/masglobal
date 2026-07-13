#!/usr/bin/env python3
"""
Consulta Roamify y reporta los grupos en GLOBAL_VALUES.
Solo lectura — no escribe nada en Supabase.
Uso:
  ROAMIFY_API_KEY="..." python3 scripts/audit_global_bundles.py
"""
import os, sys, json, time, urllib.request, urllib.error

API_KEY  = os.environ.get("ROAMIFY_API_KEY", "")
BASE_URL = os.environ.get("ROAMIFY_API_URL", "https://api.getroamify.com")

if not API_KEY:
    sys.exit("Falta ROAMIFY_API_KEY")

GLOBAL_VALUES = {"Global", "Global One Year", "Global Plus", "Global Sprint", "Safari Dream"}

ALLOWED_DAYS  = {3, 7, 15, 20, 30, 60, 90, 365}
VALID_DATA_GB = {
    3: [1,3,5], 7: [3,5,10], 15: [5,10,20], 20: [5,15,30],
    30: [5,10,20,50], 60: [25], 90: [500], 365: [15],
}
FACTOR = 2.006

def passes(days, gb):
    return days in ALLOWED_DAYS and any(abs(gb - g) < 0.01 for g in VALID_DATA_GB.get(days, []))

found = {}
page  = 1
while True:
    req = urllib.request.Request(
        f"{BASE_URL}/api/esim/packages?page={page}",
        headers={"Authorization": f"Bearer {API_KEY}"},
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            data = json.loads(r.read())
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code}: {e.read().decode()[:200]}")
    for g in data["data"]["packages"]:
        if g["countryName"] in GLOBAL_VALUES:
            found.setdefault(g["countryName"], []).append(g)
    pag = data["pagination"]
    print(f"  página {page}/{pag['totalPages']}", end="\r", flush=True)
    if not pag["hasNextPage"]:
        break
    page += 1
    time.sleep(0.1)
print()

if not found:
    print("⚠️  Ningún grupo con GLOBAL_VALUES en el catálogo actual de Roamify.")
    sys.exit(0)

PASS = 2.006
for name in sorted(found):
    groups = found[name]
    pkgs   = [p for g in groups for p in g["packages"]]
    data_p = [p for p in pkgs if not p["isUnlimited"]]
    ul_p   = [p for p in pkgs if  p["isUnlimited"]]

    costs_all = [float(p["price"]) for p in pkgs]
    ok_data   = [(int(p["day"]),
                  p["dataAmount"]/1024 if p["dataUnit"]=="MB" else float(p["dataAmount"]),
                  float(p["price"]))
                 for p in data_p
                 if passes(int(p["day"]),
                           p["dataAmount"]/1024 if p["dataUnit"]=="MB" else float(p["dataAmount"]))]
    ok_ul     = [float(p["price"]) for p in ul_p if int(p["day"]) in ALLOWED_DAYS]
    ok_prices = [round(c * FACTOR, 2) for _, _, c in ok_data] + [round(c * FACTOR, 2) for c in ok_ul]

    print(f"\n{'─'*60}")
    print(f"  countryName : {name}")
    print(f"  countryCode : {groups[0]['countryCode']}")
    print(f"  geography   : {groups[0]['geography']}")
    print(f"  total pkgs  : {len(pkgs)}  (data: {len(data_p)}, unlimited: {len(ul_p)})")
    if costs_all:
        print(f"  costo Roamify: ${min(costs_all):.2f} – ${max(costs_all):.2f}")
    print(f"  pasan filtro: {len(ok_prices)} paquetes", end="")
    if ok_prices:
        print(f"  →  precio final ${min(ok_prices):.2f} – ${max(ok_prices):.2f}")
    else:
        print()

    if ok_data:
        print(f"  {'days':>4}  {'gb':>5}  {'costo':>7}  {'precio':>8}")
        for days, gb, cost in sorted(ok_data):
            print(f"  {days:>4}  {gb:>5.1f}  ${cost:>6.2f}  ${round(cost*FACTOR,2):>7.2f}")
    if ok_ul:
        print(f"  (unlimited ok: {len(ok_ul)} pkgs, costo ${min(ok_ul):.2f}–${max(ok_ul):.2f})")
