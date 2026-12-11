"""Build src/data/menu.js and src/data/images.js from the Excel sheet,
the Arabic Careem scrape and the Russian/Hindi translations.
Run: python scripts/build_menu_js.py"""
import json, re
from pathlib import Path
import openpyxl

ROOT = Path(__file__).resolve().parent.parent
ws = openpyxl.load_workbook(ROOT / 'menu' / 'Al Bait Al Soory - Menu.xlsx')['Menu']
H = [c.value for c in ws[1]]
rows = [dict(zip(H, r)) for r in ws.iter_rows(min_row=2, values_only=True)]
tr = json.loads((ROOT / 'menu' / 'translations_ru_hi.json').read_text(encoding='utf-8'))

def slug(s): return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

# English descriptions for dishes Careem left blank or wrong in English,
# translated from the restaurant's own Arabic text where it has one.
EN_FILL = {
 'Value Meal For One Person': 'Served with Arabic salad, small cucumber with yogurt, lentil soup, a soft drink and rice sauce',
 'Value Rice Meals For 3 Persons': 'Shish tawook meal, boneless chicken meal, meat kebab meal, 1 Arabic salad, 3 lentil soups, 1 cucumber with yogurt and 3 soft drinks',
 'Arugula Salad': 'Fresh arugula salad',
 'Cucumber with Yoghurt': 'Cool yogurt with cucumber and mint',
 'Garlic Cream': 'Whipped Syrian garlic cream',
 'Pickled': 'Mixed pickled vegetables',
 'Fried Kibbeh (6 pcs)': 'Six crispy fried kibbeh',
 'orange juice': 'Freshly squeezed orange juice',
 'Mango juice': 'Fresh mango juice',
 'Pomegranate juice': 'Fresh pomegranate juice',
 'Mandarin juice': 'Freshly squeezed mandarin juice',
 'Shish Tawook Rice Meal': 'Served with rice, hot sauce and soup',
 'Meat Kebab Rice Meal': 'Served with rice, hot sauce and soup',
 'Boneless chicken meal': 'Served with rice, hot sauce and soup',
 'Mixed Grill Plate': 'Kebab skewer, shish tawook skewer, meat tikka skewer, 2 pieces of arayes, onion and tomato, served with hummus, garlic cream, bread, potatoes and vegetables',
 'Meat Grill Plate Only': '2 kebab skewers, 1 tikka skewer, 2 pieces of arayes, onion and tomato, served with hummus, garlic cream, bread, potatoes and vegetables',
 'Al Bait Syria Grills Plate': 'Kebab, meat tikka and shish tawook skewers, a lamb chop and 2 pieces of arayes, onion and tomato, served with hummus, garlic cream, bread, potatoes and vegetables',
 'Tikka Meat Plate': '250 g of meat tikka (about 10 pieces), served with hummus, garlic cream, potatoes, bread and vegetables',
 'Meat Kebab Plate': '3 meat kebab skewers, served with hummus, garlic cream, potatoes, bread and vegetables',
 'Shish Tawook Plate': '3 shish tawook skewers, served with hummus, garlic cream, potatoes, bread and vegetables',
 'Khashkhash Kebab Plate': '3 double meat kebab skewers on the house khashkhash sauce, served with hummus, garlic cream, potatoes, bread and vegetables',
 'Toshka Arayes Plate': '8 triangular pieces of toshka arayes topped with mozzarella, served with hummus, garlic cream, potatoes and vegetables',
 'Boneless chicken charcoal': 'Half a boneless chicken on charcoal, served with hummus, garlic cream, potatoes, bread and vegetables',
 'Charcoal boneless chicken': 'Whole boneless chicken on charcoal, served with hummus, pickled vegetables, garlic cream, potatoes and bread',
 'Nabulsi Kunafa with Cheese': 'The famous Nabulsi kunafa topped with Aleppo pistachio, served with syrup',
 'Nabulsi Kunafa with Qushta': 'Nabulsi kunafa with qushta cream, topped with Aleppo pistachio, served with syrup',
 'Combo Grills for (4 Persons)': '1 kg mixed grill with mutabal, fattoush and fried kibbeh, served with hummus, garlic cream, pickles, hot garlic cream, bread and potatoes',
 'Combo Grills for (6 Persons)': '1 kg mixed grill, charcoal chicken, tabbouleh, fattoush, fried kibbeh and mutabal, served with hummus, garlic cream, pickles, hot garlic cream, potatoes and bread',
 'Tikka Meat Sandwich': 'Meat tikka in Lebanese bread with tomato, parsley, pickles, fries and hummus',
 'Meat Kebab Sandwich': 'Meat kebab in Lebanese bread with hummus, parsley, pickles, tomato and fries',
 'Shish Tawook Sandwich': 'Shish tawook in Lebanese bread with garlic cream, fries and pickles',
 '7 Up': 'Soft drink', 'Pepsi': 'Soft drink', 'Mirinda': 'Soft drink',
 'Pepsi Diet': 'Soft drink, no sugar', '7 Up Free': 'Soft drink, no sugar', 'Ayran Laban': 'Chilled salted yogurt drink',
 'Lentil Soup': 'Served with fried bread',
}
EN_NAME = {'orange juice': 'Orange Juice', 'Pickled': 'Pickles', 'Boneless chicken meal': 'Boneless Chicken Rice Meal',
           'Boneless chicken charcoal': 'Half Boneless Charcoal Chicken', 'Charcoal boneless chicken': 'Whole Boneless Charcoal Chicken',
           'Meals for 5 Persons': 'Value Meal for 5 Persons', 'Combo 13 people': 'Combo for 13 People',
           'Shish Tawok': 'Shish Tawook', 'Meat Arays': 'Meat Arayes', 'Toshka Arays': 'Toshka Arayes',
           'Combo Grills for (4 Persons)': 'Combo Grills for 4 Persons', 'Combo Grills for (6 Persons)': 'Combo Grills for 6 Persons'}
AR_FILL = {'orange juice': 'عصير برتقال طازج', 'Pomegranate juice': 'عصير رمان طازج', 'Mandarin juice': 'عصير مندرين طازج',
           'Mango juice': 'عصير مانجو طازج', 'Arugula Salad': 'سلطة جرجير طازجة', 'Cucumber with Yoghurt': 'لبن بارد مع الخيار والنعناع',
           'Garlic Cream': 'كريمة ثوم سورية', 'Pickled': 'مخلل خضار مشكل', 'Fried Kibbeh (6 pcs)': 'ست حبات كبة مقلية مقرمشة',
           'Pepsi Diet': 'مشروب غازي بدون سكر', '7 Up Free': 'مشروب غازي بدون سكر', 'Ayran Laban': 'مشروب لبن بارد'}
# Arabic for the ingredient lines (same lines as the sheet, all "to confirm").
AR_ING = {
 'Chickpeas or eggplant, tahini, lemon, garlic, olive oil': 'حمص أو باذنجان، طحينة، ليمون، ثوم، زيت زيتون',
 'Garlic, oil, lemon, salt': 'ثوم، زيت، ليمون، ملح',
 'Lettuce, tomato, cucumber, radish, herbs, fried bread, sumac, pomegranate molasses': 'خس، طماطم، خيار، فجل، أعشاب، خبز مقلي، سماق، دبس رمان',
 'Parsley, mint, tomato, bulgur, olive oil, lemon': 'بقدونس، نعناع، طماطم، برغل، زيت زيتون، ليمون',
 'Tomato, cucumber, onion, herbs, lemon, olive oil': 'طماطم، خيار، بصل، أعشاب، ليمون، زيت زيتون',
 'Arugula, onion, lemon, olive oil, sumac': 'جرجير، بصل، ليمون، زيت زيتون، سماق',
 'Yogurt, cucumber, garlic, dried mint': 'لبن، خيار، ثوم، نعناع يابس',
 'Yogurt, water, salt': 'لبن، ماء، ملح',
 'Red lentils, onion, cumin, served with fried bread': 'عدس أحمر، بصل، كمون، مع خبز مقلي',
 'Bulgur, minced meat, onion, pine nuts or spices': 'برغل، لحم مفروم، بصل، صنوبر أو بهارات',
 'Potatoes, oil, garlic sauce, ketchup': 'بطاطا، زيت، صوص ثوم، كاتشب',
 'Kataifi pastry, cheese or qushta cream, butter, sugar syrup, pistachio': 'عجينة كنافة، جبنة أو قشطة، زبدة، قطر، فستق',
 'Minced meat, onion, parsley, spices in Arabic bread': 'لحم مفروم، بصل، بقدونس، بهارات في خبز عربي',
 'Chicken breast, yogurt, garlic, lemon, spices': 'صدر دجاج، لبن، ثوم، ليمون، بهارات',
 'Chicken, spices, lemon, garlic': 'دجاج، بهارات، ليمون، ثوم',
 'Minced meat, tomato sauce, chili, garlic': 'لحم مفروم، صوص طماطم، فلفل حار، ثوم',
 'Lamb or beef and/or chicken, onion, spices; sides vary': 'لحم غنم أو بقر و/أو دجاج، بصل، بهارات، والمقبلات حسب الطبق',
 'Grilled meat, garlic cream, pickles, Arabic bread': 'لحم مشوي، كريمة ثوم، مخلل، خبز عربي',
 'Mixed vegetables, vinegar, salt': 'خضار مشكلة، خل، ملح',
 'Fresh fruit': 'فواكه طازجة',
 'Packaged drink': 'مشروب معبأ',
}
SIGNATURE = {'Mixed Grill Plate', 'Al Bait Syria Grills Plate', 'Arayes Plate', 'Nabulsi Kunafa with Cheese', 'Combo Grills for (6 Persons)', 'Khashkhash Kebab Plate'}
ALIASES = {'Nabulsi Kunafa with Cheese': 'kunafa-cheese'}

def allergen_keys(txt):
    t = (txt or '').lower(); k = []
    for word, key in [('gluten', 'gluten'), ('sesame', 'sesame'), ('milk', 'milk'), ('egg', 'eggs'), ('nut', 'treeNuts')]:
        if word in t: k.append(key)
    return k

cats, items, used, ing_labels = {}, [], set(), {}
for r in rows:
    cid = slug(r['Category'])
    t = tr['categories'].get(r['Category'], {})
    cats.setdefault(cid, {'id': cid, 'en': r['Category'], 'ar': r['Category (AR)'], 'ru': t.get('ru', r['Category']), 'hi': t.get('hi', r['Category'])})
    name_en = EN_NAME.get(r['Name (EN)'], r['Name (EN)'])
    iid = ALIASES.get(r['Name (EN)']) or slug(name_en)
    if iid in used: iid = f'{iid}-{cid}'
    used.add(iid)
    x = tr['items'][r['Item ID']]
    desc_en = r['Description (EN)'] if r['Description note'] == 'From Careem' else ''
    desc_en = EN_FILL.get(r['Name (EN)'], desc_en) or desc_en
    for a,b in [('meat brides plate','meat arayes plate'),('toshka brides dish','toshka arayes plate'),('cucumbers with milk','cucumber with yogurt'),('hospitality soup','soups'),('mutabbbal','mutabal'),('a can of','a')]:
        desc_en = desc_en.replace(a, b)
    ar_desc = r['Description (AR)'] or ''
    if ar_desc.startswith('WRONG') or not ar_desc: ar_desc = AR_FILL.get(r['Name (EN)'], ar_desc if not ar_desc.startswith('WRONG') else '')
    ing_en = r['Ingredients (likely, confirm)'] or ''
    ingkey = f'ing-{iid}'
    ing_labels[ingkey] = {'en': ing_en, 'ar': AR_ING.get(ing_en, ing_en), 'ru': x['ru']['ingredients'], 'hi': x['hi']['ingredients']}
    item = {
        'id': iid, 'category': cid, 'price': r['Price (AED)'],
        **({'tag': 'signature'} if r['Name (EN)'] in SIGNATURE else {}),
        'image': r['Photo file'],
        'en': {'name': name_en, 'desc': desc_en},
        'ar': {'name': r['Name (AR)'], 'desc': ar_desc},
        'ru': {'name': x['ru']['name'], 'desc': x['ru']['desc']},
        'hi': {'name': x['hi']['name'], 'desc': x['hi']['desc']},
        'ingredients': [ingkey] if ing_en else [],
        'allergens': allergen_keys(r['Allergens (likely, confirm)']),
        'nutrition': {'calories': None, 'protein': None, 'fat': None, 'carbs': None},
    }
    items.append(item)

old = (ROOT / 'src' / 'data' / 'menu.js').read_text(encoding='utf-8')
allergen_block = old[old.index('export const allergenLabels'):]
allergen_block = allergen_block[:allergen_block.index('};') + 2]

J = lambda o: json.dumps(o, ensure_ascii=False, indent=2)
out = f"""// GENERATED by scripts/build_menu_js.py from menu/Al Bait Al Soory - Menu.xlsx.
// Do not edit by hand: change the sheet and run the script again.
// Names, descriptions, prices and photos: the restaurant's own Careem listing
// (Al Barsha South), scraped 11 Dec 2026. Prices may differ by platform.
// Ingredients and allergens: typical for each dish, NOT yet confirmed by the restaurant.
// Nutrition: placeholders (null = to be confirmed).

export const categories = {J(list(cats.values()))};

export const menuItems = {J(items)};

// One ingredient line per dish, in 4 languages (key = 'ing-' + dish id).
export const ingredientLabels = {J(ing_labels)};

{allergen_block}
"""
(ROOT / 'src' / 'data' / 'menu.js').write_text(out, encoding='utf-8')

by = {i['id']: i for i in items}
def img(i): return {'src': by[i]['image']}
images = {i['id']: {'src': i['image']} for i in items}
site = {
  'hero': img('mixed-grill'), 'feast': img('combo-for-13-people'), 'grillSmoke': img('al-bait-syria-grills-plate'),
  'shawarma': img('shish-tawook-sandwich'), 'interior': img('combo-grills-for-6-persons'),
}
(ROOT / 'src' / 'data' / 'images.js').write_text(
  "// GENERATED by scripts/build_menu_js.py. All photos are the restaurant's own,\n"
  "// from its Careem listing, stored in public/images/menu.\n\n"
  f"export const dishImages = {J(images)};\n\nexport const siteImages = {J(site)};\n", encoding='utf-8')
print(len(items), 'items,', len(cats), 'categories')
