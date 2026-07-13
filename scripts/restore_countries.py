#!/usr/bin/env python3
"""
Restaura el campo countries[] de nombres completos → códigos ISO alpha-2.
update_prices.py sobrescribió countries con el nombre de la columna 'country' del CSV
(ej. "Mexico") en lugar del código ISO original (ej. "MX").
"""

import os, re, sys
import pandas as pd
import pycountry
from supabase import create_client

SUPABASE_URL = os.environ.get("NEXT_PUBLIC_SUPABASE_URL")
SUPABASE_KEY = os.environ.get("SUPABASE_SERVICE_ROLE_KEY")
if not SUPABASE_URL or not SUPABASE_KEY:
    print("❌ Faltan variables de entorno")
    sys.exit(1)

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)
df = pd.read_csv("./partner-esim-price__8_.csv")

# Overrides manuales para nombres que pycountry no resuelve
MANUAL = {
    'Cape Verde':                           'CV',
    'Ivory Coast':                          'CI',
    'Kosovo':                               'XK',
    'Palestine':                            'PS',
    'North Macedonia':                      'MK',
    'Reunion':                              'RE',
    'Sint Maarten':                         'SX',
    'South Sudan':                          'SS',
    'Timor Leste':                          'TL',
    'Curacao':                              'CW',
    'Martinique':                           'MQ',
    'Guadeloupe':                           'GP',
    'French Guiana':                        'GF',
    'Guinea Bissau':                        'GW',
    'Macau':                                'MO',
    'Northern Mariana Islands and Saipan':  'MP',
    'US Virgin Islands':                    'VI',
    'Saint Martin(French Part)':            'MF',
    'Marie Galante':                        'GP',
    'Democratic Republic of the Congo':     'CD',
    'Iran (Islamic Republic of)':           'IR',
    'Turkey':                               'TR',
    'Northern Cyprus':                      'CY',
    'Azores':                               'PT',
    'Canary Islands':                       'ES',
    # Variantes de país único → mismo código base
    'Australia Alt':                        'AU',
    'Bahrain Alt':                          'BH',
    'China Alt':                            'CN',
    'China Explorer':                       'CN',
    'China Mainland':                       'CN',
    'China Mainland Alt':                   'CN',
    'Egypt Alt':                            'EG',
    'Egypt Premium':                        'EG',
    'India Alt':                            'IN',
    'Japan KDDI':                           'JP',
    'Japan Lite':                           'JP',
    'Japan Local':                          'JP',
    'Kuwait Alt':                           'KW',
    'New Zealand Premium':                  'NZ',
    'Oman Alt':                             'OM',
    'Oman Premium':                         'OM',
    'Philippines Alt':                      'PH',
    'Qatar Alt':                            'QA',
    'Russia Alt':                           'RU',
    'Russia Lite':                          'RU',
    'Russia Lite Alt':                      'RU',
    'Russia Premium':                       'RU',
    'Saudi Arabia Alt':                     'SA',
    'South Africa Alt':                     'ZA',
    'South Korea Local':                    'KR',
    'Sri Lanka Alt':                        'LK',
    'Taiwan Alt':                           'TW',
    'Tunisia Alt':                          'TN',
    'Tunisia Premium':                      'TN',
    'United Arab Emirates Alt':             'AE',
    'United States Alt':                    'US',
    'United States Lite':                   'US',
    'Vietnam Local':                        'VN',
    # Regionales/globales — se omiten (no eran países ISO en la BD original)
    'Africa':                               None,
    'Antilles':                             None,
    'Asia':                                 None,
    'Asia Lite':                            None,
    'Asia One Year':                        None,
    'Asia Sprint':                          None,
    'Australasia':                          None,
    'Balkans':                              None,
    'Caribbean Islands':                    None,
    'Europe':                               None,
    'Europe & United States':               None,
    'Europe Lite':                          None,
    'Europe Plus':                          None,
    'Europe Sprint':                        None,
    'Global':                               None,
    'Global One Year':                      None,
    'Global Plus':                          None,
    'Global Sprint':                        None,
    'Mediterranean':                        None,
    'Middle East':                          None,
    'North America':                        None,
    'Oceania':                              None,
    'Safari Dream':                         None,
    'South America':                        None,
    'Southeast Asia':                       None,
    'Southeast Asia 4 Countries':           None,
    'Southeast Asia Premium':               None,
    'Walk the line - North America':        None,
    'Walk the line - South America':        None,
}

def to_iso(name):
    if name in MANUAL:
        return MANUAL[name]
    try:
        return pycountry.countries.search_fuzzy(name)[0].alpha_2
    except LookupError:
        return None

# Construir mapping completo
mapping = {}
unknown = []
for name in df['country'].unique():
    code = to_iso(name)
    mapping[name] = code
    if code is None and name not in MANUAL:
        unknown.append(name)

if unknown:
    print(f"⚠️  Sin mapeo (se omitirán): {unknown}")

mapped = {n: c for n, c in mapping.items() if c is not None}
skipped = [n for n, c in mapping.items() if c is None]
print(f"\n✅ {len(mapped)} países mapeados | ⏭️  {len(skipped)} regionales/especiales omitidos\n")

# Actualizar BD
ok = 0
errors = 0
for name, iso in mapped.items():
    try:
        supabase.table("esim_packages") \
            .update({"countries": [iso]}) \
            .contains("countries", [name]) \
            .execute()
        ok += 1
        print(f"  ✓ {name:40s} → [{iso}]")
    except Exception as e:
        errors += 1
        print(f"  ✗ {name}: {e}")

print(f"\n✅ Completado: {ok} actualizados, {errors} errores")
