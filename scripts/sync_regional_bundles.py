#!/usr/bin/env python3
"""
masGlobal — Sync regional bundles from Roamify
===============================================
Inserts/updates the 7 curated regional bundle groups into esim_packages.
Does NOT deactivate or touch any existing packages.

Regions synced (Roamify countryName → stored in countries[]):
  Africa, Asia, Caribbean Islands, Europe, North America, Oceania, South America

Usage:
  # Dry-run (no DB writes):
  ROAMIFY_API_URL="https://api.getroamify.com" \\
  ROAMIFY_API_KEY="<key>" \\
  python3 sync_regional_bundles.py

  # Apply to mas-global-staging (ccnscmuvrtzvwilzycci):
  ROAMIFY_API_URL="https://api.getroamify.com" \\
  ROAMIFY_API_KEY="<key>" \\
  SUPABASE_URL="https://ccnscmuvrtzvwilzycci.supabase.co" \\
  SUPABASE_SERVICE_ROLE_KEY="<service role key>" \\
  python3 sync_regional_bundles.py --apply [--yes]
"""

import os
import sys
import json
import time
import urllib.request

# ── Config ────────────────────────────────────────────────────────────────────

ROAMIFY_API_URL = os.environ.get("ROAMIFY_API_URL", "https://api.getroamify.com")
ROAMIFY_API_KEY = os.environ.get("ROAMIFY_API_KEY")
SUPABASE_URL    = os.environ.get("SUPABASE_URL") or os.environ.get("NEXT_PUBLIC_SUPABASE_URL")
SUPABASE_KEY    = os.environ.get("SUPABASE_SERVICE_ROLE_KEY") or os.environ.get("SUPABASE_SERVICE_KEY")
APPLY           = "--apply" in sys.argv
YES             = "--yes" in sys.argv

PRICE_FACTOR = 2.006

# Exact Roamify countryName values for each region we want to sync.
# "Oceania" (OC, 6 pkgs) is intentionally used instead of "Australasia" (AUNZ).
TARGET_REGIONS = {
    "Africa",
    "Asia",
    "Caribbean Islands",
    "Europe",
    "North America",
    "Oceania",
    "South America",
}

# Mirrors lib/catalog.ts — only these (validity_days, data_gb) combos are allowed.
ALLOWED_DAYS = {3, 7, 15, 20, 30, 60, 90, 365}

VALID_DATA_GB: dict[int, list[float]] = {
    3:   [1, 3, 5],
    7:   [3, 5, 10],
    15:  [5, 10, 20],
    20:  [5, 15, 30],
    30:  [5, 10, 20, 50],
    60:  [25],
    90:  [500],
    365: [15],
}


def is_allowed(validity_days: int, data_gb: float) -> bool:
    if validity_days not in ALLOWED_DAYS:
        return False
    allowed_gb = VALID_DATA_GB.get(validity_days, [])
    return any(abs(data_gb - g) < 0.01 for g in allowed_gb)


# ── Roamify fetch ─────────────────────────────────────────────────────────────

def fetch_roamify_catalog() -> list[dict]:
    if not ROAMIFY_API_KEY:
        print("❌ Falta ROAMIFY_API_KEY. Abortando.")
        sys.exit(1)

    print(f"🔌 Roamify API: {ROAMIFY_API_URL}")
    results = []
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
            print(f"\n❌ Roamify HTTP {e.code}: {e.read().decode()[:200]}")
            sys.exit(1)

        for group in data["data"]["packages"]:
            if group["countryName"] in TARGET_REGIONS:
                results.append(group)

        print(f"   página {page}/{data['pagination']['totalPages']}", end="\r")
        if not data["pagination"]["hasNextPage"]:
            break
        page += 1
        time.sleep(0.1)

    print()
    return results


# ── Curation + pricing ────────────────────────────────────────────────────────

def build_packages(groups: list[dict]) -> list[dict]:
    packages = []
    for group in groups:
        country_name = group["countryName"]
        for p in group["packages"]:
            if p["isUnlimited"]:
                continue  # skip unlimited — not in VALID_DATA_GB
            data_gb = p["dataAmount"] / 1024 if p["dataUnit"] == "MB" else float(p["dataAmount"])
            validity_days = int(p["day"])
            if not is_allowed(validity_days, data_gb):
                continue
            roamify_cost = float(p["price"])
            price_usd = round(roamify_cost * PRICE_FACTOR, 2)
            packages.append({
                "provider":            "roamify",
                "provider_package_id": p["packageId"],
                "name":                f"{data_gb:g} GB - {validity_days} días",
                "countries":           [country_name],   # full name, e.g. 'Africa', 'Europe'
                "regions":             [],
                "data_gb":             data_gb,
                "validity_days":       validity_days,
                "price_usd":           price_usd,
                "currency":            "USD",
                "is_active":           True,
                "metadata": {
                    "roamify_cost": roamify_cost,
                    "withHotspot":  p.get("withHotspot", False),
                },
            })
    return packages


# ── Main ──────────────────────────────────────────────────────────────────────

def main():
    groups = fetch_roamify_catalog()

    found_regions = {g["countryName"] for g in groups}
    missing = TARGET_REGIONS - found_regions
    if missing:
        print(f"⚠️  Regiones no encontradas en Roamify: {missing}")

    packages = build_packages(groups)

    # Summary by region
    print(f"\n📊 Paquetes que {'se insertarían/actualizarían' if not APPLY else 'se insertan/actualizan'} ({len(packages)} total):")
    by_region: dict[str, list] = {}
    for pkg in packages:
        region = pkg["countries"][0]
        by_region.setdefault(region, []).append(pkg)

    for region in sorted(by_region):
        pkgs = by_region[region]
        days = sorted(set(p["validity_days"] for p in pkgs))
        min_price = min(p["price_usd"] for p in pkgs)
        max_price = max(p["price_usd"] for p in pkgs)
        print(f"   {region:20s}  {len(pkgs):3d} paquetes  días={days}  precio ${min_price:.2f}–${max_price:.2f}")

    if not APPLY:
        print("\n🟡 Dry-run. Sin cambios. Agrega --apply para escribir.")
        return

    # ── APPLY ─────────────────────────────────────────────────────────────────
    if not SUPABASE_URL or not SUPABASE_KEY:
        print("\n❌ Falta SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY.")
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

    BATCH = 200
    upserted = 0
    errors = 0
    for i in range(0, len(packages), BATCH):
        batch = packages[i:i + BATCH]
        try:
            supabase.table("esim_packages").upsert(
                batch, on_conflict="provider,provider_package_id"
            ).execute()
            upserted += len(batch)
            print(f"   {upserted}/{len(packages)} upserted…", end="\r")
        except Exception as e:
            errors += len(batch)
            print(f"\n   ❌ Error batch {i}: {e}")

    print(f"\n\n✅ Completado: {upserted} upserted, {errors} errores")


if __name__ == "__main__":
    main()
