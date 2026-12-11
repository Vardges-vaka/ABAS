// Menu data for Al Bait Al Soory (demo).
// Prices in AED, taken from the restaurant's Careem (Al Barsha South)
// listing. Prices may vary by platform and over time.

export const categories = [
  { id: 'grills', en: 'Grills', ar: 'المشويات' },
  { id: 'sandwiches', en: 'Sandwiches', ar: 'السندويشات' },
  { id: 'mezze', en: 'Mezze & Salads', ar: 'المقبلات والسلطات' },
  { id: 'sweets', en: 'Sweets & Juices', ar: 'الحلويات والعصائر' },
  { id: 'family', en: 'Family', ar: 'وجبات عائلية' },
];

export const menuItems = [
  // ---- Grills ----
  {
    id: 'mixed-grill-plate',
    category: 'grills',
    price: 88,
    tag: 'signature',
    en: {
      name: 'Mixed Grill Plate',
      desc: 'Kebab, shish tawook and meat tikka skewers with arayes, hummus, garlic cream, fries and bread.',
    },
    ar: {
      name: 'صحن مشاوي مشكل',
      desc: 'أسياخ كباب وشيش طاووق وتكة لحم مع عرايس وحمص وكريمة ثوم وبطاطس وخبز.',
    },
  },
  {
    id: 'meat-grill-plate',
    category: 'grills',
    price: 95,
    en: {
      name: 'Meat Grill Plate',
      desc: 'Two kebab skewers and a tikka skewer with arayes, onions, tomatoes, hummus and garlic cream.',
    },
    ar: {
      name: 'صحن مشاوي لحم',
      desc: 'سيخا كباب وسيخ تكة مع عرايس وبصل وطماطم وحمص وكريمة ثوم.',
    },
  },
  {
    id: 'al-bait-syria-grills',
    category: 'grills',
    price: 115,
    tag: 'signature',
    en: {
      name: 'Al Bait Syria Grills Plate',
      desc: 'The house showcase: kebab, tikka, shish tawook, a lamb chop and arayes with all the trimmings.',
    },
    ar: {
      name: 'صحن مشاوي البيت السوري',
      desc: 'تشكيلة الدار: كباب وتكة وشيش طاووق وريشة غنم وعرايس مع كامل المقبلات.',
    },
  },
  {
    id: 'meat-kebab-plate',
    category: 'grills',
    price: 82,
    en: {
      name: 'Meat Kebab Plate',
      desc: 'Three charcoal-kissed meat kebab skewers with hummus, garlic cream, fries and bread.',
    },
    ar: {
      name: 'صحن كباب لحم',
      desc: 'ثلاثة أسياخ كباب لحم على الفحم مع حمص وكريمة ثوم وبطاطس وخبز.',
    },
  },
  {
    id: 'shish-tawook-plate',
    category: 'grills',
    price: 80,
    en: {
      name: 'Shish Tawook Plate',
      desc: 'Marinated chicken cubes grilled over charcoal, served with garlic cream, fries and pickles.',
    },
    ar: {
      name: 'صحن شيش طاووق',
      desc: 'مكعبات دجاج متبلة مشوية على الفحم، تقدم مع كريمة الثوم والبطاطس والمخلل.',
    },
  },
  {
    id: 'khashkhash-kebab',
    category: 'grills',
    price: 90,
    en: {
      name: 'Khashkhash Kebab',
      desc: 'Double meat kebab over our special spiced khashkhash tomato sauce, with hummus and fries.',
    },
    ar: {
      name: 'كباب خشخاش',
      desc: 'كباب لحم مضاعف فوق صلصة الخشخاش الحارة الخاصة، مع حمص وبطاطس.',
    },
  },
  {
    id: 'arayes-plate',
    category: 'grills',
    price: 77,
    en: {
      name: 'Arayes Plate',
      desc: 'Eight crisp triangles of spiced minced meat in toasted bread, with hummus and garlic cream.',
    },
    ar: {
      name: 'صحن عرايس',
      desc: 'ثماني قطع عرايس لحم مثلثة مقرمشة، تقدم مع الحمص وكريمة الثوم.',
    },
  },
  {
    id: 'toshka-arayes',
    category: 'grills',
    price: 80,
    en: {
      name: 'Toshka Arayes',
      desc: 'Arayes topped with melted mozzarella — the cheesy upgrade, with hummus and fries.',
    },
    ar: {
      name: 'عرايس توشكا',
      desc: 'عرايس مغطاة بجبنة الموزاريلا الذائبة، تقدم مع الحمص والبطاطس.',
    },
  },
  {
    id: 'lamb-chops',
    category: 'grills',
    price: 118,
    en: {
      name: 'Lamb Chops',
      desc: 'Four tender lamb chops from the charcoal grill, with hummus, garlic cream and fries.',
    },
    ar: {
      name: 'ريش غنم',
      desc: 'أربع قطع ريش غنم طرية من على الفحم، مع حمص وكريمة ثوم وبطاطس.',
    },
  },
  {
    id: 'boneless-charcoal-chicken',
    category: 'grills',
    price: 78,
    en: {
      name: 'Boneless Charcoal Chicken',
      desc: 'Flame-grilled boneless chicken with hummus, garlic cream, fries, pickles and bread.',
    },
    ar: {
      name: 'دجاج مسحب على الفحم',
      desc: 'دجاج مسحب مشوي على اللهب مع حمص وكريمة ثوم وبطاطس ومخلل وخبز.',
    },
  },

  // ---- Sandwiches ----
  {
    id: 'tikka-meat-sandwich',
    category: 'sandwiches',
    price: 35,
    en: {
      name: 'Tikka Meat Sandwich',
      desc: 'Charcoal tikka wrapped in Lebanese bread with tomato, parsley, pickles, fries and hummus.',
    },
    ar: {
      name: 'سندويش تكة لحم',
      desc: 'تكة لحم على الفحم في خبز لبناني مع طماطم وبقدونس ومخلل وبطاطس وحمص.',
    },
  },
  {
    id: 'meat-kebab-sandwich',
    category: 'sandwiches',
    price: 30,
    en: {
      name: 'Meat Kebab Sandwich',
      desc: 'Beef kebab in Lebanese bread with hummus, parsley, pickles, tomato and fries.',
    },
    ar: {
      name: 'سندويش كباب لحم',
      desc: 'كباب لحم بقري في خبز لبناني مع حمص وبقدونس ومخلل وطماطم وبطاطس.',
    },
  },
  {
    id: 'shish-tawook-sandwich',
    category: 'sandwiches',
    price: 30,
    en: {
      name: 'Shish Tawook Sandwich',
      desc: 'Grilled tawook with garlic cream, fries and pickles, wrapped and toasted.',
    },
    ar: {
      name: 'سندويش شيش طاووق',
      desc: 'شيش طاووق مشوي مع كريمة الثوم والبطاطس والمخلل، ملفوف ومحمص.',
    },
  },

  // ---- Mezze & Salads ----
  {
    id: 'arabic-salad',
    category: 'mezze',
    price: 29,
    en: {
      name: 'Arabic Salad',
      desc: 'Finely chopped tomato, cucumber and herbs with a tangy lemon dressing.',
    },
    ar: {
      name: 'سلطة عربية',
      desc: 'طماطم وخيار وأعشاب مفرومة ناعماً مع صلصة الليمون المنعشة.',
    },
  },
  {
    id: 'tabbouleh',
    category: 'mezze',
    price: 29,
    en: {
      name: 'Tabbouleh',
      desc: 'Fresh parsley, mint, tomato and bulgur with olive oil and lemon.',
    },
    ar: {
      name: 'تبولة',
      desc: 'بقدونس ونعناع وطماطم وبرغل مع زيت الزيتون والليمون.',
    },
  },
  {
    id: 'fattoush',
    category: 'mezze',
    price: 29,
    en: {
      name: 'Fattoush',
      desc: 'Crisp greens and vegetables with sumac and crunchy toasted bread.',
    },
    ar: {
      name: 'فتوش',
      desc: 'خضار مقرمشة مع السماق وقطع الخبز المحمص.',
    },
  },
  {
    id: 'hummus',
    category: 'mezze',
    price: 29,
    en: {
      name: 'Hummus',
      desc: 'Silky chickpea hummus served with warm bread and vegetables.',
    },
    ar: {
      name: 'حمص',
      desc: 'حمص ناعم يقدم مع الخبز الساخن والخضار.',
    },
  },
  {
    id: 'garlic-cream',
    category: 'mezze',
    price: 26,
    en: {
      name: 'Garlic Cream',
      desc: 'Our whipped garlic cream — the essential partner for every grill.',
    },
    ar: {
      name: 'كريمة ثوم',
      desc: 'كريمة الثوم المخفوقة لدينا — الرفيق الأساسي لكل مشويات.',
    },
  },
  {
    id: 'fried-kibbeh',
    category: 'mezze',
    price: 32,
    en: {
      name: 'Fried Kibbeh (6 pcs)',
      desc: 'Golden, crisp kibbeh shells filled with spiced minced meat and nuts.',
    },
    ar: {
      name: 'كبة مقلية (٦ قطع)',
      desc: 'أقراص كبة ذهبية مقرمشة محشوة باللحم المفروم المتبل والمكسرات.',
    },
  },

  // ---- Sweets & Juices ----
  {
    id: 'kunafa-cheese',
    category: 'sweets',
    price: 35,
    tag: 'signature',
    en: {
      name: 'Nabulsi Kunafa with Cheese',
      desc: 'The famous Nabulsi kunafa with pistachio, served warm with syrup.',
    },
    ar: {
      name: 'كنافة نابلسية بالجبنة',
      desc: 'الكنافة النابلسية الشهيرة بالفستق، تقدم ساخنة مع القطر.',
    },
  },
  {
    id: 'kunafa-qushta',
    category: 'sweets',
    price: 35,
    en: {
      name: 'Nabulsi Kunafa with Qushta',
      desc: 'Kunafa layered with rich qushta cream, pistachio and syrup.',
    },
    ar: {
      name: 'كنافة نابلسية بالقشطة',
      desc: 'كنافة بطبقات القشطة الغنية والفستق والقطر.',
    },
  },
  {
    id: 'orange-juice',
    category: 'sweets',
    price: 34,
    en: {
      name: 'Fresh Orange Juice',
      desc: 'Freshly squeezed oranges, nothing added.',
    },
    ar: {
      name: 'عصير برتقال طازج',
      desc: 'برتقال يعصر طازجاً، دون أي إضافات.',
    },
  },
  {
    id: 'pomegranate-juice',
    category: 'sweets',
    price: 29,
    en: {
      name: 'Fresh Pomegranate Juice',
      desc: 'Ruby-red pomegranate, pressed to order.',
    },
    ar: {
      name: 'عصير رمان طازج',
      desc: 'رمان أحمر يعصر عند الطلب.',
    },
  },

  // ---- Family ----
  {
    id: 'family-combo-4',
    category: 'family',
    price: 310,
    en: {
      name: 'Family Combo — 4 Persons',
      desc: '1 kg mixed grill with spiced plate, fattoush, fried kibbeh, hummus, garlic cream, pickles, fries and bread.',
    },
    ar: {
      name: 'وجبة عائلية — ٤ أشخاص',
      desc: 'كيلو مشاوي مشكلة مع صحن متبل وفتوش وكبة مقلية وحمص وكريمة ثوم ومخلل وبطاطس وخبز.',
    },
  },
  {
    id: 'family-combo-6',
    category: 'family',
    price: 380,
    en: {
      name: 'Family Combo — 6 Persons',
      desc: '1 kg grills plus charcoal chicken, tabbouleh, fattoush, kibbeh, mutabal, fries and bread for the whole table.',
    },
    ar: {
      name: 'وجبة عائلية — ٦ أشخاص',
      desc: 'كيلو مشاوي مع دجاج على الفحم وتبولة وفتوش وكبة ومتبل وبطاطس وخبز لكل العائلة.',
    },
  },
];

export const menuById = Object.fromEntries(menuItems.map((item) => [item.id, item]));
