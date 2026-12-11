// Menu data for Al Bait Al Soory.
// Prices in AED, taken from the restaurant's Careem (Al Barsha South)
// listing. Prices may vary by platform and over time.
// Dish copy in English, Arabic, Russian and Hindi.

export const categories = [
  { id: 'charcoal-grills', en: 'Charcoal Grills', ar: 'مشويات على الفحم', ru: 'Гриль на углях', hi: 'चारकोल ग्रिल' },
  { id: 'sandwiches', en: 'Sandwiches', ar: 'السندويشات', ru: 'Сэндвичи', hi: 'सैंडविच' },
  { id: 'salads', en: 'Salads', ar: 'السلطات', ru: 'Салаты', hi: 'सलाद' },
  { id: 'cold-appetizers', en: 'Cold Appetizers', ar: 'مقبلات باردة', ru: 'Холодные закуски', hi: 'ठंडे स्टार्टर' },
  { id: 'hot-appetizers', en: 'Hot Appetizers', ar: 'مقبلات ساخنة', ru: 'Горячие закуски', hi: 'गरम स्टार्टर' },
  { id: 'family-combos', en: 'Family Combos', ar: 'وجبات عائلية', ru: 'Семейные комбо', hi: 'फैमिली कॉम्बो' },
  { id: 'sweets', en: 'Sweets', ar: 'الحلويات', ru: 'Сладости', hi: 'मिठाई' },
  { id: 'fresh-juices', en: 'Fresh Juices', ar: 'عصائر طازجة', ru: 'Свежие соки', hi: 'ताज़ा जूस' },
];

export const menuItems = [
  // ---- Charcoal Grills ----
  {
    id: 'mixed-grill-plate',
    category: 'charcoal-grills',
    price: 88,
    tag: 'signature',
    en: { name: 'Mixed Grill Plate', desc: 'Kebab, shish tawook and meat tikka skewers with arayes, hummus, garlic cream, fries and bread.' },
    ar: { name: 'صحن مشاوي مشكل', desc: 'أسياخ كباب وشيش طاووق وتكة لحم مع عرايس وحمص وكريمة ثوم وبطاطس وخبز.' },
    ru: { name: 'Ассорти гриль', desc: 'Шашлычки кебаб, шиш-таук и мясная тикка с араесом, хумусом, чесночным кремом, картофелем фри и хлебом.' },
    hi: { name: 'मिक्स्ड ग्रिल प्लेट', desc: 'कबाब, शिश ताऊक और मीट टिक्का की सीखें, साथ में अरायस, हम्मस, गार्लिक क्रीम, फ्राइज़ और ब्रेड।' },
  },
  {
    id: 'meat-grill-plate',
    category: 'charcoal-grills',
    price: 95,
    en: { name: 'Meat Grill Plate', desc: 'Two kebab skewers and a tikka skewer with arayes, onions, tomatoes, hummus and garlic cream.' },
    ar: { name: 'صحن مشاوي لحم', desc: 'سيخا كباب وسيخ تكة مع عرايس وبصل وطماطم وحمص وكريمة ثوم.' },
    ru: { name: 'Мясной гриль', desc: 'Два шампура кебаба и шампур тикки с араесом, луком, томатами, хумусом и чесночным кремом.' },
    hi: { name: 'मीट ग्रिल प्लेट', desc: 'दो कबाब सीखें और एक टिक्का सीख, साथ में अरायस, प्याज़, टमाटर, हम्मस और गार्लिक क्रीम।' },
  },
  {
    id: 'al-bait-syria-grills',
    category: 'charcoal-grills',
    price: 115,
    tag: 'signature',
    en: { name: 'Al Bait Syria Grills Plate', desc: 'The house showcase: kebab, tikka, shish tawook, a lamb chop and arayes with all the trimmings.' },
    ar: { name: 'صحن مشاوي البيت السوري', desc: 'تشكيلة الدار: كباب وتكة وشيش طاووق وريشة غنم وعرايس مع كامل المقبلات.' },
    ru: { name: 'Гриль «Аль Байт Сирия»', desc: 'Фирменное ассорти дома: кебаб, тикка, шиш-таук, баранья корейка и араес со всеми гарнирами.' },
    hi: { name: 'अल बैत सीरिया ग्रिल प्लेट', desc: 'घर की खास पेशकश: कबाब, टिक्का, शिश ताऊक, लैम्ब चॉप और अरायस, सभी साथ की चीज़ों के साथ।' },
  },
  {
    id: 'meat-kebab-plate',
    category: 'charcoal-grills',
    price: 82,
    en: { name: 'Meat Kebab Plate', desc: 'Three charcoal-kissed meat kebab skewers with hummus, garlic cream, fries and bread.' },
    ar: { name: 'صحن كباب لحم', desc: 'ثلاثة أسياخ كباب لحم على الفحم مع حمص وكريمة ثوم وبطاطس وخبز.' },
    ru: { name: 'Мясной кебаб', desc: 'Три шампура мясного кебаба на углях с хумусом, чесночным кремом, картофелем фри и хлебом.' },
    hi: { name: 'मीट कबाब प्लेट', desc: 'चारकोल पर सिकी तीन मीट कबाब सीखें, साथ में हम्मस, गार्लिक क्रीम, फ्राइज़ और ब्रेड।' },
  },
  {
    id: 'shish-tawook-plate',
    category: 'charcoal-grills',
    price: 80,
    en: { name: 'Shish Tawook Plate', desc: 'Marinated chicken cubes grilled over charcoal, served with garlic cream, fries and pickles.' },
    ar: { name: 'صحن شيش طاووق', desc: 'مكعبات دجاج متبلة مشوية على الفحم، تقدم مع كريمة الثوم والبطاطس والمخلل.' },
    ru: { name: 'Шиш-таук', desc: 'Маринованные кусочки курицы на углях, подаются с чесночным кремом, картофелем фри и соленьями.' },
    hi: { name: 'शिश ताऊक प्लेट', desc: 'चारकोल पर ग्रिल किए मैरिनेटेड चिकन के टुकड़े, गार्लिक क्रीम, फ्राइज़ और अचार के साथ।' },
  },
  {
    id: 'khashkhash-kebab',
    category: 'charcoal-grills',
    price: 90,
    en: { name: 'Khashkhash Kebab', desc: 'Double meat kebab over our special spiced khashkhash tomato sauce, with hummus and fries.' },
    ar: { name: 'كباب خشخاش', desc: 'كباب لحم مضاعف فوق صلصة الخشخاش الحارة الخاصة، مع حمص وبطاطس.' },
    ru: { name: 'Кебаб хашхаш', desc: 'Двойной мясной кебаб на фирменном пряном томатном соусе хашхаш, с хумусом и картофелем фри.' },
    hi: { name: 'खशखश कबाब', desc: 'हमारी खास मसालेदार खशखश टमाटर सॉस पर डबल मीट कबाब, हम्मस और फ्राइज़ के साथ।' },
  },
  {
    id: 'arayes-plate',
    category: 'charcoal-grills',
    price: 77,
    en: { name: 'Arayes Plate', desc: 'Eight crisp triangles of spiced minced meat in toasted bread, with hummus and garlic cream.' },
    ar: { name: 'صحن عرايس', desc: 'ثماني قطع عرايس لحم مثلثة مقرمشة، تقدم مع الحمص وكريمة الثوم.' },
    ru: { name: 'Араес', desc: 'Восемь хрустящих треугольников с пряным фаршем в поджаренном хлебе, с хумусом и чесночным кремом.' },
    hi: { name: 'अरायस प्लेट', desc: 'टोस्टेड ब्रेड में मसालेदार कीमे के आठ कुरकुरे त्रिकोण, हम्मस और गार्लिक क्रीम के साथ।' },
  },
  {
    id: 'toshka-arayes',
    category: 'charcoal-grills',
    price: 80,
    en: { name: 'Toshka Arayes', desc: 'Arayes topped with melted mozzarella, the cheesy upgrade, with hummus and fries.' },
    ar: { name: 'عرايس توشكا', desc: 'عرايس مغطاة بجبنة الموزاريلا الذائبة، تقدم مع الحمص والبطاطس.' },
    ru: { name: 'Араес тошка', desc: 'Араес под расплавленной моцареллой, сырная версия, с хумусом и картофелем фри.' },
    hi: { name: 'तोशका अरायस', desc: 'पिघले मोज़ेरेला के साथ अरायस, चीज़ी अंदाज़ में, हम्मस और फ्राइज़ के साथ।' },
  },
  {
    id: 'lamb-chops',
    category: 'charcoal-grills',
    price: 118,
    en: { name: 'Lamb Chops', desc: 'Four tender lamb chops from the charcoal grill, with hummus, garlic cream and fries.' },
    ar: { name: 'ريش غنم', desc: 'أربع قطع ريش غنم طرية من على الفحم، مع حمص وكريمة ثوم وبطاطس.' },
    ru: { name: 'Баранья корейка', desc: 'Четыре нежные бараньи корейки с угольного гриля, с хумусом, чесночным кремом и картофелем фри.' },
    hi: { name: 'लैम्ब चॉप्स', desc: 'चारकोल ग्रिल से चार नरम लैम्ब चॉप्स, हम्मस, गार्लिक क्रीम और फ्राइज़ के साथ।' },
  },
  {
    id: 'boneless-charcoal-chicken',
    category: 'charcoal-grills',
    price: 78,
    en: { name: 'Boneless Charcoal Chicken', desc: 'Flame-grilled boneless chicken with hummus, garlic cream, fries, pickles and bread.' },
    ar: { name: 'دجاج مسحب على الفحم', desc: 'دجاج مسحب مشوي على اللهب مع حمص وكريمة ثوم وبطاطس ومخلل وخبز.' },
    ru: { name: 'Курица без костей на углях', desc: 'Курица без костей на открытом огне с хумусом, чесночным кремом, картофелем фри, соленьями и хлебом.' },
    hi: { name: 'बोनलेस चारकोल चिकन', desc: 'आग पर ग्रिल किया बोनलेस चिकन, हम्मस, गार्लिक क्रीम, फ्राइज़, अचार और ब्रेड के साथ।' },
  },

  // ---- Sandwiches ----
  {
    id: 'tikka-meat-sandwich',
    category: 'sandwiches',
    price: 35,
    en: { name: 'Tikka Meat Sandwich', desc: 'Charcoal tikka wrapped in Lebanese bread with tomato, parsley, pickles, fries and hummus.' },
    ar: { name: 'سندويش تكة لحم', desc: 'تكة لحم على الفحم في خبز لبناني مع طماطم وبقدونس ومخلل وبطاطس وحمص.' },
    ru: { name: 'Сэндвич с мясной тиккой', desc: 'Тикка на углях в ливанском хлебе с томатом, петрушкой, соленьями, картофелем фри и хумусом.' },
    hi: { name: 'टिक्का मीट सैंडविच', desc: 'लेबनानी ब्रेड में चारकोल टिक्का, टमाटर, अजमोद, अचार, फ्राइज़ और हम्मस के साथ।' },
  },
  {
    id: 'meat-kebab-sandwich',
    category: 'sandwiches',
    price: 30,
    en: { name: 'Meat Kebab Sandwich', desc: 'Beef kebab in Lebanese bread with hummus, parsley, pickles, tomato and fries.' },
    ar: { name: 'سندويش كباب لحم', desc: 'كباب لحم بقري في خبز لبناني مع حمص وبقدونس ومخلل وطماطم وبطاطس.' },
    ru: { name: 'Сэндвич с мясным кебабом', desc: 'Говяжий кебаб в ливанском хлебе с хумусом, петрушкой, соленьями, томатом и картофелем фри.' },
    hi: { name: 'मीट कबाब सैंडविच', desc: 'लेबनानी ब्रेड में बीफ़ कबाब, हम्मस, अजमोद, अचार, टमाटर और फ्राइज़ के साथ।' },
  },
  {
    id: 'shish-tawook-sandwich',
    category: 'sandwiches',
    price: 30,
    en: { name: 'Shish Tawook Sandwich', desc: 'Grilled tawook with garlic cream, fries and pickles, wrapped and toasted.' },
    ar: { name: 'سندويش شيش طاووق', desc: 'شيش طاووق مشوي مع كريمة الثوم والبطاطس والمخلل، ملفوف ومحمص.' },
    ru: { name: 'Сэндвич шиш-таук', desc: 'Гриль-таук с чесночным кремом, картофелем фри и соленьями, завёрнут и поджарен.' },
    hi: { name: 'शिश ताऊक सैंडविच', desc: 'ग्रिल किया ताऊक गार्लिक क्रीम, फ्राइज़ और अचार के साथ, लपेटकर टोस्ट किया हुआ।' },
  },

  // ---- Salads, Cold and Hot Appetizers ----
  {
    id: 'arabic-salad',
    category: 'salads',
    price: 29,
    en: { name: 'Arabic Salad', desc: 'Finely chopped tomato, cucumber and herbs with a tangy lemon dressing.' },
    ar: { name: 'سلطة عربية', desc: 'طماطم وخيار وأعشاب مفرومة ناعماً مع صلصة الليمون المنعشة.' },
    ru: { name: 'Арабский салат', desc: 'Мелко нарезанные томаты, огурец и зелень с пикантной лимонной заправкой.' },
    hi: { name: 'अरबी सलाद', desc: 'बारीक कटे टमाटर, खीरा और जड़ी-बूटियाँ, चटपटी नींबू ड्रेसिंग के साथ।' },
  },
  {
    id: 'tabbouleh',
    category: 'salads',
    price: 29,
    en: { name: 'Tabbouleh', desc: 'Fresh parsley, mint, tomato and bulgur with olive oil and lemon.' },
    ar: { name: 'تبولة', desc: 'بقدونس ونعناع وطماطم وبرغل مع زيت الزيتون والليمون.' },
    ru: { name: 'Табуле', desc: 'Свежая петрушка, мята, томаты и булгур с оливковым маслом и лимоном.' },
    hi: { name: 'तब्बूलेह', desc: 'ताज़ा अजमोद, पुदीना, टमाटर और बुलगुर, जैतून तेल और नींबू के साथ।' },
  },
  {
    id: 'fattoush',
    category: 'salads',
    price: 29,
    en: { name: 'Fattoush', desc: 'Crisp greens and vegetables with sumac and crunchy toasted bread.' },
    ar: { name: 'فتوش', desc: 'خضار مقرمشة مع السماق وقطع الخبز المحمص.' },
    ru: { name: 'Фаттуш', desc: 'Хрустящая зелень и овощи с сумахом и хрустящим поджаренным хлебом.' },
    hi: { name: 'फ़त्तूश', desc: 'कुरकुरी हरी सब्ज़ियाँ सुमाक और कुरकुरी टोस्टेड ब्रेड के साथ।' },
  },
  {
    id: 'hummus',
    category: 'cold-appetizers',
    price: 29,
    en: { name: 'Hummus', desc: 'Silky chickpea hummus served with warm bread and vegetables.' },
    ar: { name: 'حمص', desc: 'حمص ناعم يقدم مع الخبز الساخن والخضار.' },
    ru: { name: 'Хумус', desc: 'Шелковистый хумус из нута, подаётся с тёплым хлебом и овощами.' },
    hi: { name: 'हम्मस', desc: 'रेशमी चना हम्मस, गर्म ब्रेड और सब्ज़ियों के साथ।' },
  },
  {
    id: 'garlic-cream',
    category: 'cold-appetizers',
    price: 26,
    en: { name: 'Garlic Cream', desc: 'Our whipped garlic cream, the essential partner for every grill.' },
    ar: { name: 'كريمة ثوم', desc: 'كريمة الثوم المخفوقة لدينا، الرفيق الأساسي لكل مشويات.' },
    ru: { name: 'Чесночный крем', desc: 'Наш взбитый чесночный крем, незаменимый спутник любого гриля.' },
    hi: { name: 'गार्लिक क्रीम', desc: 'हमारी फेंटी हुई गार्लिक क्रीम, हर ग्रिल की ज़रूरी साथी।' },
  },
  {
    id: 'fried-kibbeh',
    category: 'hot-appetizers',
    price: 32,
    en: { name: 'Fried Kibbeh (6 pcs)', desc: 'Golden, crisp kibbeh shells filled with spiced minced meat and nuts.' },
    ar: { name: 'كبة مقلية (٦ قطع)', desc: 'أقراص كبة ذهبية مقرمشة محشوة باللحم المفروم المتبل والمكسرات.' },
    ru: { name: 'Жареная киббе (6 шт.)', desc: 'Золотистые хрустящие киббе с пряным фаршем и орехами.' },
    hi: { name: 'फ्राइड किब्बेह (6 पीस)', desc: 'सुनहरी कुरकुरी किब्बेह, मसालेदार कीमे और मेवों से भरी हुई।' },
  },

  // ---- Sweets and Fresh Juices ----
  {
    id: 'kunafa-cheese',
    category: 'sweets',
    price: 35,
    tag: 'signature',
    en: { name: 'Nabulsi Kunafa with Cheese', desc: 'The famous Nabulsi kunafa with pistachio, served warm with syrup.' },
    ar: { name: 'كنافة نابلسية بالجبنة', desc: 'الكنافة النابلسية الشهيرة بالفستق، تقدم ساخنة مع القطر.' },
    ru: { name: 'Набулси кнафе с сыром', desc: 'Знаменитая набульская кнафе с фисташками, подаётся тёплой с сиропом.' },
    hi: { name: 'चीज़ के साथ नाबुलसी कुनाफ़ा', desc: 'पिस्ते के साथ मशहूर नाबुलसी कुनाफ़ा, सिरप के साथ गर्म परोसा जाता है।' },
  },
  {
    id: 'kunafa-qushta',
    category: 'sweets',
    price: 35,
    en: { name: 'Nabulsi Kunafa with Qushta', desc: 'Kunafa layered with rich qushta cream, pistachio and syrup.' },
    ar: { name: 'كنافة نابلسية بالقشطة', desc: 'كنافة بطبقات القشطة الغنية والفستق والقطر.' },
    ru: { name: 'Набулси кнафе с куштой', desc: 'Кнафе слоями с насыщенным кремом кушта, фисташками и сиропом.' },
    hi: { name: 'कुश्ता के साथ नाबुलसी कुनाफ़ा', desc: 'घनी कुश्ता क्रीम, पिस्ता और सिरप की परतों वाला कुनाफ़ा।' },
  },
  {
    id: 'orange-juice',
    category: 'fresh-juices',
    price: 34,
    en: { name: 'Fresh Orange Juice', desc: 'Freshly squeezed oranges, nothing added.' },
    ar: { name: 'عصير برتقال طازج', desc: 'برتقال يعصر طازجاً، دون أي إضافات.' },
    ru: { name: 'Свежий апельсиновый сок', desc: 'Свежевыжатые апельсины, без добавок.' },
    hi: { name: 'ताज़ा संतरे का जूस', desc: 'ताज़ा निचोड़े संतरे, कुछ भी मिलाया नहीं।' },
  },
  {
    id: 'pomegranate-juice',
    category: 'fresh-juices',
    price: 29,
    en: { name: 'Fresh Pomegranate Juice', desc: 'Ruby-red pomegranate, pressed to order.' },
    ar: { name: 'عصير رمان طازج', desc: 'رمان أحمر يعصر عند الطلب.' },
    ru: { name: 'Свежий гранатовый сок', desc: 'Рубиново-красный гранат, выжимается при заказе.' },
    hi: { name: 'ताज़ा अनार का जूस', desc: 'लाल अनार, ऑर्डर पर निचोड़ा जाता है।' },
  },

  // ---- Family Combos ----
  {
    id: 'family-combo-4',
    category: 'family-combos',
    price: 310,
    en: { name: 'Family Combo for 4 Persons', desc: '1 kg mixed grill with spiced plate, fattoush, fried kibbeh, hummus, garlic cream, pickles, fries and bread.' },
    ar: { name: 'وجبة عائلية لأربعة أشخاص', desc: 'كيلو مشاوي مشكلة مع صحن متبل وفتوش وكبة مقلية وحمص وكريمة ثوم ومخلل وبطاطس وخبز.' },
    ru: { name: 'Семейное комбо на 4 персоны', desc: '1 кг ассорти гриль с пряной тарелкой, фаттушем, жареной киббе, хумусом, чесночным кремом, соленьями, картофелем фри и хлебом.' },
    hi: { name: '4 लोगों के लिए फैमिली कॉम्बो', desc: '1 किलो मिक्स्ड ग्रिल मसालेदार प्लेट, फ़त्तूश, फ्राइड किब्बेह, हम्मस, गार्लिक क्रीम, अचार, फ्राइज़ और ब्रेड के साथ।' },
  },
  {
    id: 'family-combo-6',
    category: 'family-combos',
    price: 380,
    en: { name: 'Family Combo for 6 Persons', desc: '1 kg grills plus charcoal chicken, tabbouleh, fattoush, kibbeh, mutabal, fries and bread for the whole table.' },
    ar: { name: 'وجبة عائلية لستة أشخاص', desc: 'كيلو مشاوي مع دجاج على الفحم وتبولة وفتوش وكبة ومتبل وبطاطس وخبز لكل العائلة.' },
    ru: { name: 'Семейное комбо на 6 персон', desc: '1 кг гриля плюс курица на углях, табуле, фаттуш, киббе, мутабаль, картофель фри и хлеб на весь стол.' },
    hi: { name: '6 लोगों के लिए फैमिली कॉम्बो', desc: '1 किलो ग्रिल के साथ चारकोल चिकन, तब्बूलेह, फ़त्तूश, किब्बेह, मुतब्बल, फ्राइज़ और ब्रेड पूरे टेबल के लिए।' },
  },
];

// ---------------------------------------------------------------------------
// Dish details: ingredients, nutrition and allergens.
//
// PLACEHOLDER DATA: the values below are plausible estimates modeled on
// similar restaurant menus. Replace them with the exact menu details when
// the restaurant provides them. Each dish in menuItems gets three extra
// fields attached at the bottom of this file:
//   ingredients: array of ingredient keys (labels in ingredientLabels)
//   allergens:   array of allergen keys (labels in allergenLabels)
//   nutrition:   { calories, protein, fat, carbs } approximate per portion,
//                protein, fat and carbs in grams
// To update a dish later, edit only its entry in dishDetails.
// ---------------------------------------------------------------------------

export const ingredientLabels = {
  beef: { en: 'Beef', ar: 'لحم بقري', ru: 'Говядина', hi: 'बीफ़' },
  lamb: { en: 'Lamb', ar: 'لحم غنم', ru: 'Баранина', hi: 'लैम्ब' },
  chicken: { en: 'Chicken', ar: 'دجاج', ru: 'Курица', hi: 'चिकन' },
  mincedMeat: { en: 'Minced meat', ar: 'لحم مفروم', ru: 'Фарш', hi: 'कीमा' },
  bread: { en: 'Bread', ar: 'خبز', ru: 'Хлеб', hi: 'ब्रेड' },
  fries: { en: 'Fries', ar: 'بطاطس مقلية', ru: 'Картофель фри', hi: 'फ्राइज़' },
  hummus: { en: 'Hummus', ar: 'حمص', ru: 'Хумус', hi: 'हम्मस' },
  garlicCream: { en: 'Garlic cream', ar: 'كريمة ثوم', ru: 'Чесночный крем', hi: 'गार्लिक क्रीम' },
  chickpeas: { en: 'Chickpeas', ar: 'حمص حب', ru: 'Нут', hi: 'चना' },
  tahini: { en: 'Tahini', ar: 'طحينة', ru: 'Тахини', hi: 'ताहिनी' },
  garlic: { en: 'Garlic', ar: 'ثوم', ru: 'Чеснок', hi: 'लहसुन' },
  lemon: { en: 'Lemon', ar: 'ليمون', ru: 'Лимон', hi: 'नींबू' },
  oliveOil: { en: 'Olive oil', ar: 'زيت زيتون', ru: 'Оливковое масло', hi: 'जैतून तेल' },
  tomato: { en: 'Tomato', ar: 'طماطم', ru: 'Томаты', hi: 'टमाटर' },
  cucumber: { en: 'Cucumber', ar: 'خيار', ru: 'Огурец', hi: 'खीरा' },
  onion: { en: 'Onion', ar: 'بصل', ru: 'Лук', hi: 'प्याज़' },
  parsley: { en: 'Parsley', ar: 'بقدونس', ru: 'Петрушка', hi: 'अजमोद' },
  mint: { en: 'Mint', ar: 'نعناع', ru: 'Мята', hi: 'पुदीना' },
  bulgur: { en: 'Bulgur', ar: 'برغل', ru: 'Булгур', hi: 'बुलगुर' },
  lettuce: { en: 'Lettuce and greens', ar: 'خس وخضار ورقية', ru: 'Салат и зелень', hi: 'सलाद पत्ता और हरी सब्ज़ियाँ' },
  sumac: { en: 'Sumac', ar: 'سماق', ru: 'Сумах', hi: 'सुमाक' },
  toastedBread: { en: 'Toasted bread', ar: 'خبز محمص', ru: 'Поджаренный хлеб', hi: 'टोस्टेड ब्रेड' },
  pickles: { en: 'Pickles', ar: 'مخلل', ru: 'Соленья', hi: 'अचार' },
  spices: { en: 'House spices', ar: 'بهارات الدار', ru: 'Фирменные специи', hi: 'घर के मसाले' },
  yogurt: { en: 'Yogurt', ar: 'لبن', ru: 'Йогурт', hi: 'दही' },
  mozzarella: { en: 'Mozzarella', ar: 'موزاريلا', ru: 'Моцарелла', hi: 'मोज़ेरेला' },
  cheese: { en: 'Nabulsi cheese', ar: 'جبنة نابلسية', ru: 'Сыр набулси', hi: 'नाबुलसी चीज़' },
  qushta: { en: 'Qushta cream', ar: 'قشطة', ru: 'Крем кушта', hi: 'कुश्ता क्रीम' },
  kataifi: { en: 'Kataifi pastry', ar: 'عجينة الكنافة', ru: 'Тесто катаифи', hi: 'कताइफ़ी पेस्ट्री' },
  pistachio: { en: 'Pistachio', ar: 'فستق', ru: 'Фисташки', hi: 'पिस्ता' },
  syrup: { en: 'Sugar syrup', ar: 'قطر', ru: 'Сахарный сироп', hi: 'चीनी सिरप' },
  ghee: { en: 'Ghee', ar: 'سمن', ru: 'Топлёное масло', hi: 'घी' },
  orange: { en: 'Orange', ar: 'برتقال', ru: 'Апельсин', hi: 'संतरा' },
  pomegranate: { en: 'Pomegranate', ar: 'رمان', ru: 'Гранат', hi: 'अनार' },
  tomatoSauce: { en: 'Spiced tomato sauce', ar: 'صلصة طماطم متبلة', ru: 'Пряный томатный соус', hi: 'मसालेदार टमाटर सॉस' },
  chili: { en: 'Chili', ar: 'فلفل حار', ru: 'Чили', hi: 'मिर्च' },
  nuts: { en: 'Mixed nuts', ar: 'مكسرات مشكلة', ru: 'Орехи', hi: 'मेवे' },
  eggWhite: { en: 'Egg white', ar: 'بياض البيض', ru: 'Яичный белок', hi: 'अंडे की सफ़ेदी' },
  mutabal: { en: 'Mutabal', ar: 'متبل', ru: 'Мутабаль', hi: 'मुतब्बल' },
  fattoush: { en: 'Fattoush', ar: 'فتوش', ru: 'Фаттуш', hi: 'फ़त्तूश' },
  tabbouleh: { en: 'Tabbouleh', ar: 'تبولة', ru: 'Табуле', hi: 'तब्बूलेह' },
  kibbeh: { en: 'Fried kibbeh', ar: 'كبة مقلية', ru: 'Жареная киббе', hi: 'फ्राइड किब्बेह' },
};

export const allergenLabels = {
  gluten: { en: 'Gluten', ar: 'غلوتين', ru: 'Глютен', hi: 'ग्लूटेन' },
  milk: { en: 'Milk', ar: 'حليب', ru: 'Молоко', hi: 'दूध' },
  eggs: { en: 'Eggs', ar: 'بيض', ru: 'Яйца', hi: 'अंडे' },
  sesame: { en: 'Sesame', ar: 'سمسم', ru: 'Кунжут', hi: 'तिल' },
  treeNuts: { en: 'Tree nuts', ar: 'مكسرات', ru: 'Орехи', hi: 'मेवे' },
  peanuts: { en: 'Peanuts', ar: 'فول سوداني', ru: 'Арахис', hi: 'मूंगफली' },
  soy: { en: 'Soy', ar: 'صويا', ru: 'Соя', hi: 'सोया' },
  mustard: { en: 'Mustard', ar: 'خردل', ru: 'Горчица', hi: 'सरसों' },
};

// Placeholder details per dish id. Nutrition is approximate per portion.
const dishDetails = {
  'mixed-grill-plate': {
    ingredients: ['beef', 'chicken', 'mincedMeat', 'bread', 'hummus', 'garlicCream', 'fries', 'onion', 'tomato', 'spices'],
    allergens: ['gluten', 'sesame', 'eggs'],
    nutrition: { calories: 980, protein: 62, fat: 58, carbs: 48 },
  },
  'meat-grill-plate': {
    ingredients: ['beef', 'lamb', 'bread', 'hummus', 'garlicCream', 'onion', 'tomato', 'spices'],
    allergens: ['gluten', 'sesame', 'eggs'],
    nutrition: { calories: 920, protein: 58, fat: 56, carbs: 44 },
  },
  'al-bait-syria-grills': {
    ingredients: ['beef', 'chicken', 'lamb', 'mincedMeat', 'bread', 'hummus', 'garlicCream', 'fries', 'spices'],
    allergens: ['gluten', 'sesame', 'eggs'],
    nutrition: { calories: 1250, protein: 78, fat: 76, carbs: 58 },
  },
  'meat-kebab-plate': {
    ingredients: ['beef', 'lamb', 'onion', 'parsley', 'bread', 'hummus', 'garlicCream', 'fries', 'spices'],
    allergens: ['gluten', 'sesame', 'eggs'],
    nutrition: { calories: 860, protein: 52, fat: 54, carbs: 42 },
  },
  'shish-tawook-plate': {
    ingredients: ['chicken', 'yogurt', 'garlic', 'lemon', 'garlicCream', 'fries', 'pickles', 'bread', 'spices'],
    allergens: ['gluten', 'milk', 'eggs'],
    nutrition: { calories: 720, protein: 58, fat: 34, carbs: 44 },
  },
  'khashkhash-kebab': {
    ingredients: ['beef', 'lamb', 'tomatoSauce', 'chili', 'onion', 'bread', 'hummus', 'fries', 'spices'],
    allergens: ['gluten', 'sesame'],
    nutrition: { calories: 940, protein: 55, fat: 58, carbs: 50 },
  },
  'arayes-plate': {
    ingredients: ['mincedMeat', 'bread', 'onion', 'tomato', 'parsley', 'hummus', 'garlicCream', 'spices'],
    allergens: ['gluten', 'sesame', 'eggs'],
    nutrition: { calories: 780, protein: 38, fat: 42, carbs: 62 },
  },
  'toshka-arayes': {
    ingredients: ['mincedMeat', 'bread', 'mozzarella', 'onion', 'tomato', 'hummus', 'fries', 'spices'],
    allergens: ['gluten', 'milk', 'sesame'],
    nutrition: { calories: 880, protein: 42, fat: 50, carbs: 66 },
  },
  'lamb-chops': {
    ingredients: ['lamb', 'bread', 'hummus', 'garlicCream', 'fries', 'spices'],
    allergens: ['gluten', 'sesame', 'eggs'],
    nutrition: { calories: 890, protein: 56, fat: 60, carbs: 40 },
  },
  'boneless-charcoal-chicken': {
    ingredients: ['chicken', 'garlic', 'lemon', 'bread', 'hummus', 'garlicCream', 'fries', 'pickles', 'spices'],
    allergens: ['gluten', 'sesame', 'eggs'],
    nutrition: { calories: 760, protein: 62, fat: 36, carbs: 46 },
  },
  'tikka-meat-sandwich': {
    ingredients: ['beef', 'bread', 'tomato', 'parsley', 'pickles', 'fries', 'hummus', 'spices'],
    allergens: ['gluten', 'sesame'],
    nutrition: { calories: 620, protein: 34, fat: 28, carbs: 58 },
  },
  'meat-kebab-sandwich': {
    ingredients: ['beef', 'bread', 'hummus', 'parsley', 'pickles', 'tomato', 'fries', 'spices'],
    allergens: ['gluten', 'sesame'],
    nutrition: { calories: 600, protein: 30, fat: 28, carbs: 60 },
  },
  'shish-tawook-sandwich': {
    ingredients: ['chicken', 'bread', 'garlicCream', 'fries', 'pickles', 'spices'],
    allergens: ['gluten', 'eggs'],
    nutrition: { calories: 580, protein: 36, fat: 24, carbs: 56 },
  },
  'arabic-salad': {
    ingredients: ['tomato', 'cucumber', 'onion', 'parsley', 'mint', 'lemon', 'oliveOil'],
    allergens: [],
    nutrition: { calories: 160, protein: 3, fat: 9, carbs: 14 },
  },
  tabbouleh: {
    ingredients: ['parsley', 'mint', 'tomato', 'bulgur', 'onion', 'lemon', 'oliveOil'],
    allergens: ['gluten'],
    nutrition: { calories: 210, protein: 5, fat: 11, carbs: 24 },
  },
  fattoush: {
    ingredients: ['lettuce', 'tomato', 'cucumber', 'sumac', 'toastedBread', 'lemon', 'oliveOil'],
    allergens: ['gluten'],
    nutrition: { calories: 240, protein: 5, fat: 12, carbs: 28 },
  },
  hummus: {
    ingredients: ['chickpeas', 'tahini', 'lemon', 'garlic', 'oliveOil', 'bread'],
    allergens: ['gluten', 'sesame'],
    nutrition: { calories: 420, protein: 14, fat: 26, carbs: 32 },
  },
  'garlic-cream': {
    ingredients: ['garlic', 'eggWhite', 'lemon', 'oliveOil'],
    allergens: ['eggs'],
    nutrition: { calories: 380, protein: 3, fat: 38, carbs: 6 },
  },
  'fried-kibbeh': {
    ingredients: ['mincedMeat', 'bulgur', 'onion', 'nuts', 'spices'],
    allergens: ['gluten', 'treeNuts'],
    nutrition: { calories: 540, protein: 24, fat: 32, carbs: 36 },
  },
  'kunafa-cheese': {
    ingredients: ['kataifi', 'cheese', 'ghee', 'pistachio', 'syrup'],
    allergens: ['gluten', 'milk', 'treeNuts'],
    nutrition: { calories: 620, protein: 16, fat: 34, carbs: 64 },
  },
  'kunafa-qushta': {
    ingredients: ['kataifi', 'qushta', 'ghee', 'pistachio', 'syrup'],
    allergens: ['gluten', 'milk', 'treeNuts'],
    nutrition: { calories: 590, protein: 10, fat: 32, carbs: 68 },
  },
  'orange-juice': {
    ingredients: ['orange'],
    allergens: [],
    nutrition: { calories: 180, protein: 3, fat: 1, carbs: 42 },
  },
  'pomegranate-juice': {
    ingredients: ['pomegranate'],
    allergens: [],
    nutrition: { calories: 210, protein: 2, fat: 1, carbs: 50 },
  },
  'family-combo-4': {
    ingredients: ['beef', 'chicken', 'lamb', 'fattoush', 'kibbeh', 'hummus', 'garlicCream', 'pickles', 'fries', 'bread'],
    allergens: ['gluten', 'sesame', 'eggs', 'treeNuts'],
    nutrition: { calories: 880, protein: 54, fat: 52, carbs: 58 },
  },
  'family-combo-6': {
    ingredients: ['beef', 'chicken', 'lamb', 'tabbouleh', 'fattoush', 'kibbeh', 'mutabal', 'fries', 'bread'],
    allergens: ['gluten', 'sesame', 'eggs', 'treeNuts'],
    nutrition: { calories: 860, protein: 52, fat: 50, carbs: 56 },
  },
};

for (const item of menuItems) {
  const details = dishDetails[item.id] || { ingredients: [], allergens: [], nutrition: null };
  item.ingredients = details.ingredients;
  item.allergens = details.allergens;
  item.nutrition = details.nutrition;
}
