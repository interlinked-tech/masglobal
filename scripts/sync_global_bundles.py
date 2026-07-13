#!/usr/bin/env python3
"""
masGlobal — Sync global bundles from Roamify
=============================================
Inserts/updates the curated global packages into esim_packages.
Four Roamify groups are consolidated into a single 'Global' offer:
  Global (GLO), Global Plus (GLP), Global Sprint (GLS), Global One Year (GLY)
Safari Dream is intentionally excluded.

When the same (validity_days, data_gb) combo exists across groups, only
the cheapest Roamify cost survives (dedup before upsert — no duplicates).
All packages are stored with countries=['Global'] regardless of source group.

Does NOT deactivate or touch any existing packages.

Usage:
  # Dry-run (no DB writes):
  ROAMIFY_API_KEY="..." python3 sync_global_bundles.py

  # Apply to mas-global-staging:
  ROAMIFY_API_KEY="..." \\
  SUPABASE_URL="https://ccnscmuvrtzvwilzycci.supabase.co" \\
  SUPABASE_SERVICE_ROLE_KEY="..." \\
  python3 sync_global_bundles.py --apply [--yes]
"""

import os
import sys
import json
import time
import urllib.request
import urllib.error

# ── Config ──────────────────────────────────────────���─────────────────────────

ROAMIFY_API_URL = os.environ.get("ROAMIFY_API_URL", "https://api.getroamify.com")
ROAMIFY_API_KEY = os.environ.get("ROAMIFY_API_KEY")
SUPABASE_URL    = os.environ.get("SUPABASE_URL") or os.environ.get("NEXT_PUBLIC_SUPABASE_URL")
SUPABASE_KEY    = os.environ.get("SUPABASE_SERVICE_ROLE_KEY") or os.environ.get("SUPABASE_SERVICE_KEY")
APPLY           = "--apply" in sys.argv
YES             = "--yes"   in sys.argv

PRICE_FACTOR = 2.006

# Roamify countryName values to sync. Safari Dream (SFD) excluded by design.
TARGET_NAMES = {"Global", "Global One Year", "Global Plus", "Global Sprint"}

ALLOWED_DAYS: set[int] = {3, 7, 15, 20, 30, 60, 90, 365}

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
    return any(abs(data_gb - g) < 0.01 for g in VALID_DATA_GB.get(validity_days, []))


# ── Roamify fetch ───────────���─────────────────────────────────────────────────

def fetch_global_groups() -> list[dict]:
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
            if group["countryName"] in TARGET_NAMES:
                results.append(group)

        pag = data["pagination"]
        print(f"   página {page}/{pag['totalPages']}", end="\r", flush=True)
        if not pag["hasNextPage"]:
            break
        page += 1
        time.sleep(0.1)
    print()
    return results


# ── Curation + dedup ──────────────────────────────────────���───────────────────

def build_packages(groups: list[dict]) -> list[dict]:
    """
    For each (validity_days, data_gb) combo across all TARGET_NAMES groups,
    keep only the package with the lowest Roamify cost. Store countries=['Global'].
    """
    # best[(days, gb)] = (roamify_cost, provider_package_id, withHotspot)
    best: dict[tuple, tuple] = {}

    for group in groups:
        for p in group["packages"]:
            if p["isUnlimited"]:
                continue
            data_gb      = p["dataAmount"] / 1024 if p["dataUnit"] == "MB" else float(p["dataAmount"])
            validity_days = int(p["day"])
            if not is_allowed(validity_days, data_gb):
                continue
            roamify_cost = float(p["price"])
            key          = (validity_days, data_gb)
            if key not in best or roamify_cost < best[key][0]:
                best[key] = (roamify_cost, p["packageId"], bool(p.get("withHotspot", False)))

    packages = []
    for (validity_days, data_gb), (roamify_cost, package_id, with_hotspot) in sorted(best.items()):
        packages.append({
            "provider":            "roamify",
            "provider_package_id": package_id,
            "name":                f"{data_gb:g} GB - {validity_days} días",
            "countries":           ["Global"],
            "regions":             [],
            "data_gb":             data_gb,
            "validity_days":       validity_days,
            "price_usd":           round(roamify_cost * PRICE_FACTOR, 2),
            "currency":            "USD",
            "is_active":           True,
            "metadata": {
                "roamify_cost": roamify_cost,
                "withHotspot":  with_hotspot,
            },
        })
    return packages


# ── Main ──────────────────────────────────────────────────────────────────────

def main():
    groups = fetch_global_groups()

    found_names = {g["countryName"] for g in groups}
    missing     = TARGET_NAMES - found_names
    if missing:
        print(f"⚠️  Grupos no encontrados en Roamify: {missing}")
    if found_names:
        print(f"✅ Grupos encontrados: {sorted(found_names)}")

    # Raw count before dedup
    raw_passing = 0
    for group in groups:
        for p in group["packages"]:
            if p["isUnlimited"]:
                continue
            data_gb       = p["dataAmount"] / 1024 if p["dataUnit"] == "MB" else float(p["dataAmount"])
            validity_days = int(p["day"])
            if is_allowed(validity_days, data_gb):
                raw_passing += 1

    packages = build_packages(groups)

    print(f"\n📊 Paquetes que {'se insertarían/actualizarían' if not APPLY else 'se insertan/actualizan'}:")
    print(f"   Pasan filtros (pre-dedup) : {raw_passing}")
    print(f"   Después de dedup          : {len(packages)}")
    if packages:
        prices = [p["price_usd"] for p in packages]
        print(f"   Rango precio final        : ${min(prices):.2f} – ${max(prices):.2f} USD")

    if packages:
        print(f"\n   {'days':>4}  {'gb':>5}  {'costo':>7}  {'precio':>8}")
        for p in packages:
            cost = p["metadata"]["roamify_cost"]
            print(f"   {p['validity_days']:>4}  {p['data_gb']:>5.1f}  ${cost:>6.2f}  ${p['price_usd']:>7.2f}")

    if not APPLY:
        print("\n🟡 Dry-run. Sin cambios. Agrega --apply para escribir.")
        return

    # ── APPLY ──────────────��──────────────────────────────────────────────────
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

    BATCH    = 200
    upserted = 0
    errors   = 0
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
