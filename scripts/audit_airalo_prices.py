#!/usr/bin/env python3
"""
masGlobal — Auditoría de precios vs Airalo
==========================================
Compara el precio actual de cada paquete activo en Supabase contra el
precio de referencia de Airalo en catalogo_definitivo_2026-07-07.csv.

Regla: masGlobal price_usd debe ser <= Airalo_ref * 0.90
Violación: price_usd > Airalo_ref * 0.90

Solo lectura — no modifica nada en la base de datos.

Uso:
  SUPABASE_URL="https://..." SUPABASE_SERVICE_ROLE_KEY="..." \\
  python3 scripts/audit_airalo_prices.py

Opcional: --out=reporte.csv  (por defecto imprime a consola)
"""

from __future__ import annotations

import csv
import json
import os
import re
import sys
import urllib.error
import urllib.request
from collections import defaultdict
from typing import Optional

# ── Config ────────────────────────────────────────────────────────────────────

CSV_PATH   = os.path.join(os.path.dirname(__file__), "catalogo_definitivo_2026-07-07.csv")
SUPA_URL   = os.environ.get("SUPABASE_URL") or os.environ.get("NEXT_PUBLIC_SUPABASE_URL", "")
SUPA_KEY   = os.environ.get("SUPABASE_SERVICE_ROLE_KEY") or os.environ.get("SUPABASE_SERVICE_KEY", "")
THRESHOLD  = 0.90   # masGlobal debe ser <= Airalo * THRESHOLD

OUT_FILE   = None
for arg in sys.argv[1:]:
    if arg.startswith("--out="):
        OUT_FILE = arg.split("=", 1)[1]

if not SUPA_URL or not SUPA_KEY:
    print("❌  Define SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY en el entorno.")
    sys.exit(1)


# ── Supabase REST helper ──────────────────────────────────────────────────────

def supa_get(path: str) -> list:
    url = f"{SUPA_URL.rstrip('/')}/rest/v1/{path}"
    req = urllib.request.Request(url, headers={
        "apikey":        SUPA_KEY,
        "Authorization": f"Bearer {SUPA_KEY}",
        "Accept":        "application/json",
    })
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read())


def fetch_all_packages() -> list:
    """Fetch all active packages from Supabase (paginated, 1000/page)."""
    page, all_pkgs = 0, []
    while True:
        offset = page * 1000
        batch = supa_get(
            f"esim_packages?select=id,name,countries,data_gb,validity_days,price_usd"
            f"&is_active=eq.true&order=id&offset={offset}&limit=1000"
        )
        all_pkgs.extend(batch)
        if len(batch) < 1000:
            break
        page += 1
    return all_pkgs


# ── CSV parsers ───────────────────────────────────────────────────────────────

def parse_price(s: str) -> Optional[float]:
    """'$5.50' → 5.50, '' → None"""
    s = s.strip().lstrip("$").replace(",", "")
    try:
        return float(s)
    except ValueError:
        return None


def parse_data_gb(s: str) -> float:
    """'1GB' → 1.0 | '10GB' → 10.0 | 'Ilimitado' → 0.0"""
    s = s.strip()
    if s.lower() in ("ilimitado", "unlimited"):
        return 0.0
    m = re.search(r"([\d.]+)\s*GB", s, re.IGNORECASE)
    if m:
        return float(m.group(1))
    m = re.search(r"([\d.]+)\s*MB", s, re.IGNORECASE)
    if m:
        return round(float(m.group(1)) / 1024, 4)
    return 0.0


# ── Country name → Supabase countries key mapping ────────────────────────────
# CSV uses English country names; Supabase stores ISO-2 codes (single country)
# or region names (multi-country bundles, e.g. "Europe").
# Region names match directly. Country names need this map.

COUNTRY_NAME_TO_CODE: dict[str, str] = {
    "Afghanistan": "AF", "Albania": "AL", "Algeria": "DZ", "Angola": "AO",
    "Argentina": "AR", "Armenia": "AM", "Australia": "AU", "Austria": "AT",
    "Azerbaijan": "AZ", "Bahrain": "BH", "Bangladesh": "BD", "Belarus": "BY",
    "Belgium": "BE", "Bolivia": "BO", "Bosnia and Herzegovina": "BA", "Botswana": "BW",
    "Brazil": "BR", "Bulgaria": "BG", "Cambodia": "KH", "Cameroon": "CM",
    "Canada": "CA", "Chile": "CL", "China": "CN", "Colombia": "CO",
    "Costa Rica": "CR", "Croatia": "HR", "Cyprus": "CY", "Czech Republic": "CZ",
    "Czechia": "CZ", "Denmark": "DK", "Dominican Republic": "DO", "Ecuador": "EC",
    "Egypt": "EG", "El Salvador": "SV", "Estonia": "EE", "Ethiopia": "ET",
    "Finland": "FI", "France": "FR", "Georgia": "GE", "Germany": "DE",
    "Ghana": "GH", "Greece": "GR", "Guatemala": "GT", "Honduras": "HN",
    "Hungary": "HU", "Iceland": "IS", "India": "IN", "Indonesia": "ID",
    "Iraq": "IQ", "Ireland": "IE", "Israel": "IL", "Italy": "IT",
    "Jamaica": "JM", "Japan": "JP", "Jordan": "JO", "Kazakhstan": "KZ",
    "Kenya": "KE", "Kosovo": "XK", "Kuwait": "KW", "Kyrgyzstan": "KG",
    "Laos": "LA", "Latvia": "LV", "Lebanon": "LB", "Lithuania": "LT",
    "Luxembourg": "LU", "Macau": "MO", "Malaysia": "MY", "Malta": "MT",
    "Mauritius": "MU", "Mexico": "MX", "Moldova": "MD", "Mongolia": "MN",
    "Montenegro": "ME", "Morocco": "MA", "Mozambique": "MZ", "Myanmar": "MM",
    "Nepal": "NP", "Netherlands": "NL", "New Zealand": "NZ", "Nicaragua": "NI",
    "Nigeria": "NG", "North Macedonia": "MK", "Norway": "NO", "Oman": "OM",
    "Pakistan": "PK", "Panama": "PA", "Paraguay": "PY", "Peru": "PE",
    "Philippines": "PH", "Poland": "PL", "Portugal": "PT", "Qatar": "QA",
    "Romania": "RO", "Russia": "RU", "Rwanda": "RW", "Saudi Arabia": "SA",
    "Senegal": "SN", "Serbia": "RS", "Singapore": "SG", "Slovakia": "SK",
    "Slovenia": "SI", "South Africa": "ZA", "South Korea": "KR", "Spain": "ES",
    "Sri Lanka": "LK", "Sweden": "SE", "Switzerland": "CH", "Taiwan": "TW",
    "Tajikistan": "TJ", "Tanzania": "TZ", "Thailand": "TH", "Trinidad and Tobago": "TT",
    "Tunisia": "TN", "Turkey": "TR", "Turkmenistan": "TM", "Uganda": "UG",
    "Ukraine": "UA", "United Arab Emirates": "AE", "United Kingdom": "GB",
    "United States": "US", "Uruguay": "UY", "Uzbekistan": "UZ",
    "Venezuela": "VE", "Vietnam": "VN", "Zimbabwe": "ZW",
    # Region names that appear as-is in Supabase countries[]
    "Africa": "Africa", "Africa Safari": "Africa",
    "Antilles": "Antilles", "Asia": "Asia",
    "Asia Lite": "Asia Lite", "Asia Sprint": "Asia Sprint",
    "Australasia": "Australasia", "Balkans": "Balkans",
    "Caribbean Islands": "Caribbean Islands",
    "Europe": "Europe", "Europe & United States": "Europe & United States",
    "Europe Lite": "Europe Lite", "Europe Plus": "Europe Plus",
    "Europe Sprint": "Europe Sprint", "Global": "Global",
    "Mediterranean": "Mediterranean", "Middle East": "Middle East",
    "North America": "North America", "Oceania": "Oceania",
    "South America": "South America", "Southeast Asia": "Southeast Asia",
    "Southeast Asia 4 Countries": "Southeast Asia 4 Countries",
    "Southeast Asia Premium": "Southeast Asia Premium",
    "Walk the line - North America": "Walk the line - North America",
    "Walk the line - South America": "Walk the line - South America",
}

# Regions stored as-is in countries[] (not ISO codes)
REGION_VALUES = {
    "Africa", "Antilles", "Asia", "Asia Lite", "Asia One Year", "Asia Sprint",
    "Australasia", "Balkans", "Caribbean Islands",
    "Europe", "Europe & United States", "Europe Lite", "Europe Plus", "Europe Sprint",
    "Global", "Global One Year", "Global Plus", "Global Sprint", "Safari Dream",
    "Mediterranean", "Middle East", "North America", "Oceania",
    "South America", "Southeast Asia", "Southeast Asia 4 Countries",
    "Southeast Asia Premium",
    "Walk the line - North America", "Walk the line - South America",
}


def csv_destino_to_supa_key(destino: str) -> Optional[str]:
    """
    Returns the key we'd expect to find in pkg['countries'][0]:
    ISO code for single countries, region string for regions.
    """
    mapped = COUNTRY_NAME_TO_CODE.get(destino)
    if not mapped:
        return None
    return mapped   # may be an ISO code or a region name verbatim


# ── Main ──────────────────────────────────────────────────────────────────────

def main():
    print(f"📂  Leyendo {CSV_PATH} ...")
    with open(CSV_PATH, newline="", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
    print(f"   {len(rows):,} filas en el CSV")

    print("🔌  Conectando a Supabase y descargando paquetes activos ...")
    packages = fetch_all_packages()
    print(f"   {len(packages):,} paquetes activos")

    # Build index: (countries_key, data_gb, validity_days) → list[price_usd]
    # countries_key = pkg['countries'][0] (ISO code or region name)
    pkg_index: dict[tuple, list[float]] = defaultdict(list)
    for p in packages:
        countries = p.get("countries") or []
        if not countries:
            continue
        key = (countries[0], float(p["data_gb"]), int(p["validity_days"]))
        pkg_index[key].append(float(p["price_usd"]))

    # ── Audit loop ───────────────────────────────────────────────────────────

    violations: list[dict] = []
    not_found:  list[dict] = []
    ok_count = 0
    skipped  = 0

    for row in rows:
        destino   = row["Destino"].strip()
        airalo_s  = row["Precio Referencia Airalo"].strip()
        data_s    = row["Cantidad de GB"].strip()
        days_s    = row["Dias"].strip()
        masg_ref  = row["Precio uaira"].strip()

        airalo_price = parse_price(airalo_s)
        if airalo_price is None or airalo_price <= 0:
            skipped += 1
            continue

        data_gb  = parse_data_gb(data_s)
        try:
            days = int(days_s)
        except ValueError:
            skipped += 1
            continue

        supa_key = csv_destino_to_supa_key(destino)
        if supa_key is None:
            not_found.append({"destino": destino, "gb": data_s, "dias": days_s,
                              "airalo": airalo_s, "razon": "sin mapeo ISO"})
            continue

        # Allow Africa Safari → Africa as fallback
        alt_key = None
        if destino == "Africa Safari":
            alt_key = ("Africa", data_gb, days)

        key = (supa_key, data_gb, days)
        prices = pkg_index.get(key) or (pkg_index.get(alt_key) if alt_key else None) or []

        if not prices:
            not_found.append({"destino": destino, "gb": data_s, "dias": days_s,
                              "airalo": airalo_s, "razon": "no encontrado en Supabase"})
            continue

        ceiling     = airalo_price * THRESHOLD
        min_price   = min(prices)
        max_price   = max(prices)
        # Use cheapest current price for comparison (best case for us)
        current     = min_price

        if current > ceiling:
            violations.append({
                "destino":      destino,
                "gb":           data_s,
                "dias":         days_s,
                "airalo_ref":   airalo_price,
                "ceiling_90":   ceiling,
                "current_min":  current,
                "current_max":  max_price,
                "overage":      current - ceiling,
                "masg_csv_ref": parse_price(masg_ref),
            })
        else:
            ok_count += 1

    # ── Report ───────────────────────────────────────────────────────────────

    print("\n" + "=" * 70)
    print("AUDITORÍA DE PRECIOS masGlobal vs Airalo")
    print(f"Regla: masGlobal ≤ Airalo × {THRESHOLD} (al menos 10% más barato)")
    print("=" * 70)
    print(f"\n✅  Paquetes que cumplen la regla:   {ok_count:>6,}")
    print(f"❌  Violaciones (más caros que Airalo × {THRESHOLD}): {len(violations):>4,}")
    print(f"⚠️   No encontrados en Supabase:       {len(not_found):>4,}")
    print(f"⏭️   Filas saltadas (sin precio Airalo):{skipped:>4,}")

    if violations:
        print(f"\n{'─' * 70}")
        print(f"{'VIOLACIONES DETALLADAS':^70}")
        print(f"{'─' * 70}")
        print(f"{'Destino':<30} {'GB':<12} {'Días':>4}  "
              f"{'Airalo':>7}  {'Techo 90%':>9}  {'masG actual':>11}  {'Exceso':>7}")
        print(f"{'─' * 70}")

        # Sort by overage descending
        for v in sorted(violations, key=lambda x: -x["overage"]):
            print(
                f"{v['destino']:<30} {v['gb']:<12} {v['dias']:>4}  "
                f"${v['airalo_ref']:>6.2f}  "
                f"${v['ceiling_90']:>8.2f}  "
                f"${v['current_min']:>10.2f}  "
                f"+${v['overage']:>5.2f}"
            )

        # Group by category
        data_viols = [v for v in violations if parse_data_gb(v["gb"]) > 0]
        unlim_viols = [v for v in violations if parse_data_gb(v["gb"]) == 0]

        print(f"\n  Ilimitado (data_gb=0): {len(unlim_viols)} violaciones")
        print(f"  Planes de datos:        {len(data_viols)} violaciones")

        # Top 10 worst
        if len(violations) > 10:
            print(f"\nTop 10 peores excesos:")
            for v in sorted(violations, key=lambda x: -x["overage"])[:10]:
                print(f"  {v['destino']} · {v['gb']} · {v['dias']}d  "
                      f"→ masG ${v['current_min']:.2f} vs ceiling ${v['ceiling_90']:.2f} "
                      f"(+${v['overage']:.2f})")

    if OUT_FILE:
        with open(OUT_FILE, "w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=[
                "destino", "gb", "dias", "airalo_ref", "ceiling_90",
                "current_min", "current_max", "overage", "masg_csv_ref"
            ])
            writer.writeheader()
            writer.writerows(violations)
        print(f"\n📄  Violaciones exportadas a: {OUT_FILE}")

    print("\n" + "=" * 70)
    print("FIN — este script es solo lectura, no se modificó nada.")
    print("=" * 70 + "\n")


if __name__ == "__main__":
    main()
