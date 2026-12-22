/* Демо-дані SPRINT parfum — ті самі, що в боті (bot/catalog.json) */
window.SP = {
  bot: "sprintparfum_bot",
  hours: "щодня 8:00–14:00, крім понеділка",
  address: "Центральна вулиця, центр ринку, смт Слобожанське",
  fams: {fresh: ["Свіжі", "#4BA3C7", "🌊"], citrus: ["Цитрусові", "#F2B33D", "🍋"], floral: ["Квіткові", "#E8A0B4", "🌸"],
         sweet: ["Солодкі", "#C9763B", "🍯"], oriental: ["Східні", "#8B3A3A", "🕯"], woody: ["Деревні", "#6B7A3E", "🌲"]},
  genders: {f: "Для неї", m: "Для нього", u: "Унісекс"},
  seasons: {spring: "весна", summer: "літо", autumn: "осінь", winter: "зима"},
  vols: ["5", "15", "30", "50"],
  items: [
 {
  "id": 1,
  "name": "Amber Night",
  "g": "u",
  "fam": "oriental",
  "top": "бергамот, рожевий перець",
  "heart": "ладан, троянда",
  "base": "амбра, ваніль, уд",
  "mood": "Теплий вечірній аромат зі шлейфом, який запам'ятовують.",
  "seasons": [
   "autumn",
   "winter"
  ],
  "power": 3,
  "color": "#C8771E",
  "prices": {
   "5": 140,
   "15": 320,
   "30": 520,
   "50": 760
  }
 },
 {
  "id": 2,
  "name": "Cherry Smoke",
  "g": "u",
  "fam": "sweet",
  "top": "вишня, гіркий мигдаль",
  "heart": "тютюн, троянда",
  "base": "боби тонка, ваніль",
  "mood": "Солодка вишня з димком — сміливо й дуже стійко.",
  "seasons": [
   "autumn",
   "winter"
  ],
  "power": 3,
  "color": "#8E1B2C",
  "prices": {
   "5": 140,
   "15": 320,
   "30": 520,
   "50": 760
  }
 },
 {
  "id": 3,
  "name": "Sea Salt",
  "g": "m",
  "fam": "fresh",
  "top": "морська сіль, грейпфрут",
  "heart": "шавлія, водорості",
  "base": "амброксан, кедр",
  "mood": "Свіжість після моря: чисто, легко, на кожен день.",
  "seasons": [
   "spring",
   "summer"
  ],
  "power": 2,
  "color": "#4BA3C7",
  "prices": {
   "5": 130,
   "15": 290,
   "30": 480,
   "50": 690
  }
 },
 {
  "id": 4,
  "name": "White Linen",
  "g": "f",
  "fam": "fresh",
  "top": "альдегіди, лимон",
  "heart": "білі квіти, бавовна",
  "base": "білий мускус",
  "mood": "Запах чистої сорочки й сонця — для офісу й побачення.",
  "seasons": [
   "spring",
   "summer",
   "autumn",
   "winter"
  ],
  "power": 1,
  "color": "#E3DCCB",
  "prices": {
   "5": 130,
   "15": 290,
   "30": 480,
   "50": 690
  }
 },
 {
  "id": 5,
  "name": "Pink Peony",
  "g": "f",
  "fam": "floral",
  "top": "лічі, бергамот",
  "heart": "півонія, троянда",
  "base": "мускус, амбра",
  "mood": "Ніжний квітковий букет, весняний і дуже жіночний.",
  "seasons": [
   "spring",
   "summer"
  ],
  "power": 2,
  "color": "#E8A0B4",
  "prices": {
   "5": 130,
   "15": 290,
   "30": 480,
   "50": 690
  }
 },
 {
  "id": 6,
  "name": "Vetiver Club",
  "g": "m",
  "fam": "woody",
  "top": "імбир, кардамон",
  "heart": "ветивер, лаванда",
  "base": "сандал, шкіра",
  "mood": "Стриманий деревний аромат для впевнених.",
  "seasons": [
   "autumn",
   "spring"
  ],
  "power": 2,
  "color": "#6B7A3E",
  "prices": {
   "5": 140,
   "15": 320,
   "30": 520,
   "50": 760
  }
 },
 {
  "id": 7,
  "name": "Vanilla Cloud",
  "g": "f",
  "fam": "sweet",
  "top": "груша, карамель",
  "heart": "жасмин, праліне",
  "base": "ваніль, кашемірове дерево",
  "mood": "Солодкий, затишний, як теплий светр узимку.",
  "seasons": [
   "autumn",
   "winter"
  ],
  "power": 2,
  "color": "#E2B77E",
  "prices": {
   "5": 130,
   "15": 290,
   "30": 480,
   "50": 690
  }
 },
 {
  "id": 8,
  "name": "Citrus Morning",
  "g": "u",
  "fam": "citrus",
  "top": "апельсин, мандарин, лайм",
  "heart": "неролі",
  "base": "білий мускус",
  "mood": "Бадьорий цитрус, піднімає настрій зранку.",
  "seasons": [
   "spring",
   "summer"
  ],
  "power": 1,
  "color": "#F2B33D",
  "prices": {
   "5": 120,
   "15": 270,
   "30": 450,
   "50": 650
  }
 },
 {
  "id": 9,
  "name": "Oud Royal",
  "g": "m",
  "fam": "oriental",
  "top": "шафран",
  "heart": "уд, троянда",
  "base": "пачулі, амбра",
  "mood": "Глибокий східний аромат для особливих вечорів.",
  "seasons": [
   "winter",
   "autumn"
  ],
  "power": 3,
  "color": "#5A3320",
  "prices": {
   "5": 160,
   "15": 360,
   "30": 590,
   "50": 850
  }
 },
 {
  "id": 10,
  "name": "Green Fig",
  "g": "u",
  "fam": "fresh",
  "top": "інжирний лист, бергамот",
  "heart": "зелень, кокосове молоко",
  "base": "кедр",
  "mood": "Зелений і соковитий — як сад у липні.",
  "seasons": [
   "spring",
   "summer"
  ],
  "power": 1,
  "color": "#86A86E",
  "prices": {
   "5": 120,
   "15": 270,
   "30": 450,
   "50": 650
  }
 },
 {
  "id": 11,
  "name": "Velvet Orchid",
  "g": "f",
  "fam": "oriental",
  "top": "чорна смородина, трюфель",
  "heart": "орхідея, спеції",
  "base": "пачулі, ладан",
  "mood": "Темний оксамитовий аромат, загадковий і стійкий.",
  "seasons": [
   "autumn",
   "winter"
  ],
  "power": 3,
  "color": "#4A2559",
  "prices": {
   "5": 150,
   "15": 340,
   "30": 550,
   "50": 790
  }
 },
 {
  "id": 12,
  "name": "Iris Powder",
  "g": "f",
  "fam": "floral",
  "top": "мандарин, рожевий перець",
  "heart": "ірис, фіалка",
  "base": "замша, мускус",
  "mood": "Пудровий і елегантний, тихий, але помітний.",
  "seasons": [
   "spring",
   "autumn"
  ],
  "power": 2,
  "color": "#A99BC9",
  "prices": {
   "5": 130,
   "15": 290,
   "30": 480,
   "50": 690
  }
 }
]
};
SP.link = (id, ml) => `https://t.me/${SP.bot}?start=a${id}_${ml || 30}`;
SP.byId = id => SP.items.find(x => x.id === id);
SP.from = it => Math.min(...Object.values(it.prices));
