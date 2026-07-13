#!/usr/bin/env python3
"""
masGlobal — Aplicar catálogo definitivo (Propuesta_Practica_vs_Airalo_LIVE)
============================================================================

Instrucciones de Od (2026-07-07):
  1. BASE: match (destino, gb, dias) → is_active=true + price_usd para matches,
     is_active=false para paquetes que no aparezcan en el CSV.
  2. 5d/10d/40d: activar normal (is_active=true). lib/catalog.ts ya los incluye
     en ALLOWED_DAYS — el código los muestra en el sitio.
  3. 365d no-15GB:
     - Global: activar + precio del CSV.
     - Regionales (Africa, Africa Safari, Asia, Caribbean Islands, Europe,
       European Union and United Kingdom, Latin America, Middle East and North
       Africa, North America, Oceania): is_active=false (DEACTIVATE_REGIONAL_365).
  4. 578 combos válidos sin paquete en staging: necesita API de producción de
     Roamify. Sin ella, estos paquetes no se crean — se reportan como NO_MATCH.

Uso:
  # 1) Dry-run (sin tocar nada):
  ROAMIFY_API_URL="https://api.getroamify.com" \\
  ROAMIFY_API_KEY="<key de producción de Roamify>" \\
  python3 apply_catalogo_definitivo.py

  # 2) Revisar ./catalogo_dry_run_report.csv

  # 3) Aplicar a STAGING (masGlobal — mas-global-staging ccnscmuvrtzvwilzycci):
  ROAMIFY_API_URL="https://api.getroamify.com" \\
  ROAMIFY_API_KEY="<key de producción de Roamify>" \\
  SUPABASE_URL="https://ccnscmuvrtzvwilzycci.supabase.co" \\
  SUPABASE_SERVICE_ROLE_KEY="<service role key de mas-global-staging>" \\
  python3 apply_catalogo_definitivo.py --apply

Notas:
  - La API de Roamify a consultar SIEMPRE debe ser producción (api.getroamify.com).
  - SUPABASE_URL/KEY deben apuntar a mas-global-staging (ccnscmuvrtzvwilzycci) — el script
    imprime el host y pide confirmación antes de escribir.
  - Scotland, Azores, Madeira, Canary Islands → hasValidCountries() los excluye
    del sitio (códigos de subdivisión), aunque el precio se actualice en la BD.
"""

import csv
import os
import re
import sys
import time
import urllib.request
import json
from collections import defaultdict

CSV_PATH    = "./catalogo_definitivo_2026-07-07.csv"
REPORT_PATH = "./catalogo_dry_run_report.csv"
COST_TOLERANCE_PCT = 8.0

ROAMIFY_API_URL = os.environ.get("ROAMIFY_API_URL", "https://api.getroamify.com")
ROAMIFY_API_KEY = os.environ.get("ROAMIFY_API_KEY")
SUPABASE_URL    = os.environ.get("SUPABASE_URL") or os.environ.get("NEXT_PUBLIC_SUPABASE_URL")
SUPABASE_KEY    = os.environ.get("SUPABASE_SERVICE_ROLE_KEY") or os.environ.get("SUPABASE_SERVICE_KEY")
APPLY           = "--apply" in sys.argv
YES             = "--yes" in sys.argv

# Regiones con 365d que van a is_active=false aunque estén en el CSV.
DEACTIVATE_365_REGIONS = {
    "africa", "africa safari", "asia", "caribbean islands", "europe",
    "european union and united kingdom", "latin america",
    "middle east and north africa", "north america", "oceania",
}


# ── 1. Leer CSV ──────────────────────────────────────────────────────────

def parse_money(v: str):
    v = v.replace("$", "").replace(",", "").strip()
    return float(v) if v else None

def load_csv(path):
    rows = []
    with open(path, encoding="utf-8") as f:
        for r in csv.DictReader(f):
            destino  = r["Destino"].strip()
            gb_raw   = r["Cantidad de GB"].strip()
            is_unl   = "ilimitado" in gb_raw.lower()
            gb       = None if is_unl else float(gb_raw.upper().replace("GB", ""))
            dias     = int(r["Dias"])
            # Instrucción #3: regiones con 365d (excepto Global) → DEACTIVATE
            force_deactivate = (
                dias == 365
                and not is_unl
                and destino.lower() in DEACTIVATE_365_REGIONS
            )
            rows.append({
                "destino":          destino,
                "is_unlimited":     is_unl,
                "gb":               gb,
                "dias":             dias,
                "precio_airalo_ref":parse_money(r["Precio Referencia Airalo"]),
                "costo_roamify":    parse_money(r["Costo Roamify"]),
                "precio_uaira":     parse_money(r["Precio uaira"]),
                "force_deactivate": force_deactivate,
            })
    return rows


# ── 2. Roamify — inventario en vivo ─────────────────────────────────────

def fetch_roamify_catalog():
    if not ROAMIFY_API_KEY:
        print("❌ Falta ROAMIFY_API_KEY (debe ser la clave de PRODUCCIÓN). Abortando.")
        sys.exit(1)

    print(f"🔌 Roamify API: {ROAMIFY_API_URL}")
    all_packages = []
    page = 1
    while True:
        req = urllib.request.Request(
            f"{ROAMIFY_API_URL}/api/esim/packages?page={page}",
            headers={"Authorization": f"Bearer {ROAMIFY_API_KEY}"},
        )
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                data = json.loads(resp.read())
        except urllib.error.HTTPError as e:
            body = e.read().decode()
            print(f"\n❌ Roamify HTTP {e.code}: {body[:300]}")
            if e.code == 401 or e.code == 404:
                print("   → La key puede ser de sandbox (api-dev.getroamify.com), no de producción.")
            sys.exit(1)

        for group in data["data"]["packages"]:
            for p in group["packages"]:
                gb = 0.0
                if not p["isUnlimited"]:
                    gb = p["dataAmount"] / 1024 if p["dataUnit"] == "MB" else p["dataAmount"]
                all_packages.append({
                    "packageId":   p["packageId"],
                    "countryName": group["countryName"].strip(),
                    "countryCode": group["countryCode"],
                    "day":         p["day"],
                    "price":       p["price"],
                    "isUnlimited": p["isUnlimited"],
                    "gb":          gb,
                    "plan":        p.get("plan"),
                    "withHotspot": p.get("withHotspot"),
                })
        print(f"   página {page}/{data['pagination']['totalPages']}", end="\r")
        if not data["pagination"]["hasNextPage"]:
            break
        page += 1
        time.sleep(0.1)
    print(f"\n✅ {len(all_packages):,} paquetes vivos obtenidos de Roamify")
    return all_packages


# CSV uses some country names that differ from Roamify's countryName.
# Map CSV name (lowercase) → Roamify countryName (exact case).
CSV_NAME_ALIASES = {
    "cote d'ivoire":            "Ivory Coast",
    "curaçao":                  "Curacao",
    "guinea-bissau":            "Guinea Bissau",
    "latin america":            "South America",
    "macao":                    "Macau",
    "marie-galante":            "Marie Galante",
    "palestine, state of":      "Palestine",
    "republic of the congo":    "Congo",
    "saint martin (french part)": "Saint Martin(French Part)",
    "timor - leste":            "Timor-Leste",
    "virgin islands (u.s.)":    "US Virgin Islands",
}

# Roamify uses different product names for annual (365d) packages.
# Applies only when dias == 365. "global" → activate; "asia" → matched but
# force_deactivate=True will set DEACTIVATE_REGIONAL_365 on it.
CSV_NAME_ALIASES_365 = {
    "global": "Global One Year",
    "asia":   "Asia One Year",
}


def index_catalog(packages):
    idx = defaultdict(list)
    for p in packages:
        idx[(p["countryName"].strip().lower(), p["day"])].append(p)
    return idx


# ── 3. Matching ──────────────────────────────────────────────────────────

def match_row(row, by_country_day):
    dest_lower = row["destino"].strip().lower()
    # Normalize CSV name → Roamify name before lookup
    if row["dias"] == 365 and dest_lower in CSV_NAME_ALIASES_365:
        lookup = CSV_NAME_ALIASES_365[dest_lower].lower()
    elif dest_lower in CSV_NAME_ALIASES:
        lookup = CSV_NAME_ALIASES[dest_lower].lower()
    else:
        lookup = dest_lower
    key        = (lookup, row["dias"])
    candidates = by_country_day.get(key, [])

    if row["is_unlimited"]:
        candidates = [c for c in candidates if c["isUnlimited"]]
        if not candidates:
            return {"action": "NO_MATCH", "detail": "sin paquetes ilimitados vivos para este país+días"}
        best     = min(candidates, key=lambda c: abs(c["price"] - row["costo_roamify"]))
        diff_pct = abs(best["price"] - row["costo_roamify"]) / max(best["price"], 0.01) * 100
        if len(candidates) > 1 and diff_pct > COST_TOLERANCE_PCT:
            alt = "; ".join(f"{c['packageId']}(${c['price']:.2f})" for c in candidates)
            return {
                "action": "AMBIGUOUS_UNLIMITED",
                "detail": f"CSV costo=${row['costo_roamify']:.2f}, mejor=${best['price']:.2f} ({diff_pct:.1f}%). Candidatos: {alt}",
                "package": best,
            }
        return {"action": "UPDATE_PRICE", "detail": f"costo diff {diff_pct:.1f}%", "package": best}

    candidates = [c for c in candidates if not c["isUnlimited"] and abs(c["gb"] - row["gb"]) < 0.01]
    if not candidates:
        return {"action": "NO_MATCH", "detail": "sin paquete fijo vivo para este país+días+GB"}
    best = min(candidates, key=lambda c: c["price"])
    if len(candidates) > 1:
        spread = max(c["price"] for c in candidates) - min(c["price"] for c in candidates)
        if spread / max(best["price"], 0.01) > 0.15:
            return {
                "action": "COST_MISMATCH",
                "detail": f"{len(candidates)} candidatos spread ${spread:.2f}, tomé el más barato",
                "package": best,
            }
    return {"action": "UPDATE_PRICE", "detail": "ok", "package": best}


# ── 4. Reporte / ejecución ─────────────────────────────────────────────

def main():
    rows     = load_csv(CSV_PATH)
    print(f"📂 {len(rows):,} filas en {CSV_PATH}")

    packages        = fetch_roamify_catalog()
    by_country_day  = index_catalog(packages)

    report           = []
    keep_pkg_ids     = {}   # packageId → {price_usd, ...}
    deactivate_365_r = []   # packageIds que van a is_active=false por regla 365/regional
    unmatched_dests  = set()

    for row in rows:
        result = match_row(row, by_country_day)
        pkg    = result.get("package")

        # Instrucción #3: override → deactivate si es regional con 365d
        if row["force_deactivate"] and pkg and result["action"] in ("UPDATE_PRICE", "COST_MISMATCH", "AMBIGUOUS_UNLIMITED"):
            result = {"action": "DEACTIVATE_REGIONAL_365", "detail": "365d regional → is_active=false per Od", "package": pkg}

        report.append({
            "destino":            row["destino"],
            "dias":               row["dias"],
            "gb":                 "Ilimitado" if row["is_unlimited"] else row["gb"],
            "costo_roamify_csv":  row["costo_roamify"],
            "precio_uaira_csv":   row["precio_uaira"],
            "action":             result["action"],
            "detail":             result["detail"],
            "package_id":         pkg["packageId"] if pkg else "",
            "live_cost":          pkg["price"] if pkg else "",
        })

        if result["action"] == "NO_MATCH":
            unmatched_dests.add(row["destino"])

        if result["action"] == "DEACTIVATE_REGIONAL_365" and pkg:
            deactivate_365_r.append(pkg["packageId"])
        elif result["action"] in ("UPDATE_PRICE", "COST_MISMATCH") and pkg:
            keep_pkg_ids[pkg["packageId"]] = {
                "price_usd":     row["precio_uaira"],
                "data_gb":       pkg["gb"],
                "validity_days": pkg["day"],
                "roamify_cost":  pkg["price"],
                "countries":     [pkg["countryCode"]],
                "withHotspot":   pkg.get("withHotspot", False),
            }

    with open(REPORT_PATH, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(report[0].keys()))
        w.writeheader()
        w.writerows(report)

    counts = defaultdict(int)
    for r in report:
        counts[r["action"]] += 1

    print(f"\n📊 Resumen dry-run → {REPORT_PATH}")
    for action, n in sorted(counts.items()):
        print(f"   {action:30s} {n:5d}")
    if unmatched_dests:
        print(f"\n   Destinos sin match en Roamify ({len(unmatched_dests)}):")
        for d in sorted(unmatched_dests):
            print(f"     - {d}")

    if not APPLY:
        print("\n🟡 Dry-run completo. Sin cambios. Agrega --apply para ejecutar.")
        return

    # ── APPLY ──────────────────────────────────────────────────────────────
    if not SUPABASE_URL or not SUPABASE_KEY:
        print("\n❌ Falta SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY. Abortando.")
        sys.exit(1)

    print(f"\n⚠️  Vas a escribir en Supabase: {SUPABASE_URL}")
    if YES:
        print("   (--yes) Confirmado automáticamente.")
    else:
        confirm = input("   Escribe SI para confirmar (debe ser mas-global-staging ccnscmuvrtzvwilzycci): ")
        if confirm.strip().upper() != "SI":
            print("Cancelado.")
            return

    from supabase import create_client
    supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

    print("\n📥 Leyendo esim_packages actuales (provider=roamify) en staging...")
    existing_by_pid = {}
    PAGE = 1000
    offset = 0
    while True:
        batch = supabase.table("esim_packages").select("id, provider_package_id, metadata") \
            .eq("provider", "roamify").range(offset, offset + PAGE - 1).execute().data
        for row in batch:
            existing_by_pid[row["provider_package_id"]] = row
        if len(batch) < PAGE:
            break
        offset += PAGE
    print(f"   {len(existing_by_pid):,} paquetes roamify en staging")

    # A) Paquetes del catálogo → is_active=true + precio
    print(f"\n💲 Activando/actualizando {len(keep_pkg_ids):,} paquetes...")
    updated, inserted = 0, 0
    for pid, info in keep_pkg_ids.items():
        row = existing_by_pid.get(pid)
        if row:
            meta = row.get("metadata") or {}
            meta["roamify_cost"] = info["roamify_cost"]
            if info["withHotspot"]:
                meta["withHotspot"] = True
            supabase.table("esim_packages").update({
                "price_usd": info["price_usd"],
                "is_active": True,
                "metadata":  meta,
            }).eq("id", row["id"]).execute()
            updated += 1
        else:
            supabase.table("esim_packages").insert({
                "provider":            "roamify",
                "provider_package_id": pid,
                "name": (f"Ilimitado - {info['validity_days']} días" if info["data_gb"] == 0
                         else f"{info['data_gb']} GB - {info['validity_days']} días"),
                "countries":    info["countries"],
                "regions":      [],
                "data_gb":      info["data_gb"],
                "validity_days":info["validity_days"],
                "price_usd":    info["price_usd"],
                "currency":     "USD",
                "is_active":    True,
                "metadata":     {"roamify_cost": info["roamify_cost"], "withHotspot": info.get("withHotspot", False)},
            }).execute()
            inserted += 1
    print(f"   {updated:,} actualizados, {inserted:,} nuevos")

    # B) Regionales 365d → is_active=false (instrucción #3)
    if deactivate_365_r:
        print(f"\n🔕 Desactivando {len(deactivate_365_r):,} paquetes regionales 365d...")
        r365_ids = [existing_by_pid[pid]["id"] for pid in deactivate_365_r if pid in existing_by_pid]
        BATCH = 500
        for i in range(0, len(r365_ids), BATCH):
            supabase.table("esim_packages").update({"is_active": False}).in_("id", r365_ids[i:i+BATCH]).execute()
        print(f"   {len(r365_ids):,} desactivados")

    # C) Todo lo demás en staging → is_active=false
    all_keep = set(keep_pkg_ids.keys())
    to_deactivate = [row["id"] for pid, row in existing_by_pid.items() if pid not in all_keep]
    print(f"\n🗑️  Desactivando {len(to_deactivate):,} paquetes fuera del catálogo definitivo...")
    for i in range(0, len(to_deactivate), 500):
        supabase.table("esim_packages").update({"is_active": False}).in_("id", to_deactivate[i:i+500]).execute()

    # Conteo final
    counts_final = supabase.table("esim_packages").select("is_active", count="exact", head=True).execute()
    active_count   = supabase.table("esim_packages").select("*", count="exact", head=True).eq("is_active", True).execute()
    inactive_count = supabase.table("esim_packages").select("*", count="exact", head=True).eq("is_active", False).execute()
    print(f"\n✅ Completado:")
    print(f"   Activos:    {active_count.count:,}")
    print(f"   Inactivos:  {inactive_count.count:,}")
    print(f"   Nuevos insertados: {inserted:,}")
    print(f"   Actualizados:      {updated:,}")
    print(f"   Desactivados:      {len(to_deactivate) + len(r365_ids if deactivate_365_r else []):,}")


if __name__ == "__main__":
    main()
