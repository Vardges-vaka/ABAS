"""Build the menu Excel sheet and web-size photos from scrape/careem/menu.json.
Run from anywhere: python scripts/build_menu_assets.py"""
import json, re
from pathlib import Path
from PIL import Image
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'scrape' / 'careem'
OUT_IMG = ROOT / 'public' / 'images' / 'menu'
OUT_IMG.mkdir(parents=True, exist_ok=True)
data = json.loads((SRC / 'menu.json').read_text(encoding='utf-8'))
items = data['items']

def slug(s): return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

# Likely ingredients/allergens by keyword. ALL marked "to confirm with restaurant".
RULES = [
  ('hummus|mutabal|baba', 'Chickpeas or eggplant, tahini, lemon, garlic, olive oil', 'Sesame'),
  ('garlic cream', 'Garlic, oil, lemon, salt', 'Possibly egg'),
  ('fattoush', 'Lettuce, tomato, cucumber, radish, herbs, fried bread, sumac, pomegranate molasses', 'Gluten'),
  ('tabbouleh', 'Parsley, mint, tomato, bulgur, olive oil, lemon', 'Gluten'),
  ('arabic salad', 'Tomato, cucumber, onion, herbs, lemon, olive oil', 'None expected'),
  ('arugula', 'Arugula, onion, lemon, olive oil, sumac', 'None expected'),
  ('yoghurt|yogurt', 'Yogurt, cucumber, garlic, dried mint', 'Milk'),
  ('ayran|laban', 'Yogurt, water, salt', 'Milk'),
  ('lentil', 'Red lentils, onion, cumin, served with fried bread', 'Gluten'),
  ('kibbeh', 'Bulgur, minced meat, onion, pine nuts or spices', 'Gluten, possibly nuts'),
  ('potato', 'Potatoes, oil, garlic sauce, ketchup', 'Possibly egg'),
  ('kunafa', 'Kataifi pastry, cheese or qushta cream, butter, sugar syrup, pistachio', 'Gluten, milk, nuts'),
  ('arayes|arays|brides', 'Minced meat, onion, parsley, spices in Arabic bread', 'Gluten'),
  ('tawook|tawok', 'Chicken breast, yogurt, garlic, lemon, spices', 'Milk'),
  ('chicken', 'Chicken, spices, lemon, garlic', 'Possibly milk'),
  ('khashkhash', 'Minced meat, tomato sauce, chili, garlic', 'None expected'),
  ('kebab|tikka|grill|chops|combo|meal', 'Lamb or beef and/or chicken, onion, spices; sides vary', 'Gluten (bread), sesame (hummus), milk (if yogurt side)'),
  ('sandwich', 'Grilled meat, garlic cream, pickles, Arabic bread', 'Gluten, possibly egg'),
  ('pickled', 'Mixed vegetables, vinegar, salt', 'None expected'),
  ('juice', 'Fresh fruit', 'None expected'),
  ('pepsi|7 up|mirinda|water', 'Packaged drink', 'None expected'),
]
def guess(name):
    n = name.lower()
    for pat, ing, alg in RULES:
        if re.search(pat, n): return ing, alg
    return '', ''

WRONG_DESC = {'orange juice', 'mandarin juice'}

wb = Workbook(); ws = wb.active; ws.title = 'Menu'
headers = ['#', 'Category', 'Item ID', 'Name (EN)', 'Name (AR)', 'Description (EN)', 'Description note',
           'Ingredients (likely, confirm)', 'Allergens (likely, confirm)',
           'Calories (kcal)', 'Protein (g)', 'Carbs (g)', 'Fat (g)', 'Sodium (mg)',
           'Price (AED)', 'Price note', 'Photo file', 'Status']
ws.append(headers)
for i, it in enumerate(items, 1):
    iid = slug(it['category']) + '__' + slug(it['name'])
    ing, alg = guess(it['name'])
    desc = it['description']; note = 'From Careem'
    if it['name'].lower() in WRONG_DESC: note = 'WRONG on Careem (describes another dish), rewrite'
    elif not desc: note = 'Missing, to write'
    price = it['priceAED']; pnote = '' if price else 'Price depends on size on Careem, get from restaurant'
    # image
    src = SRC / it['localImage']
    im = Image.open(src).convert('RGB'); im.thumbnail((1000, 1000))
    im.save(OUT_IMG / f'{iid}.webp', 'WEBP', quality=80, method=6)
    ws.append([i, it['category'], iid, it['name'], '', desc, note, ing, alg,
               'TBC', 'TBC', 'TBC', 'TBC', 'TBC', price, pnote, f'/images/menu/{iid}.webp', 'Draft'])

logo = Image.open(SRC / 'logo.jpg').convert('RGB')
logo.thumbnail((512, 512)); logo.save(ROOT / 'public' / 'images' / 'logo.webp', 'WEBP', quality=90)
logo.save(ROOT / 'public' / 'images' / 'logo.png')

# styling
hdr = PatternFill('solid', fgColor='1F1F1F')
for c in ws[1]: c.font = Font(bold=True, color='FFFFFF'); c.fill = hdr; c.alignment = Alignment(wrap_text=True, vertical='center')
widths = [5, 22, 38, 30, 24, 55, 30, 45, 32, 10, 10, 10, 10, 11, 11, 32, 50, 10]
for col, w in zip('ABCDEFGHIJKLMNOPQR', widths): ws.column_dimensions[col].width = w
yellow = PatternFill('solid', fgColor='FFF4C2'); red = PatternFill('solid', fgColor='F8D0CC')
for row in ws.iter_rows(min_row=2):
    for c in row: c.alignment = Alignment(wrap_text=True, vertical='top')
    for c in row[9:14]: c.fill = yellow
    if row[6].value.startswith('WRONG'): row[6].fill = red
    elif row[6].value.startswith('Missing'): row[6].fill = yellow
    if row[15].value: row[14].fill = red
ws.freeze_panes = 'E2'; ws.auto_filter.ref = ws.dimensions
dv = DataValidation(type='list', formula1='"Draft,Confirmed,Remove"'); ws.add_data_validation(dv); dv.add(f'R2:R{len(items)+1}')

notes = wb.create_sheet('Read me')
for line in [
  'Al Bait Al Soory menu, scraped from Careem (Al Barsha South) on 11 Dec 2026.',
  'Prices: as shown on Careem; may differ from in-restaurant prices. Red price cells = size-based, ask the restaurant.',
  'Ingredients and allergens: typical for the dish, NOT confirmed. Confirm every row with the restaurant before publishing.',
  'Nutrition (yellow): placeholders (TBC). Needs the restaurant or a nutrition calculation.',
  'Name (AR): empty, can be filled from the Careem Arabic page.',
  'Photo file: path inside the website project (public/images/menu).',
  'Status column: set Draft / Confirmed / Remove per row.']:
    notes.append([line])
notes.column_dimensions['A'].width = 110
out = ROOT / 'menu' / 'Al Bait Al Soory - Menu.xlsx'; out.parent.mkdir(exist_ok=True)
wb.save(out); print('saved', out, len(items), 'items')
