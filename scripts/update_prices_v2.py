#!/usr/bin/env python3
"""
masGlobal — Actualización de precios curados
Lee curated_prices_final.csv donde uaira_price ya está calculado.
Solo actualiza price_usd, data_gb, validity_days, name, metadata.
No toca countries, regions ni ningún otro campo geográfico.
"""

import os
import sys
import re
import pandas as pd
from supabase import create_client

CSV_PATH = "./curated_prices_final.csv"

SUPABASE_URL = os.environ.get("NEXT_PUBLIC_SUPABASE_URL") or os.environ.get("SUPABASE_URL")
SUPABASE_KEY = os.environ.get("SUPABASE_SERVICE_ROLE_KEY") or os.environ.get("SUPABASE_SERVICE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    print("❌ Error: define SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY")
    sys.exit(1)

print("🔌 Conectando a Supabase...")
supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

print(f"📂 Leyendo {CSV_PATH}...")
df = pd.read_csv(CSV_PATH)
print(f"   {len(df):,} paquetes en {df['country'].nunique()} países")

def parse_data_gb(label: str) -> float:
    label = str(label)
    if 'unlimited' in label.lower():
        return 0.0
    m = re.search(r'([\d.]+)\s*GB', label, re.IGNORECASE)
    if m:
        return float(m.group(1))
    m = re.search(r'([\d.]+)\s*MB', label, re.IGNORECASE)
    if m:
        return round(float(m.group(1)) / 1024, 4)
    return 0.0

df['data_gb'] = df['dataLabel'].apply(parse_data_gb)

print(f"\n🚀 Actualizando precios en Supabase...")

BATCH_SIZE = 500
total   = len(df)
updated = 0
errors  = 0

for i in range(0, total, BATCH_SIZE):
    batch = df.iloc[i:i + BATCH_SIZE]
    seen_ids = set()
    records  = []
    for _, row in batch.iterrows():
        pid = str(row["id"])
        if pid in seen_ids:
            continue
        seen_ids.add(pid)
        records.append({
            "provider_package_id": pid,
            "provider":            "roamify",
            "name":                row["dataLabel"],
            "data_gb":             float(row["data_gb"]),
            "validity_days":       int(row["validity"]),
            "price_usd":           float(row["uaira_price"]),
            "currency":            "USD",
            "is_active":           True,
            "metadata": {
                "roamify_cost": float(row["roamify_cost"]),
                "data_label":   row["dataLabel"],
                "call_label":   row["callLabel"],
                "sms_label":    row["smsLabel"],
            },
        })
    try:
        supabase.table("esim_packages").upsert(records, on_conflict="provider_package_id").execute()
        updated += len(records)
        pct = (i + len(batch)) / total * 100
        print(f"   [{pct:.0f}%] {updated:,}/{total:,} paquetes", end="\r")
    except Exception as e:
        errors += len(records)
        print(f"\n   ❌ Error batch {i}: {e}")

print(f"\n\n✅ Completado: {updated:,} actualizados, {errors:,} errores")
