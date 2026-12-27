/* MalPop Chinese — 📚 Vocab · Essential Chinese Words (500 = 10 categories × 50).
   SAMPLE: first 5 words in every category (50) · PRO: the other 450.
   Modular: window.MALPOP_ZH_VOCAB_PACKS is an array — append packs with the same item shape to scale to 1,000 / 2,000.
   Fields: id, cat, zh (Simplified Hanzi), pinyin (tone-marked), t{en,ko,es,ja}, ex{zh, pinyin, t{en,ko,es,ja}}, tier(sample|pro).
   100% original; no textbook text. */
window.MALPOP_ZH_VOCAB = {
 "version": 1,
 "packId": "core-500",
 "counts": {
  "total": 500,
  "sample": 50,
  "pro": 450
 },
 "sampleRule": "first 5 words in every category are SAMPLE",
 "categories": [
  {
   "id": "food",
   "icon": "🍜",
   "tint": "coral",
   "name": {
    "en": "Food & Cafe",
    "ko": "음식·카페",
    "es": "Comida y cafetería",
    "ja": "食事・カフェ"
   },
   "desc": {
    "en": "Dishes, drinks and everything you order at the counter.",
    "ko": "음식·음료·카운터에서 주문하는 모든 것.",
    "es": "Platos, bebidas y todo lo que pides en el mostrador.",
    "ja": "料理・飲み物・注文のすべて。"
   }
  },
  {
   "id": "shop",
   "icon": "🛍️",
   "tint": "pink",
   "name": {
    "en": "Shopping & Pay",
    "ko": "쇼핑·결제",
    "es": "Compras y pagos",
    "ja": "買い物・支払い"
   },
   "desc": {
    "en": "Prices, paying, sizes and tax-free talk.",
    "ko": "가격·결제·사이즈·면세까지.",
    "es": "Precios, pagos, tallas y exención de impuestos.",
    "ja": "値段・支払い・サイズ・免税まで。"
   }
  },
  {
   "id": "place",
   "icon": "🚉",
   "tint": "sky",
   "name": {
    "en": "Transport & Places",
    "ko": "교통·장소",
    "es": "Transporte y lugares",
    "ja": "交通・場所"
   },
   "desc": {
    "en": "Trains, streets, stations and where to go.",
    "ko": "전철·길·역·갈 곳을 묻는 말.",
    "es": "Trenes, calles, estaciones y cómo llegar.",
    "ja": "電車・道・駅・行き方。"
   }
  },
  {
   "id": "verb",
   "icon": "🏃",
   "tint": "coral",
   "name": {
    "en": "Daily Verbs",
    "ko": "일상 동사",
    "es": "Verbos del día a día",
    "ja": "日常動詞"
   },
   "desc": {
    "en": "50 essential verbs with natural, everyday phrases.",
    "ko": "일상에서 바로 쓰는 필수 동사 50개.",
    "es": "50 verbos esenciales con frases naturales.",
    "ja": "すぐ使える基本動詞50と自然な言い方。"
   }
  },
  {
   "id": "adj",
   "icon": "😊",
   "tint": "gold",
   "name": {
    "en": "Adjectives & Feelings",
    "ko": "형용사·감정",
    "es": "Adjetivos y emociones",
    "ja": "形容詞・気持ち"
   },
   "desc": {
    "en": "How things look, feel, taste and make you feel.",
    "ko": "겉모습·느낌·맛·감정을 표현하는 말.",
    "es": "Cómo se ven, saben y te hacen sentir las cosas.",
    "ja": "見た目・味・気持ちを表す言葉。"
   }
  },
  {
   "id": "time",
   "icon": "🕒",
   "tint": "mint",
   "name": {
    "en": "Time & Numbers",
    "ko": "시간·숫자",
    "es": "Tiempo y números",
    "ja": "時間・数字"
   },
   "desc": {
    "en": "Hours, days, dates, months and numbers.",
    "ko": "시각·요일·날짜·숫자.",
    "es": "Horas, días, fechas, meses y números.",
    "ja": "時刻・曜日・日付・数字。"
   }
  },
  {
   "id": "home",
   "icon": "🏨",
   "tint": "violet",
   "name": {
    "en": "Hotel & Home",
    "ko": "호텔·집",
    "es": "Hotel y hogar",
    "ja": "ホテル・家"
   },
   "desc": {
    "en": "Check-in, rooms and everything around the house.",
    "ko": "체크인·객실·집 안 살림.",
    "es": "Check-in, habitaciones y la vida en casa.",
    "ja": "チェックイン・客室・家の中のこと。"
   }
  },
  {
   "id": "health",
   "icon": "🏥",
   "tint": "mint",
   "name": {
    "en": "Health & Safety",
    "ko": "건강·안전",
    "es": "Salud y seguridad",
    "ja": "健康・安全"
   },
   "desc": {
    "en": "Symptoms, pharmacy, emergencies and getting help.",
    "ko": "증상·약국·응급상황·도움 요청.",
    "es": "Síntomas, farmacia, emergencias y pedir ayuda.",
    "ja": "症状・薬局・緊急時・助けを求める。"
   }
  },
  {
   "id": "people",
   "icon": "👥",
   "tint": "coral",
   "name": {
    "en": "People & Social",
    "ko": "사람·관계",
    "es": "Personas y vida social",
    "ja": "人・つきあい"
   },
   "desc": {
    "en": "Family, friends and the social words you use every day.",
    "ko": "가족·친구·사람들 사이의 기본 말.",
    "es": "Familia, amigos y las palabras sociales de cada día.",
    "ja": "家族・友達・人づきあいの基本語。"
   }
  },
  {
   "id": "work",
   "icon": "💼",
   "tint": "sky",
   "name": {
    "en": "Work & Digital",
    "ko": "업무·디지털",
    "es": "Trabajo y digital",
    "ja": "仕事・デジタル"
   },
   "desc": {
    "en": "Office life, email, apps and online essentials.",
    "ko": "회사 생활·메일·앱·온라인 필수어.",
    "es": "Oficina, correo, apps y lo esencial en línea.",
    "ja": "オフィス・メール・アプリ・ネットの必須語。"
   }
  }
 ],
 "items": [
  {
   "id": "vc-food-01",
   "cat": "food",
   "zh": "饭",
   "pinyin": "fàn",
   "t": {
    "en": "rice; a meal",
    "ko": "밥",
    "es": "arroz; comida",
    "ja": "ご飯；食事"
   },
   "ex": {
    "zh": "吃饭了吗？",
    "pinyin": "Chīfàn le ma?",
    "t": {
     "en": "Have you eaten?",
     "ko": "밥 먹었어요?",
     "es": "¿Ya comiste?",
     "ja": "ご飯食べた？"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-food-02",
   "cat": "food",
   "zh": "水",
   "pinyin": "shuǐ",
   "t": {
    "en": "water",
    "ko": "물",
    "es": "agua",
    "ja": "水"
   },
   "ex": {
    "zh": "喝一杯水",
    "pinyin": "Hē yì bēi shuǐ",
    "t": {
     "en": "Drink a glass of water",
     "ko": "물 한 잔 마시다",
     "es": "Beber un vaso de agua",
     "ja": "水を一杯飲む"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-food-03",
   "cat": "food",
   "zh": "茶",
   "pinyin": "chá",
   "t": {
    "en": "tea",
    "ko": "차",
    "es": "té",
    "ja": "お茶"
   },
   "ex": {
    "zh": "喝杯茶",
    "pinyin": "Hē bēi chá",
    "t": {
     "en": "Have a cup of tea",
     "ko": "차 한 잔 마시다",
     "es": "Tomar un té",
     "ja": "お茶を一杯飲む"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-food-04",
   "cat": "food",
   "zh": "咖啡",
   "pinyin": "kāfēi",
   "t": {
    "en": "coffee",
    "ko": "커피",
    "es": "café",
    "ja": "コーヒー"
   },
   "ex": {
    "zh": "点一杯咖啡",
    "pinyin": "Diǎn yì bēi kāfēi",
    "t": {
     "en": "Order a cup of coffee",
     "ko": "커피 한 잔 주문하다",
     "es": "Pedir un café",
     "ja": "コーヒーを一杯注文する"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-food-05",
   "cat": "food",
   "zh": "牛奶",
   "pinyin": "niúnǎi",
   "t": {
    "en": "milk",
    "ko": "우유",
    "es": "leche",
    "ja": "牛乳"
   },
   "ex": {
    "zh": "一杯热牛奶",
    "pinyin": "Yì bēi rè niúnǎi",
    "t": {
     "en": "a glass of hot milk",
     "ko": "따뜻한 우유 한 잔",
     "es": "un vaso de leche caliente",
     "ja": "温かい牛乳一杯"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-food-06",
   "cat": "food",
   "zh": "米饭",
   "pinyin": "mǐfàn",
   "t": {
    "en": "cooked rice",
    "ko": "쌀밥",
    "es": "arroz blanco",
    "ja": "ご飯（米飯）"
   },
   "ex": {
    "zh": "一碗米饭",
    "pinyin": "Yì wǎn mǐfàn",
    "t": {
     "en": "a bowl of rice",
     "ko": "밥 한 그릇",
     "es": "un tazón de arroz",
     "ja": "ご飯一杯"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-07",
   "cat": "food",
   "zh": "面条",
   "pinyin": "miàntiáo",
   "t": {
    "en": "noodles",
    "ko": "국수",
    "es": "fideos",
    "ja": "麺"
   },
   "ex": {
    "zh": "吃面条",
    "pinyin": "Chī miàntiáo",
    "t": {
     "en": "eat noodles",
     "ko": "국수 먹다",
     "es": "Comer fideos",
     "ja": "麺を食べる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-08",
   "cat": "food",
   "zh": "面包",
   "pinyin": "miànbāo",
   "t": {
    "en": "bread",
    "ko": "빵",
    "es": "pan",
    "ja": "パン"
   },
   "ex": {
    "zh": "买面包",
    "pinyin": "Mǎi miànbāo",
    "t": {
     "en": "buy bread",
     "ko": "빵을 사다",
     "es": "Comprar pan",
     "ja": "パンを買う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-09",
   "cat": "food",
   "zh": "饺子",
   "pinyin": "jiǎozi",
   "t": {
    "en": "dumplings",
    "ko": "만두",
    "es": "empanadillas",
    "ja": "餃子"
   },
   "ex": {
    "zh": "包饺子",
    "pinyin": "Bāo jiǎozi",
    "t": {
     "en": "make dumplings",
     "ko": "만두를 빚다",
     "es": "Hacer empanadillas",
     "ja": "餃子を作る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-10",
   "cat": "food",
   "zh": "包子",
   "pinyin": "bāozi",
   "t": {
    "en": "steamed bun",
    "ko": "찐빵(바오즈)",
    "es": "panecillo al vapor",
    "ja": "肉まん"
   },
   "ex": {
    "zh": "两个肉包子",
    "pinyin": "Liǎng ge ròu bāozi",
    "t": {
     "en": "two meat buns",
     "ko": "고기 찐빵 두 개",
     "es": "dos panecillos de carne",
     "ja": "肉まん二つ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-11",
   "cat": "food",
   "zh": "馒头",
   "pinyin": "mántou",
   "t": {
    "en": "steamed bread",
    "ko": "만터우",
    "es": "pan al vapor",
    "ja": "蒸しパン"
   },
   "ex": {
    "zh": "一个馒头",
    "pinyin": "Yí ge mántou",
    "t": {
     "en": "one steamed bun",
     "ko": "만터우 한 개",
     "es": "un pan al vapor",
     "ja": "蒸しパン一つ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-12",
   "cat": "food",
   "zh": "粥",
   "pinyin": "zhōu",
   "t": {
    "en": "porridge; congee",
    "ko": "죽",
    "es": "congee; gachas de arroz",
    "ja": "お粥"
   },
   "ex": {
    "zh": "喝粥",
    "pinyin": "Hē zhōu",
    "t": {
     "en": "eat porridge",
     "ko": "죽을 먹다",
     "es": "Comer congee",
     "ja": "お粥を食べる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-13",
   "cat": "food",
   "zh": "鸡蛋",
   "pinyin": "jīdàn",
   "t": {
    "en": "egg",
    "ko": "달걀",
    "es": "huevo",
    "ja": "卵"
   },
   "ex": {
    "zh": "炒鸡蛋",
    "pinyin": "Chǎo jīdàn",
    "t": {
     "en": "scrambled eggs",
     "ko": "달걀 볶음",
     "es": "huevos revueltos",
     "ja": "卵炒め"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-14",
   "cat": "food",
   "zh": "汤",
   "pinyin": "tāng",
   "t": {
    "en": "soup",
    "ko": "수프; 국",
    "es": "sopa",
    "ja": "スープ"
   },
   "ex": {
    "zh": "酸辣汤",
    "pinyin": "Suānlà tāng",
    "t": {
     "en": "hot and sour soup",
     "ko": "산라탕(매콤신맛 수프)",
     "es": "sopa agripicante",
     "ja": "酸辣湯"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-15",
   "cat": "food",
   "zh": "菜",
   "pinyin": "cài",
   "t": {
    "en": "dish; vegetable",
    "ko": "요리; 채소",
    "es": "plato; verdura",
    "ja": "料理；野菜"
   },
   "ex": {
    "zh": "点菜",
    "pinyin": "Diǎn cài",
    "t": {
     "en": "order dishes",
     "ko": "요리를 주문하다",
     "es": "Pedir platos",
     "ja": "料理を注文する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-16",
   "cat": "food",
   "zh": "肉",
   "pinyin": "ròu",
   "t": {
    "en": "meat",
    "ko": "고기",
    "es": "carne",
    "ja": "肉"
   },
   "ex": {
    "zh": "红烧肉",
    "pinyin": "Hóngshāoròu",
    "t": {
     "en": "braised pork",
     "ko": "고기 조림",
     "es": "cerdo estofado",
     "ja": "豚の角煮"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-17",
   "cat": "food",
   "zh": "牛肉",
   "pinyin": "niúròu",
   "t": {
    "en": "beef",
    "ko": "소고기",
    "es": "carne de res",
    "ja": "牛肉"
   },
   "ex": {
    "zh": "牛肉面",
    "pinyin": "Niúròumiàn",
    "t": {
     "en": "beef noodles",
     "ko": "소고기 국수",
     "es": "fideos con carne de res",
     "ja": "牛肉麺"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-18",
   "cat": "food",
   "zh": "猪肉",
   "pinyin": "zhūròu",
   "t": {
    "en": "pork",
    "ko": "돼지고기",
    "es": "carne de cerdo",
    "ja": "豚肉"
   },
   "ex": {
    "zh": "猪肉饺子",
    "pinyin": "Zhūròu jiǎozi",
    "t": {
     "en": "pork dumplings",
     "ko": "돼지고기 만두",
     "es": "empanadillas de cerdo",
     "ja": "豚肉餃子"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-19",
   "cat": "food",
   "zh": "鸡肉",
   "pinyin": "jīròu",
   "t": {
    "en": "chicken",
    "ko": "닭고기",
    "es": "pollo",
    "ja": "鶏肉"
   },
   "ex": {
    "zh": "宫保鸡丁",
    "pinyin": "Gōngbǎo jīdīng",
    "t": {
     "en": "kung pao chicken",
     "ko": "꿍바오 지딩(닭고기 볶음)",
     "es": "pollo kung pao",
     "ja": "宮保鶏丁"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-20",
   "cat": "food",
   "zh": "鱼",
   "pinyin": "yú",
   "t": {
    "en": "fish",
    "ko": "생선",
    "es": "pescado",
    "ja": "魚"
   },
   "ex": {
    "zh": "清蒸鱼",
    "pinyin": "Qīngzhēng yú",
    "t": {
     "en": "steamed fish",
     "ko": "생선 찜",
     "es": "pescado al vapor",
     "ja": "魚の蒸し物"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-21",
   "cat": "food",
   "zh": "虾",
   "pinyin": "xiā",
   "t": {
    "en": "shrimp",
    "ko": "새우",
    "es": "camarón",
    "ja": "エビ"
   },
   "ex": {
    "zh": "虾饺",
    "pinyin": "Xiājiǎo",
    "t": {
     "en": "shrimp dumplings",
     "ko": "새우 만두",
     "es": "empanadilla de camarón",
     "ja": "エビ餃子"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-22",
   "cat": "food",
   "zh": "蔬菜",
   "pinyin": "shūcài",
   "t": {
    "en": "vegetables",
    "ko": "채소",
    "es": "verduras",
    "ja": "野菜"
   },
   "ex": {
    "zh": "炒蔬菜",
    "pinyin": "Chǎo shūcài",
    "t": {
     "en": "stir-fried vegetables",
     "ko": "채소 볶음",
     "es": "verduras salteadas",
     "ja": "野菜炒め"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-23",
   "cat": "food",
   "zh": "水果",
   "pinyin": "shuǐguǒ",
   "t": {
    "en": "fruit",
    "ko": "과일",
    "es": "fruta",
    "ja": "果物"
   },
   "ex": {
    "zh": "买水果",
    "pinyin": "Mǎi shuǐguǒ",
    "t": {
     "en": "buy fruit",
     "ko": "과일을 사다",
     "es": "Comprar fruta",
     "ja": "果物を買う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-24",
   "cat": "food",
   "zh": "苹果",
   "pinyin": "píngguǒ",
   "t": {
    "en": "apple",
    "ko": "사과",
    "es": "manzana",
    "ja": "りんご"
   },
   "ex": {
    "zh": "削苹果",
    "pinyin": "Xiāo píngguǒ",
    "t": {
     "en": "peel an apple",
     "ko": "사과를 깎다",
     "es": "Pelar una manzana",
     "ja": "りんごの皮をむく"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-25",
   "cat": "food",
   "zh": "香蕉",
   "pinyin": "xiāngjiāo",
   "t": {
    "en": "banana",
    "ko": "바나나",
    "es": "plátano",
    "ja": "バナナ"
   },
   "ex": {
    "zh": "一根香蕉",
    "pinyin": "Yì gēn xiāngjiāo",
    "t": {
     "en": "one banana",
     "ko": "바나나 한 개",
     "es": "un plátano",
     "ja": "バナナ一本"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-26",
   "cat": "food",
   "zh": "西瓜",
   "pinyin": "xīguā",
   "t": {
    "en": "watermelon",
    "ko": "수박",
    "es": "sandía",
    "ja": "スイカ"
   },
   "ex": {
    "zh": "切西瓜",
    "pinyin": "Qiē xīguā",
    "t": {
     "en": "cut a watermelon",
     "ko": "수박을 자르다",
     "es": "Cortar una sandía",
     "ja": "スイカを切る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-27",
   "cat": "food",
   "zh": "葡萄",
   "pinyin": "pútáo",
   "t": {
    "en": "grapes",
    "ko": "포도",
    "es": "uvas",
    "ja": "ぶどう"
   },
   "ex": {
    "zh": "一串葡萄",
    "pinyin": "Yí chuàn pútáo",
    "t": {
     "en": "a bunch of grapes",
     "ko": "포도 한 송이",
     "es": "un racimo de uvas",
     "ja": "ぶどう一房"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-28",
   "cat": "food",
   "zh": "橘子",
   "pinyin": "júzi",
   "t": {
    "en": "tangerine",
    "ko": "귤",
    "es": "mandarina",
    "ja": "みかん"
   },
   "ex": {
    "zh": "剥橘子",
    "pinyin": "Bō júzi",
    "t": {
     "en": "peel a tangerine",
     "ko": "귤을 까다",
     "es": "Pelar una mandarina",
     "ja": "みかんの皮をむく"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-29",
   "cat": "food",
   "zh": "草莓",
   "pinyin": "cǎoméi",
   "t": {
    "en": "strawberry",
    "ko": "딸기",
    "es": "fresa",
    "ja": "いちご"
   },
   "ex": {
    "zh": "草莓蛋糕",
    "pinyin": "Cǎoméi dàngāo",
    "t": {
     "en": "strawberry cake",
     "ko": "딸기 케이크",
     "es": "pastel de fresas",
     "ja": "いちごケーキ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-30",
   "cat": "food",
   "zh": "蛋糕",
   "pinyin": "dàngāo",
   "t": {
    "en": "cake",
    "ko": "케이크",
    "es": "pastel",
    "ja": "ケーキ"
   },
   "ex": {
    "zh": "生日蛋糕",
    "pinyin": "Shēngrì dàngāo",
    "t": {
     "en": "birthday cake",
     "ko": "생일 케이크",
     "es": "pastel de cumpleaños",
     "ja": "誕生日ケーキ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-31",
   "cat": "food",
   "zh": "冰淇淋",
   "pinyin": "bīngqílín",
   "t": {
    "en": "ice cream",
    "ko": "아이스크림",
    "es": "helado",
    "ja": "アイスクリーム"
   },
   "ex": {
    "zh": "吃冰淇淋",
    "pinyin": "Chī bīngqílín",
    "t": {
     "en": "eat ice cream",
     "ko": "아이스크림을 먹다",
     "es": "Comer helado",
     "ja": "アイスクリームを食べる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-32",
   "cat": "food",
   "zh": "糖",
   "pinyin": "táng",
   "t": {
    "en": "sugar; candy",
    "ko": "설탕; 사탕",
    "es": "azúcar; caramelo",
    "ja": "砂糖；飴"
   },
   "ex": {
    "zh": "加糖",
    "pinyin": "Jiā táng",
    "t": {
     "en": "add sugar",
     "ko": "설탕을 넣다",
     "es": "Añadir azúcar",
     "ja": "砂糖を入れる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-33",
   "cat": "food",
   "zh": "盐",
   "pinyin": "yán",
   "t": {
    "en": "salt",
    "ko": "소금",
    "es": "sal",
    "ja": "塩"
   },
   "ex": {
    "zh": "放点盐",
    "pinyin": "Fàng diǎn yán",
    "t": {
     "en": "add a little salt",
     "ko": "소금을 조금 넣다",
     "es": "Añadir un poco de sal",
     "ja": "塩を少し入れる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-34",
   "cat": "food",
   "zh": "辣椒",
   "pinyin": "làjiāo",
   "t": {
    "en": "chili pepper",
    "ko": "고추",
    "es": "chile",
    "ja": "唐辛子"
   },
   "ex": {
    "zh": "不要辣椒",
    "pinyin": "Bú yào làjiāo",
    "t": {
     "en": "no chili",
     "ko": "고추 빼 주세요",
     "es": "Sin chile",
     "ja": "唐辛子抜き"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-35",
   "cat": "food",
   "zh": "酱油",
   "pinyin": "jiàngyóu",
   "t": {
    "en": "soy sauce",
    "ko": "간장",
    "es": "salsa de soja",
    "ja": "醤油"
   },
   "ex": {
    "zh": "加点酱油",
    "pinyin": "Jiā diǎn jiàngyóu",
    "t": {
     "en": "add some soy sauce",
     "ko": "간장을 조금 넣다",
     "es": "Añadir un poco de salsa de soja",
     "ja": "醤油を少し入れる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-36",
   "cat": "food",
   "zh": "醋",
   "pinyin": "cù",
   "t": {
    "en": "vinegar",
    "ko": "식초",
    "es": "vinagre",
    "ja": "酢"
   },
   "ex": {
    "zh": "放醋",
    "pinyin": "Fàng cù",
    "t": {
     "en": "add vinegar",
     "ko": "식초를 넣다",
     "es": "Añadir vinagre",
     "ja": "酢を入れる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-37",
   "cat": "food",
   "zh": "蒜",
   "pinyin": "suàn",
   "t": {
    "en": "garlic",
    "ko": "마늘",
    "es": "ajo",
    "ja": "にんにく"
   },
   "ex": {
    "zh": "大蒜",
    "pinyin": "Dàsuàn",
    "t": {
     "en": "garlic",
     "ko": "마늘",
     "es": "ajo",
     "ja": "にんにく"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-38",
   "cat": "food",
   "zh": "葱",
   "pinyin": "cōng",
   "t": {
    "en": "scallion",
    "ko": "파",
    "es": "cebolleta",
    "ja": "ねぎ"
   },
   "ex": {
    "zh": "葱花",
    "pinyin": "Cōnghuā",
    "t": {
     "en": "chopped scallion",
     "ko": "송송 썬 파",
     "es": "cebolleta picada",
     "ja": "刻みねぎ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-39",
   "cat": "food",
   "zh": "豆腐",
   "pinyin": "dòufu",
   "t": {
    "en": "tofu",
    "ko": "두부",
    "es": "tofu",
    "ja": "豆腐"
   },
   "ex": {
    "zh": "麻婆豆腐",
    "pinyin": "Mápó dòufu",
    "t": {
     "en": "mapo tofu",
     "ko": "마파두부",
     "es": "tofu mapo",
     "ja": "麻婆豆腐"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-40",
   "cat": "food",
   "zh": "炒饭",
   "pinyin": "chǎofàn",
   "t": {
    "en": "fried rice",
    "ko": "볶음밥",
    "es": "arroz frito",
    "ja": "チャーハン"
   },
   "ex": {
    "zh": "蛋炒饭",
    "pinyin": "Dàn chǎofàn",
    "t": {
     "en": "egg fried rice",
     "ko": "계란 볶음밥",
     "es": "arroz frito con huevo",
     "ja": "卵チャーハン"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-41",
   "cat": "food",
   "zh": "火锅",
   "pinyin": "huǒguō",
   "t": {
    "en": "hot pot",
    "ko": "훠궈(중국식 샤부샤부)",
    "es": "olla caliente",
    "ja": "火鍋"
   },
   "ex": {
    "zh": "吃火锅",
    "pinyin": "Chī huǒguō",
    "t": {
     "en": "eat hot pot",
     "ko": "훠궈를 먹다",
     "es": "Comer olla caliente",
     "ja": "火鍋を食べる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-42",
   "cat": "food",
   "zh": "小吃",
   "pinyin": "xiǎochī",
   "t": {
    "en": "snack; street food",
    "ko": "길거리 음식",
    "es": "aperitivo; comida callejera",
    "ja": "軽食・屋台料理"
   },
   "ex": {
    "zh": "路边小吃",
    "pinyin": "Lùbiān xiǎochī",
    "t": {
     "en": "street snack",
     "ko": "길거리 음식",
     "es": "aperitivo callejero",
     "ja": "屋台の軽食"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-43",
   "cat": "food",
   "zh": "早餐",
   "pinyin": "zǎocān",
   "t": {
    "en": "breakfast",
    "ko": "아침 식사",
    "es": "desayuno",
    "ja": "朝食"
   },
   "ex": {
    "zh": "吃早餐",
    "pinyin": "Chī zǎocān",
    "t": {
     "en": "have breakfast",
     "ko": "아침을 먹다",
     "es": "Desayunar",
     "ja": "朝食を食べる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-44",
   "cat": "food",
   "zh": "午餐",
   "pinyin": "wǔcān",
   "t": {
    "en": "lunch",
    "ko": "점심",
    "es": "almuerzo",
    "ja": "昼食"
   },
   "ex": {
    "zh": "吃午餐",
    "pinyin": "Chī wǔcān",
    "t": {
     "en": "have lunch",
     "ko": "점심을 먹다",
     "es": "Almorzar",
     "ja": "昼食を食べる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-45",
   "cat": "food",
   "zh": "晚餐",
   "pinyin": "wǎncān",
   "t": {
    "en": "dinner",
    "ko": "저녁",
    "es": "cena",
    "ja": "夕食"
   },
   "ex": {
    "zh": "吃晚餐",
    "pinyin": "Chī wǎncān",
    "t": {
     "en": "have dinner",
     "ko": "저녁을 먹다",
     "es": "Cenar",
     "ja": "夕食を食べる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-46",
   "cat": "food",
   "zh": "菜单",
   "pinyin": "càidān",
   "t": {
    "en": "menu",
    "ko": "메뉴판",
    "es": "menú",
    "ja": "メニュー"
   },
   "ex": {
    "zh": "看菜单",
    "pinyin": "Kàn càidān",
    "t": {
     "en": "look at the menu",
     "ko": "메뉴판을 보다",
     "es": "Mirar el menú",
     "ja": "メニューを見る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-47",
   "cat": "food",
   "zh": "点菜",
   "pinyin": "diǎncài",
   "t": {
    "en": "to order food",
    "ko": "주문하다",
    "es": "pedir la comida",
    "ja": "注文する"
   },
   "ex": {
    "zh": "扫码点菜",
    "pinyin": "Sǎo mǎ diǎncài",
    "t": {
     "en": "order by scanning the QR code",
     "ko": "QR로 주문하다",
     "es": "Pedir escaneando el QR",
     "ja": "QRで注文する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-48",
   "cat": "food",
   "zh": "打包",
   "pinyin": "dǎbāo",
   "t": {
    "en": "to pack up; takeaway",
    "ko": "포장하다",
    "es": "para llevar",
    "ja": "持ち帰りにする"
   },
   "ex": {
    "zh": "打包带走",
    "pinyin": "Dǎbāo dàizǒu",
    "t": {
     "en": "take it away",
     "ko": "포장해서 가져가다",
     "es": "Para llevar",
     "ja": "持ち帰りにする"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-49",
   "cat": "food",
   "zh": "味道",
   "pinyin": "wèidào",
   "t": {
    "en": "taste; flavor",
    "ko": "맛",
    "es": "sabor",
    "ja": "味"
   },
   "ex": {
    "zh": "味道不错",
    "pinyin": "Wèidào búcuò",
    "t": {
     "en": "tastes good",
     "ko": "맛이 괜찮다",
     "es": "Sabe bien",
     "ja": "味がいい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-50",
   "cat": "food",
   "zh": "辣",
   "pinyin": "là",
   "t": {
    "en": "spicy",
    "ko": "맵다",
    "es": "picante",
    "ja": "辛い"
   },
   "ex": {
    "zh": "太辣了",
    "pinyin": "Tài là le",
    "t": {
     "en": "too spicy",
     "ko": "너무 맵다",
     "es": "Demasiado picante",
     "ja": "辛すぎる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-01",
   "cat": "shop",
   "zh": "钱",
   "pinyin": "qián",
   "t": {
    "en": "money",
    "ko": "돈",
    "es": "dinero",
    "ja": "お金"
   },
   "ex": {
    "zh": "付钱",
    "pinyin": "Fù qián",
    "t": {
     "en": "pay money",
     "ko": "돈을 내다",
     "es": "Pagar",
     "ja": "お金を払う"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-shop-02",
   "cat": "shop",
   "zh": "块",
   "pinyin": "kuài",
   "t": {
    "en": "yuan (colloquial)",
    "ko": "위안(구어)",
    "es": "yuan (coloquial)",
    "ja": "元（口語）"
   },
   "ex": {
    "zh": "五十块",
    "pinyin": "Wǔshí kuài",
    "t": {
     "en": "fifty yuan",
     "ko": "50위안",
     "es": "cincuenta yuanes",
     "ja": "50元"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-shop-03",
   "cat": "shop",
   "zh": "价格",
   "pinyin": "jiàgé",
   "t": {
    "en": "price",
    "ko": "가격",
    "es": "precio",
    "ja": "価格"
   },
   "ex": {
    "zh": "价格太高",
    "pinyin": "Jiàgé tài gāo",
    "t": {
     "en": "the price is too high",
     "ko": "가격이 너무 높다",
     "es": "El precio es muy alto",
     "ja": "価格が高すぎる"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-shop-04",
   "cat": "shop",
   "zh": "多少",
   "pinyin": "duōshao",
   "t": {
    "en": "how much; how many",
    "ko": "얼마",
    "es": "cuánto",
    "ja": "いくら"
   },
   "ex": {
    "zh": "多少钱？",
    "pinyin": "Duōshao qián?",
    "t": {
     "en": "How much is it?",
     "ko": "얼마예요?",
     "es": "¿Cuánto cuesta?",
     "ja": "いくらですか？"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-shop-05",
   "cat": "shop",
   "zh": "贵",
   "pinyin": "guì",
   "t": {
    "en": "expensive",
    "ko": "비싸다",
    "es": "caro",
    "ja": "高い"
   },
   "ex": {
    "zh": "太贵了",
    "pinyin": "Tài guì le",
    "t": {
     "en": "too expensive",
     "ko": "너무 비싸다",
     "es": "Demasiado caro",
     "ja": "高すぎる"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-shop-06",
   "cat": "shop",
   "zh": "便宜",
   "pinyin": "piányi",
   "t": {
    "en": "cheap",
    "ko": "싸다",
    "es": "barato",
    "ja": "安い"
   },
   "ex": {
    "zh": "便宜一点",
    "pinyin": "Piányi yìdiǎn",
    "t": {
     "en": "a bit cheaper",
     "ko": "좀 싸게",
     "es": "Un poco más barato",
     "ja": "もう少し安く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-07",
   "cat": "shop",
   "zh": "付款",
   "pinyin": "fùkuǎn",
   "t": {
    "en": "to pay",
    "ko": "결제하다",
    "es": "pagar",
    "ja": "支払う"
   },
   "ex": {
    "zh": "扫码付款",
    "pinyin": "Sǎo mǎ fùkuǎn",
    "t": {
     "en": "pay by QR code",
     "ko": "QR 결제하다",
     "es": "Pagar con código QR",
     "ja": "QRコードで支払う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-08",
   "cat": "shop",
   "zh": "现金",
   "pinyin": "xiànjīn",
   "t": {
    "en": "cash",
    "ko": "현금",
    "es": "efectivo",
    "ja": "現金"
   },
   "ex": {
    "zh": "付现金",
    "pinyin": "Fù xiànjīn",
    "t": {
     "en": "pay in cash",
     "ko": "현금으로 내다",
     "es": "Pagar en efectivo",
     "ja": "現金で払う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-09",
   "cat": "shop",
   "zh": "刷卡",
   "pinyin": "shuākǎ",
   "t": {
    "en": "to pay by card",
    "ko": "카드로 결제하다",
    "es": "pagar con tarjeta",
    "ja": "カードで払う"
   },
   "ex": {
    "zh": "可以刷卡吗？",
    "pinyin": "Kěyǐ shuākǎ ma?",
    "t": {
     "en": "Can I pay by card?",
     "ko": "카드 돼요?",
     "es": "¿Se puede pagar con tarjeta?",
     "ja": "カードは使えますか？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-10",
   "cat": "shop",
   "zh": "微信",
   "pinyin": "Wēixìn",
   "t": {
    "en": "WeChat",
    "ko": "위챗",
    "es": "WeChat",
    "ja": "WeChat（微信）"
   },
   "ex": {
    "zh": "加个微信",
    "pinyin": "Jiā ge Wēixìn",
    "t": {
     "en": "add me on WeChat",
     "ko": "위챗 추가해요",
     "es": "Añadir WeChat",
     "ja": "WeChatを交換する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-11",
   "cat": "shop",
   "zh": "支付宝",
   "pinyin": "Zhīfùbǎo",
   "t": {
    "en": "Alipay",
    "ko": "알리페이",
    "es": "Alipay",
    "ja": "アリペイ"
   },
   "ex": {
    "zh": "用支付宝付",
    "pinyin": "Yòng Zhīfùbǎo fù",
    "t": {
     "en": "pay with Alipay",
     "ko": "알리페이로 내다",
     "es": "Pagar con Alipay",
     "ja": "アリペイで払う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-12",
   "cat": "shop",
   "zh": "二维码",
   "pinyin": "èrwéimǎ",
   "t": {
    "en": "QR code",
    "ko": "QR 코드",
    "es": "código QR",
    "ja": "QRコード"
   },
   "ex": {
    "zh": "扫二维码",
    "pinyin": "Sǎo èrwéimǎ",
    "t": {
     "en": "scan the QR code",
     "ko": "QR 코드를 찍다",
     "es": "Escanear el código QR",
     "ja": "QRコードを読み取る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-13",
   "cat": "shop",
   "zh": "收据",
   "pinyin": "shōujù",
   "t": {
    "en": "receipt",
    "ko": "영수증",
    "es": "recibo",
    "ja": "レシート"
   },
   "ex": {
    "zh": "要收据吗？",
    "pinyin": "Yào shōujù ma?",
    "t": {
     "en": "Do you need a receipt?",
     "ko": "영수증 필요하세요?",
     "es": "¿Quiere recibo?",
     "ja": "レシートは要りますか？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-14",
   "cat": "shop",
   "zh": "发票",
   "pinyin": "fāpiào",
   "t": {
    "en": "invoice; tax receipt",
    "ko": "인보이스·영수증",
    "es": "factura",
    "ja": "領収書"
   },
   "ex": {
    "zh": "开发票",
    "pinyin": "Kāi fāpiào",
    "t": {
     "en": "issue an invoice",
     "ko": "영수증을 발급하다",
     "es": "Emitir factura",
     "ja": "領収書をもらう"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-15",
   "cat": "shop",
   "zh": "零钱",
   "pinyin": "língqián",
   "t": {
    "en": "small change",
    "ko": "잔돈",
    "es": "cambio; suelto",
    "ja": "小銭"
   },
   "ex": {
    "zh": "没零钱",
    "pinyin": "Méi língqián",
    "t": {
     "en": "no small change",
     "ko": "잔돈 없다",
     "es": "No tengo cambio",
     "ja": "小銭がない"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-16",
   "cat": "shop",
   "zh": "找零",
   "pinyin": "zhǎolíng",
   "t": {
    "en": "to give change",
    "ko": "거스름돈 주다",
    "es": "dar el cambio",
    "ja": "おつりを渡す"
   },
   "ex": {
    "zh": "找您零钱",
    "pinyin": "Zhǎo nín língqián",
    "t": {
     "en": "here is your change",
     "ko": "거스름돈 받으세요",
     "es": "Aquí tiene su cambio",
     "ja": "おつりです"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-17",
   "cat": "shop",
   "zh": "打折",
   "pinyin": "dǎzhé",
   "t": {
    "en": "to give a discount",
    "ko": "할인하다",
    "es": "rebajar",
    "ja": "割引する"
   },
   "ex": {
    "zh": "打五折",
    "pinyin": "Dǎ wǔ zhé",
    "t": {
     "en": "50% off",
     "ko": "반값 할인",
     "es": "Rebaja del 50%",
     "ja": "半額"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-18",
   "cat": "shop",
   "zh": "免税",
   "pinyin": "miǎnshuì",
   "t": {
    "en": "tax-free",
    "ko": "면세",
    "es": "libre de impuestos",
    "ja": "免税"
   },
   "ex": {
    "zh": "可以免税吗？",
    "pinyin": "Kěyǐ miǎnshuì ma?",
    "t": {
     "en": "Is it tax-free?",
     "ko": "면세 되나요?",
     "es": "¿Es libre de impuestos?",
     "ja": "免税になりますか？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-19",
   "cat": "shop",
   "zh": "商品",
   "pinyin": "shāngpǐn",
   "t": {
    "en": "goods; product",
    "ko": "상품",
    "es": "producto",
    "ja": "商品"
   },
   "ex": {
    "zh": "商品很多",
    "pinyin": "Shāngpǐn hěn duō",
    "t": {
     "en": "lots of goods",
     "ko": "상품이 많다",
     "es": "Muchos productos",
     "ja": "商品が多い"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-20",
   "cat": "shop",
   "zh": "购物",
   "pinyin": "gòuwù",
   "t": {
    "en": "shopping",
    "ko": "쇼핑",
    "es": "compras",
    "ja": "買い物"
   },
   "ex": {
    "zh": "去购物",
    "pinyin": "Qù gòuwù",
    "t": {
     "en": "go shopping",
     "ko": "쇼핑하러 가다",
     "es": "Ir de compras",
     "ja": "買い物に行く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-21",
   "cat": "shop",
   "zh": "商店",
   "pinyin": "shāngdiàn",
   "t": {
    "en": "shop",
    "ko": "상점",
    "es": "tienda",
    "ja": "お店"
   },
   "ex": {
    "zh": "小商店",
    "pinyin": "Xiǎo shāngdiàn",
    "t": {
     "en": "small shop",
     "ko": "작은 가게",
     "es": "Tienda pequeña",
     "ja": "小さなお店"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-22",
   "cat": "shop",
   "zh": "超市",
   "pinyin": "chāoshì",
   "t": {
    "en": "supermarket",
    "ko": "슈퍼마켓",
    "es": "supermercado",
    "ja": "スーパー"
   },
   "ex": {
    "zh": "逛超市",
    "pinyin": "Guàng chāoshì",
    "t": {
     "en": "browse the supermarket",
     "ko": "슈퍼마켓에 가다",
     "es": "Recorrer el supermercado",
     "ja": "スーパーに行く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-23",
   "cat": "shop",
   "zh": "商场",
   "pinyin": "shāngchǎng",
   "t": {
    "en": "mall; department store",
    "ko": "쇼핑몰",
    "es": "centro comercial",
    "ja": "デパート"
   },
   "ex": {
    "zh": "逛商场",
    "pinyin": "Guàng shāngchǎng",
    "t": {
     "en": "go to the mall",
     "ko": "쇼핑몰을 구경하다",
     "es": "Ir al centro comercial",
     "ja": "デパートをぶらぶらする"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-24",
   "cat": "shop",
   "zh": "市场",
   "pinyin": "shìchǎng",
   "t": {
    "en": "market",
    "ko": "시장",
    "es": "mercado",
    "ja": "市場"
   },
   "ex": {
    "zh": "菜市场",
    "pinyin": "Càishìchǎng",
    "t": {
     "en": "wet market",
     "ko": "재래시장",
     "es": "mercado de verduras",
     "ja": "青物市場"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-25",
   "cat": "shop",
   "zh": "衣服",
   "pinyin": "yīfu",
   "t": {
    "en": "clothes",
    "ko": "옷",
    "es": "ropa",
    "ja": "服"
   },
   "ex": {
    "zh": "买衣服",
    "pinyin": "Mǎi yīfu",
    "t": {
     "en": "buy clothes",
     "ko": "옷을 사다",
     "es": "Comprar ropa",
     "ja": "服を買う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-26",
   "cat": "shop",
   "zh": "裤子",
   "pinyin": "kùzi",
   "t": {
    "en": "pants",
    "ko": "바지",
    "es": "pantalones",
    "ja": "ズボン"
   },
   "ex": {
    "zh": "试裤子",
    "pinyin": "Shì kùzi",
    "t": {
     "en": "try on pants",
     "ko": "바지를 입어 보다",
     "es": "Probarse los pantalones",
     "ja": "ズボンを試着する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-27",
   "cat": "shop",
   "zh": "裙子",
   "pinyin": "qúnzi",
   "t": {
    "en": "skirt",
    "ko": "치마",
    "es": "falda",
    "ja": "スカート"
   },
   "ex": {
    "zh": "一条裙子",
    "pinyin": "Yì tiáo qúnzi",
    "t": {
     "en": "a skirt",
     "ko": "치마 한 벌",
     "es": "una falda",
     "ja": "スカート一枚"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-28",
   "cat": "shop",
   "zh": "鞋子",
   "pinyin": "xiézi",
   "t": {
    "en": "shoes",
    "ko": "신발",
    "es": "zapatos",
    "ja": "靴"
   },
   "ex": {
    "zh": "试鞋",
    "pinyin": "Shì xié",
    "t": {
     "en": "try on shoes",
     "ko": "신발을 신어 보다",
     "es": "Probarse los zapatos",
     "ja": "靴を試し履きする"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-29",
   "cat": "shop",
   "zh": "帽子",
   "pinyin": "màozi",
   "t": {
    "en": "hat",
    "ko": "모자",
    "es": "sombrero",
    "ja": "帽子"
   },
   "ex": {
    "zh": "戴帽子",
    "pinyin": "Dài màozi",
    "t": {
     "en": "wear a hat",
     "ko": "모자를 쓰다",
     "es": "Llevar sombrero",
     "ja": "帽子をかぶる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-30",
   "cat": "shop",
   "zh": "包",
   "pinyin": "bāo",
   "t": {
    "en": "bag",
    "ko": "가방",
    "es": "bolso",
    "ja": "かばん"
   },
   "ex": {
    "zh": "新包",
    "pinyin": "Xīn bāo",
    "t": {
     "en": "new bag",
     "ko": "새 가방",
     "es": "bolso nuevo",
     "ja": "新しいかばん"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-31",
   "cat": "shop",
   "zh": "手表",
   "pinyin": "shǒubiǎo",
   "t": {
    "en": "watch",
    "ko": "손목시계",
    "es": "reloj de pulsera",
    "ja": "腕時計"
   },
   "ex": {
    "zh": "买手表",
    "pinyin": "Mǎi shǒubiǎo",
    "t": {
     "en": "buy a watch",
     "ko": "손목시계를 사다",
     "es": "Comprar un reloj",
     "ja": "腕時計を買う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-32",
   "cat": "shop",
   "zh": "眼镜",
   "pinyin": "yǎnjìng",
   "t": {
    "en": "glasses",
    "ko": "안경",
    "es": "gafas",
    "ja": "めがね"
   },
   "ex": {
    "zh": "戴眼镜",
    "pinyin": "Dài yǎnjìng",
    "t": {
     "en": "wear glasses",
     "ko": "안경을 쓰다",
     "es": "Llevar gafas",
     "ja": "めがねをかける"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-33",
   "cat": "shop",
   "zh": "化妆品",
   "pinyin": "huàzhuāngpǐn",
   "t": {
    "en": "cosmetics",
    "ko": "화장품",
    "es": "cosméticos",
    "ja": "化粧品"
   },
   "ex": {
    "zh": "卖化妆品",
    "pinyin": "Mài huàzhuāngpǐn",
    "t": {
     "en": "sell cosmetics",
     "ko": "화장품을 팔다",
     "es": "Vender cosméticos",
     "ja": "化粧品を売る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-34",
   "cat": "shop",
   "zh": "尺寸",
   "pinyin": "chǐcùn",
   "t": {
    "en": "size; measurement",
    "ko": "사이즈·치수",
    "es": "talla; medidas",
    "ja": "サイズ"
   },
   "ex": {
    "zh": "什么尺寸？",
    "pinyin": "Shénme chǐcùn?",
    "t": {
     "en": "What size?",
     "ko": "무슨 사이즈?",
     "es": "¿Qué talla?",
     "ja": "何サイズ？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-35",
   "cat": "shop",
   "zh": "大小",
   "pinyin": "dàxiǎo",
   "t": {
    "en": "size",
    "ko": "크기",
    "es": "tamaño",
    "ja": "大きさ"
   },
   "ex": {
    "zh": "大小合适",
    "pinyin": "Dàxiǎo héshì",
    "t": {
     "en": "the size fits",
     "ko": "크기가 맞다",
     "es": "La talla queda bien",
     "ja": "サイズが合う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-36",
   "cat": "shop",
   "zh": "颜色",
   "pinyin": "yánsè",
   "t": {
    "en": "color",
    "ko": "색깔",
    "es": "color",
    "ja": "色"
   },
   "ex": {
    "zh": "什么颜色？",
    "pinyin": "Shénme yánsè?",
    "t": {
     "en": "What color?",
     "ko": "무슨 색?",
     "es": "¿Qué color?",
     "ja": "何色？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-37",
   "cat": "shop",
   "zh": "红色",
   "pinyin": "hóngsè",
   "t": {
    "en": "red",
    "ko": "빨간색",
    "es": "rojo",
    "ja": "赤"
   },
   "ex": {
    "zh": "红色的",
    "pinyin": "Hóngsè de",
    "t": {
     "en": "the red one",
     "ko": "빨간색",
     "es": "el rojo",
     "ja": "赤い"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-38",
   "cat": "shop",
   "zh": "黑色",
   "pinyin": "hēisè",
   "t": {
    "en": "black",
    "ko": "검은색",
    "es": "negro",
    "ja": "黒"
   },
   "ex": {
    "zh": "黑色的",
    "pinyin": "Hēisè de",
    "t": {
     "en": "the black one",
     "ko": "검은색",
     "es": "el negro",
     "ja": "黒い"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-39",
   "cat": "shop",
   "zh": "白色",
   "pinyin": "báisè",
   "t": {
    "en": "white",
    "ko": "흰색",
    "es": "blanco",
    "ja": "白"
   },
   "ex": {
    "zh": "白色的",
    "pinyin": "Báisè de",
    "t": {
     "en": "the white one",
     "ko": "흰색",
     "es": "el blanco",
     "ja": "白い"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-40",
   "cat": "shop",
   "zh": "蓝色",
   "pinyin": "lánsè",
   "t": {
    "en": "blue",
    "ko": "파란색",
    "es": "azul",
    "ja": "青"
   },
   "ex": {
    "zh": "蓝色的",
    "pinyin": "Lánsè de",
    "t": {
     "en": "the blue one",
     "ko": "파란색",
     "es": "el azul",
     "ja": "青い"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-41",
   "cat": "shop",
   "zh": "试衣间",
   "pinyin": "shìyījiān",
   "t": {
    "en": "fitting room",
    "ko": "탈의실",
    "es": "probador",
    "ja": "試着室"
   },
   "ex": {
    "zh": "试衣间在哪？",
    "pinyin": "Shìyījiān zài nǎr?",
    "t": {
     "en": "Where is the fitting room?",
     "ko": "탈의실 어디예요?",
     "es": "¿Dónde está el probador?",
     "ja": "試着室はどこ？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-42",
   "cat": "shop",
   "zh": "试穿",
   "pinyin": "shìchuān",
   "t": {
    "en": "to try on",
    "ko": "입어 보다",
    "es": "probarse",
    "ja": "試着する"
   },
   "ex": {
    "zh": "可以试穿吗？",
    "pinyin": "Kěyǐ shìchuān ma?",
    "t": {
     "en": "Can I try it on?",
     "ko": "입어 봐도 돼요?",
     "es": "¿Puedo probármelo?",
     "ja": "試着できますか？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-43",
   "cat": "shop",
   "zh": "退换",
   "pinyin": "tuìhuàn",
   "t": {
    "en": "to return or exchange",
    "ko": "반품·교환",
    "es": "cambio y devolución",
    "ja": "返品・交換"
   },
   "ex": {
    "zh": "可以退换吗？",
    "pinyin": "Kěyǐ tuìhuàn ma?",
    "t": {
     "en": "Can I return or exchange it?",
     "ko": "반품·교환 되나요?",
     "es": "¿Se puede cambiar o devolver?",
     "ja": "返品・交換できますか？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-44",
   "cat": "shop",
   "zh": "退款",
   "pinyin": "tuìkuǎn",
   "t": {
    "en": "refund",
    "ko": "환불",
    "es": "reembolso",
    "ja": "返金"
   },
   "ex": {
    "zh": "申请退款",
    "pinyin": "Shēnqǐng tuìkuǎn",
    "t": {
     "en": "apply for a refund",
     "ko": "환불 신청하다",
     "es": "Pedir un reembolso",
     "ja": "返金を申請する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-45",
   "cat": "shop",
   "zh": "优惠",
   "pinyin": "yōuhuì",
   "t": {
    "en": "discount; special offer",
    "ko": "할인·우대",
    "es": "descuento; oferta",
    "ja": "割引・特典"
   },
   "ex": {
    "zh": "有优惠吗？",
    "pinyin": "Yǒu yōuhuì ma?",
    "t": {
     "en": "Any discount?",
     "ko": "할인 있어요?",
     "es": "¿Hay descuento?",
     "ja": "割引はありますか？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-46",
   "cat": "shop",
   "zh": "会员",
   "pinyin": "huìyuán",
   "t": {
    "en": "member",
    "ko": "회원",
    "es": "socio",
    "ja": "会員"
   },
   "ex": {
    "zh": "会员卡",
    "pinyin": "Huìyuán kǎ",
    "t": {
     "en": "membership card",
     "ko": "회원 카드",
     "es": "tarjeta de socio",
     "ja": "会員カード"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-47",
   "cat": "shop",
   "zh": "积分",
   "pinyin": "jīfēn",
   "t": {
    "en": "points; loyalty points",
    "ko": "포인트",
    "es": "puntos",
    "ja": "ポイント"
   },
   "ex": {
    "zh": "用积分",
    "pinyin": "Yòng jīfēn",
    "t": {
     "en": "use points",
     "ko": "포인트를 쓰다",
     "es": "Usar puntos",
     "ja": "ポイントを使う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-48",
   "cat": "shop",
   "zh": "快递",
   "pinyin": "kuàidì",
   "t": {
    "en": "courier; delivery",
    "ko": "택배",
    "es": "mensajería",
    "ja": "宅配便"
   },
   "ex": {
    "zh": "寄快递",
    "pinyin": "Jì kuàidì",
    "t": {
     "en": "send a parcel",
     "ko": "택배를 보내다",
     "es": "Enviar un paquete",
     "ja": "荷物を送る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-49",
   "cat": "shop",
   "zh": "包裹",
   "pinyin": "bāoguǒ",
   "t": {
    "en": "parcel",
    "ko": "소포",
    "es": "paquete",
    "ja": "小包"
   },
   "ex": {
    "zh": "取包裹",
    "pinyin": "Qǔ bāoguǒ",
    "t": {
     "en": "pick up a parcel",
     "ko": "소포를 찾다",
     "es": "Recoger un paquete",
     "ja": "荷物を受け取る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-50",
   "cat": "shop",
   "zh": "购物袋",
   "pinyin": "gòuwùdài",
   "t": {
    "en": "shopping bag",
    "ko": "쇼핑백",
    "es": "bolsa de compras",
    "ja": "買い物袋"
   },
   "ex": {
    "zh": "要购物袋吗？",
    "pinyin": "Yào gòuwùdài ma?",
    "t": {
     "en": "Do you need a bag?",
     "ko": "쇼핑백 필요하세요?",
     "es": "¿Necesita bolsa?",
     "ja": "袋は要りますか？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-01",
   "cat": "place",
   "zh": "火车站",
   "pinyin": "huǒchēzhàn",
   "t": {
    "en": "train station",
    "ko": "기차역",
    "es": "estación de tren",
    "ja": "駅"
   },
   "ex": {
    "zh": "去火车站",
    "pinyin": "Qù huǒchēzhàn",
    "t": {
     "en": "go to the train station",
     "ko": "기차역에 가다",
     "es": "Ir a la estación de tren",
     "ja": "駅に行く"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-place-02",
   "cat": "place",
   "zh": "地铁站",
   "pinyin": "dìtiězhàn",
   "t": {
    "en": "subway station",
    "ko": "지하철역",
    "es": "estación de metro",
    "ja": "地下鉄の駅"
   },
   "ex": {
    "zh": "附近有地铁站吗？",
    "pinyin": "Fùjìn yǒu dìtiězhàn ma?",
    "t": {
     "en": "Is there a subway station nearby?",
     "ko": "근처에 지하철역 있어요?",
     "es": "¿Hay una estación de metro cerca?",
     "ja": "近くに地下鉄の駅はありますか？"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-place-03",
   "cat": "place",
   "zh": "地铁",
   "pinyin": "dìtiě",
   "t": {
    "en": "subway; metro",
    "ko": "지하철",
    "es": "metro",
    "ja": "地下鉄"
   },
   "ex": {
    "zh": "坐地铁",
    "pinyin": "Zuò dìtiě",
    "t": {
     "en": "take the subway",
     "ko": "지하철을 타다",
     "es": "Tomar el metro",
     "ja": "地下鉄に乗る"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-place-04",
   "cat": "place",
   "zh": "公交",
   "pinyin": "gōngjiāo",
   "t": {
    "en": "public bus",
    "ko": "버스",
    "es": "autobús",
    "ja": "バス"
   },
   "ex": {
    "zh": "坐公交",
    "pinyin": "Zuò gōngjiāo",
    "t": {
     "en": "take the bus",
     "ko": "버스를 타다",
     "es": "Tomar el autobús",
     "ja": "バスに乗る"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-place-05",
   "cat": "place",
   "zh": "出租车",
   "pinyin": "chūzūchē",
   "t": {
    "en": "taxi",
    "ko": "택시",
    "es": "taxi",
    "ja": "タクシー"
   },
   "ex": {
    "zh": "打出租车",
    "pinyin": "Dǎ chūzūchē",
    "t": {
     "en": "hail a taxi",
     "ko": "택시를 잡다",
     "es": "Coger un taxi",
     "ja": "タクシーを拾う"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-place-06",
   "cat": "place",
   "zh": "机场",
   "pinyin": "jīchǎng",
   "t": {
    "en": "airport",
    "ko": "공항",
    "es": "aeropuerto",
    "ja": "空港"
   },
   "ex": {
    "zh": "去机场",
    "pinyin": "Qù jīchǎng",
    "t": {
     "en": "go to the airport",
     "ko": "공항에 가다",
     "es": "Ir al aeropuerto",
     "ja": "空港に行く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-07",
   "cat": "place",
   "zh": "飞机",
   "pinyin": "fēijī",
   "t": {
    "en": "airplane",
    "ko": "비행기",
    "es": "avión",
    "ja": "飛行機"
   },
   "ex": {
    "zh": "坐飞机",
    "pinyin": "Zuò fēijī",
    "t": {
     "en": "take a plane",
     "ko": "비행기를 타다",
     "es": "Tomar un avión",
     "ja": "飛行機に乗る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-08",
   "cat": "place",
   "zh": "火车",
   "pinyin": "huǒchē",
   "t": {
    "en": "train",
    "ko": "기차",
    "es": "tren",
    "ja": "電車"
   },
   "ex": {
    "zh": "坐火车",
    "pinyin": "Zuò huǒchē",
    "t": {
     "en": "take the train",
     "ko": "기차를 타다",
     "es": "Tomar el tren",
     "ja": "電車に乗る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-09",
   "cat": "place",
   "zh": "高铁",
   "pinyin": "gāotiě",
   "t": {
    "en": "high-speed rail",
    "ko": "고속철",
    "es": "tren de alta velocidad",
    "ja": "高速鉄道"
   },
   "ex": {
    "zh": "坐高铁",
    "pinyin": "Zuò gāotiě",
    "t": {
     "en": "take the high-speed train",
     "ko": "고속철을 타다",
     "es": "Tomar el tren de alta velocidad",
     "ja": "高速鉄道に乗る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-10",
   "cat": "place",
   "zh": "汽车",
   "pinyin": "qìchē",
   "t": {
    "en": "car; automobile",
    "ko": "자동차",
    "es": "coche",
    "ja": "車"
   },
   "ex": {
    "zh": "坐汽车",
    "pinyin": "Zuò qìchē",
    "t": {
     "en": "go by car",
     "ko": "자동차를 타다",
     "es": "Ir en coche",
     "ja": "車に乗る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-11",
   "cat": "place",
   "zh": "自行车",
   "pinyin": "zìxíngchē",
   "t": {
    "en": "bicycle",
    "ko": "자전거",
    "es": "bicicleta",
    "ja": "自転車"
   },
   "ex": {
    "zh": "骑自行车",
    "pinyin": "Qí zìxíngchē",
    "t": {
     "en": "ride a bike",
     "ko": "자전거를 타다",
     "es": "Montar en bicicleta",
     "ja": "自転車に乗る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-12",
   "cat": "place",
   "zh": "票",
   "pinyin": "piào",
   "t": {
    "en": "ticket",
    "ko": "표",
    "es": "billete",
    "ja": "チケット"
   },
   "ex": {
    "zh": "一张票",
    "pinyin": "Yì zhāng piào",
    "t": {
     "en": "one ticket",
     "ko": "표 한 장",
     "es": "un billete",
     "ja": "チケット一枚"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-13",
   "cat": "place",
   "zh": "车票",
   "pinyin": "chēpiào",
   "t": {
    "en": "train or bus ticket",
    "ko": "차표",
    "es": "billete de transporte",
    "ja": "乗車券"
   },
   "ex": {
    "zh": "买车票",
    "pinyin": "Mǎi chēpiào",
    "t": {
     "en": "buy a ticket",
     "ko": "차표를 사다",
     "es": "Comprar un billete",
     "ja": "切符を買う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-14",
   "cat": "place",
   "zh": "站",
   "pinyin": "zhàn",
   "t": {
    "en": "station; stop",
    "ko": "정류장·역",
    "es": "parada; estación",
    "ja": "駅・停留所"
   },
   "ex": {
    "zh": "下一站",
    "pinyin": "Xià yí zhàn",
    "t": {
     "en": "next stop",
     "ko": "다음 역",
     "es": "Próxima parada",
     "ja": "次の駅"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-15",
   "cat": "place",
   "zh": "出口",
   "pinyin": "chūkǒu",
   "t": {
    "en": "exit",
    "ko": "출구",
    "es": "salida",
    "ja": "出口"
   },
   "ex": {
    "zh": "出口在哪？",
    "pinyin": "Chūkǒu zài nǎr?",
    "t": {
     "en": "Where is the exit?",
     "ko": "출구가 어디예요?",
     "es": "¿Dónde está la salida?",
     "ja": "出口はどこ？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-16",
   "cat": "place",
   "zh": "入口",
   "pinyin": "rùkǒu",
   "t": {
    "en": "entrance",
    "ko": "입구",
    "es": "entrada",
    "ja": "入口"
   },
   "ex": {
    "zh": "入口在这边",
    "pinyin": "Rùkǒu zài zhèbiān",
    "t": {
     "en": "the entrance is this way",
     "ko": "입구는 이쪽",
     "es": "La entrada es por aquí",
     "ja": "入口はこちら"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-17",
   "cat": "place",
   "zh": "左",
   "pinyin": "zuǒ",
   "t": {
    "en": "left",
    "ko": "왼쪽",
    "es": "izquierda",
    "ja": "左"
   },
   "ex": {
    "zh": "往左转",
    "pinyin": "Wǎng zuǒ zhuǎn",
    "t": {
     "en": "turn left",
     "ko": "왼쪽으로 돌다",
     "es": "Girar a la izquierda",
     "ja": "左に曲がる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-18",
   "cat": "place",
   "zh": "右",
   "pinyin": "yòu",
   "t": {
    "en": "right",
    "ko": "오른쪽",
    "es": "derecha",
    "ja": "右"
   },
   "ex": {
    "zh": "往右转",
    "pinyin": "Wǎng yòu zhuǎn",
    "t": {
     "en": "turn right",
     "ko": "오른쪽으로 돌다",
     "es": "Girar a la derecha",
     "ja": "右に曲がる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-19",
   "cat": "place",
   "zh": "前",
   "pinyin": "qián",
   "t": {
    "en": "front; ahead",
    "ko": "앞",
    "es": "delante",
    "ja": "前"
   },
   "ex": {
    "zh": "往前走",
    "pinyin": "Wǎng qián zǒu",
    "t": {
     "en": "go straight ahead",
     "ko": "앞으로 가다",
     "es": "Seguir recto",
     "ja": "まっすぐ行く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-20",
   "cat": "place",
   "zh": "后",
   "pinyin": "hòu",
   "t": {
    "en": "back; behind",
    "ko": "뒤",
    "es": "detrás",
    "ja": "後ろ"
   },
   "ex": {
    "zh": "在后面",
    "pinyin": "Zài hòumiàn",
    "t": {
     "en": "it's behind",
     "ko": "뒤에 있다",
     "es": "Está detrás",
     "ja": "後ろにある"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-21",
   "cat": "place",
   "zh": "上",
   "pinyin": "shàng",
   "t": {
    "en": "up; on",
    "ko": "위",
    "es": "arriba",
    "ja": "上"
   },
   "ex": {
    "zh": "上车",
    "pinyin": "Shàng chē",
    "t": {
     "en": "get on a vehicle",
     "ko": "차를 타다",
     "es": "Subir al vehículo",
     "ja": "乗る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-22",
   "cat": "place",
   "zh": "下",
   "pinyin": "xià",
   "t": {
    "en": "down; off",
    "ko": "아래",
    "es": "abajo",
    "ja": "下"
   },
   "ex": {
    "zh": "下车",
    "pinyin": "Xià chē",
    "t": {
     "en": "get off",
     "ko": "차에서 내리다",
     "es": "Bajar del vehículo",
     "ja": "降りる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-23",
   "cat": "place",
   "zh": "这里",
   "pinyin": "zhèlǐ",
   "t": {
    "en": "here",
    "ko": "여기",
    "es": "aquí",
    "ja": "ここ"
   },
   "ex": {
    "zh": "在这里",
    "pinyin": "Zài zhèlǐ",
    "t": {
     "en": "it's here",
     "ko": "여기 있어요",
     "es": "Está aquí",
     "ja": "ここです"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-24",
   "cat": "place",
   "zh": "那里",
   "pinyin": "nàlǐ",
   "t": {
    "en": "there",
    "ko": "저기",
    "es": "allí",
    "ja": "あそこ"
   },
   "ex": {
    "zh": "在那里",
    "pinyin": "Zài nàlǐ",
    "t": {
     "en": "it's there",
     "ko": "저기 있어요",
     "es": "Está allí",
     "ja": "あそこです"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-25",
   "cat": "place",
   "zh": "地图",
   "pinyin": "dìtú",
   "t": {
    "en": "map",
    "ko": "지도",
    "es": "mapa",
    "ja": "地図"
   },
   "ex": {
    "zh": "看地图",
    "pinyin": "Kàn dìtú",
    "t": {
     "en": "look at the map",
     "ko": "지도를 보다",
     "es": "Mirar el mapa",
     "ja": "地図を見る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-26",
   "cat": "place",
   "zh": "路",
   "pinyin": "lù",
   "t": {
    "en": "road; way",
    "ko": "길",
    "es": "calle; camino",
    "ja": "道"
   },
   "ex": {
    "zh": "这条路",
    "pinyin": "Zhè tiáo lù",
    "t": {
     "en": "this road",
     "ko": "이 길",
     "es": "Esta calle",
     "ja": "この道"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-27",
   "cat": "place",
   "zh": "街",
   "pinyin": "jiē",
   "t": {
    "en": "street",
    "ko": "거리",
    "es": "calle",
    "ja": "街"
   },
   "ex": {
    "zh": "逛街",
    "pinyin": "Guàng jiē",
    "t": {
     "en": "stroll the streets",
     "ko": "거리를 걷다",
     "es": "Pasear por la calle",
     "ja": "街を歩く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-28",
   "cat": "place",
   "zh": "医院",
   "pinyin": "yīyuàn",
   "t": {
    "en": "hospital",
    "ko": "병원",
    "es": "hospital",
    "ja": "病院"
   },
   "ex": {
    "zh": "去医院",
    "pinyin": "Qù yīyuàn",
    "t": {
     "en": "go to the hospital",
     "ko": "병원에 가다",
     "es": "Ir al hospital",
     "ja": "病院に行く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-29",
   "cat": "place",
   "zh": "银行",
   "pinyin": "yínháng",
   "t": {
    "en": "bank",
    "ko": "은행",
    "es": "banco",
    "ja": "銀行"
   },
   "ex": {
    "zh": "去银行",
    "pinyin": "Qù yínháng",
    "t": {
     "en": "go to the bank",
     "ko": "은행에 가다",
     "es": "Ir al banco",
     "ja": "銀行に行く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-30",
   "cat": "place",
   "zh": "邮局",
   "pinyin": "yóujú",
   "t": {
    "en": "post office",
    "ko": "우체국",
    "es": "oficina de correos",
    "ja": "郵便局"
   },
   "ex": {
    "zh": "邮局在哪？",
    "pinyin": "Yóujú zài nǎr?",
    "t": {
     "en": "Where is the post office?",
     "ko": "우체국 어디예요?",
     "es": "¿Dónde está la oficina de correos?",
     "ja": "郵便局はどこ？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-31",
   "cat": "place",
   "zh": "学校",
   "pinyin": "xuéxiào",
   "t": {
    "en": "school",
    "ko": "학교",
    "es": "escuela",
    "ja": "学校"
   },
   "ex": {
    "zh": "在学校",
    "pinyin": "Zài xuéxiào",
    "t": {
     "en": "at school",
     "ko": "학교에 있다",
     "es": "En la escuela",
     "ja": "学校にいる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-32",
   "cat": "place",
   "zh": "公园",
   "pinyin": "gōngyuán",
   "t": {
    "en": "park",
    "ko": "공원",
    "es": "parque",
    "ja": "公園"
   },
   "ex": {
    "zh": "去公园",
    "pinyin": "Qù gōngyuán",
    "t": {
     "en": "go to the park",
     "ko": "공원에 가다",
     "es": "Ir al parque",
     "ja": "公園に行く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-33",
   "cat": "place",
   "zh": "厕所",
   "pinyin": "cèsuǒ",
   "t": {
    "en": "toilet",
    "ko": "화장실",
    "es": "baño",
    "ja": "トイレ"
   },
   "ex": {
    "zh": "厕所在哪？",
    "pinyin": "Cèsuǒ zài nǎr?",
    "t": {
     "en": "Where is the toilet?",
     "ko": "화장실 어디예요?",
     "es": "¿Dónde está el baño?",
     "ja": "トイレはどこ？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-34",
   "cat": "place",
   "zh": "洗手间",
   "pinyin": "xǐshǒujiān",
   "t": {
    "en": "restroom",
    "ko": "화장실",
    "es": "aseo",
    "ja": "お手洗い"
   },
   "ex": {
    "zh": "借用洗手间",
    "pinyin": "Jièyòng xǐshǒujiān",
    "t": {
     "en": "use the restroom",
     "ko": "화장실 좀 쓸게요",
     "es": "Usar el aseo",
     "ja": "お手洗いを借りる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-35",
   "cat": "place",
   "zh": "餐厅",
   "pinyin": "cāntīng",
   "t": {
    "en": "restaurant",
    "ko": "식당",
    "es": "restaurante",
    "ja": "レストラン"
   },
   "ex": {
    "zh": "找餐厅",
    "pinyin": "Zhǎo cāntīng",
    "t": {
     "en": "look for a restaurant",
     "ko": "식당을 찾다",
     "es": "Buscar un restaurante",
     "ja": "レストランを探す"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-36",
   "cat": "place",
   "zh": "博物馆",
   "pinyin": "bówùguǎn",
   "t": {
    "en": "museum",
    "ko": "박물관",
    "es": "museo",
    "ja": "博物館"
   },
   "ex": {
    "zh": "参观博物馆",
    "pinyin": "Cānguān bówùguǎn",
    "t": {
     "en": "visit a museum",
     "ko": "박물관을 관람하다",
     "es": "Visitar un museo",
     "ja": "博物館を見学する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-37",
   "cat": "place",
   "zh": "图书馆",
   "pinyin": "túshūguǎn",
   "t": {
    "en": "library",
    "ko": "도서관",
    "es": "biblioteca",
    "ja": "図書館"
   },
   "ex": {
    "zh": "去图书馆",
    "pinyin": "Qù túshūguǎn",
    "t": {
     "en": "go to the library",
     "ko": "도서관에 가다",
     "es": "Ir a la biblioteca",
     "ja": "図書館に行く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-38",
   "cat": "place",
   "zh": "广场",
   "pinyin": "guǎngchǎng",
   "t": {
    "en": "square; plaza",
    "ko": "광장",
    "es": "plaza",
    "ja": "広場"
   },
   "ex": {
    "zh": "城市广场",
    "pinyin": "Chéngshì guǎngchǎng",
    "t": {
     "en": "city square",
     "ko": "도시 광장",
     "es": "Plaza de la ciudad",
     "ja": "都市の広場"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-39",
   "cat": "place",
   "zh": "大楼",
   "pinyin": "dàlóu",
   "t": {
    "en": "building",
    "ko": "빌딩",
    "es": "edificio",
    "ja": "ビル"
   },
   "ex": {
    "zh": "这栋大楼",
    "pinyin": "Zhè dòng dàlóu",
    "t": {
     "en": "this building",
     "ko": "이 건물",
     "es": "Este edificio",
     "ja": "このビル"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-40",
   "cat": "place",
   "zh": "门口",
   "pinyin": "ménkǒu",
   "t": {
    "en": "doorway; entrance",
    "ko": "문 앞",
    "es": "entrada",
    "ja": "入口"
   },
   "ex": {
    "zh": "在门口等",
    "pinyin": "Zài ménkǒu děng",
    "t": {
     "en": "wait at the entrance",
     "ko": "문 앞에서 기다리다",
     "es": "Esperar en la entrada",
     "ja": "入口で待つ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-41",
   "cat": "place",
   "zh": "附近",
   "pinyin": "fùjìn",
   "t": {
    "en": "nearby",
    "ko": "근처",
    "es": "cerca",
    "ja": "近く"
   },
   "ex": {
    "zh": "附近有吗？",
    "pinyin": "Fùjìn yǒu ma?",
    "t": {
     "en": "Is there one nearby?",
     "ko": "근처에 있어요?",
     "es": "¿Hay cerca?",
     "ja": "近くにありますか？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-42",
   "cat": "place",
   "zh": "远",
   "pinyin": "yuǎn",
   "t": {
    "en": "far",
    "ko": "멀다",
    "es": "lejos",
    "ja": "遠い"
   },
   "ex": {
    "zh": "太远了",
    "pinyin": "Tài yuǎn le",
    "t": {
     "en": "too far",
     "ko": "너무 멀다",
     "es": "Demasiado lejos",
     "ja": "遠すぎる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-43",
   "cat": "place",
   "zh": "近",
   "pinyin": "jìn",
   "t": {
    "en": "near",
    "ko": "가깝다",
    "es": "cerca",
    "ja": "近い"
   },
   "ex": {
    "zh": "很近",
    "pinyin": "Hěn jìn",
    "t": {
     "en": "very near",
     "ko": "아주 가깝다",
     "es": "Muy cerca",
     "ja": "とても近い"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-44",
   "cat": "place",
   "zh": "堵车",
   "pinyin": "dǔchē",
   "t": {
    "en": "traffic jam",
    "ko": "막히다",
    "es": "atasco",
    "ja": "渋滞"
   },
   "ex": {
    "zh": "又堵车了",
    "pinyin": "Yòu dǔchē le",
    "t": {
     "en": "stuck in traffic again",
     "ko": "또 막히네",
     "es": "Hay atasco otra vez",
     "ja": "また渋滞だ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-45",
   "cat": "place",
   "zh": "红绿灯",
   "pinyin": "hónglǜdēng",
   "t": {
    "en": "traffic light",
    "ko": "신호등",
    "es": "semáforo",
    "ja": "信号"
   },
   "ex": {
    "zh": "等红绿灯",
    "pinyin": "Děng hónglǜdēng",
    "t": {
     "en": "wait at the traffic light",
     "ko": "신호등을 기다리다",
     "es": "Esperar el semáforo",
     "ja": "信号を待つ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-46",
   "cat": "place",
   "zh": "路口",
   "pinyin": "lùkǒu",
   "t": {
    "en": "intersection",
    "ko": "교차로",
    "es": "cruce",
    "ja": "交差点"
   },
   "ex": {
    "zh": "十字路口",
    "pinyin": "Shízì lùkǒu",
    "t": {
     "en": "crossroads",
     "ko": "사거리",
     "es": "cruce en cruz",
     "ja": "十字路"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-47",
   "cat": "place",
   "zh": "换乘",
   "pinyin": "huànchéng",
   "t": {
    "en": "to transfer",
    "ko": "환승하다",
    "es": "transbordar",
    "ja": "乗り換える"
   },
   "ex": {
    "zh": "换乘地铁",
    "pinyin": "Huànchéng dìtiě",
    "t": {
     "en": "transfer to the subway",
     "ko": "지하철로 환승하다",
     "es": "Transbordar al metro",
     "ja": "地下鉄に乗り換える"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-48",
   "cat": "place",
   "zh": "到",
   "pinyin": "dào",
   "t": {
    "en": "to arrive",
    "ko": "도착하다",
    "es": "llegar",
    "ja": "着く"
   },
   "ex": {
    "zh": "到了",
    "pinyin": "Dào le",
    "t": {
     "en": "we've arrived",
     "ko": "도착했어요",
     "es": "Ya llegamos",
     "ja": "着いた"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-49",
   "cat": "place",
   "zh": "找",
   "pinyin": "zhǎo",
   "t": {
    "en": "to look for",
    "ko": "찾다",
    "es": "buscar",
    "ja": "探す"
   },
   "ex": {
    "zh": "找地方",
    "pinyin": "Zhǎo dìfang",
    "t": {
     "en": "look for a place",
     "ko": "곳을 찾다",
     "es": "Buscar un lugar",
     "ja": "場所を探す"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-50",
   "cat": "place",
   "zh": "方向",
   "pinyin": "fāngxiàng",
   "t": {
    "en": "direction",
    "ko": "방향",
    "es": "dirección",
    "ja": "方向"
   },
   "ex": {
    "zh": "哪个方向？",
    "pinyin": "Nǎ ge fāngxiàng?",
    "t": {
     "en": "Which direction?",
     "ko": "어느 방향?",
     "es": "¿Qué dirección?",
     "ja": "どの方向？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-01",
   "cat": "verb",
   "zh": "吃",
   "pinyin": "chī",
   "t": {
    "en": "to eat",
    "ko": "먹다",
    "es": "comer",
    "ja": "食べる"
   },
   "ex": {
    "zh": "吃饭",
    "pinyin": "Chīfàn",
    "t": {
     "en": "eat a meal",
     "ko": "밥을 먹다",
     "es": "Comer",
     "ja": "ご飯を食べる"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-verb-02",
   "cat": "verb",
   "zh": "喝",
   "pinyin": "hē",
   "t": {
    "en": "to drink",
    "ko": "마시다",
    "es": "beber",
    "ja": "飲む"
   },
   "ex": {
    "zh": "喝水",
    "pinyin": "Hē shuǐ",
    "t": {
     "en": "drink water",
     "ko": "물을 마시다",
     "es": "Beber agua",
     "ja": "水を飲む"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-verb-03",
   "cat": "verb",
   "zh": "看",
   "pinyin": "kàn",
   "t": {
    "en": "to watch; look",
    "ko": "보다",
    "es": "ver; mirar",
    "ja": "見る"
   },
   "ex": {
    "zh": "看电影",
    "pinyin": "Kàn diànyǐng",
    "t": {
     "en": "watch a movie",
     "ko": "영화를 보다",
     "es": "Ver una película",
     "ja": "映画を見る"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-verb-04",
   "cat": "verb",
   "zh": "听",
   "pinyin": "tīng",
   "t": {
    "en": "to listen",
    "ko": "듣다",
    "es": "escuchar",
    "ja": "聞く"
   },
   "ex": {
    "zh": "听我说话",
    "pinyin": "Tīng wǒ shuōhuà",
    "t": {
     "en": "listen to me",
     "ko": "내 말을 들어",
     "es": "Escúchame",
     "ja": "私の話を聞いて"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-verb-05",
   "cat": "verb",
   "zh": "说",
   "pinyin": "shuō",
   "t": {
    "en": "to speak; say",
    "ko": "말하다",
    "es": "hablar",
    "ja": "話す"
   },
   "ex": {
    "zh": "说中文",
    "pinyin": "Shuō Zhōngwén",
    "t": {
     "en": "speak Chinese",
     "ko": "중국어를 말하다",
     "es": "Hablar chino",
     "ja": "中国語を話す"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-verb-06",
   "cat": "verb",
   "zh": "走",
   "pinyin": "zǒu",
   "t": {
    "en": "to walk; leave",
    "ko": "걷다; 가다",
    "es": "caminar; irse",
    "ja": "歩く；行く"
   },
   "ex": {
    "zh": "慢慢走",
    "pinyin": "Mànman zǒu",
    "t": {
     "en": "walk slowly",
     "ko": "천천히 걷다",
     "es": "Caminar despacio",
     "ja": "ゆっくり歩く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-07",
   "cat": "verb",
   "zh": "来",
   "pinyin": "lái",
   "t": {
    "en": "to come",
    "ko": "오다",
    "es": "venir",
    "ja": "来る"
   },
   "ex": {
    "zh": "你来了",
    "pinyin": "Nǐ lái le",
    "t": {
     "en": "You've come",
     "ko": "왔네요",
     "es": "Ya llegaste",
     "ja": "来たね"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-08",
   "cat": "verb",
   "zh": "去",
   "pinyin": "qù",
   "t": {
    "en": "to go",
    "ko": "가다",
    "es": "ir",
    "ja": "行く"
   },
   "ex": {
    "zh": "去北京",
    "pinyin": "Qù Běijīng",
    "t": {
     "en": "go to Beijing",
     "ko": "베이징에 가다",
     "es": "Ir a Pekín",
     "ja": "北京に行く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-09",
   "cat": "verb",
   "zh": "买",
   "pinyin": "mǎi",
   "t": {
    "en": "to buy",
    "ko": "사다",
    "es": "comprar",
    "ja": "買う"
   },
   "ex": {
    "zh": "买东西",
    "pinyin": "Mǎi dōngxi",
    "t": {
     "en": "buy things",
     "ko": "물건을 사다",
     "es": "Comprar cosas",
     "ja": "買い物をする"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-10",
   "cat": "verb",
   "zh": "想",
   "pinyin": "xiǎng",
   "t": {
    "en": "to want; to miss",
    "ko": "원하다; 보고 싶다",
    "es": "querer; echar de menos",
    "ja": "〜したい；会いたい"
   },
   "ex": {
    "zh": "我想回家",
    "pinyin": "Wǒ xiǎng huí jiā",
    "t": {
     "en": "I want to go home",
     "ko": "집에 가고 싶다",
     "es": "Quiero volver a casa",
     "ja": "家に帰りたい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-11",
   "cat": "verb",
   "zh": "要",
   "pinyin": "yào",
   "t": {
    "en": "to want; need",
    "ko": "원하다; 필요하다",
    "es": "querer; necesitar",
    "ja": "要る；欲しい"
   },
   "ex": {
    "zh": "我要这个",
    "pinyin": "Wǒ yào zhège",
    "t": {
     "en": "I want this one",
     "ko": "이거 주세요",
     "es": "Quiero esto",
     "ja": "これをください"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-12",
   "cat": "verb",
   "zh": "会",
   "pinyin": "huì",
   "t": {
    "en": "can; to know how to",
    "ko": "할 줄 알다",
    "es": "saber (hacer)",
    "ja": "できる"
   },
   "ex": {
    "zh": "我会游泳",
    "pinyin": "Wǒ huì yóuyǒng",
    "t": {
     "en": "I can swim",
     "ko": "수영할 줄 안다",
     "es": "Sé nadar",
     "ja": "泳げる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-13",
   "cat": "verb",
   "zh": "能",
   "pinyin": "néng",
   "t": {
    "en": "can; to be able to",
    "ko": "할 수 있다",
    "es": "poder",
    "ja": "できる"
   },
   "ex": {
    "zh": "你能来吗？",
    "pinyin": "Nǐ néng lái ma?",
    "t": {
     "en": "Can you come?",
     "ko": "올 수 있어?",
     "es": "¿Puedes venir?",
     "ja": "来られますか？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-14",
   "cat": "verb",
   "zh": "有",
   "pinyin": "yǒu",
   "t": {
    "en": "to have",
    "ko": "있다",
    "es": "tener; haber",
    "ja": "ある；いる"
   },
   "ex": {
    "zh": "我有时间",
    "pinyin": "Wǒ yǒu shíjiān",
    "t": {
     "en": "I have time",
     "ko": "시간이 있다",
     "es": "Tengo tiempo",
     "ja": "時間がある"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-15",
   "cat": "verb",
   "zh": "是",
   "pinyin": "shì",
   "t": {
    "en": "to be",
    "ko": "이다",
    "es": "ser",
    "ja": "〜である"
   },
   "ex": {
    "zh": "我是韩国人",
    "pinyin": "Wǒ shì Hánguórén",
    "t": {
     "en": "I'm Korean",
     "ko": "한국인이에요",
     "es": "Soy coreano",
     "ja": "韓国人です"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-16",
   "cat": "verb",
   "zh": "在",
   "pinyin": "zài",
   "t": {
    "en": "to be at; in",
    "ko": "있다; ~에 있다",
    "es": "estar en",
    "ja": "いる；ある"
   },
   "ex": {
    "zh": "我在家",
    "pinyin": "Wǒ zài jiā",
    "t": {
     "en": "I'm at home",
     "ko": "집에 있어요",
     "es": "Estoy en casa",
     "ja": "家にいる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-17",
   "cat": "verb",
   "zh": "做",
   "pinyin": "zuò",
   "t": {
    "en": "to do; make",
    "ko": "하다",
    "es": "hacer",
    "ja": "する；作る"
   },
   "ex": {
    "zh": "做饭",
    "pinyin": "Zuòfàn",
    "t": {
     "en": "cook a meal",
     "ko": "요리하다",
     "es": "Cocinar",
     "ja": "ご飯を作る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-18",
   "cat": "verb",
   "zh": "给",
   "pinyin": "gěi",
   "t": {
    "en": "to give",
    "ko": "주다",
    "es": "dar",
    "ja": "あげる"
   },
   "ex": {
    "zh": "给我一杯水",
    "pinyin": "Gěi wǒ yì bēi shuǐ",
    "t": {
     "en": "give me a glass of water",
     "ko": "물 한 잔 주세요",
     "es": "Dame un vaso de agua",
     "ja": "水を一杯ください"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-19",
   "cat": "verb",
   "zh": "拿",
   "pinyin": "ná",
   "t": {
    "en": "to take; hold",
    "ko": "잡다; 들다",
    "es": "coger; sostener",
    "ja": "持つ；取る"
   },
   "ex": {
    "zh": "拿行李",
    "pinyin": "Ná xíngli",
    "t": {
     "en": "carry the luggage",
     "ko": "짐을 들다",
     "es": "Coger el equipaje",
     "ja": "荷物を持つ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-20",
   "cat": "verb",
   "zh": "放",
   "pinyin": "fàng",
   "t": {
    "en": "to put; place",
    "ko": "놓다",
    "es": "poner; soltar",
    "ja": "置く"
   },
   "ex": {
    "zh": "放这里",
    "pinyin": "Fàng zhèlǐ",
    "t": {
     "en": "put it here",
     "ko": "여기 놓으세요",
     "es": "Ponlo aquí",
     "ja": "ここに置く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-21",
   "cat": "verb",
   "zh": "开",
   "pinyin": "kāi",
   "t": {
    "en": "to open; turn on",
    "ko": "열다; 켜다",
    "es": "abrir; encender",
    "ja": "開ける；つける"
   },
   "ex": {
    "zh": "开门",
    "pinyin": "Kāi mén",
    "t": {
     "en": "open the door",
     "ko": "문을 열다",
     "es": "Abrir la puerta",
     "ja": "ドアを開ける"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-22",
   "cat": "verb",
   "zh": "关",
   "pinyin": "guān",
   "t": {
    "en": "to close; turn off",
    "ko": "닫다; 끄다",
    "es": "cerrar; apagar",
    "ja": "閉める；消す"
   },
   "ex": {
    "zh": "关灯",
    "pinyin": "Guān dēng",
    "t": {
     "en": "turn off the light",
     "ko": "불을 끄다",
     "es": "Apagar la luz",
     "ja": "電気を消す"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-23",
   "cat": "verb",
   "zh": "坐",
   "pinyin": "zuò",
   "t": {
    "en": "to sit; to ride",
    "ko": "앉다; 타다",
    "es": "sentarse; tomar",
    "ja": "座る；乗る"
   },
   "ex": {
    "zh": "坐这里",
    "pinyin": "Zuò zhèlǐ",
    "t": {
     "en": "sit here",
     "ko": "여기 앉으세요",
     "es": "Siéntate aquí",
     "ja": "ここに座る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-24",
   "cat": "verb",
   "zh": "停",
   "pinyin": "tíng",
   "t": {
    "en": "to stop; park",
    "ko": "멈추다; 세우다",
    "es": "parar; aparcar",
    "ja": "止まる；止める"
   },
   "ex": {
    "zh": "停车",
    "pinyin": "Tíng chē",
    "t": {
     "en": "park the car",
     "ko": "차를 세우다",
     "es": "Aparcar el coche",
     "ja": "車を止める"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-25",
   "cat": "verb",
   "zh": "睡",
   "pinyin": "shuì",
   "t": {
    "en": "to sleep",
    "ko": "자다",
    "es": "dormir",
    "ja": "寝る"
   },
   "ex": {
    "zh": "早点睡",
    "pinyin": "Zǎo diǎn shuì",
    "t": {
     "en": "go to bed early",
     "ko": "일찍 자다",
     "es": "Acostarse temprano",
     "ja": "早く寝る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-26",
   "cat": "verb",
   "zh": "起床",
   "pinyin": "qǐchuáng",
   "t": {
    "en": "to get up",
    "ko": "일어나다",
    "es": "levantarse",
    "ja": "起きる"
   },
   "ex": {
    "zh": "几点起床？",
    "pinyin": "Jǐ diǎn qǐchuáng?",
    "t": {
     "en": "What time do you get up?",
     "ko": "몇 시에 일어나요?",
     "es": "¿A qué hora te levantas?",
     "ja": "何時に起きますか？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-27",
   "cat": "verb",
   "zh": "洗澡",
   "pinyin": "xǐzǎo",
   "t": {
    "en": "to shower; bathe",
    "ko": "샤워하다",
    "es": "ducharse",
    "ja": "シャワーを浴びる"
   },
   "ex": {
    "zh": "洗个澡",
    "pinyin": "Xǐ ge zǎo",
    "t": {
     "en": "take a shower",
     "ko": "샤워하다",
     "es": "Darse una ducha",
     "ja": "シャワーを浴びる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-28",
   "cat": "verb",
   "zh": "上班",
   "pinyin": "shàngbān",
   "t": {
    "en": "to go to work",
    "ko": "출근하다",
    "es": "ir a trabajar",
    "ja": "出勤する"
   },
   "ex": {
    "zh": "上班迟到",
    "pinyin": "Shàngbān chídào",
    "t": {
     "en": "late for work",
     "ko": "지각하다",
     "es": "Llegar tarde al trabajo",
     "ja": "遅刻する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-29",
   "cat": "verb",
   "zh": "学习",
   "pinyin": "xuéxí",
   "t": {
    "en": "to study",
    "ko": "공부하다",
    "es": "estudiar",
    "ja": "勉強する"
   },
   "ex": {
    "zh": "学汉语",
    "pinyin": "Xué Hànyǔ",
    "t": {
     "en": "study Chinese",
     "ko": "중국어를 배우다",
     "es": "Estudiar chino",
     "ja": "中国語を学ぶ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-30",
   "cat": "verb",
   "zh": "写",
   "pinyin": "xiě",
   "t": {
    "en": "to write",
    "ko": "쓰다",
    "es": "escribir",
    "ja": "書く"
   },
   "ex": {
    "zh": "写汉字",
    "pinyin": "Xiě Hànzì",
    "t": {
     "en": "write Chinese characters",
     "ko": "한자를 쓰다",
     "es": "Escribir caracteres chinos",
     "ja": "漢字を書く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-31",
   "cat": "verb",
   "zh": "读",
   "pinyin": "dú",
   "t": {
    "en": "to read",
    "ko": "읽다",
    "es": "leer",
    "ja": "読む"
   },
   "ex": {
    "zh": "读书",
    "pinyin": "Dú shū",
    "t": {
     "en": "read a book",
     "ko": "책을 읽다",
     "es": "Leer un libro",
     "ja": "本を読む"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-32",
   "cat": "verb",
   "zh": "问",
   "pinyin": "wèn",
   "t": {
    "en": "to ask",
    "ko": "묻다",
    "es": "preguntar",
    "ja": "尋ねる"
   },
   "ex": {
    "zh": "问路",
    "pinyin": "Wèn lù",
    "t": {
     "en": "ask the way",
     "ko": "길을 묻다",
     "es": "Preguntar el camino",
     "ja": "道を尋ねる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-33",
   "cat": "verb",
   "zh": "回答",
   "pinyin": "huídá",
   "t": {
    "en": "to answer",
    "ko": "대답하다",
    "es": "responder",
    "ja": "答える"
   },
   "ex": {
    "zh": "回答问题",
    "pinyin": "Huídá wèntí",
    "t": {
     "en": "answer the question",
     "ko": "질문에 답하다",
     "es": "Responder a la pregunta",
     "ja": "質問に答える"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-34",
   "cat": "verb",
   "zh": "等",
   "pinyin": "děng",
   "t": {
    "en": "to wait",
    "ko": "기다리다",
    "es": "esperar",
    "ja": "待つ"
   },
   "ex": {
    "zh": "等一下",
    "pinyin": "Děng yíxià",
    "t": {
     "en": "wait a moment",
     "ko": "잠깐만 기다리다",
     "es": "Espera un momento",
     "ja": "ちょっと待つ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-35",
   "cat": "verb",
   "zh": "用",
   "pinyin": "yòng",
   "t": {
    "en": "to use",
    "ko": "사용하다",
    "es": "usar",
    "ja": "使う"
   },
   "ex": {
    "zh": "用手机付",
    "pinyin": "Yòng shǒujī fù",
    "t": {
     "en": "pay with the phone",
     "ko": "휴대폰으로 내다",
     "es": "Pagar con el móvil",
     "ja": "スマホで払う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-36",
   "cat": "verb",
   "zh": "玩",
   "pinyin": "wán",
   "t": {
    "en": "to play; have fun",
    "ko": "놀다",
    "es": "jugar",
    "ja": "遊ぶ"
   },
   "ex": {
    "zh": "出去玩",
    "pinyin": "Chūqù wán",
    "t": {
     "en": "go out and have fun",
     "ko": "놀러 나가다",
     "es": "Salir a divertirse",
     "ja": "遊びに出かける"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-37",
   "cat": "verb",
   "zh": "笑",
   "pinyin": "xiào",
   "t": {
    "en": "to laugh; smile",
    "ko": "웃다",
    "es": "reír",
    "ja": "笑う"
   },
   "ex": {
    "zh": "别笑",
    "pinyin": "Bié xiào",
    "t": {
     "en": "don't laugh",
     "ko": "웃지 마",
     "es": "No te rías",
     "ja": "笑わないで"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-38",
   "cat": "verb",
   "zh": "哭",
   "pinyin": "kū",
   "t": {
    "en": "to cry",
    "ko": "울다",
    "es": "llorar",
    "ja": "泣く"
   },
   "ex": {
    "zh": "别哭",
    "pinyin": "Bié kū",
    "t": {
     "en": "don't cry",
     "ko": "울지 마",
     "es": "No llores",
     "ja": "泣かないで"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-39",
   "cat": "verb",
   "zh": "唱",
   "pinyin": "chàng",
   "t": {
    "en": "to sing",
    "ko": "노래하다",
    "es": "cantar",
    "ja": "歌う"
   },
   "ex": {
    "zh": "唱歌",
    "pinyin": "Chànggē",
    "t": {
     "en": "sing",
     "ko": "노래하다",
     "es": "Cantar",
     "ja": "歌を歌う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-40",
   "cat": "verb",
   "zh": "跳",
   "pinyin": "tiào",
   "t": {
    "en": "to jump; dance",
    "ko": "뛰다; 춤추다",
    "es": "saltar; bailar",
    "ja": "跳ぶ；踊る"
   },
   "ex": {
    "zh": "跳舞",
    "pinyin": "Tiàowǔ",
    "t": {
     "en": "dance",
     "ko": "춤추다",
     "es": "Bailar",
     "ja": "踊る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-41",
   "cat": "verb",
   "zh": "跑",
   "pinyin": "pǎo",
   "t": {
    "en": "to run",
    "ko": "달리다",
    "es": "correr",
    "ja": "走る"
   },
   "ex": {
    "zh": "跑步",
    "pinyin": "Pǎobù",
    "t": {
     "en": "jog",
     "ko": "달리기하다",
     "es": "Correr",
     "ja": "ランニングする"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-42",
   "cat": "verb",
   "zh": "游泳",
   "pinyin": "yóuyǒng",
   "t": {
    "en": "to swim",
    "ko": "수영하다",
    "es": "nadar",
    "ja": "泳ぐ"
   },
   "ex": {
    "zh": "去游泳",
    "pinyin": "Qù yóuyǒng",
    "t": {
     "en": "go swimming",
     "ko": "수영하러 가다",
     "es": "Ir a nadar",
     "ja": "泳ぎに行く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-43",
   "cat": "verb",
   "zh": "帮忙",
   "pinyin": "bāngmáng",
   "t": {
    "en": "to help",
    "ko": "돕다",
    "es": "ayudar",
    "ja": "手伝う"
   },
   "ex": {
    "zh": "帮个忙",
    "pinyin": "Bāng ge máng",
    "t": {
     "en": "do me a favor",
     "ko": "좀 도와주세요",
     "es": "Ayúdame",
     "ja": "ちょっと手伝って"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-44",
   "cat": "verb",
   "zh": "穿",
   "pinyin": "chuān",
   "t": {
    "en": "to wear; put on",
    "ko": "입다",
    "es": "llevar puesto",
    "ja": "着る"
   },
   "ex": {
    "zh": "穿外套",
    "pinyin": "Chuān wàitào",
    "t": {
     "en": "put on a coat",
     "ko": "외투를 입다",
     "es": "Ponerse el abrigo",
     "ja": "コートを着る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-45",
   "cat": "verb",
   "zh": "脱",
   "pinyin": "tuō",
   "t": {
    "en": "to take off",
    "ko": "벗다",
    "es": "quitarse",
    "ja": "脱ぐ"
   },
   "ex": {
    "zh": "脱鞋",
    "pinyin": "Tuō xié",
    "t": {
     "en": "take off shoes",
     "ko": "신발을 벗다",
     "es": "Quitarse los zapatos",
     "ja": "靴を脱ぐ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-46",
   "cat": "verb",
   "zh": "洗",
   "pinyin": "xǐ",
   "t": {
    "en": "to wash",
    "ko": "씻다; 빨다",
    "es": "lavar",
    "ja": "洗う"
   },
   "ex": {
    "zh": "洗手",
    "pinyin": "Xǐ shǒu",
    "t": {
     "en": "wash your hands",
     "ko": "손을 씻다",
     "es": "Lavarse las manos",
     "ja": "手を洗う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-47",
   "cat": "verb",
   "zh": "切",
   "pinyin": "qiē",
   "t": {
    "en": "to cut",
    "ko": "자르다",
    "es": "cortar",
    "ja": "切る"
   },
   "ex": {
    "zh": "切菜",
    "pinyin": "Qiē cài",
    "t": {
     "en": "chop vegetables",
     "ko": "채소를 썰다",
     "es": "Cortar verduras",
     "ja": "野菜を切る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-48",
   "cat": "verb",
   "zh": "煮",
   "pinyin": "zhǔ",
   "t": {
    "en": "to boil; cook",
    "ko": "끓이다",
    "es": "hervir",
    "ja": "煮る"
   },
   "ex": {
    "zh": "煮面",
    "pinyin": "Zhǔ miàn",
    "t": {
     "en": "cook noodles",
     "ko": "면을 삶다",
     "es": "Hervir fideos",
     "ja": "麺をゆでる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-49",
   "cat": "verb",
   "zh": "试试",
   "pinyin": "shìshi",
   "t": {
    "en": "to try",
    "ko": "해 보다",
    "es": "probar",
    "ja": "試す"
   },
   "ex": {
    "zh": "试试看",
    "pinyin": "Shìshi kàn",
    "t": {
     "en": "give it a try",
     "ko": "해 보세요",
     "es": "Pruébalo",
     "ja": "試してみる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-50",
   "cat": "verb",
   "zh": "喜欢",
   "pinyin": "xǐhuān",
   "t": {
    "en": "to like",
    "ko": "좋아하다",
    "es": "gustar",
    "ja": "好き"
   },
   "ex": {
    "zh": "我喜欢中国菜",
    "pinyin": "Wǒ xǐhuān Zhōngguócài",
    "t": {
     "en": "I like Chinese food",
     "ko": "중국 요리를 좋아해요",
     "es": "Me gusta la comida china",
     "ja": "中国料理が好き"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-01",
   "cat": "adj",
   "zh": "好",
   "pinyin": "hǎo",
   "t": {
    "en": "good",
    "ko": "좋다",
    "es": "bueno",
    "ja": "良い"
   },
   "ex": {
    "zh": "很好",
    "pinyin": "Hěn hǎo",
    "t": {
     "en": "very good",
     "ko": "아주 좋다",
     "es": "Muy bueno",
     "ja": "とても良い"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-adj-02",
   "cat": "adj",
   "zh": "坏",
   "pinyin": "huài",
   "t": {
    "en": "bad; broken",
    "ko": "나쁘다; 고장 나다",
    "es": "malo; roto",
    "ja": "悪い；壊れた"
   },
   "ex": {
    "zh": "手机坏了",
    "pinyin": "Shǒujī huài le",
    "t": {
     "en": "the phone is broken",
     "ko": "휴대폰이 고장 났다",
     "es": "El móvil está roto",
     "ja": "スマホが壊れた"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-adj-03",
   "cat": "adj",
   "zh": "大",
   "pinyin": "dà",
   "t": {
    "en": "big",
    "ko": "크다",
    "es": "grande",
    "ja": "大きい"
   },
   "ex": {
    "zh": "太大了",
    "pinyin": "Tài dà le",
    "t": {
     "en": "too big",
     "ko": "너무 크다",
     "es": "Demasiado grande",
     "ja": "大きすぎる"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-adj-04",
   "cat": "adj",
   "zh": "小",
   "pinyin": "xiǎo",
   "t": {
    "en": "small",
    "ko": "작다",
    "es": "pequeño",
    "ja": "小さい"
   },
   "ex": {
    "zh": "太小了",
    "pinyin": "Tài xiǎo le",
    "t": {
     "en": "too small",
     "ko": "너무 작다",
     "es": "Demasiado pequeño",
     "ja": "小さすぎる"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-adj-05",
   "cat": "adj",
   "zh": "多",
   "pinyin": "duō",
   "t": {
    "en": "many; much",
    "ko": "많다",
    "es": "mucho",
    "ja": "多い"
   },
   "ex": {
    "zh": "人很多",
    "pinyin": "Rén hěn duō",
    "t": {
     "en": "there are many people",
     "ko": "사람이 많다",
     "es": "Hay mucha gente",
     "ja": "人が多い"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-adj-06",
   "cat": "adj",
   "zh": "少",
   "pinyin": "shǎo",
   "t": {
    "en": "few; little",
    "ko": "적다",
    "es": "poco",
    "ja": "少ない"
   },
   "ex": {
    "zh": "太少了",
    "pinyin": "Tài shǎo le",
    "t": {
     "en": "too little",
     "ko": "너무 적다",
     "es": "Demasiado poco",
     "ja": "少なすぎる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-07",
   "cat": "adj",
   "zh": "新",
   "pinyin": "xīn",
   "t": {
    "en": "new",
    "ko": "새롭다",
    "es": "nuevo",
    "ja": "新しい"
   },
   "ex": {
    "zh": "新的手机",
    "pinyin": "Xīn de shǒujī",
    "t": {
     "en": "new phone",
     "ko": "새 휴대폰",
     "es": "Móvil nuevo",
     "ja": "新しいスマホ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-08",
   "cat": "adj",
   "zh": "旧",
   "pinyin": "jiù",
   "t": {
    "en": "old (used)",
    "ko": "낡다",
    "es": "viejo",
    "ja": "古い"
   },
   "ex": {
    "zh": "旧衣服",
    "pinyin": "Jiù yīfu",
    "t": {
     "en": "old clothes",
     "ko": "낡은 옷",
     "es": "Ropa vieja",
     "ja": "古い服"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-09",
   "cat": "adj",
   "zh": "快",
   "pinyin": "kuài",
   "t": {
    "en": "fast",
    "ko": "빠르다",
    "es": "rápido",
    "ja": "速い"
   },
   "ex": {
    "zh": "太快了",
    "pinyin": "Tài kuài le",
    "t": {
     "en": "too fast",
     "ko": "너무 빠르다",
     "es": "Demasiado rápido",
     "ja": "速すぎる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-10",
   "cat": "adj",
   "zh": "慢",
   "pinyin": "màn",
   "t": {
    "en": "slow",
    "ko": "느리다",
    "es": "lento",
    "ja": "遅い"
   },
   "ex": {
    "zh": "说慢一点",
    "pinyin": "Shuō màn yìdiǎn",
    "t": {
     "en": "speak more slowly",
     "ko": "천천히 말해요",
     "es": "Habla más despacio",
     "ja": "ゆっくり言って"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-11",
   "cat": "adj",
   "zh": "热",
   "pinyin": "rè",
   "t": {
    "en": "hot",
    "ko": "덥다; 뜨겁다",
    "es": "caliente; calor",
    "ja": "暑い；熱い"
   },
   "ex": {
    "zh": "天气很热",
    "pinyin": "Tiānqì hěn rè",
    "t": {
     "en": "the weather is hot",
     "ko": "날씨가 덥다",
     "es": "Hace calor",
     "ja": "天気が暑い"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-12",
   "cat": "adj",
   "zh": "冷",
   "pinyin": "lěng",
   "t": {
    "en": "cold",
    "ko": "춥다; 차갑다",
    "es": "frío",
    "ja": "寒い；冷たい"
   },
   "ex": {
    "zh": "水很冷",
    "pinyin": "Shuǐ hěn lěng",
    "t": {
     "en": "the water is cold",
     "ko": "물이 차갑다",
     "es": "El agua está fría",
     "ja": "水が冷たい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-13",
   "cat": "adj",
   "zh": "好吃",
   "pinyin": "hǎochī",
   "t": {
    "en": "delicious",
    "ko": "맛있다",
    "es": "delicioso",
    "ja": "おいしい"
   },
   "ex": {
    "zh": "真好吃",
    "pinyin": "Zhēn hǎochī",
    "t": {
     "en": "really tasty",
     "ko": "정말 맛있다",
     "es": "Muy rico",
     "ja": "本当においしい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-14",
   "cat": "adj",
   "zh": "好喝",
   "pinyin": "hǎohē",
   "t": {
    "en": "tasty (drinks)",
    "ko": "마시기 좋다",
    "es": "rico (bebida)",
    "ja": "飲みやすい"
   },
   "ex": {
    "zh": "奶茶好喝",
    "pinyin": "Nǎichá hǎohē",
    "t": {
     "en": "the milk tea is tasty",
     "ko": "밀크티가 맛있다",
     "es": "El té con leche está rico",
     "ja": "ミルクティーがおいしい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-15",
   "cat": "adj",
   "zh": "漂亮",
   "pinyin": "piàoliang",
   "t": {
    "en": "pretty; beautiful",
    "ko": "예쁘다",
    "es": "guapa; bonito",
    "ja": "きれい"
   },
   "ex": {
    "zh": "很漂亮",
    "pinyin": "Hěn piàoliang",
    "t": {
     "en": "very pretty",
     "ko": "정말 예쁘다",
     "es": "Muy bonita",
     "ja": "とてもきれい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-16",
   "cat": "adj",
   "zh": "帅",
   "pinyin": "shuài",
   "t": {
    "en": "handsome",
    "ko": "멋있다",
    "es": "guapo",
    "ja": "かっこいい"
   },
   "ex": {
    "zh": "好帅",
    "pinyin": "Hǎo shuài",
    "t": {
     "en": "so handsome",
     "ko": "멋있다",
     "es": "Qué guapo",
     "ja": "かっこいい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-17",
   "cat": "adj",
   "zh": "可爱",
   "pinyin": "kě'ài",
   "t": {
    "en": "cute",
    "ko": "귀엽다",
    "es": "adorable",
    "ja": "かわいい"
   },
   "ex": {
    "zh": "真可爱",
    "pinyin": "Zhēn kě'ài",
    "t": {
     "en": "so cute",
     "ko": "정말 귀엽다",
     "es": "Muy adorable",
     "ja": "本当にかわいい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-18",
   "cat": "adj",
   "zh": "高兴",
   "pinyin": "gāoxìng",
   "t": {
    "en": "glad",
    "ko": "기쁘다",
    "es": "contento",
    "ja": "うれしい"
   },
   "ex": {
    "zh": "很高兴认识你",
    "pinyin": "Hěn gāoxìng rènshi nǐ",
    "t": {
     "en": "nice to meet you",
     "ko": "만나서 반가워요",
     "es": "Encantado de conocerte",
     "ja": "お会いできてうれしい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-19",
   "cat": "adj",
   "zh": "开心",
   "pinyin": "kāixīn",
   "t": {
    "en": "happy",
    "ko": "즐겁다",
    "es": "feliz",
    "ja": "楽しい"
   },
   "ex": {
    "zh": "今天很开心",
    "pinyin": "Jīntiān hěn kāixīn",
    "t": {
     "en": "I'm happy today",
     "ko": "오늘 즐겁다",
     "es": "Hoy estoy feliz",
     "ja": "今日は楽しい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-20",
   "cat": "adj",
   "zh": "累",
   "pinyin": "lèi",
   "t": {
    "en": "tired",
    "ko": "피곤하다",
    "es": "cansado",
    "ja": "疲れた"
   },
   "ex": {
    "zh": "好累",
    "pinyin": "Hǎo lèi",
    "t": {
     "en": "so tired",
     "ko": "너무 피곤하다",
     "es": "Estoy agotado",
     "ja": "疲れた"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-21",
   "cat": "adj",
   "zh": "忙",
   "pinyin": "máng",
   "t": {
    "en": "busy",
    "ko": "바쁘다",
    "es": "ocupado",
    "ja": "忙しい"
   },
   "ex": {
    "zh": "工作很忙",
    "pinyin": "Gōngzuò hěn máng",
    "t": {
     "en": "work is busy",
     "ko": "일이 바쁘다",
     "es": "El trabajo es ajetreado",
     "ja": "仕事が忙しい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-22",
   "cat": "adj",
   "zh": "闲",
   "pinyin": "xián",
   "t": {
    "en": "not busy; at leisure",
    "ko": "한가하다",
    "es": "desocupado; sin prisa",
    "ja": "暇"
   },
   "ex": {
    "zh": "今天很闲",
    "pinyin": "Jīntiān hěn xián",
    "t": {
     "en": "I have nothing on today",
     "ko": "오늘 한가하다",
     "es": "Hoy estoy sin prisa",
     "ja": "今日は暇だ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-23",
   "cat": "adj",
   "zh": "饿",
   "pinyin": "è",
   "t": {
    "en": "hungry",
    "ko": "배고프다",
    "es": "hambriento",
    "ja": "お腹がすいた"
   },
   "ex": {
    "zh": "我饿了",
    "pinyin": "Wǒ è le",
    "t": {
     "en": "I'm hungry",
     "ko": "배고파요",
     "es": "Tengo hambre",
     "ja": "お腹すいた"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-24",
   "cat": "adj",
   "zh": "渴",
   "pinyin": "kě",
   "t": {
    "en": "thirsty",
    "ko": "목마르다",
    "es": "sediento",
    "ja": "のどが渇いた"
   },
   "ex": {
    "zh": "好渴",
    "pinyin": "Hǎo kě",
    "t": {
     "en": "so thirsty",
     "ko": "목마르다",
     "es": "Qué sed",
     "ja": "のどが渇いた"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-25",
   "cat": "adj",
   "zh": "饱",
   "pinyin": "bǎo",
   "t": {
    "en": "full (after eating)",
    "ko": "배부르다",
    "es": "lleno",
    "ja": "お腹いっぱい"
   },
   "ex": {
    "zh": "吃饱了",
    "pinyin": "Chībǎo le",
    "t": {
     "en": "I'm full",
     "ko": "배불러요",
     "es": "Estoy lleno",
     "ja": "満腹だ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-26",
   "cat": "adj",
   "zh": "困",
   "pinyin": "kùn",
   "t": {
    "en": "sleepy",
    "ko": "졸리다",
    "es": "con sueño",
    "ja": "眠い"
   },
   "ex": {
    "zh": "好困",
    "pinyin": "Hǎo kùn",
    "t": {
     "en": "so sleepy",
     "ko": "너무 졸리다",
     "es": "Tengo mucho sueño",
     "ja": "眠い"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-27",
   "cat": "adj",
   "zh": "病",
   "pinyin": "bìng",
   "t": {
    "en": "sick",
    "ko": "병들다",
    "es": "enfermo",
    "ja": "病気"
   },
   "ex": {
    "zh": "病了",
    "pinyin": "Bìng le",
    "t": {
     "en": "got sick",
     "ko": "아팠어요",
     "es": "Se enfermó",
     "ja": "病気になった"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-28",
   "cat": "adj",
   "zh": "舒服",
   "pinyin": "shūfu",
   "t": {
    "en": "comfortable",
    "ko": "편안하다",
    "es": "cómodo",
    "ja": "気持ちいい"
   },
   "ex": {
    "zh": "很舒服",
    "pinyin": "Hěn shūfu",
    "t": {
     "en": "very comfortable",
     "ko": "아주 편안하다",
     "es": "Muy cómodo",
     "ja": "とても気持ちいい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-29",
   "cat": "adj",
   "zh": "难受",
   "pinyin": "nánshòu",
   "t": {
    "en": "uncomfortable; unwell",
    "ko": "힘들다; 불편하다",
    "es": "incómodo",
    "ja": "つらい"
   },
   "ex": {
    "zh": "肚子难受",
    "pinyin": "Dùzi nánshòu",
    "t": {
     "en": "my stomach feels bad",
     "ko": "배가 아프다",
     "es": "Me siento mal del estómago",
     "ja": "お腹がつらい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-30",
   "cat": "adj",
   "zh": "害怕",
   "pinyin": "hàipà",
   "t": {
    "en": "afraid",
    "ko": "무섭다",
    "es": "tener miedo",
    "ja": "怖い"
   },
   "ex": {
    "zh": "我害怕",
    "pinyin": "Wǒ hàipà",
    "t": {
     "en": "I'm scared",
     "ko": "무서워요",
     "es": "Tengo miedo",
     "ja": "怖い"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-31",
   "cat": "adj",
   "zh": "生气",
   "pinyin": "shēngqì",
   "t": {
    "en": "angry",
    "ko": "화나다",
    "es": "enfadado",
    "ja": "怒る"
   },
   "ex": {
    "zh": "别生气",
    "pinyin": "Bié shēngqì",
    "t": {
     "en": "don't be angry",
     "ko": "화내지 마",
     "es": "No te enfades",
     "ja": "怒らないで"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-32",
   "cat": "adj",
   "zh": "难过",
   "pinyin": "nánguò",
   "t": {
    "en": "sad",
    "ko": "슬프다",
    "es": "triste",
    "ja": "悲しい"
   },
   "ex": {
    "zh": "很难过",
    "pinyin": "Hěn nánguò",
    "t": {
     "en": "very sad",
     "ko": "매우 슬프다",
     "es": "Muy triste",
     "ja": "とても悲しい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-33",
   "cat": "adj",
   "zh": "紧张",
   "pinyin": "jǐnzhāng",
   "t": {
    "en": "nervous",
    "ko": "긴장되다",
    "es": "nervioso",
    "ja": "緊張する"
   },
   "ex": {
    "zh": "有点紧张",
    "pinyin": "Yǒudiǎn jǐnzhāng",
    "t": {
     "en": "a bit nervous",
     "ko": "좀 긴장된다",
     "es": "Un poco nervioso",
     "ja": "少し緊張する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-34",
   "cat": "adj",
   "zh": "放松",
   "pinyin": "fàngsōng",
   "t": {
    "en": "to relax",
    "ko": "긴장을 풀다",
    "es": "relajarse",
    "ja": "リラックスする"
   },
   "ex": {
    "zh": "放松一下",
    "pinyin": "Fàngsōng yíxià",
    "t": {
     "en": "relax a bit",
     "ko": "좀 쉬다",
     "es": "Relájate un poco",
     "ja": "少しリラックスする"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-35",
   "cat": "adj",
   "zh": "寂寞",
   "pinyin": "jìmò",
   "t": {
    "en": "lonely",
    "ko": "외롭다",
    "es": "solo",
    "ja": "寂しい"
   },
   "ex": {
    "zh": "有点寂寞",
    "pinyin": "Yǒudiǎn jìmò",
    "t": {
     "en": "a little lonely",
     "ko": "좀 외롭다",
     "es": "Un poco solo",
     "ja": "少し寂しい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-36",
   "cat": "adj",
   "zh": "幸福",
   "pinyin": "xìngfú",
   "t": {
    "en": "happy; blessed",
    "ko": "행복하다",
    "es": "feliz",
    "ja": "幸せ"
   },
   "ex": {
    "zh": "很幸福",
    "pinyin": "Hěn xìngfú",
    "t": {
     "en": "very happy",
     "ko": "아주 행복하다",
     "es": "Muy feliz",
     "ja": "とても幸せ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-37",
   "cat": "adj",
   "zh": "甜",
   "pinyin": "tián",
   "t": {
    "en": "sweet",
    "ko": "달다",
    "es": "dulce",
    "ja": "甘い"
   },
   "ex": {
    "zh": "太甜了",
    "pinyin": "Tài tián le",
    "t": {
     "en": "too sweet",
     "ko": "너무 달다",
     "es": "Demasiado dulce",
     "ja": "甘すぎる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-38",
   "cat": "adj",
   "zh": "酸",
   "pinyin": "suān",
   "t": {
    "en": "sour",
    "ko": "시다",
    "es": "ácido",
    "ja": "酸っぱい"
   },
   "ex": {
    "zh": "有点酸",
    "pinyin": "Yǒudiǎn suān",
    "t": {
     "en": "a bit sour",
     "ko": "좀 시다",
     "es": "Un poco ácido",
     "ja": "少し酸っぱい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-39",
   "cat": "adj",
   "zh": "苦",
   "pinyin": "kǔ",
   "t": {
    "en": "bitter",
    "ko": "쓰다",
    "es": "amargo",
    "ja": "苦い"
   },
   "ex": {
    "zh": "好苦",
    "pinyin": "Hǎo kǔ",
    "t": {
     "en": "so bitter",
     "ko": "쓰다",
     "es": "Muy amargo",
     "ja": "苦い"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-40",
   "cat": "adj",
   "zh": "咸",
   "pinyin": "xián",
   "t": {
    "en": "salty",
    "ko": "짜다",
    "es": "salado",
    "ja": "しょっぱい"
   },
   "ex": {
    "zh": "太咸了",
    "pinyin": "Tài xián le",
    "t": {
     "en": "too salty",
     "ko": "너무 짜다",
     "es": "Demasiado salado",
     "ja": "しょっぱすぎる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-41",
   "cat": "adj",
   "zh": "香",
   "pinyin": "xiāng",
   "t": {
    "en": "fragrant; nice-smelling",
    "ko": "향긋하다",
    "es": "aromático",
    "ja": "いい匂い"
   },
   "ex": {
    "zh": "好香",
    "pinyin": "Hǎo xiāng",
    "t": {
     "en": "smells great",
     "ko": "좋은 냄새",
     "es": "Qué rico huele",
     "ja": "いい匂い"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-42",
   "cat": "adj",
   "zh": "臭",
   "pinyin": "chòu",
   "t": {
    "en": "stinky",
    "ko": "냄새나다",
    "es": "apestoso",
    "ja": "くさい"
   },
   "ex": {
    "zh": "好臭",
    "pinyin": "Hǎo chòu",
    "t": {
     "en": "smells bad",
     "ko": "냄새나",
     "es": "Qué peste",
     "ja": "くさい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-43",
   "cat": "adj",
   "zh": "干净",
   "pinyin": "gānjìng",
   "t": {
    "en": "clean",
    "ko": "깨끗하다",
    "es": "limpio",
    "ja": "きれい"
   },
   "ex": {
    "zh": "很干净",
    "pinyin": "Hěn gānjìng",
    "t": {
     "en": "very clean",
     "ko": "깨끗하다",
     "es": "Muy limpio",
     "ja": "とてもきれい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-44",
   "cat": "adj",
   "zh": "脏",
   "pinyin": "zāng",
   "t": {
    "en": "dirty",
    "ko": "더럽다",
    "es": "sucio",
    "ja": "汚い"
   },
   "ex": {
    "zh": "衣服脏了",
    "pinyin": "Yīfu zāng le",
    "t": {
     "en": "the clothes got dirty",
     "ko": "옷이 더러워졌다",
     "es": "La ropa está sucia",
     "ja": "服が汚れた"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-45",
   "cat": "adj",
   "zh": "安静",
   "pinyin": "ānjìng",
   "t": {
    "en": "quiet",
    "ko": "조용하다",
    "es": "tranquilo",
    "ja": "静か"
   },
   "ex": {
    "zh": "请安静",
    "pinyin": "Qǐng ānjìng",
    "t": {
     "en": "please be quiet",
     "ko": "조용히 해 주세요",
     "es": "Silencio, por favor",
     "ja": "静かにしてください"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-46",
   "cat": "adj",
   "zh": "吵",
   "pinyin": "chǎo",
   "t": {
    "en": "noisy",
    "ko": "시끄럽다",
    "es": "ruidoso",
    "ja": "うるさい"
   },
   "ex": {
    "zh": "太吵了",
    "pinyin": "Tài chǎo le",
    "t": {
     "en": "too noisy",
     "ko": "너무 시끄럽다",
     "es": "Demasiado ruidoso",
     "ja": "うるさすぎる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-47",
   "cat": "adj",
   "zh": "难",
   "pinyin": "nán",
   "t": {
    "en": "difficult",
    "ko": "어렵다",
    "es": "difícil",
    "ja": "難しい"
   },
   "ex": {
    "zh": "中文很难",
    "pinyin": "Zhōngwén hěn nán",
    "t": {
     "en": "Chinese is hard",
     "ko": "중국어는 어렵다",
     "es": "El chino es difícil",
     "ja": "中国語は難しい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-48",
   "cat": "adj",
   "zh": "容易",
   "pinyin": "róngyì",
   "t": {
    "en": "easy",
    "ko": "쉽다",
    "es": "fácil",
    "ja": "簡単"
   },
   "ex": {
    "zh": "很容易",
    "pinyin": "Hěn róngyì",
    "t": {
     "en": "very easy",
     "ko": "아주 쉽다",
     "es": "Muy fácil",
     "ja": "とても簡単"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-49",
   "cat": "adj",
   "zh": "重要",
   "pinyin": "zhòngyào",
   "t": {
    "en": "important",
    "ko": "중요하다",
    "es": "importante",
    "ja": "大切"
   },
   "ex": {
    "zh": "很重要",
    "pinyin": "Hěn zhòngyào",
    "t": {
     "en": "very important",
     "ko": "아주 중요하다",
     "es": "Muy importante",
     "ja": "とても重要"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-50",
   "cat": "adj",
   "zh": "奇怪",
   "pinyin": "qíguài",
   "t": {
    "en": "strange",
    "ko": "이상하다",
    "es": "raro",
    "ja": "変"
   },
   "ex": {
    "zh": "好奇怪",
    "pinyin": "Hǎo qíguài",
    "t": {
     "en": "so strange",
     "ko": "이상하다",
     "es": "Qué raro",
     "ja": "変だ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-01",
   "cat": "time",
   "zh": "今天",
   "pinyin": "jīntiān",
   "t": {
    "en": "today",
    "ko": "오늘",
    "es": "hoy",
    "ja": "今日"
   },
   "ex": {
    "zh": "今天很忙",
    "pinyin": "Jīntiān hěn máng",
    "t": {
     "en": "busy today",
     "ko": "오늘 바쁘다",
     "es": "Hoy estoy ocupado",
     "ja": "今日は忙しい"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-time-02",
   "cat": "time",
   "zh": "明天",
   "pinyin": "míngtiān",
   "t": {
    "en": "tomorrow",
    "ko": "내일",
    "es": "mañana",
    "ja": "明日"
   },
   "ex": {
    "zh": "明天见",
    "pinyin": "Míngtiān jiàn",
    "t": {
     "en": "see you tomorrow",
     "ko": "내일 봐요",
     "es": "Hasta mañana",
     "ja": "また明日"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-time-03",
   "cat": "time",
   "zh": "昨天",
   "pinyin": "zuótiān",
   "t": {
    "en": "yesterday",
    "ko": "어제",
    "es": "ayer",
    "ja": "昨日"
   },
   "ex": {
    "zh": "昨天很累",
    "pinyin": "Zuótiān hěn lèi",
    "t": {
     "en": "tired yesterday",
     "ko": "어제 피곤했다",
     "es": "Ayer estaba cansado",
     "ja": "昨日は疲れた"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-time-04",
   "cat": "time",
   "zh": "现在",
   "pinyin": "xiànzài",
   "t": {
    "en": "now",
    "ko": "지금",
    "es": "ahora",
    "ja": "今"
   },
   "ex": {
    "zh": "现在几点？",
    "pinyin": "Xiànzài jǐ diǎn?",
    "t": {
     "en": "What time is it now?",
     "ko": "지금 몇 시예요?",
     "es": "¿Qué hora es ahora?",
     "ja": "今何時？"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-time-05",
   "cat": "time",
   "zh": "早上",
   "pinyin": "zǎoshang",
   "t": {
    "en": "morning",
    "ko": "아침",
    "es": "por la mañana",
    "ja": "朝"
   },
   "ex": {
    "zh": "早上好",
    "pinyin": "Zǎoshang hǎo",
    "t": {
     "en": "good morning",
     "ko": "아침이에요",
     "es": "Buenos días",
     "ja": "おはよう"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-time-06",
   "cat": "time",
   "zh": "上午",
   "pinyin": "shàngwǔ",
   "t": {
    "en": "late morning",
    "ko": "오전",
    "es": "mañana (antes del mediodía)",
    "ja": "午前"
   },
   "ex": {
    "zh": "上午开会",
    "pinyin": "Shàngwǔ kāihuì",
    "t": {
     "en": "meeting in the morning",
     "ko": "오전에 회의하다",
     "es": "Reunión por la mañana",
     "ja": "午前中に会議"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-07",
   "cat": "time",
   "zh": "中午",
   "pinyin": "zhōngwǔ",
   "t": {
    "en": "noon",
    "ko": "정오; 점심때",
    "es": "mediodía",
    "ja": "正午"
   },
   "ex": {
    "zh": "中午吃什么？",
    "pinyin": "Zhōngwǔ chī shénme?",
    "t": {
     "en": "What's for lunch?",
     "ko": "점심 뭐 먹지?",
     "es": "¿Qué comemos al mediodía?",
     "ja": "昼は何を食べる？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-08",
   "cat": "time",
   "zh": "下午",
   "pinyin": "xiàwǔ",
   "t": {
    "en": "afternoon",
    "ko": "오후",
    "es": "tarde",
    "ja": "午後"
   },
   "ex": {
    "zh": "下午三点",
    "pinyin": "Xiàwǔ sān diǎn",
    "t": {
     "en": "three in the afternoon",
     "ko": "오후 세 시",
     "es": "Las tres de la tarde",
     "ja": "午後3時"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-09",
   "cat": "time",
   "zh": "晚上",
   "pinyin": "wǎnshang",
   "t": {
    "en": "evening; night",
    "ko": "저녁; 밤",
    "es": "noche",
    "ja": "夜"
   },
   "ex": {
    "zh": "晚上好",
    "pinyin": "Wǎnshang hǎo",
    "t": {
     "en": "good evening",
     "ko": "저녁 인사",
     "es": "Buenas noches",
     "ja": "こんばんは"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-10",
   "cat": "time",
   "zh": "半夜",
   "pinyin": "bànyè",
   "t": {
    "en": "midnight",
    "ko": "한밤중",
    "es": "medianoche",
    "ja": "真夜中"
   },
   "ex": {
    "zh": "半夜醒来",
    "pinyin": "Bànyè xǐnglái",
    "t": {
     "en": "wake up at midnight",
     "ko": "한밤중에 깨다",
     "es": "Despertar a medianoche",
     "ja": "深夜に目が覚める"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-11",
   "cat": "time",
   "zh": "小时",
   "pinyin": "xiǎoshí",
   "t": {
    "en": "hour",
    "ko": "시간",
    "es": "hora",
    "ja": "時間"
   },
   "ex": {
    "zh": "一小时",
    "pinyin": "Yì xiǎoshí",
    "t": {
     "en": "one hour",
     "ko": "한 시간",
     "es": "una hora",
     "ja": "一時間"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-12",
   "cat": "time",
   "zh": "分钟",
   "pinyin": "fēnzhōng",
   "t": {
    "en": "minute",
    "ko": "분",
    "es": "minuto",
    "ja": "分"
   },
   "ex": {
    "zh": "十分钟",
    "pinyin": "Shí fēnzhōng",
    "t": {
     "en": "ten minutes",
     "ko": "10분",
     "es": "diez minutos",
     "ja": "10分"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-13",
   "cat": "time",
   "zh": "秒",
   "pinyin": "miǎo",
   "t": {
    "en": "second (time)",
    "ko": "초",
    "es": "segundo",
    "ja": "秒"
   },
   "ex": {
    "zh": "等几秒",
    "pinyin": "Děng jǐ miǎo",
    "t": {
     "en": "wait a few seconds",
     "ko": "몇 초 기다리다",
     "es": "Espera unos segundos",
     "ja": "数秒待つ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-14",
   "cat": "time",
   "zh": "天",
   "pinyin": "tiān",
   "t": {
    "en": "day; sky",
    "ko": "날; 하늘",
    "es": "día; cielo",
    "ja": "日；空"
   },
   "ex": {
    "zh": "三天",
    "pinyin": "Sān tiān",
    "t": {
     "en": "three days",
     "ko": "사흘",
     "es": "tres días",
     "ja": "三日"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-15",
   "cat": "time",
   "zh": "周",
   "pinyin": "zhōu",
   "t": {
    "en": "week",
    "ko": "주",
    "es": "semana",
    "ja": "週"
   },
   "ex": {
    "zh": "下周",
    "pinyin": "Xià zhōu",
    "t": {
     "en": "next week",
     "ko": "다음 주",
     "es": "la próxima semana",
     "ja": "来週"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-16",
   "cat": "time",
   "zh": "星期",
   "pinyin": "xīngqī",
   "t": {
    "en": "day of the week",
    "ko": "요일",
    "es": "día de la semana",
    "ja": "曜日"
   },
   "ex": {
    "zh": "星期一",
    "pinyin": "Xīngqīyī",
    "t": {
     "en": "Monday",
     "ko": "월요일",
     "es": "lunes",
     "ja": "月曜日"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-17",
   "cat": "time",
   "zh": "月",
   "pinyin": "yuè",
   "t": {
    "en": "month; moon",
    "ko": "달; 월",
    "es": "mes; luna",
    "ja": "月"
   },
   "ex": {
    "zh": "五月",
    "pinyin": "Wǔ yuè",
    "t": {
     "en": "May",
     "ko": "오월",
     "es": "mayo",
     "ja": "五月"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-18",
   "cat": "time",
   "zh": "年",
   "pinyin": "nián",
   "t": {
    "en": "year",
    "ko": "년; 해",
    "es": "año",
    "ja": "年"
   },
   "ex": {
    "zh": "新年快乐",
    "pinyin": "Xīnnián kuàilè",
    "t": {
     "en": "happy new year",
     "ko": "새해 복 많이 받으세요",
     "es": "Feliz Año Nuevo",
     "ja": "明けましておめでとう"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-19",
   "cat": "time",
   "zh": "今年",
   "pinyin": "jīnnián",
   "t": {
    "en": "this year",
    "ko": "올해",
    "es": "este año",
    "ja": "今年"
   },
   "ex": {
    "zh": "今年留学",
    "pinyin": "Jīnnián liúxué",
    "t": {
     "en": "study abroad this year",
     "ko": "올해 유학 가다",
     "es": "Estudiar en el extranjero este año",
     "ja": "今年留学する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-20",
   "cat": "time",
   "zh": "去年",
   "pinyin": "qùnián",
   "t": {
    "en": "last year",
    "ko": "작년",
    "es": "el año pasado",
    "ja": "去年"
   },
   "ex": {
    "zh": "去年去的",
    "pinyin": "Qùnián qù de",
    "t": {
     "en": "went last year",
     "ko": "작년에 갔다",
     "es": "Fui el año pasado",
     "ja": "去年行った"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-21",
   "cat": "time",
   "zh": "明年",
   "pinyin": "míngnián",
   "t": {
    "en": "next year",
    "ko": "내년",
    "es": "el próximo año",
    "ja": "来年"
   },
   "ex": {
    "zh": "明年再来",
    "pinyin": "Míngnián zàilái",
    "t": {
     "en": "come again next year",
     "ko": "내년에 또 오다",
     "es": "Volver el año que viene",
     "ja": "来年また来る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-22",
   "cat": "time",
   "zh": "上个月",
   "pinyin": "shàng ge yuè",
   "t": {
    "en": "last month",
    "ko": "지난달",
    "es": "el mes pasado",
    "ja": "先月"
   },
   "ex": {
    "zh": "上个月买的",
    "pinyin": "Shàng ge yuè mǎi de",
    "t": {
     "en": "bought last month",
     "ko": "지난달에 샀다",
     "es": "Comprado el mes pasado",
     "ja": "先月買った"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-23",
   "cat": "time",
   "zh": "下个月",
   "pinyin": "xià ge yuè",
   "t": {
    "en": "next month",
    "ko": "다음 달",
    "es": "el próximo mes",
    "ja": "来月"
   },
   "ex": {
    "zh": "下个月出发",
    "pinyin": "Xià ge yuè chūfā",
    "t": {
     "en": "leave next month",
     "ko": "다음 달 출발하다",
     "es": "Salir el próximo mes",
     "ja": "来月出発する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-24",
   "cat": "time",
   "zh": "周末",
   "pinyin": "zhōumò",
   "t": {
    "en": "weekend",
    "ko": "주말",
    "es": "fin de semana",
    "ja": "週末"
   },
   "ex": {
    "zh": "周末去哪？",
    "pinyin": "Zhōumò qù nǎr?",
    "t": {
     "en": "Where to this weekend?",
     "ko": "주말에 어디 가요?",
     "es": "¿Adónde este fin de semana?",
     "ja": "週末はどこへ？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-25",
   "cat": "time",
   "zh": "生日",
   "pinyin": "shēngrì",
   "t": {
    "en": "birthday",
    "ko": "생일",
    "es": "cumpleaños",
    "ja": "誕生日"
   },
   "ex": {
    "zh": "生日快乐",
    "pinyin": "Shēngrì kuàilè",
    "t": {
     "en": "happy birthday",
     "ko": "생일 축하해요",
     "es": "Feliz cumpleaños",
     "ja": "誕生日おめでとう"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-26",
   "cat": "time",
   "zh": "节日",
   "pinyin": "jiérì",
   "t": {
    "en": "festival; holiday",
    "ko": "명절",
    "es": "festividad",
    "ja": "祝日"
   },
   "ex": {
    "zh": "什么节日？",
    "pinyin": "Shénme jiérì?",
    "t": {
     "en": "what holiday?",
     "ko": "무슨 명절?",
     "es": "¿Qué festividad?",
     "ja": "何の祝日？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-27",
   "cat": "time",
   "zh": "春节",
   "pinyin": "Chūnjié",
   "t": {
    "en": "Spring Festival",
    "ko": "설날(춘절)",
    "es": "Año Nuevo chino",
    "ja": "春節"
   },
   "ex": {
    "zh": "过春节",
    "pinyin": "Guò Chūnjié",
    "t": {
     "en": "celebrate Spring Festival",
     "ko": "춘절을 보내다",
     "es": "Celebrar el Año Nuevo chino",
     "ja": "春節を祝う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-28",
   "cat": "time",
   "zh": "圣诞节",
   "pinyin": "Shèngdànjié",
   "t": {
    "en": "Christmas",
    "ko": "크리스마스",
    "es": "Navidad",
    "ja": "クリスマス"
   },
   "ex": {
    "zh": "圣诞节快乐",
    "pinyin": "Shèngdànjié kuàilè",
    "t": {
     "en": "Merry Christmas",
     "ko": "메리 크리스마스",
     "es": "Feliz Navidad",
     "ja": "メリークリスマス"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-29",
   "cat": "time",
   "zh": "一",
   "pinyin": "yī",
   "t": {
    "en": "one",
    "ko": "하나",
    "es": "uno",
    "ja": "一"
   },
   "ex": {
    "zh": "一个",
    "pinyin": "Yí ge",
    "t": {
     "en": "one (item)",
     "ko": "한 개",
     "es": "uno",
     "ja": "一つ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-30",
   "cat": "time",
   "zh": "二",
   "pinyin": "èr",
   "t": {
    "en": "two",
    "ko": "둘",
    "es": "dos",
    "ja": "二"
   },
   "ex": {
    "zh": "二月",
    "pinyin": "Èr yuè",
    "t": {
     "en": "February",
     "ko": "이월",
     "es": "febrero",
     "ja": "二月"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-31",
   "cat": "time",
   "zh": "三",
   "pinyin": "sān",
   "t": {
    "en": "three",
    "ko": "셋",
    "es": "tres",
    "ja": "三"
   },
   "ex": {
    "zh": "三个人",
    "pinyin": "Sān ge rén",
    "t": {
     "en": "three people",
     "ko": "세 사람",
     "es": "tres personas",
     "ja": "三人"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-32",
   "cat": "time",
   "zh": "四",
   "pinyin": "sì",
   "t": {
    "en": "four",
    "ko": "넷",
    "es": "cuatro",
    "ja": "四"
   },
   "ex": {
    "zh": "四点半",
    "pinyin": "Sì diǎn bàn",
    "t": {
     "en": "half past four",
     "ko": "네 시 반",
     "es": "las cuatro y media",
     "ja": "四時半"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-33",
   "cat": "time",
   "zh": "五",
   "pinyin": "wǔ",
   "t": {
    "en": "five",
    "ko": "다섯",
    "es": "cinco",
    "ja": "五"
   },
   "ex": {
    "zh": "五块钱",
    "pinyin": "Wǔ kuài qián",
    "t": {
     "en": "five yuan",
     "ko": "다섯 위안",
     "es": "cinco yuanes",
     "ja": "五元"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-34",
   "cat": "time",
   "zh": "六",
   "pinyin": "liù",
   "t": {
    "en": "six",
    "ko": "여섯",
    "es": "seis",
    "ja": "六"
   },
   "ex": {
    "zh": "六点见",
    "pinyin": "Liù diǎn jiàn",
    "t": {
     "en": "see you at six",
     "ko": "여섯 시에 봐요",
     "es": "Hasta las seis",
     "ja": "六時に会う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-35",
   "cat": "time",
   "zh": "七",
   "pinyin": "qī",
   "t": {
    "en": "seven",
    "ko": "일곱",
    "es": "siete",
    "ja": "七"
   },
   "ex": {
    "zh": "七天",
    "pinyin": "Qī tiān",
    "t": {
     "en": "seven days",
     "ko": "이레",
     "es": "siete días",
     "ja": "七日"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-36",
   "cat": "time",
   "zh": "八",
   "pinyin": "bā",
   "t": {
    "en": "eight",
    "ko": "여덟",
    "es": "ocho",
    "ja": "八"
   },
   "ex": {
    "zh": "八点出发",
    "pinyin": "Bā diǎn chūfā",
    "t": {
     "en": "leave at eight",
     "ko": "여덟 시 출발",
     "es": "Salir a las ocho",
     "ja": "八時に出発"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-37",
   "cat": "time",
   "zh": "九",
   "pinyin": "jiǔ",
   "t": {
    "en": "nine",
    "ko": "아홉",
    "es": "nueve",
    "ja": "九"
   },
   "ex": {
    "zh": "九折",
    "pinyin": "Jiǔ zhé",
    "t": {
     "en": "10% off",
     "ko": "10% 할인",
     "es": "10 % de descuento",
     "ja": "一割引"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-38",
   "cat": "time",
   "zh": "十",
   "pinyin": "shí",
   "t": {
    "en": "ten",
    "ko": "열",
    "es": "diez",
    "ja": "十"
   },
   "ex": {
    "zh": "十个人",
    "pinyin": "Shí ge rén",
    "t": {
     "en": "ten people",
     "ko": "열 명",
     "es": "diez personas",
     "ja": "十人"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-39",
   "cat": "time",
   "zh": "百",
   "pinyin": "bǎi",
   "t": {
    "en": "hundred",
    "ko": "백",
    "es": "cien",
    "ja": "百"
   },
   "ex": {
    "zh": "一百块",
    "pinyin": "Yì bǎi kuài",
    "t": {
     "en": "one hundred yuan",
     "ko": "백 위안",
     "es": "cien yuanes",
     "ja": "100元"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-40",
   "cat": "time",
   "zh": "千",
   "pinyin": "qiān",
   "t": {
    "en": "thousand",
    "ko": "천",
    "es": "mil",
    "ja": "千"
   },
   "ex": {
    "zh": "三千块",
    "pinyin": "Sān qiān kuài",
    "t": {
     "en": "three thousand yuan",
     "ko": "삼천 위안",
     "es": "tres mil yuanes",
     "ja": "3000元"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-41",
   "cat": "time",
   "zh": "万",
   "pinyin": "wàn",
   "t": {
    "en": "ten thousand",
    "ko": "만",
    "es": "diez mil",
    "ja": "万"
   },
   "ex": {
    "zh": "一万块",
    "pinyin": "Yí wàn kuài",
    "t": {
     "en": "ten thousand yuan",
     "ko": "일만 위안",
     "es": "diez mil yuanes",
     "ja": "1万元"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-42",
   "cat": "time",
   "zh": "零",
   "pinyin": "líng",
   "t": {
    "en": "zero",
    "ko": "영",
    "es": "cero",
    "ja": "零"
   },
   "ex": {
    "zh": "从零开始",
    "pinyin": "Cóng líng kāishǐ",
    "t": {
     "en": "start from zero",
     "ko": "영에서 시작하다",
     "es": "Empezar de cero",
     "ja": "ゼロから始める"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-43",
   "cat": "time",
   "zh": "半",
   "pinyin": "bàn",
   "t": {
    "en": "half",
    "ko": "반",
    "es": "medio",
    "ja": "半"
   },
   "ex": {
    "zh": "半天",
    "pinyin": "Bàn tiān",
    "t": {
     "en": "half a day",
     "ko": "반나절",
     "es": "medio día",
     "ja": "半日"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-44",
   "cat": "time",
   "zh": "点",
   "pinyin": "diǎn",
   "t": {
    "en": "o'clock; dot",
    "ko": "시; 점",
    "es": "hora (en punto); punto",
    "ja": "時；点"
   },
   "ex": {
    "zh": "几点了？",
    "pinyin": "Jǐ diǎn le?",
    "t": {
     "en": "What time is it?",
     "ko": "몇 시예요?",
     "es": "¿Qué hora es?",
     "ja": "何時ですか？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-45",
   "cat": "time",
   "zh": "早",
   "pinyin": "zǎo",
   "t": {
    "en": "early",
    "ko": "이르다",
    "es": "temprano",
    "ja": "早い"
   },
   "ex": {
    "zh": "太早了",
    "pinyin": "Tài zǎo le",
    "t": {
     "en": "too early",
     "ko": "너무 이르다",
     "es": "Demasiado temprano",
     "ja": "早すぎる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-46",
   "cat": "time",
   "zh": "晚",
   "pinyin": "wǎn",
   "t": {
    "en": "late",
    "ko": "늦다",
    "es": "tarde",
    "ja": "遅い"
   },
   "ex": {
    "zh": "太晚了",
    "pinyin": "Tài wǎn le",
    "t": {
     "en": "too late",
     "ko": "너무 늦다",
     "es": "Demasiado tarde",
     "ja": "遅すぎる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-47",
   "cat": "time",
   "zh": "久",
   "pinyin": "jiǔ",
   "t": {
    "en": "long (time)",
    "ko": "오래되다",
    "es": "mucho tiempo",
    "ja": "久しい"
   },
   "ex": {
    "zh": "好久不见",
    "pinyin": "Hǎojiǔ bú jiàn",
    "t": {
     "en": "long time no see",
     "ko": "오랜만이에요",
     "es": "Cuánto tiempo sin verte",
     "ja": "お久しぶりです"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-48",
   "cat": "time",
   "zh": "马上",
   "pinyin": "mǎshàng",
   "t": {
    "en": "right away",
    "ko": "곧",
    "es": "en seguida",
    "ja": "すぐに"
   },
   "ex": {
    "zh": "我马上到",
    "pinyin": "Wǒ mǎshàng dào",
    "t": {
     "en": "I'll be right there",
     "ko": "금방 도착해요",
     "es": "Llego enseguida",
     "ja": "すぐ着く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-49",
   "cat": "time",
   "zh": "刚才",
   "pinyin": "gāngcái",
   "t": {
    "en": "just now",
    "ko": "방금",
    "es": "hace un momento",
    "ja": "さっき"
   },
   "ex": {
    "zh": "刚才说的",
    "pinyin": "Gāngcái shuō de",
    "t": {
     "en": "what I just said",
     "ko": "방금 한 말",
     "es": "lo que acabo de decir",
     "ja": "さっき言ったこと"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-50",
   "cat": "time",
   "zh": "平时",
   "pinyin": "píngshí",
   "t": {
    "en": "usually; normal times",
    "ko": "평소",
    "es": "normalmente",
    "ja": "普段"
   },
   "ex": {
    "zh": "平时很忙",
    "pinyin": "Píngshí hěn máng",
    "t": {
     "en": "usually busy",
     "ko": "평소에 바쁘다",
     "es": "Normalmente ocupado",
     "ja": "普段は忙しい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-01",
   "cat": "home",
   "zh": "酒店",
   "pinyin": "jiǔdiàn",
   "t": {
    "en": "hotel",
    "ko": "호텔",
    "es": "hotel",
    "ja": "ホテル"
   },
   "ex": {
    "zh": "订酒店",
    "pinyin": "Dìng jiǔdiàn",
    "t": {
     "en": "book a hotel",
     "ko": "호텔을 예약하다",
     "es": "Reservar un hotel",
     "ja": "ホテルを予約する"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-home-02",
   "cat": "home",
   "zh": "旅馆",
   "pinyin": "lǚguǎn",
   "t": {
    "en": "inn; small hotel",
    "ko": "여관",
    "es": "hostal",
    "ja": "旅館"
   },
   "ex": {
    "zh": "小旅馆",
    "pinyin": "Xiǎo lǚguǎn",
    "t": {
     "en": "small inn",
     "ko": "작은 여관",
     "es": "Hostal pequeño",
     "ja": "小さな旅館"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-home-03",
   "cat": "home",
   "zh": "民宿",
   "pinyin": "mínsù",
   "t": {
    "en": "guesthouse; homestay",
    "ko": "민박",
    "es": "casa de huéspedes",
    "ja": "民宿"
   },
   "ex": {
    "zh": "住民宿",
    "pinyin": "Zhù mínsù",
    "t": {
     "en": "stay at a guesthouse",
     "ko": "민박에 묵다",
     "es": "Alojarse en una casa de huéspedes",
     "ja": "民宿に泊まる"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-home-04",
   "cat": "home",
   "zh": "房间",
   "pinyin": "fángjiān",
   "t": {
    "en": "room",
    "ko": "방",
    "es": "habitación",
    "ja": "部屋"
   },
   "ex": {
    "zh": "订个房间",
    "pinyin": "Dìng ge fángjiān",
    "t": {
     "en": "book a room",
     "ko": "방을 예약하다",
     "es": "Reservar una habitación",
     "ja": "部屋を予約する"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-home-05",
   "cat": "home",
   "zh": "床",
   "pinyin": "chuáng",
   "t": {
    "en": "bed",
    "ko": "침대",
    "es": "cama",
    "ja": "ベッド"
   },
   "ex": {
    "zh": "一张大床",
    "pinyin": "Yì zhāng dà chuáng",
    "t": {
     "en": "a big bed",
     "ko": "큰 침대 한 개",
     "es": "una cama grande",
     "ja": "大きなベッド一台"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-home-06",
   "cat": "home",
   "zh": "枕头",
   "pinyin": "zhěntou",
   "t": {
    "en": "pillow",
    "ko": "베개",
    "es": "almohada",
    "ja": "枕"
   },
   "ex": {
    "zh": "多要个枕头",
    "pinyin": "Duō yào ge zhěntou",
    "t": {
     "en": "ask for an extra pillow",
     "ko": "베개 하나 더 주세요",
     "es": "Pedir otra almohada",
     "ja": "枕をもう一つ頼む"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-07",
   "cat": "home",
   "zh": "被子",
   "pinyin": "bèizi",
   "t": {
    "en": "quilt",
    "ko": "이불",
    "es": "edredón",
    "ja": "布団"
   },
   "ex": {
    "zh": "换床被子",
    "pinyin": "Huàn chuáng bèizi",
    "t": {
     "en": "change the quilt",
     "ko": "이불을 바꾸다",
     "es": "Cambiar el edredón",
     "ja": "布団を替える"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-08",
   "cat": "home",
   "zh": "毛巾",
   "pinyin": "máojīn",
   "t": {
    "en": "towel",
    "ko": "수건",
    "es": "toalla",
    "ja": "タオル"
   },
   "ex": {
    "zh": "换条毛巾",
    "pinyin": "Huàn tiáo máojīn",
    "t": {
     "en": "change the towel",
     "ko": "수건을 바꾸다",
     "es": "Cambiar la toalla",
     "ja": "タオルを替える"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-09",
   "cat": "home",
   "zh": "牙刷",
   "pinyin": "yáshuā",
   "t": {
    "en": "toothbrush",
    "ko": "칫솔",
    "es": "cepillo de dientes",
    "ja": "歯ブラシ"
   },
   "ex": {
    "zh": "买牙刷",
    "pinyin": "Mǎi yáshuā",
    "t": {
     "en": "buy a toothbrush",
     "ko": "칫솔을 사다",
     "es": "Comprar un cepillo de dientes",
     "ja": "歯ブラシを買う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-10",
   "cat": "home",
   "zh": "牙膏",
   "pinyin": "yágāo",
   "t": {
    "en": "toothpaste",
    "ko": "치약",
    "es": "pasta de dientes",
    "ja": "歯磨き粉"
   },
   "ex": {
    "zh": "挤牙膏",
    "pinyin": "Jǐ yágāo",
    "t": {
     "en": "squeeze toothpaste",
     "ko": "치약을 짜다",
     "es": "Echar pasta de dientes",
     "ja": "歯磨き粉を絞る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-11",
   "cat": "home",
   "zh": "洗发水",
   "pinyin": "xǐfàshuǐ",
   "t": {
    "en": "shampoo",
    "ko": "샴푸",
    "es": "champú",
    "ja": "シャンプー"
   },
   "ex": {
    "zh": "用洗发水",
    "pinyin": "Yòng xǐfàshuǐ",
    "t": {
     "en": "use shampoo",
     "ko": "샴푸를 쓰다",
     "es": "Usar champú",
     "ja": "シャンプーを使う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-12",
   "cat": "home",
   "zh": "沐浴露",
   "pinyin": "mùyùlù",
   "t": {
    "en": "body wash",
    "ko": "바디워시",
    "es": "gel de ducha",
    "ja": "ボディソープ"
   },
   "ex": {
    "zh": "忘带沐浴露",
    "pinyin": "Wàng dài mùyùlù",
    "t": {
     "en": "forgot body wash",
     "ko": "바디워시를 안 챙겼다",
     "es": "Olvidé el gel de ducha",
     "ja": "ボディソープを忘れた"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-13",
   "cat": "home",
   "zh": "浴室",
   "pinyin": "yùshì",
   "t": {
    "en": "bathroom; shower room",
    "ko": "욕실",
    "es": "baño",
    "ja": "浴室"
   },
   "ex": {
    "zh": "浴室漏水",
    "pinyin": "Yùshì lòushuǐ",
    "t": {
     "en": "the bathroom leaks",
     "ko": "욕실에 물이 샌다",
     "es": "El baño gotea",
     "ja": "浴室から水漏れ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-14",
   "cat": "home",
   "zh": "厨房",
   "pinyin": "chúfáng",
   "t": {
    "en": "kitchen",
    "ko": "주방",
    "es": "cocina",
    "ja": "キッチン"
   },
   "ex": {
    "zh": "在厨房",
    "pinyin": "Zài chúfáng",
    "t": {
     "en": "in the kitchen",
     "ko": "주방에 있다",
     "es": "En la cocina",
     "ja": "キッチンにいる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-15",
   "cat": "home",
   "zh": "客厅",
   "pinyin": "kètīng",
   "t": {
    "en": "living room",
    "ko": "거실",
    "es": "salón",
    "ja": "リビング"
   },
   "ex": {
    "zh": "客厅很大",
    "pinyin": "Kètīng hěn dà",
    "t": {
     "en": "the living room is big",
     "ko": "거실이 넓다",
     "es": "El salón es grande",
     "ja": "リビングが広い"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-16",
   "cat": "home",
   "zh": "卧室",
   "pinyin": "wòshì",
   "t": {
    "en": "bedroom",
    "ko": "침실",
    "es": "dormitorio",
    "ja": "寝室"
   },
   "ex": {
    "zh": "两间卧室",
    "pinyin": "Liǎng jiān wòshì",
    "t": {
     "en": "two bedrooms",
     "ko": "침실 두 개",
     "es": "dos dormitorios",
     "ja": "寝室二つ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-17",
   "cat": "home",
   "zh": "门",
   "pinyin": "mén",
   "t": {
    "en": "door",
    "ko": "문",
    "es": "puerta",
    "ja": "ドア"
   },
   "ex": {
    "zh": "关门",
    "pinyin": "Guān mén",
    "t": {
     "en": "close the door",
     "ko": "문을 닫다",
     "es": "Cerrar la puerta",
     "ja": "ドアを閉める"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-18",
   "cat": "home",
   "zh": "窗",
   "pinyin": "chuāng",
   "t": {
    "en": "window",
    "ko": "창문",
    "es": "ventana",
    "ja": "窓"
   },
   "ex": {
    "zh": "开窗通风",
    "pinyin": "Kāi chuāng tōngfēng",
    "t": {
     "en": "open the window for air",
     "ko": "창문을 열다",
     "es": "Abrir la ventana",
     "ja": "窓を開けて換気する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-19",
   "cat": "home",
   "zh": "钥匙",
   "pinyin": "yàoshi",
   "t": {
    "en": "key",
    "ko": "열쇠",
    "es": "llave",
    "ja": "鍵"
   },
   "ex": {
    "zh": "房间钥匙",
    "pinyin": "Fángjiān yàoshi",
    "t": {
     "en": "room key",
     "ko": "방 열쇠",
     "es": "llave de la habitación",
     "ja": "部屋の鍵"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-20",
   "cat": "home",
   "zh": "房卡",
   "pinyin": "fángkǎ",
   "t": {
    "en": "key card",
    "ko": "카드 키",
    "es": "tarjeta llave",
    "ja": "カードキー"
   },
   "ex": {
    "zh": "房卡丢了",
    "pinyin": "Fángkǎ diū le",
    "t": {
     "en": "lost the key card",
     "ko": "카드 키를 잃어버렸다",
     "es": "Perdí la tarjeta llave",
     "ja": "カードキーをなくした"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-21",
   "cat": "home",
   "zh": "电梯",
   "pinyin": "diàntī",
   "t": {
    "en": "elevator",
    "ko": "엘리베이터",
    "es": "ascensor",
    "ja": "エレベーター"
   },
   "ex": {
    "zh": "电梯在哪？",
    "pinyin": "Diàntī zài nǎr?",
    "t": {
     "en": "Where is the elevator?",
     "ko": "엘리베이터 어디예요?",
     "es": "¿Dónde está el ascensor?",
     "ja": "エレベーターはどこ？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-22",
   "cat": "home",
   "zh": "楼梯",
   "pinyin": "lóutī",
   "t": {
    "en": "stairs",
    "ko": "계단",
    "es": "escaleras",
    "ja": "階段"
   },
   "ex": {
    "zh": "走楼梯",
    "pinyin": "Zǒu lóutī",
    "t": {
     "en": "take the stairs",
     "ko": "계단으로 가다",
     "es": "Subir por las escaleras",
     "ja": "階段を使う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-23",
   "cat": "home",
   "zh": "空调",
   "pinyin": "kōngtiáo",
   "t": {
    "en": "air conditioner",
    "ko": "에어컨",
    "es": "aire acondicionado",
    "ja": "エアコン"
   },
   "ex": {
    "zh": "开空调",
    "pinyin": "Kāi kōngtiáo",
    "t": {
     "en": "turn on the AC",
     "ko": "에어컨을 켜다",
     "es": "Encender el aire acondicionado",
     "ja": "エアコンをつける"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-24",
   "cat": "home",
   "zh": "暖气",
   "pinyin": "nuǎnqì",
   "t": {
    "en": "heating",
    "ko": "난방",
    "es": "calefacción",
    "ja": "暖房"
   },
   "ex": {
    "zh": "暖气不热",
    "pinyin": "Nuǎnqì bù rè",
    "t": {
     "en": "the heating isn't warm",
     "ko": "난방이 안 된다",
     "es": "La calefacción no calienta",
     "ja": "暖房が効かない"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-25",
   "cat": "home",
   "zh": "冰箱",
   "pinyin": "bīngxiāng",
   "t": {
    "en": "refrigerator",
    "ko": "냉장고",
    "es": "nevera",
    "ja": "冷蔵庫"
   },
   "ex": {
    "zh": "放冰箱",
    "pinyin": "Fàng bīngxiāng",
    "t": {
     "en": "put it in the fridge",
     "ko": "냉장고에 넣다",
     "es": "Meter en la nevera",
     "ja": "冷蔵庫に入れる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-26",
   "cat": "home",
   "zh": "洗衣机",
   "pinyin": "xǐyījī",
   "t": {
    "en": "washing machine",
    "ko": "세탁기",
    "es": "lavadora",
    "ja": "洗濯機"
   },
   "ex": {
    "zh": "用洗衣机",
    "pinyin": "Yòng xǐyījī",
    "t": {
     "en": "use the washing machine",
     "ko": "세탁기를 쓰다",
     "es": "Usar la lavadora",
     "ja": "洗濯機を使う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-27",
   "cat": "home",
   "zh": "电视",
   "pinyin": "diànshì",
   "t": {
    "en": "TV",
    "ko": "텔레비전",
    "es": "televisión",
    "ja": "テレビ"
   },
   "ex": {
    "zh": "看电视",
    "pinyin": "Kàn diànshì",
    "t": {
     "en": "watch TV",
     "ko": "TV를 보다",
     "es": "Ver la televisión",
     "ja": "テレビを見る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-28",
   "cat": "home",
   "zh": "沙发",
   "pinyin": "shāfā",
   "t": {
    "en": "sofa",
    "ko": "소파",
    "es": "sofá",
    "ja": "ソファ"
   },
   "ex": {
    "zh": "坐沙发",
    "pinyin": "Zuò shāfā",
    "t": {
     "en": "sit on the sofa",
     "ko": "소파에 앉다",
     "es": "Sentarse en el sofá",
     "ja": "ソファに座る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-29",
   "cat": "home",
   "zh": "桌子",
   "pinyin": "zhuōzi",
   "t": {
    "en": "table",
    "ko": "테이블",
    "es": "mesa",
    "ja": "テーブル"
   },
   "ex": {
    "zh": "放桌子上",
    "pinyin": "Fàng zhuōzi shàng",
    "t": {
     "en": "put it on the table",
     "ko": "테이블 위에 놓다",
     "es": "Poner sobre la mesa",
     "ja": "テーブルの上に置く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-30",
   "cat": "home",
   "zh": "椅子",
   "pinyin": "yǐzi",
   "t": {
    "en": "chair",
    "ko": "의자",
    "es": "silla",
    "ja": "椅子"
   },
   "ex": {
    "zh": "一把椅子",
    "pinyin": "Yì bǎ yǐzi",
    "t": {
     "en": "a chair",
     "ko": "의자 한 개",
     "es": "una silla",
     "ja": "椅子一脚"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-31",
   "cat": "home",
   "zh": "灯",
   "pinyin": "dēng",
   "t": {
    "en": "lamp; light",
    "ko": "등; 전등",
    "es": "lámpara; luz",
    "ja": "明かり"
   },
   "ex": {
    "zh": "开灯",
    "pinyin": "Kāi dēng",
    "t": {
     "en": "turn on the light",
     "ko": "불을 켜다",
     "es": "Encender la luz",
     "ja": "電気をつける"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-32",
   "cat": "home",
   "zh": "插座",
   "pinyin": "chāzuò",
   "t": {
    "en": "socket; outlet",
    "ko": "콘센트",
    "es": "enchufe",
    "ja": "コンセント"
   },
   "ex": {
    "zh": "找插座",
    "pinyin": "Zhǎo chāzuò",
    "t": {
     "en": "look for an outlet",
     "ko": "콘센트를 찾다",
     "es": "Buscar un enchufe",
     "ja": "コンセントを探す"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-33",
   "cat": "home",
   "zh": "热水",
   "pinyin": "rèshuǐ",
   "t": {
    "en": "hot water",
    "ko": "뜨거운 물",
    "es": "agua caliente",
    "ja": "お湯"
   },
   "ex": {
    "zh": "要热水",
    "pinyin": "Yào rèshuǐ",
    "t": {
     "en": "want hot water",
     "ko": "뜨거운 물 주세요",
     "es": "Agua caliente, por favor",
     "ja": "お湯をください"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-34",
   "cat": "home",
   "zh": "冷水",
   "pinyin": "lěngshuǐ",
   "t": {
    "en": "cold water",
    "ko": "찬물",
    "es": "agua fría",
    "ja": "冷水"
   },
   "ex": {
    "zh": "喝冷水",
    "pinyin": "Hē lěngshuǐ",
    "t": {
     "en": "drink cold water",
     "ko": "찬물을 마시다",
     "es": "Beber agua fría",
     "ja": "冷水を飲む"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-35",
   "cat": "home",
   "zh": "入住",
   "pinyin": "rùzhù",
   "t": {
    "en": "to check in",
    "ko": "체크인하다",
    "es": "registrarse",
    "ja": "チェックインする"
   },
   "ex": {
    "zh": "办理入住",
    "pinyin": "Bànlǐ rùzhù",
    "t": {
     "en": "check in",
     "ko": "체크인하다",
     "es": "Hacer el check-in",
     "ja": "チェックインする"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-36",
   "cat": "home",
   "zh": "退房",
   "pinyin": "tuìfáng",
   "t": {
    "en": "to check out",
    "ko": "체크아웃하다",
    "es": "dejar la habitación",
    "ja": "チェックアウトする"
   },
   "ex": {
    "zh": "几点退房？",
    "pinyin": "Jǐ diǎn tuìfáng?",
    "t": {
     "en": "What time is checkout?",
     "ko": "몇 시 체크아웃?",
     "es": "¿A qué hora es el check-out?",
     "ja": "何時にチェックアウト？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-37",
   "cat": "home",
   "zh": "押金",
   "pinyin": "yājīn",
   "t": {
    "en": "deposit",
    "ko": "보증금",
    "es": "depósito",
    "ja": "保証金"
   },
   "ex": {
    "zh": "交押金",
    "pinyin": "Jiāo yājīn",
    "t": {
     "en": "pay a deposit",
     "ko": "보증금을 내다",
     "es": "Pagar un depósito",
     "ja": "保証金を払う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-38",
   "cat": "home",
   "zh": "前台",
   "pinyin": "qiántái",
   "t": {
    "en": "front desk",
    "ko": "프런트",
    "es": "recepción",
    "ja": "フロント"
   },
   "ex": {
    "zh": "问前台",
    "pinyin": "Wèn qiántái",
    "t": {
     "en": "ask the front desk",
     "ko": "프런트에 묻다",
     "es": "Preguntar en recepción",
     "ja": "フロントに聞く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-39",
   "cat": "home",
   "zh": "服务员",
   "pinyin": "fúwùyuán",
   "t": {
    "en": "attendant; waiter",
    "ko": "종업원·직원",
    "es": "camarero; empleado",
    "ja": "店員"
   },
   "ex": {
    "zh": "叫服务员",
    "pinyin": "Jiào fúwùyuán",
    "t": {
     "en": "call the waiter",
     "ko": "종업원을 부르다",
     "es": "Llamar al camarero",
     "ja": "店員を呼ぶ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-40",
   "cat": "home",
   "zh": "打扫",
   "pinyin": "dǎsǎo",
   "t": {
    "en": "to clean",
    "ko": "청소하다",
    "es": "limpiar",
    "ja": "掃除する"
   },
   "ex": {
    "zh": "打扫房间",
    "pinyin": "Dǎsǎo fángjiān",
    "t": {
     "en": "clean the room",
     "ko": "방을 청소하다",
     "es": "Limpiar la habitación",
     "ja": "部屋を掃除する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-41",
   "cat": "home",
   "zh": "卫生间",
   "pinyin": "wèishēngjiān",
   "t": {
    "en": "bathroom",
    "ko": "화장실",
    "es": "baño",
    "ja": "トイレ"
   },
   "ex": {
    "zh": "带卫生间吗？",
    "pinyin": "Dài wèishēngjiān ma?",
    "t": {
     "en": "Does it have a bathroom?",
     "ko": "화장실 있어요?",
     "es": "¿Tiene baño?",
     "ja": "トイレ付きですか？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-42",
   "cat": "home",
   "zh": "阳台",
   "pinyin": "yángtái",
   "t": {
    "en": "balcony",
    "ko": "발코니",
    "es": "balcón",
    "ja": "ベランダ"
   },
   "ex": {
    "zh": "有阳台吗？",
    "pinyin": "Yǒu yángtái ma?",
    "t": {
     "en": "Is there a balcony?",
     "ko": "발코니 있어요?",
     "es": "¿Tiene balcón?",
     "ja": "ベランダはありますか？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-43",
   "cat": "home",
   "zh": "密码",
   "pinyin": "mìmǎ",
   "t": {
    "en": "code; password",
    "ko": "비밀번호",
    "es": "código; contraseña",
    "ja": "暗証番号"
   },
   "ex": {
    "zh": "门锁密码",
    "pinyin": "Ménsuǒ mìmǎ",
    "t": {
     "en": "door lock code",
     "ko": "도어록 비밀번호",
     "es": "código de la cerradura",
     "ja": "ドアの暗証番号"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-44",
   "cat": "home",
   "zh": "房东",
   "pinyin": "fángdōng",
   "t": {
    "en": "landlord",
    "ko": "집주인",
    "es": "casero",
    "ja": "大家さん"
   },
   "ex": {
    "zh": "联系房东",
    "pinyin": "Liánxì fángdōng",
    "t": {
     "en": "contact the landlord",
     "ko": "집주인에게 연락하다",
     "es": "Contactar al casero",
     "ja": "大家さんに連絡する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-45",
   "cat": "home",
   "zh": "邻居",
   "pinyin": "línjū",
   "t": {
    "en": "neighbor",
    "ko": "이웃",
    "es": "vecino",
    "ja": "隣人"
   },
   "ex": {
    "zh": "邻居很友好",
    "pinyin": "Línjū hěn yǒuhǎo",
    "t": {
     "en": "the neighbor is friendly",
     "ko": "이웃이 친절하다",
     "es": "El vecino es amable",
     "ja": "隣人が親切"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-46",
   "cat": "home",
   "zh": "搬家",
   "pinyin": "bānjiā",
   "t": {
    "en": "to move house",
    "ko": "이사하다",
    "es": "mudarse",
    "ja": "引っ越す"
   },
   "ex": {
    "zh": "下周搬家",
    "pinyin": "Xià zhōu bānjiā",
    "t": {
     "en": "moving next week",
     "ko": "다음 주 이사하다",
     "es": "Mudarse la próxima semana",
     "ja": "来週引っ越す"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-47",
   "cat": "home",
   "zh": "房租",
   "pinyin": "fángzū",
   "t": {
    "en": "rent",
    "ko": "월세",
    "es": "alquiler",
    "ja": "家賃"
   },
   "ex": {
    "zh": "交房租",
    "pinyin": "Jiāo fángzū",
    "t": {
     "en": "pay rent",
     "ko": "월세를 내다",
     "es": "Pagar el alquiler",
     "ja": "家賃を払う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-48",
   "cat": "home",
   "zh": "家",
   "pinyin": "jiā",
   "t": {
    "en": "home; family",
    "ko": "집; 가족",
    "es": "casa; familia",
    "ja": "家"
   },
   "ex": {
    "zh": "在家",
    "pinyin": "Zài jiā",
    "t": {
     "en": "at home",
     "ko": "집에 있다",
     "es": "En casa",
     "ja": "家にいる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-49",
   "cat": "home",
   "zh": "住",
   "pinyin": "zhù",
   "t": {
    "en": "to live; stay",
    "ko": "살다; 묵다",
    "es": "vivir; alojarse",
    "ja": "住む"
   },
   "ex": {
    "zh": "住在三楼",
    "pinyin": "Zhù zài sān lóu",
    "t": {
     "en": "live on the third floor",
     "ko": "3층에 살다",
     "es": "Vivir en el tercer piso",
     "ja": "3階に住む"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-50",
   "cat": "home",
   "zh": "门铃",
   "pinyin": "ménlíng",
   "t": {
    "en": "doorbell",
    "ko": "초인종",
    "es": "timbre",
    "ja": "呼び鈴"
   },
   "ex": {
    "zh": "按门铃",
    "pinyin": "Àn ménlíng",
    "t": {
     "en": "ring the doorbell",
     "ko": "초인종을 누르다",
     "es": "Tocar el timbre",
     "ja": "呼び鈴を押す"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-01",
   "cat": "health",
   "zh": "医生",
   "pinyin": "yīshēng",
   "t": {
    "en": "doctor",
    "ko": "의사",
    "es": "médico",
    "ja": "医者"
   },
   "ex": {
    "zh": "看医生",
    "pinyin": "Kàn yīshēng",
    "t": {
     "en": "see a doctor",
     "ko": "의사에게 가다",
     "es": "Ver al médico",
     "ja": "医者に行く"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-health-02",
   "cat": "health",
   "zh": "护士",
   "pinyin": "hùshi",
   "t": {
    "en": "nurse",
    "ko": "간호사",
    "es": "enfermera",
    "ja": "看護師"
   },
   "ex": {
    "zh": "叫护士",
    "pinyin": "Jiào hùshi",
    "t": {
     "en": "call the nurse",
     "ko": "간호사를 부르다",
     "es": "Llamar a la enfermera",
     "ja": "看護師を呼ぶ"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-health-03",
   "cat": "health",
   "zh": "药",
   "pinyin": "yào",
   "t": {
    "en": "medicine",
    "ko": "약",
    "es": "medicina",
    "ja": "薬"
   },
   "ex": {
    "zh": "吃药",
    "pinyin": "Chī yào",
    "t": {
     "en": "take medicine",
     "ko": "약을 먹다",
     "es": "Tomar la medicina",
     "ja": "薬を飲む"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-health-04",
   "cat": "health",
   "zh": "药店",
   "pinyin": "yàodiàn",
   "t": {
    "en": "pharmacy",
    "ko": "약국",
    "es": "farmacia",
    "ja": "薬局"
   },
   "ex": {
    "zh": "去药店",
    "pinyin": "Qù yàodiàn",
    "t": {
     "en": "go to the pharmacy",
     "ko": "약국에 가다",
     "es": "Ir a la farmacia",
     "ja": "薬局に行く"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-health-05",
   "cat": "health",
   "zh": "感冒",
   "pinyin": "gǎnmào",
   "t": {
    "en": "a cold",
    "ko": "감기",
    "es": "resfriado",
    "ja": "風邪"
   },
   "ex": {
    "zh": "感冒了",
    "pinyin": "Gǎnmào le",
    "t": {
     "en": "caught a cold",
     "ko": "감기에 걸렸다",
     "es": "Se resfrió",
     "ja": "風邪をひいた"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-health-06",
   "cat": "health",
   "zh": "发烧",
   "pinyin": "fāshāo",
   "t": {
    "en": "to have a fever",
    "ko": "열이 나다",
    "es": "tener fiebre",
    "ja": "熱を出す"
   },
   "ex": {
    "zh": "有点发烧",
    "pinyin": "Yǒudiǎn fāshāo",
    "t": {
     "en": "slight fever",
     "ko": "좀 열이 난다",
     "es": "Tengo un poco de fiebre",
     "ja": "少し熱がある"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-07",
   "cat": "health",
   "zh": "咳嗽",
   "pinyin": "késou",
   "t": {
    "en": "to cough",
    "ko": "기침하다",
    "es": "toser",
    "ja": "咳をする"
   },
   "ex": {
    "zh": "一直咳嗽",
    "pinyin": "Yìzhí késou",
    "t": {
     "en": "keep coughing",
     "ko": "계속 기침하다",
     "es": "Toser sin parar",
     "ja": "ずっと咳が出る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-08",
   "cat": "health",
   "zh": "头疼",
   "pinyin": "tóuténg",
   "t": {
    "en": "headache",
    "ko": "두통",
    "es": "dolor de cabeza",
    "ja": "頭痛"
   },
   "ex": {
    "zh": "头疼得厉害",
    "pinyin": "Tóuténg de lìhai",
    "t": {
     "en": "bad headache",
     "ko": "머리가 심하게 아프다",
     "es": "Me duele mucho la cabeza",
     "ja": "頭がひどく痛い"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-09",
   "cat": "health",
   "zh": "肚子疼",
   "pinyin": "dùziténg",
   "t": {
    "en": "stomachache",
    "ko": "배가 아프다",
    "es": "dolor de estómago",
    "ja": "お腹が痛い"
   },
   "ex": {
    "zh": "肚子疼了两天",
    "pinyin": "Dùziténg le liǎng tiān",
    "t": {
     "en": "stomachache for two days",
     "ko": "이틀째 배가 아프다",
     "es": "Dolor de estómago desde hace dos días",
     "ja": "二日間お腹が痛い"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-10",
   "cat": "health",
   "zh": "过敏",
   "pinyin": "guòmǐn",
   "t": {
    "en": "allergy",
    "ko": "알레르기",
    "es": "alergia",
    "ja": "アレルギー"
   },
   "ex": {
    "zh": "海鲜过敏",
    "pinyin": "Hǎixiān guòmǐn",
    "t": {
     "en": "allergic to seafood",
     "ko": "해산물 알레르기",
     "es": "alergia al marisco",
     "ja": "魚介アレルギー"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-11",
   "cat": "health",
   "zh": "受伤",
   "pinyin": "shòushāng",
   "t": {
    "en": "to be injured",
    "ko": "다치다",
    "es": "lesionarse",
    "ja": "けがをする"
   },
   "ex": {
    "zh": "不小心受伤了",
    "pinyin": "Bù xiǎoxīn shòushāng le",
    "t": {
     "en": "got hurt by accident",
     "ko": "실수로 다쳤다",
     "es": "Se lesionó por descuido",
     "ja": "うっかりけがをした"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-12",
   "cat": "health",
   "zh": "急救",
   "pinyin": "jíjiù",
   "t": {
    "en": "first aid",
    "ko": "응급처치",
    "es": "primeros auxilios",
    "ja": "応急処置"
   },
   "ex": {
    "zh": "需要急救",
    "pinyin": "Xūyào jíjiù",
    "t": {
     "en": "need first aid",
     "ko": "응급처치가 필요하다",
     "es": "Necesita primeros auxilios",
     "ja": "応急処置が必要"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-13",
   "cat": "health",
   "zh": "救护车",
   "pinyin": "jiùhùchē",
   "t": {
    "en": "ambulance",
    "ko": "구급차",
    "es": "ambulancia",
    "ja": "救急車"
   },
   "ex": {
    "zh": "叫救护车",
    "pinyin": "Jiào jiùhùchē",
    "t": {
     "en": "call an ambulance",
     "ko": "구급차를 부르다",
     "es": "Llamar a una ambulancia",
     "ja": "救急車を呼ぶ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-14",
   "cat": "health",
   "zh": "警察",
   "pinyin": "jǐngchá",
   "t": {
    "en": "police",
    "ko": "경찰",
    "es": "policía",
    "ja": "警察"
   },
   "ex": {
    "zh": "找警察",
    "pinyin": "Zhǎo jǐngchá",
    "t": {
     "en": "find a police officer",
     "ko": "경찰을 찾다",
     "es": "Buscar a la policía",
     "ja": "警察を探す"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-15",
   "cat": "health",
   "zh": "火警",
   "pinyin": "huǒjǐng",
   "t": {
    "en": "fire alarm; fire emergency",
    "ko": "화재 경보",
    "es": "alarma de incendio",
    "ja": "火災報知器"
   },
   "ex": {
    "zh": "打火警电话",
    "pinyin": "Dǎ huǒjǐng diànhuà",
    "t": {
     "en": "call the fire department",
     "ko": "화재 신고 전화하다",
     "es": "Llamar a bomberos",
     "ja": "消防に電話する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-16",
   "cat": "health",
   "zh": "危险",
   "pinyin": "wēixiǎn",
   "t": {
    "en": "dangerous",
    "ko": "위험하다",
    "es": "peligroso",
    "ja": "危険"
   },
   "ex": {
    "zh": "太危险了",
    "pinyin": "Tài wēixiǎn le",
    "t": {
     "en": "too dangerous",
     "ko": "너무 위험하다",
     "es": "Demasiado peligroso",
     "ja": "危なすぎる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-17",
   "cat": "health",
   "zh": "安全",
   "pinyin": "ānquán",
   "t": {
    "en": "safe",
    "ko": "안전하다",
    "es": "seguro",
    "ja": "安全"
   },
   "ex": {
    "zh": "注意安全",
    "pinyin": "Zhùyì ānquán",
    "t": {
     "en": "stay safe",
     "ko": "안전에 유의하세요",
     "es": "Cuídate",
     "ja": "安全に気をつけて"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-18",
   "cat": "health",
   "zh": "小心",
   "pinyin": "xiǎoxīn",
   "t": {
    "en": "to be careful",
    "ko": "조심하다",
    "es": "tener cuidado",
    "ja": "気をつけて"
   },
   "ex": {
    "zh": "小心台阶",
    "pinyin": "Xiǎoxīn táijiē",
    "t": {
     "en": "mind the step",
     "ko": "계단 조심하세요",
     "es": "Cuidado con el escalón",
     "ja": "段差に気をつけて"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-19",
   "cat": "health",
   "zh": "救命",
   "pinyin": "jiùmìng",
   "t": {
    "en": "help!",
    "ko": "살려 주세요",
    "es": "¡socorro!",
    "ja": "助けて"
   },
   "ex": {
    "zh": "救命啊！",
    "pinyin": "Jiùmìng a!",
    "t": {
     "en": "Help!",
     "ko": "살려 주세요!",
     "es": "¡Socorro!",
     "ja": "助けて！"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-20",
   "cat": "health",
   "zh": "丢",
   "pinyin": "diū",
   "t": {
    "en": "to lose",
    "ko": "잃어버리다",
    "es": "perder",
    "ja": "なくす"
   },
   "ex": {
    "zh": "丢钱包了",
    "pinyin": "Diū qiánbāo le",
    "t": {
     "en": "lost my wallet",
     "ko": "지갑을 잃어버렸다",
     "es": "Perdí la cartera",
     "ja": "財布をなくした"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-21",
   "cat": "health",
   "zh": "偷",
   "pinyin": "tōu",
   "t": {
    "en": "to steal",
    "ko": "훔치다",
    "es": "robar",
    "ja": "盗む"
   },
   "ex": {
    "zh": "手机被偷了",
    "pinyin": "Shǒujī bèi tōu le",
    "t": {
     "en": "phone was stolen",
     "ko": "휴대폰을 도둑맞았다",
     "es": "Me robaron el móvil",
     "ja": "スマホを盗まれた"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-22",
   "cat": "health",
   "zh": "骗子",
   "pinyin": "piànzi",
   "t": {
    "en": "scammer",
    "ko": "사기꾼",
    "es": "estafador",
    "ja": "詐欺師"
   },
   "ex": {
    "zh": "小心骗子",
    "pinyin": "Xiǎoxīn piànzi",
    "t": {
     "en": "watch out for scammers",
     "ko": "사기꾼을 조심하세요",
     "es": "Cuidado con los estafadores",
     "ja": "詐欺師に気をつけて"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-23",
   "cat": "health",
   "zh": "报警",
   "pinyin": "bàojǐng",
   "t": {
    "en": "to report to the police",
    "ko": "신고하다",
    "es": "denunciar",
    "ja": "通報する"
   },
   "ex": {
    "zh": "我要报警",
    "pinyin": "Wǒ yào bàojǐng",
    "t": {
     "en": "I want to report to the police",
     "ko": "신고할게요",
     "es": "Quiero denunciar",
     "ja": "通報します"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-24",
   "cat": "health",
   "zh": "护照",
   "pinyin": "hùzhào",
   "t": {
    "en": "passport",
    "ko": "여권",
    "es": "pasaporte",
    "ja": "パスポート"
   },
   "ex": {
    "zh": "护照丢了",
    "pinyin": "Hùzhào diū le",
    "t": {
     "en": "lost my passport",
     "ko": "여권을 잃어버렸다",
     "es": "Perdí el pasaporte",
     "ja": "パスポートをなくした"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-25",
   "cat": "health",
   "zh": "签证",
   "pinyin": "qiānzhèng",
   "t": {
    "en": "visa",
    "ko": "비자",
    "es": "visado",
    "ja": "ビザ"
   },
   "ex": {
    "zh": "办签证",
    "pinyin": "Bàn qiānzhèng",
    "t": {
     "en": "apply for a visa",
     "ko": "비자를 만들다",
     "es": "Tramitar un visado",
     "ja": "ビザを取る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-26",
   "cat": "health",
   "zh": "保险",
   "pinyin": "bǎoxiǎn",
   "t": {
    "en": "insurance",
    "ko": "보험",
    "es": "seguro",
    "ja": "保険"
   },
   "ex": {
    "zh": "买旅游保险",
    "pinyin": "Mǎi lǚyóu bǎoxiǎn",
    "t": {
     "en": "buy travel insurance",
     "ko": "여행 보험에 들다",
     "es": "Comprar seguro de viaje",
     "ja": "旅行保険に入る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-27",
   "cat": "health",
   "zh": "口罩",
   "pinyin": "kǒuzhào",
   "t": {
    "en": "face mask",
    "ko": "마스크",
    "es": "mascarilla",
    "ja": "マスク"
   },
   "ex": {
    "zh": "戴口罩",
    "pinyin": "Dài kǒuzhào",
    "t": {
     "en": "wear a mask",
     "ko": "마스크를 쓰다",
     "es": "Llevar mascarilla",
     "ja": "マスクをする"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-28",
   "cat": "health",
   "zh": "温度计",
   "pinyin": "wēndùjì",
   "t": {
    "en": "thermometer",
    "ko": "체온계",
    "es": "termómetro",
    "ja": "体温計"
   },
   "ex": {
    "zh": "用温度计",
    "pinyin": "Yòng wēndùjì",
    "t": {
     "en": "use a thermometer",
     "ko": "체온계를 쓰다",
     "es": "Usar el termómetro",
     "ja": "体温計を使う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-29",
   "cat": "health",
   "zh": "体温",
   "pinyin": "tǐwēn",
   "t": {
    "en": "body temperature",
    "ko": "체온",
    "es": "temperatura corporal",
    "ja": "体温"
   },
   "ex": {
    "zh": "量体温",
    "pinyin": "Liáng tǐwēn",
    "t": {
     "en": "take the temperature",
     "ko": "체온을 재다",
     "es": "Medir la temperatura",
     "ja": "体温を測る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-30",
   "cat": "health",
   "zh": "血压",
   "pinyin": "xuèyā",
   "t": {
    "en": "blood pressure",
    "ko": "혈압",
    "es": "presión arterial",
    "ja": "血圧"
   },
   "ex": {
    "zh": "量血压",
    "pinyin": "Liáng xuèyā",
    "t": {
     "en": "check blood pressure",
     "ko": "혈압을 재다",
     "es": "Medir la presión",
     "ja": "血圧を測る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-31",
   "cat": "health",
   "zh": "打针",
   "pinyin": "dǎzhēn",
   "t": {
    "en": "to get an injection",
    "ko": "주사 맞다",
    "es": "poner una inyección",
    "ja": "注射する"
   },
   "ex": {
    "zh": "要打针吗？",
    "pinyin": "Yào dǎzhēn ma?",
    "t": {
     "en": "Need a shot?",
     "ko": "주사 맞아야 해요?",
     "es": "¿Hay que poner una inyección?",
     "ja": "注射は必要ですか？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-32",
   "cat": "health",
   "zh": "挂号",
   "pinyin": "guàhào",
   "t": {
    "en": "to register (at a hospital)",
    "ko": "접수하다",
    "es": "registrarse",
    "ja": "受付する"
   },
   "ex": {
    "zh": "先挂号",
    "pinyin": "Xiān guàhào",
    "t": {
     "en": "register first",
     "ko": "먼저 접수하세요",
     "es": "Regístrese primero",
     "ja": "まず受付する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-33",
   "cat": "health",
   "zh": "处方",
   "pinyin": "chǔfāng",
   "t": {
    "en": "prescription",
    "ko": "처방전",
    "es": "receta",
    "ja": "処方箋"
   },
   "ex": {
    "zh": "拿处方",
    "pinyin": "Ná chǔfāng",
    "t": {
     "en": "take the prescription",
     "ko": "처방전을 받다",
     "es": "Coger la receta",
     "ja": "処方箋を受け取る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-34",
   "cat": "health",
   "zh": "抗生素",
   "pinyin": "kàngshēngsù",
   "t": {
    "en": "antibiotic",
    "ko": "항생제",
    "es": "antibiótico",
    "ja": "抗生物質"
   },
   "ex": {
    "zh": "吃抗生素",
    "pinyin": "Chī kàngshēngsù",
    "t": {
     "en": "take antibiotics",
     "ko": "항생제를 먹다",
     "es": "Tomar antibióticos",
     "ja": "抗生物質を飲む"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-35",
   "cat": "health",
   "zh": "止痛药",
   "pinyin": "zhǐtòngyào",
   "t": {
    "en": "painkiller",
    "ko": "진통제",
    "es": "analgésico",
    "ja": "鎮痛剤"
   },
   "ex": {
    "zh": "买止痛药",
    "pinyin": "Mǎi zhǐtòngyào",
    "t": {
     "en": "buy a painkiller",
     "ko": "진통제를 사다",
     "es": "Comprar un analgésico",
     "ja": "鎮痛剤を買う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-36",
   "cat": "health",
   "zh": "维生素",
   "pinyin": "wéishēngsù",
   "t": {
    "en": "vitamin",
    "ko": "비타민",
    "es": "vitamina",
    "ja": "ビタミン"
   },
   "ex": {
    "zh": "补充维生素",
    "pinyin": "Bǔchōng wéishēngsù",
    "t": {
     "en": "take vitamins",
     "ko": "비타민을 보충하다",
     "es": "Tomar vitaminas",
     "ja": "ビタミンを補う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-37",
   "cat": "health",
   "zh": "创可贴",
   "pinyin": "chuāngkětiē",
   "t": {
    "en": "bandage",
    "ko": "반창고",
    "es": "tirita",
    "ja": "絆創膏"
   },
   "ex": {
    "zh": "贴创可贴",
    "pinyin": "Tiē chuāngkětiē",
    "t": {
     "en": "put on a bandage",
     "ko": "반창고를 붙이다",
     "es": "Poner una tirita",
     "ja": "絆創膏を貼る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-38",
   "cat": "health",
   "zh": "消毒",
   "pinyin": "xiāodú",
   "t": {
    "en": "to disinfect",
    "ko": "소독하다",
    "es": "desinfectar",
    "ja": "消毒する"
   },
   "ex": {
    "zh": "用酒精消毒",
    "pinyin": "Yòng jiǔjīng xiāodú",
    "t": {
     "en": "disinfect with alcohol",
     "ko": "알코올로 소독하다",
     "es": "Desinfectar con alcohol",
     "ja": "アルコールで消毒する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-39",
   "cat": "health",
   "zh": "症状",
   "pinyin": "zhèngzhuàng",
   "t": {
    "en": "symptom",
    "ko": "증상",
    "es": "síntoma",
    "ja": "症状"
   },
   "ex": {
    "zh": "有什么症状？",
    "pinyin": "Yǒu shénme zhèngzhuàng?",
    "t": {
     "en": "What symptoms do you have?",
     "ko": "증상이 뭐예요?",
     "es": "¿Qué síntomas tiene?",
     "ja": "どんな症状ですか？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-40",
   "cat": "health",
   "zh": "恶心",
   "pinyin": "ěxīn",
   "t": {
    "en": "nauseous",
    "ko": "메스꺼운",
    "es": "nauseoso",
    "ja": "吐き気"
   },
   "ex": {
    "zh": "有点恶心",
    "pinyin": "Yǒudiǎn ěxīn",
    "t": {
     "en": "a bit nauseous",
     "ko": "좀 토할 것 같다",
     "es": "Un poco nauseoso",
     "ja": "少し吐き気がする"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-41",
   "cat": "health",
   "zh": "拉肚子",
   "pinyin": "lādùzi",
   "t": {
    "en": "to have diarrhea",
    "ko": "설사하다",
    "es": "tener diarrea",
    "ja": "下痢"
   },
   "ex": {
    "zh": "昨天拉肚子",
    "pinyin": "Zuótiān lādùzi",
    "t": {
     "en": "had diarrhea yesterday",
     "ko": "어제 설사했다",
     "es": "Ayer tuvo diarrea",
     "ja": "昨日お腹を下した"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-42",
   "cat": "health",
   "zh": "晕车",
   "pinyin": "yūnchē",
   "t": {
    "en": "to get motion sickness",
    "ko": "멀미하다",
    "es": "marearse en el vehículo",
    "ja": "車酔い"
   },
   "ex": {
    "zh": "我晕车",
    "pinyin": "Wǒ yūnchē",
    "t": {
     "en": "I get carsick",
     "ko": "나 멀미해요",
     "es": "Me mareo en el coche",
     "ja": "車に酔う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-43",
   "cat": "health",
   "zh": "中暑",
   "pinyin": "zhòngshǔ",
   "t": {
    "en": "heatstroke",
    "ko": "더위 먹다",
    "es": "insolación",
    "ja": "熱中症"
   },
   "ex": {
    "zh": "小心中暑",
    "pinyin": "Xiǎoxīn zhòngshǔ",
    "t": {
     "en": "watch out for heatstroke",
     "ko": "더위 먹지 마세요",
     "es": "Cuidado con la insolación",
     "ja": "熱中症に気をつけて"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-44",
   "cat": "health",
   "zh": "迷路",
   "pinyin": "mílù",
   "t": {
    "en": "to get lost",
    "ko": "길을 잃다",
    "es": "perderse",
    "ja": "道に迷う"
   },
   "ex": {
    "zh": "我迷路了",
    "pinyin": "Wǒ mílù le",
    "t": {
     "en": "I'm lost",
     "ko": "길을 잃었어요",
     "es": "Me he perdido",
     "ja": "道に迷った"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-45",
   "cat": "health",
   "zh": "翻译",
   "pinyin": "fānyì",
   "t": {
    "en": "interpreter; to translate",
    "ko": "통역하다",
    "es": "traductor; traducir",
    "ja": "通訳"
   },
   "ex": {
    "zh": "请个翻译",
    "pinyin": "Qǐng ge fānyì",
    "t": {
     "en": "hire an interpreter",
     "ko": "통역사를 부르다",
     "es": "Contratar un intérprete",
     "ja": "通訳を頼む"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-46",
   "cat": "health",
   "zh": "语言",
   "pinyin": "yǔyán",
   "t": {
    "en": "language",
    "ko": "언어",
    "es": "idioma",
    "ja": "言語"
   },
   "ex": {
    "zh": "会说几种语言？",
    "pinyin": "Huì shuō jǐ zhǒng yǔyán?",
    "t": {
     "en": "How many languages do you speak?",
     "ko": "몇 개 언어를 해요?",
     "es": "¿Cuántos idiomas habla?",
     "ja": "何語話せますか？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-47",
   "cat": "health",
   "zh": "求助",
   "pinyin": "qiúzhù",
   "t": {
    "en": "to ask for help",
    "ko": "도움을 요청하다",
    "es": "pedir ayuda",
    "ja": "助けを求める"
   },
   "ex": {
    "zh": "想求助",
    "pinyin": "Xiǎng qiúzhù",
    "t": {
     "en": "want to ask for help",
     "ko": "도움을 요청하고 싶다",
     "es": "Quiero pedir ayuda",
     "ja": "助けを求めたい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-48",
   "cat": "health",
   "zh": "紧急",
   "pinyin": "jǐnjí",
   "t": {
    "en": "emergency; urgent",
    "ko": "긴급",
    "es": "emergencia",
    "ja": "緊急"
   },
   "ex": {
    "zh": "紧急情况",
    "pinyin": "Jǐnjí qíngkuàng",
    "t": {
     "en": "emergency situation",
     "ko": "긴급 상황",
     "es": "situación de emergencia",
     "ja": "緊急事態"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-49",
   "cat": "health",
   "zh": "诊所",
   "pinyin": "zhěnsuǒ",
   "t": {
    "en": "clinic",
    "ko": "진료소",
    "es": "clínica",
    "ja": "診療所"
   },
   "ex": {
    "zh": "去诊所",
    "pinyin": "Qù zhěnsuǒ",
    "t": {
     "en": "go to the clinic",
     "ko": "진료소에 가다",
     "es": "Ir a la clínica",
     "ja": "診療所に行く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-50",
   "cat": "health",
   "zh": "消毒液",
   "pinyin": "xiāodúyè",
   "t": {
    "en": "hand sanitizer; disinfectant",
    "ko": "소독액",
    "es": "desinfectante",
    "ja": "消毒液"
   },
   "ex": {
    "zh": "用消毒液",
    "pinyin": "Yòng xiāodúyè",
    "t": {
     "en": "use sanitizer",
     "ko": "소독액을 쓰다",
     "es": "Usar desinfectante",
     "ja": "消毒液を使う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-01",
   "cat": "people",
   "zh": "人",
   "pinyin": "rén",
   "t": {
    "en": "person; people",
    "ko": "사람",
    "es": "persona",
    "ja": "人"
   },
   "ex": {
    "zh": "很多人",
    "pinyin": "Hěn duō rén",
    "t": {
     "en": "many people",
     "ko": "사람이 많다",
     "es": "Mucha gente",
     "ja": "人が多い"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-people-02",
   "cat": "people",
   "zh": "我",
   "pinyin": "wǒ",
   "t": {
    "en": "I; me",
    "ko": "나",
    "es": "yo",
    "ja": "私"
   },
   "ex": {
    "zh": "我是学生",
    "pinyin": "Wǒ shì xuésheng",
    "t": {
     "en": "I'm a student",
     "ko": "저는 학생이에요",
     "es": "Soy estudiante",
     "ja": "私は学生です"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-people-03",
   "cat": "people",
   "zh": "你",
   "pinyin": "nǐ",
   "t": {
    "en": "you",
    "ko": "너",
    "es": "tú",
    "ja": "あなた"
   },
   "ex": {
    "zh": "你好吗？",
    "pinyin": "Nǐ hǎo ma?",
    "t": {
     "en": "How are you?",
     "ko": "잘 지내요?",
     "es": "¿Cómo estás?",
     "ja": "元気ですか？"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-people-04",
   "cat": "people",
   "zh": "您",
   "pinyin": "nín",
   "t": {
    "en": "you (polite)",
    "ko": "당신(존칭)",
    "es": "usted",
    "ja": "あなた（敬称）"
   },
   "ex": {
    "zh": "您好",
    "pinyin": "Nín hǎo",
    "t": {
     "en": "hello (polite)",
     "ko": "안녕하세요",
     "es": "Hola (formal)",
     "ja": "こんにちは"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-people-05",
   "cat": "people",
   "zh": "他",
   "pinyin": "tā",
   "t": {
    "en": "he; him",
    "ko": "그",
    "es": "él",
    "ja": "彼"
   },
   "ex": {
    "zh": "他是老师",
    "pinyin": "Tā shì lǎoshī",
    "t": {
     "en": "he is a teacher",
     "ko": "그는 선생님이에요",
     "es": "Él es profesor",
     "ja": "彼は先生です"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-people-06",
   "cat": "people",
   "zh": "她",
   "pinyin": "tā",
   "t": {
    "en": "she; her",
    "ko": "그녀",
    "es": "ella",
    "ja": "彼女"
   },
   "ex": {
    "zh": "她是我朋友",
    "pinyin": "Tā shì wǒ péngyou",
    "t": {
     "en": "she is my friend",
     "ko": "그녀는 제 친구예요",
     "es": "Ella es mi amiga",
     "ja": "彼女は私の友達です"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-07",
   "cat": "people",
   "zh": "我们",
   "pinyin": "wǒmen",
   "t": {
    "en": "we; us",
    "ko": "우리",
    "es": "nosotros",
    "ja": "私たち"
   },
   "ex": {
    "zh": "我们走吧",
    "pinyin": "Wǒmen zǒu ba",
    "t": {
     "en": "let's go",
     "ko": "우리 가요",
     "es": "Vámonos",
     "ja": "行きましょう"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-08",
   "cat": "people",
   "zh": "你们",
   "pinyin": "nǐmen",
   "t": {
    "en": "you (plural)",
    "ko": "너희",
    "es": "vosotros",
    "ja": "あなたたち"
   },
   "ex": {
    "zh": "你们好",
    "pinyin": "Nǐmen hǎo",
    "t": {
     "en": "hello everyone",
     "ko": "안녕하세요 여러분",
     "es": "Hola a todos",
     "ja": "こんにちは"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-09",
   "cat": "people",
   "zh": "他们",
   "pinyin": "tāmen",
   "t": {
    "en": "they",
    "ko": "그들",
    "es": "ellos",
    "ja": "彼ら"
   },
   "ex": {
    "zh": "他们来了",
    "pinyin": "Tāmen lái le",
    "t": {
     "en": "they've come",
     "ko": "그들이 왔다",
     "es": "Ellos vinieron",
     "ja": "彼らが来た"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-10",
   "cat": "people",
   "zh": "朋友",
   "pinyin": "péngyou",
   "t": {
    "en": "friend",
    "ko": "친구",
    "es": "amigo",
    "ja": "友達"
   },
   "ex": {
    "zh": "好朋友",
    "pinyin": "Hǎo péngyou",
    "t": {
     "en": "good friend",
     "ko": "좋은 친구",
     "es": "buen amigo",
     "ja": "良い友達"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-11",
   "cat": "people",
   "zh": "家人",
   "pinyin": "jiārén",
   "t": {
    "en": "family members",
    "ko": "가족",
    "es": "familia",
    "ja": "家族"
   },
   "ex": {
    "zh": "和家人吃饭",
    "pinyin": "Hé jiārén chīfàn",
    "t": {
     "en": "eat with family",
     "ko": "가족과 밥을 먹다",
     "es": "Comer con la familia",
     "ja": "家族とご飯を食べる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-12",
   "cat": "people",
   "zh": "爸爸",
   "pinyin": "bàba",
   "t": {
    "en": "dad",
    "ko": "아빠",
    "es": "papá",
    "ja": "お父さん"
   },
   "ex": {
    "zh": "我爸爸",
    "pinyin": "Wǒ bàba",
    "t": {
     "en": "my dad",
     "ko": "우리 아빠",
     "es": "mi papá",
     "ja": "私の父"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-13",
   "cat": "people",
   "zh": "妈妈",
   "pinyin": "māma",
   "t": {
    "en": "mom",
    "ko": "엄마",
    "es": "mamá",
    "ja": "お母さん"
   },
   "ex": {
    "zh": "我妈妈",
    "pinyin": "Wǒ māma",
    "t": {
     "en": "my mom",
     "ko": "우리 엄마",
     "es": "mi mamá",
     "ja": "私の母"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-14",
   "cat": "people",
   "zh": "哥哥",
   "pinyin": "gēge",
   "t": {
    "en": "older brother",
    "ko": "형; 오빠",
    "es": "hermano mayor",
    "ja": "お兄さん"
   },
   "ex": {
    "zh": "我哥哥",
    "pinyin": "Wǒ gēge",
    "t": {
     "en": "my older brother",
     "ko": "우리 형",
     "es": "mi hermano mayor",
     "ja": "私の兄"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-15",
   "cat": "people",
   "zh": "姐姐",
   "pinyin": "jiějie",
   "t": {
    "en": "older sister",
    "ko": "누나; 언니",
    "es": "hermana mayor",
    "ja": "お姉さん"
   },
   "ex": {
    "zh": "我姐姐",
    "pinyin": "Wǒ jiějie",
    "t": {
     "en": "my older sister",
     "ko": "우리 언니",
     "es": "mi hermana mayor",
     "ja": "私の姉"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-16",
   "cat": "people",
   "zh": "弟弟",
   "pinyin": "dìdi",
   "t": {
    "en": "younger brother",
    "ko": "남동생",
    "es": "hermano menor",
    "ja": "弟"
   },
   "ex": {
    "zh": "我弟弟",
    "pinyin": "Wǒ dìdi",
    "t": {
     "en": "my younger brother",
     "ko": "제 남동생",
     "es": "mi hermano menor",
     "ja": "私の弟"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-17",
   "cat": "people",
   "zh": "妹妹",
   "pinyin": "mèimei",
   "t": {
    "en": "younger sister",
    "ko": "여동생",
    "es": "hermana menor",
    "ja": "妹"
   },
   "ex": {
    "zh": "我妹妹",
    "pinyin": "Wǒ mèimei",
    "t": {
     "en": "my younger sister",
     "ko": "제 여동생",
     "es": "mi hermana menor",
     "ja": "私の妹"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-18",
   "cat": "people",
   "zh": "儿子",
   "pinyin": "érzi",
   "t": {
    "en": "son",
    "ko": "아들",
    "es": "hijo",
    "ja": "息子"
   },
   "ex": {
    "zh": "我儿子",
    "pinyin": "Wǒ érzi",
    "t": {
     "en": "my son",
     "ko": "제 아들",
     "es": "mi hijo",
     "ja": "私の息子"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-19",
   "cat": "people",
   "zh": "女儿",
   "pinyin": "nǚ'ér",
   "t": {
    "en": "daughter",
    "ko": "딸",
    "es": "hija",
    "ja": "娘"
   },
   "ex": {
    "zh": "我女儿",
    "pinyin": "Wǒ nǚ'ér",
    "t": {
     "en": "my daughter",
     "ko": "제 딸",
     "es": "mi hija",
     "ja": "私の娘"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-20",
   "cat": "people",
   "zh": "爷爷",
   "pinyin": "yéye",
   "t": {
    "en": "grandpa",
    "ko": "할아버지",
    "es": "abuelo",
    "ja": "おじいさん"
   },
   "ex": {
    "zh": "我爷爷",
    "pinyin": "Wǒ yéye",
    "t": {
     "en": "my grandpa",
     "ko": "우리 할아버지",
     "es": "mi abuelo",
     "ja": "私のおじいさん"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-21",
   "cat": "people",
   "zh": "奶奶",
   "pinyin": "nǎinai",
   "t": {
    "en": "grandma",
    "ko": "할머니",
    "es": "abuela",
    "ja": "おばあさん"
   },
   "ex": {
    "zh": "我奶奶",
    "pinyin": "Wǒ nǎinai",
    "t": {
     "en": "my grandma",
     "ko": "우리 할머니",
     "es": "mi abuela",
     "ja": "私のおばあさん"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-22",
   "cat": "people",
   "zh": "老师",
   "pinyin": "lǎoshī",
   "t": {
    "en": "teacher",
    "ko": "선생님",
    "es": "profesor",
    "ja": "先生"
   },
   "ex": {
    "zh": "中文老师",
    "pinyin": "Zhōngwén lǎoshī",
    "t": {
     "en": "Chinese teacher",
     "ko": "중국어 선생님",
     "es": "profesor de chino",
     "ja": "中国語の先生"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-23",
   "cat": "people",
   "zh": "学生",
   "pinyin": "xuésheng",
   "t": {
    "en": "student",
    "ko": "학생",
    "es": "estudiante",
    "ja": "学生"
   },
   "ex": {
    "zh": "大学生",
    "pinyin": "Dàxuéshēng",
    "t": {
     "en": "university student",
     "ko": "대학생",
     "es": "estudiante universitario",
     "ja": "大学生"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-24",
   "cat": "people",
   "zh": "同学",
   "pinyin": "tóngxué",
   "t": {
    "en": "classmate",
    "ko": "반 친구",
    "es": "compañero de clase",
    "ja": "同級生"
   },
   "ex": {
    "zh": "我的同学",
    "pinyin": "Wǒ de tóngxué",
    "t": {
     "en": "my classmate",
     "ko": "내 반 친구",
     "es": "mi compañero de clase",
     "ja": "私の同級生"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-25",
   "cat": "people",
   "zh": "同事",
   "pinyin": "tóngshì",
   "t": {
    "en": "colleague",
    "ko": "동료",
    "es": "colega",
    "ja": "同僚"
   },
   "ex": {
    "zh": "新同事",
    "pinyin": "Xīn tóngshì",
    "t": {
     "en": "new colleague",
     "ko": "새 동료",
     "es": "nuevo colega",
     "ja": "新しい同僚"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-26",
   "cat": "people",
   "zh": "老板",
   "pinyin": "lǎobǎn",
   "t": {
    "en": "boss",
    "ko": "사장; 상사",
    "es": "jefe",
    "ja": "上司"
   },
   "ex": {
    "zh": "我老板",
    "pinyin": "Wǒ lǎobǎn",
    "t": {
     "en": "my boss",
     "ko": "우리 사장",
     "es": "mi jefe",
     "ja": "私の上司"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-27",
   "cat": "people",
   "zh": "客人",
   "pinyin": "kèrén",
   "t": {
    "en": "guest; customer",
    "ko": "손님",
    "es": "huésped; cliente",
    "ja": "お客さん"
   },
   "ex": {
    "zh": "客人来了",
    "pinyin": "Kèrén lái le",
    "t": {
     "en": "the guests have arrived",
     "ko": "손님이 오셨다",
     "es": "Llegaron los invitados",
     "ja": "お客さんが来た"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-28",
   "cat": "people",
   "zh": "男朋友",
   "pinyin": "nánpéngyou",
   "t": {
    "en": "boyfriend",
    "ko": "남자 친구",
    "es": "novio",
    "ja": "彼氏"
   },
   "ex": {
    "zh": "她有男朋友",
    "pinyin": "Tā yǒu nánpéngyou",
    "t": {
     "en": "she has a boyfriend",
     "ko": "그녀에게 남자 친구가 있다",
     "es": "Ella tiene novio",
     "ja": "彼氏がいる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-29",
   "cat": "people",
   "zh": "女朋友",
   "pinyin": "nǚpéngyou",
   "t": {
    "en": "girlfriend",
    "ko": "여자 친구",
    "es": "novia",
    "ja": "彼女"
   },
   "ex": {
    "zh": "他有女朋友",
    "pinyin": "Tā yǒu nǚpéngyou",
    "t": {
     "en": "he has a girlfriend",
     "ko": "그에게 여자 친구가 있다",
     "es": "Él tiene novia",
     "ja": "彼女がいる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-30",
   "cat": "people",
   "zh": "孩子",
   "pinyin": "háizi",
   "t": {
    "en": "child",
    "ko": "아이",
    "es": "niño",
    "ja": "子ども"
   },
   "ex": {
    "zh": "小孩子",
    "pinyin": "Xiǎo háizi",
    "t": {
     "en": "little kid",
     "ko": "어린이",
     "es": "niño pequeño",
     "ja": "小さな子ども"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-31",
   "cat": "people",
   "zh": "大人",
   "pinyin": "dàrén",
   "t": {
    "en": "adult",
    "ko": "어른",
    "es": "adulto",
    "ja": "大人"
   },
   "ex": {
    "zh": "两个大人",
    "pinyin": "Liǎng ge dàrén",
    "t": {
     "en": "two adults",
     "ko": "어른 두 명",
     "es": "dos adultos",
     "ja": "大人二人"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-32",
   "cat": "people",
   "zh": "名字",
   "pinyin": "míngzi",
   "t": {
    "en": "name",
    "ko": "이름",
    "es": "nombre",
    "ja": "名前"
   },
   "ex": {
    "zh": "你叫什么名字？",
    "pinyin": "Nǐ jiào shénme míngzi?",
    "t": {
     "en": "What's your name?",
     "ko": "이름이 뭐예요?",
     "es": "¿Cómo te llamas?",
     "ja": "お名前は？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-33",
   "cat": "people",
   "zh": "姓",
   "pinyin": "xìng",
   "t": {
    "en": "surname",
    "ko": "성(姓)",
    "es": "apellido",
    "ja": "姓"
   },
   "ex": {
    "zh": "您贵姓？",
    "pinyin": "Nín guì xìng?",
    "t": {
     "en": "What's your surname?",
     "ko": "성함이 어떻게 되세요?",
     "es": "¿Su apellido?",
     "ja": "お名前は？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-34",
   "cat": "people",
   "zh": "年龄",
   "pinyin": "niánlíng",
   "t": {
    "en": "age",
    "ko": "나이",
    "es": "edad",
    "ja": "年齢"
   },
   "ex": {
    "zh": "年龄多大？",
    "pinyin": "Niánlíng duō dà?",
    "t": {
     "en": "How old?",
     "ko": "나이가 어떻게 되세요?",
     "es": "¿Qué edad tiene?",
     "ja": "おいくつですか？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-35",
   "cat": "people",
   "zh": "岁",
   "pinyin": "suì",
   "t": {
    "en": "years old",
    "ko": "살",
    "es": "años",
    "ja": "歳"
   },
   "ex": {
    "zh": "我二十五岁",
    "pinyin": "Wǒ èrshíwǔ suì",
    "t": {
     "en": "I'm 25",
     "ko": "스물다섯 살이에요",
     "es": "Tengo 25 años",
     "ja": "25歳です"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-36",
   "cat": "people",
   "zh": "先生",
   "pinyin": "xiānsheng",
   "t": {
    "en": "Mr.; sir",
    "ko": "씨(남성)",
    "es": "señor",
    "ja": "さん（男性）"
   },
   "ex": {
    "zh": "王先生",
    "pinyin": "Wáng xiānsheng",
    "t": {
     "en": "Mr. Wang",
     "ko": "왕 선생님",
     "es": "el señor Wang",
     "ja": "王さん"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-37",
   "cat": "people",
   "zh": "女士",
   "pinyin": "nǚshì",
   "t": {
    "en": "Ms.; madam",
    "ko": "여사님",
    "es": "señora",
    "ja": "女性（敬称）"
   },
   "ex": {
    "zh": "李女士",
    "pinyin": "Lǐ nǚshì",
    "t": {
     "en": "Ms. Li",
     "ko": "리 여사님",
     "es": "la señora Li",
     "ja": "李さん（女性）"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-38",
   "cat": "people",
   "zh": "小姐",
   "pinyin": "xiǎojiě",
   "t": {
    "en": "miss; young lady",
    "ko": "아가씨",
    "es": "señorita",
    "ja": "お嬢さん"
   },
   "ex": {
    "zh": "这位小姐",
    "pinyin": "Zhè wèi xiǎojiě",
    "t": {
     "en": "this young lady",
     "ko": "이 아가씨",
     "es": "esta señorita",
     "ja": "こちらのお嬢さん"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-39",
   "cat": "people",
   "zh": "师傅",
   "pinyin": "shīfu",
   "t": {
    "en": "master; driver (respectful)",
    "ko": "기사님; 사부님",
    "es": "maestro; conductor",
    "ja": "師匠・運転手さん"
   },
   "ex": {
    "zh": "司机师傅",
    "pinyin": "Sījī shīfu",
    "t": {
     "en": "driver",
     "ko": "기사님",
     "es": "señor conductor",
     "ja": "運転手さん"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-40",
   "cat": "people",
   "zh": "司机",
   "pinyin": "sījī",
   "t": {
    "en": "driver",
    "ko": "기사",
    "es": "conductor",
    "ja": "運転手"
   },
   "ex": {
    "zh": "出租车司机",
    "pinyin": "Chūzūchē sījī",
    "t": {
     "en": "taxi driver",
     "ko": "택시 기사",
     "es": "conductor de taxi",
     "ja": "タクシーの運転手"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-41",
   "cat": "people",
   "zh": "陌生人",
   "pinyin": "mòshēngrén",
   "t": {
    "en": "stranger",
    "ko": "낯선 사람",
    "es": "desconocido",
    "ja": "知らない人"
   },
   "ex": {
    "zh": "别跟陌生人说话",
    "pinyin": "Bié gēn mòshēngrén shuōhuà",
    "t": {
     "en": "don't talk to strangers",
     "ko": "낯선 사람과 말하지 마세요",
     "es": "No hables con desconocidos",
     "ja": "知らない人と話さないで"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-42",
   "cat": "people",
   "zh": "一起",
   "pinyin": "yīqǐ",
   "t": {
    "en": "together",
    "ko": "함께",
    "es": "juntos",
    "ja": "一緒に"
   },
   "ex": {
    "zh": "一起去",
    "pinyin": "Yīqǐ qù",
    "t": {
     "en": "go together",
     "ko": "같이 가다",
     "es": "Ir juntos",
     "ja": "一緒に行く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-43",
   "cat": "people",
   "zh": "请",
   "pinyin": "qǐng",
   "t": {
    "en": "please; to invite",
    "ko": "청하다; 초대하다",
    "es": "por favor; invitar",
    "ja": "どうぞ；招待する"
   },
   "ex": {
    "zh": "请坐",
    "pinyin": "Qǐng zuò",
    "t": {
     "en": "please sit",
     "ko": "앉으세요",
     "es": "Siéntese, por favor",
     "ja": "どうぞお座りください"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-44",
   "cat": "people",
   "zh": "谢谢",
   "pinyin": "xièxie",
   "t": {
    "en": "thanks",
    "ko": "고맙습니다",
    "es": "gracias",
    "ja": "ありがとう"
   },
   "ex": {
    "zh": "谢谢你",
    "pinyin": "Xièxie nǐ",
    "t": {
     "en": "thank you",
     "ko": "고마워요",
     "es": "Gracias",
     "ja": "ありがとう"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-45",
   "cat": "people",
   "zh": "对不起",
   "pinyin": "duìbuqǐ",
   "t": {
    "en": "sorry",
    "ko": "미안합니다",
    "es": "lo siento",
    "ja": "ごめんなさい"
   },
   "ex": {
    "zh": "对不起，我来晚了",
    "pinyin": "Duìbuqǐ, wǒ lái wǎn le",
    "t": {
     "en": "sorry I'm late",
     "ko": "미안해요, 늦었어요",
     "es": "Lo siento, llego tarde",
     "ja": "ごめんなさい、遅れました"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-46",
   "cat": "people",
   "zh": "没关系",
   "pinyin": "méiguānxi",
   "t": {
    "en": "it's okay",
    "ko": "괜찮아요",
    "es": "no pasa nada",
    "ja": "大丈夫"
   },
   "ex": {
    "zh": "没关系，别担心",
    "pinyin": "Méiguānxi, bié dānxīn",
    "t": {
     "en": "it's okay, don't worry",
     "ko": "괜찮아요, 걱정 마세요",
     "es": "No pasa nada, no te preocupes",
     "ja": "大丈夫、心配しないで"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-47",
   "cat": "people",
   "zh": "关系",
   "pinyin": "guānxi",
   "t": {
    "en": "relationship",
    "ko": "관계",
    "es": "relación",
    "ja": "関係"
   },
   "ex": {
    "zh": "关系很好",
    "pinyin": "Guānxi hěn hǎo",
    "t": {
     "en": "good relationship",
     "ko": "사이가 좋다",
     "es": "Buena relación",
     "ja": "仲がいい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-48",
   "cat": "people",
   "zh": "礼貌",
   "pinyin": "lǐmào",
   "t": {
    "en": "manners; courtesy",
    "ko": "예의",
    "es": "cortesía",
    "ja": "礼儀"
   },
   "ex": {
    "zh": "很有礼貌",
    "pinyin": "Hěn yǒu lǐmào",
    "t": {
     "en": "very polite",
     "ko": "예의 바르다",
     "es": "Muy educado",
     "ja": "礼儀正しい"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-49",
   "cat": "people",
   "zh": "性格",
   "pinyin": "xìnggé",
   "t": {
    "en": "personality",
    "ko": "성격",
    "es": "personalidad",
    "ja": "性格"
   },
   "ex": {
    "zh": "性格开朗",
    "pinyin": "Xìnggé kāilǎng",
    "t": {
     "en": "cheerful personality",
     "ko": "성격이 밝다",
     "es": "Personalidad alegre",
     "ja": "明るい性格"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-50",
   "cat": "people",
   "zh": "聊天",
   "pinyin": "liáotiān",
   "t": {
    "en": "to chat",
    "ko": "수다 떨다",
    "es": "charlar",
    "ja": "おしゃべりする"
   },
   "ex": {
    "zh": "一起聊天",
    "pinyin": "Yīqǐ liáotiān",
    "t": {
     "en": "chat together",
     "ko": "같이 수다 떨다",
     "es": "Charlar juntos",
     "ja": "一緒におしゃべりする"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-01",
   "cat": "work",
   "zh": "公司",
   "pinyin": "gōngsī",
   "t": {
    "en": "company",
    "ko": "회사",
    "es": "empresa",
    "ja": "会社"
   },
   "ex": {
    "zh": "在公司",
    "pinyin": "Zài gōngsī",
    "t": {
     "en": "at the company",
     "ko": "회사에 있다",
     "es": "En la empresa",
     "ja": "会社にいる"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-work-02",
   "cat": "work",
   "zh": "办公室",
   "pinyin": "bàngōngshì",
   "t": {
    "en": "office",
    "ko": "사무실",
    "es": "oficina",
    "ja": "オフィス"
   },
   "ex": {
    "zh": "去办公室",
    "pinyin": "Qù bàngōngshì",
    "t": {
     "en": "go to the office",
     "ko": "사무실에 가다",
     "es": "Ir a la oficina",
     "ja": "オフィスに行く"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-work-03",
   "cat": "work",
   "zh": "会议",
   "pinyin": "huìyì",
   "t": {
    "en": "meeting",
    "ko": "회의",
    "es": "reunión",
    "ja": "会議"
   },
   "ex": {
    "zh": "参加会议",
    "pinyin": "Cānjiā huìyì",
    "t": {
     "en": "attend a meeting",
     "ko": "회의에 참석하다",
     "es": "Asistir a una reunión",
     "ja": "会議に参加する"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-work-04",
   "cat": "work",
   "zh": "开会",
   "pinyin": "kāihuì",
   "t": {
    "en": "to hold a meeting",
    "ko": "회의하다",
    "es": "reunirse",
    "ja": "会議をする"
   },
   "ex": {
    "zh": "下午开会",
    "pinyin": "Xiàwǔ kāihuì",
    "t": {
     "en": "meeting in the afternoon",
     "ko": "오후에 회의하다",
     "es": "Reunión por la tarde",
     "ja": "午後に会議する"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-work-05",
   "cat": "work",
   "zh": "邮件",
   "pinyin": "yóujiàn",
   "t": {
    "en": "email; mail",
    "ko": "이메일",
    "es": "correo",
    "ja": "メール"
   },
   "ex": {
    "zh": "发邮件",
    "pinyin": "Fā yóujiàn",
    "t": {
     "en": "send an email",
     "ko": "이메일을 보내다",
     "es": "Enviar un correo",
     "ja": "メールを送る"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-work-06",
   "cat": "work",
   "zh": "电脑",
   "pinyin": "diànnǎo",
   "t": {
    "en": "computer",
    "ko": "컴퓨터",
    "es": "ordenador",
    "ja": "パソコン"
   },
   "ex": {
    "zh": "用电脑",
    "pinyin": "Yòng diànnǎo",
    "t": {
     "en": "use a computer",
     "ko": "컴퓨터를 쓰다",
     "es": "Usar el ordenador",
     "ja": "パソコンを使う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-07",
   "cat": "work",
   "zh": "手机",
   "pinyin": "shǒujī",
   "t": {
    "en": "mobile phone",
    "ko": "휴대폰",
    "es": "móvil",
    "ja": "スマホ"
   },
   "ex": {
    "zh": "手机没电了",
    "pinyin": "Shǒujī méi diàn le",
    "t": {
     "en": "the phone is out of battery",
     "ko": "휴대폰 배터리 없다",
     "es": "El móvil se quedó sin batería",
     "ja": "スマホの充電が切れた"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-08",
   "cat": "work",
   "zh": "电话",
   "pinyin": "diànhuà",
   "t": {
    "en": "phone call; telephone",
    "ko": "전화",
    "es": "teléfono",
    "ja": "電話"
   },
   "ex": {
    "zh": "打电话",
    "pinyin": "Dǎ diànhuà",
    "t": {
     "en": "make a call",
     "ko": "전화하다",
     "es": "Llamar por teléfono",
     "ja": "電話をかける"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-09",
   "cat": "work",
   "zh": "短信",
   "pinyin": "duǎnxìn",
   "t": {
    "en": "text message",
    "ko": "문자",
    "es": "mensaje de texto",
    "ja": "ショートメッセージ"
   },
   "ex": {
    "zh": "发短信",
    "pinyin": "Fā duǎnxìn",
    "t": {
     "en": "send a text",
     "ko": "문자를 보내다",
     "es": "Enviar un mensaje",
     "ja": "メッセージを送る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-10",
   "cat": "work",
   "zh": "网络",
   "pinyin": "wǎngluò",
   "t": {
    "en": "internet",
    "ko": "인터넷",
    "es": "internet",
    "ja": "ネット"
   },
   "ex": {
    "zh": "网络不好",
    "pinyin": "Wǎngluò bù hǎo",
    "t": {
     "en": "the internet is bad",
     "ko": "인터넷이 안 좋다",
     "es": "El internet va mal",
     "ja": "ネットが悪い"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-11",
   "cat": "work",
   "zh": "账号",
   "pinyin": "zhànghào",
   "t": {
    "en": "account",
    "ko": "계정",
    "es": "cuenta",
    "ja": "アカウント"
   },
   "ex": {
    "zh": "登录账号",
    "pinyin": "Dēnglù zhànghào",
    "t": {
     "en": "log in to the account",
     "ko": "계정에 로그인하다",
     "es": "Iniciar sesión en la cuenta",
     "ja": "アカウントにログインする"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-12",
   "cat": "work",
   "zh": "登录",
   "pinyin": "dēnglù",
   "t": {
    "en": "to log in",
    "ko": "로그인하다",
    "es": "iniciar sesión",
    "ja": "ログイン"
   },
   "ex": {
    "zh": "登录失败",
    "pinyin": "Dēnglù shībài",
    "t": {
     "en": "login failed",
     "ko": "로그인 실패",
     "es": "Error al iniciar sesión",
     "ja": "ログイン失敗"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-13",
   "cat": "work",
   "zh": "下载",
   "pinyin": "xiàzài",
   "t": {
    "en": "to download",
    "ko": "다운로드하다",
    "es": "descargar",
    "ja": "ダウンロード"
   },
   "ex": {
    "zh": "下载地图",
    "pinyin": "Xiàzài dìtú",
    "t": {
     "en": "download a map",
     "ko": "지도를 다운로드하다",
     "es": "Descargar un mapa",
     "ja": "地図をダウンロードする"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-14",
   "cat": "work",
   "zh": "上传",
   "pinyin": "shàngchuán",
   "t": {
    "en": "to upload",
    "ko": "업로드하다",
    "es": "subir",
    "ja": "アップロード"
   },
   "ex": {
    "zh": "上传照片",
    "pinyin": "Shàngchuán zhàopiàn",
    "t": {
     "en": "upload photos",
     "ko": "사진을 업로드하다",
     "es": "Subir fotos",
     "ja": "写真をアップロードする"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-15",
   "cat": "work",
   "zh": "文件",
   "pinyin": "wénjiàn",
   "t": {
    "en": "document; file",
    "ko": "파일",
    "es": "archivo",
    "ja": "ファイル"
   },
   "ex": {
    "zh": "发文件",
    "pinyin": "Fā wénjiàn",
    "t": {
     "en": "send the file",
     "ko": "파일을 보내다",
     "es": "Enviar el archivo",
     "ja": "ファイルを送る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-16",
   "cat": "work",
   "zh": "文件夹",
   "pinyin": "wénjiànjiā",
   "t": {
    "en": "folder",
    "ko": "폴더",
    "es": "carpeta",
    "ja": "フォルダ"
   },
   "ex": {
    "zh": "建文件夹",
    "pinyin": "Jiàn wénjiànjiā",
    "t": {
     "en": "create a folder",
     "ko": "폴더를 만들다",
     "es": "Crear una carpeta",
     "ja": "フォルダを作る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-17",
   "cat": "work",
   "zh": "表格",
   "pinyin": "biǎogé",
   "t": {
    "en": "form; spreadsheet",
    "ko": "표",
    "es": "formulario",
    "ja": "表"
   },
   "ex": {
    "zh": "填表格",
    "pinyin": "Tián biǎogé",
    "t": {
     "en": "fill in a form",
     "ko": "표를 작성하다",
     "es": "Rellenar un formulario",
     "ja": "表に記入する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-18",
   "cat": "work",
   "zh": "报告",
   "pinyin": "bàogào",
   "t": {
    "en": "report",
    "ko": "보고서",
    "es": "informe",
    "ja": "レポート"
   },
   "ex": {
    "zh": "写报告",
    "pinyin": "Xiě bàogào",
    "t": {
     "en": "write a report",
     "ko": "보고서를 쓰다",
     "es": "Escribir un informe",
     "ja": "レポートを書く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-19",
   "cat": "work",
   "zh": "合同",
   "pinyin": "hétong",
   "t": {
    "en": "contract",
    "ko": "계약서",
    "es": "contrato",
    "ja": "契約書"
   },
   "ex": {
    "zh": "签合同",
    "pinyin": "Qiān hétong",
    "t": {
     "en": "sign a contract",
     "ko": "계약서에 서명하다",
     "es": "Firmar un contrato",
     "ja": "契約書にサインする"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-20",
   "cat": "work",
   "zh": "工资",
   "pinyin": "gōngzī",
   "t": {
    "en": "salary",
    "ko": "월급",
    "es": "salario",
    "ja": "給料"
   },
   "ex": {
    "zh": "发工资",
    "pinyin": "Fā gōngzī",
    "t": {
     "en": "pay the salary",
     "ko": "월급을 주다",
     "es": "Pagar el salario",
     "ja": "給料を払う"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-21",
   "cat": "work",
   "zh": "加班",
   "pinyin": "jiābān",
   "t": {
    "en": "to work overtime",
    "ko": "야근하다",
    "es": "hacer horas extra",
    "ja": "残業する"
   },
   "ex": {
    "zh": "今天加班",
    "pinyin": "Jīntiān jiābān",
    "t": {
     "en": "working overtime today",
     "ko": "오늘 야근하다",
     "es": "Hoy hago horas extra",
     "ja": "今日は残業する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-22",
   "cat": "work",
   "zh": "请假",
   "pinyin": "qǐngjià",
   "t": {
    "en": "to take leave",
    "ko": "휴가를 내다",
    "es": "pedir permiso",
    "ja": "休みを取る"
   },
   "ex": {
    "zh": "请一天假",
    "pinyin": "Qǐng yì tiān jià",
    "t": {
     "en": "take a day off",
     "ko": "하루 휴가를 내다",
     "es": "Pedir un día libre",
     "ja": "一日休みを取る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-23",
   "cat": "work",
   "zh": "出差",
   "pinyin": "chūchāi",
   "t": {
    "en": "business trip",
    "ko": "출장",
    "es": "viaje de negocios",
    "ja": "出張"
   },
   "ex": {
    "zh": "去上海出差",
    "pinyin": "Qù Shànghǎi chūchāi",
    "t": {
     "en": "business trip to Shanghai",
     "ko": "상하이 출장을 가다",
     "es": "Viaje de negocios a Shanghái",
     "ja": "上海へ出張する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-24",
   "cat": "work",
   "zh": "面试",
   "pinyin": "miànshì",
   "t": {
    "en": "job interview",
    "ko": "면접",
    "es": "entrevista",
    "ja": "面接"
   },
   "ex": {
    "zh": "参加面试",
    "pinyin": "Cānjiā miànshì",
    "t": {
     "en": "attend an interview",
     "ko": "면접을 보다",
     "es": "Hacer una entrevista",
     "ja": "面接を受ける"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-25",
   "cat": "work",
   "zh": "简历",
   "pinyin": "jiǎnlì",
   "t": {
    "en": "résumé",
    "ko": "이력서",
    "es": "currículum",
    "ja": "履歴書"
   },
   "ex": {
    "zh": "发简历",
    "pinyin": "Fā jiǎnlì",
    "t": {
     "en": "send a résumé",
     "ko": "이력서를 보내다",
     "es": "Enviar el currículum",
     "ja": "履歴書を送る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-26",
   "cat": "work",
   "zh": "招聘",
   "pinyin": "zhāopìn",
   "t": {
    "en": "to recruit",
    "ko": "채용하다",
    "es": "contratar",
    "ja": "募集する"
   },
   "ex": {
    "zh": "招聘员工",
    "pinyin": "Zhāopìn yuángōng",
    "t": {
     "en": "recruit staff",
     "ko": "직원을 채용하다",
     "es": "Contratar empleados",
     "ja": "社員を募集する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-27",
   "cat": "work",
   "zh": "项目",
   "pinyin": "xiàngmù",
   "t": {
    "en": "project",
    "ko": "프로젝트",
    "es": "proyecto",
    "ja": "プロジェクト"
   },
   "ex": {
    "zh": "新项目",
    "pinyin": "Xīn xiàngmù",
    "t": {
     "en": "new project",
     "ko": "새 프로젝트",
     "es": "nuevo proyecto",
     "ja": "新しいプロジェクト"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-28",
   "cat": "work",
   "zh": "计划",
   "pinyin": "jìhuà",
   "t": {
    "en": "plan",
    "ko": "계획",
    "es": "plan",
    "ja": "計画"
   },
   "ex": {
    "zh": "做个计划",
    "pinyin": "Zuò ge jìhuà",
    "t": {
     "en": "make a plan",
     "ko": "계획을 세우다",
     "es": "Hacer un plan",
     "ja": "計画を立てる"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-29",
   "cat": "work",
   "zh": "目标",
   "pinyin": "mùbiāo",
   "t": {
    "en": "goal",
    "ko": "목표",
    "es": "meta",
    "ja": "目標"
   },
   "ex": {
    "zh": "完成目标",
    "pinyin": "Wánchéng mùbiāo",
    "t": {
     "en": "reach the goal",
     "ko": "목표를 달성하다",
     "es": "Alcanzar la meta",
     "ja": "目標を達成する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-30",
   "cat": "work",
   "zh": "任务",
   "pinyin": "rènwu",
   "t": {
    "en": "task",
    "ko": "업무; 임무",
    "es": "tarea",
    "ja": "任務"
   },
   "ex": {
    "zh": "完成任务",
    "pinyin": "Wánchéng rènwu",
    "t": {
     "en": "complete the task",
     "ko": "업무를 끝내다",
     "es": "Completar la tarea",
     "ja": "任務を終える"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-31",
   "cat": "work",
   "zh": "问题",
   "pinyin": "wèntí",
   "t": {
    "en": "question; problem",
    "ko": "문제; 질문",
    "es": "problema; pregunta",
    "ja": "問題"
   },
   "ex": {
    "zh": "没问题",
    "pinyin": "Méi wèntí",
    "t": {
     "en": "no problem",
     "ko": "문제없어요",
     "es": "Sin problema",
     "ja": "問題ない"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-32",
   "cat": "work",
   "zh": "办法",
   "pinyin": "bànfǎ",
   "t": {
    "en": "way; method",
    "ko": "방법",
    "es": "forma; método",
    "ja": "方法"
   },
   "ex": {
    "zh": "想办法",
    "pinyin": "Xiǎng bànfǎ",
    "t": {
     "en": "think of a way",
     "ko": "방법을 찾다",
     "es": "Buscar una forma",
     "ja": "方法を考える"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-33",
   "cat": "work",
   "zh": "答案",
   "pinyin": "dá'àn",
   "t": {
    "en": "answer",
    "ko": "답",
    "es": "respuesta",
    "ja": "答え"
   },
   "ex": {
    "zh": "找到答案",
    "pinyin": "Zhǎodào dá'àn",
    "t": {
     "en": "find the answer",
     "ko": "답을 찾다",
     "es": "Encontrar la respuesta",
     "ja": "答えを見つける"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-34",
   "cat": "work",
   "zh": "信息",
   "pinyin": "xìnxī",
   "t": {
    "en": "information; message",
    "ko": "정보; 메시지",
    "es": "información",
    "ja": "情報"
   },
   "ex": {
    "zh": "发信息",
    "pinyin": "Fā xìnxī",
    "t": {
     "en": "send a message",
     "ko": "정보를 보내다",
     "es": "Enviar un mensaje",
     "ja": "メッセージを送る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-35",
   "cat": "work",
   "zh": "消息",
   "pinyin": "xiāoxi",
   "t": {
    "en": "news; message",
    "ko": "소식",
    "es": "noticia",
    "ja": "知らせ"
   },
   "ex": {
    "zh": "好消息",
    "pinyin": "Hǎo xiāoxi",
    "t": {
     "en": "good news",
     "ko": "좋은 소식",
     "es": "buena noticia",
     "ja": "良い知らせ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-36",
   "cat": "work",
   "zh": "新闻",
   "pinyin": "xīnwén",
   "t": {
    "en": "news",
    "ko": "뉴스",
    "es": "noticias",
    "ja": "ニュース"
   },
   "ex": {
    "zh": "看新闻",
    "pinyin": "Kàn xīnwén",
    "t": {
     "en": "watch the news",
     "ko": "뉴스를 보다",
     "es": "Ver las noticias",
     "ja": "ニュースを見る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-37",
   "cat": "work",
   "zh": "视频",
   "pinyin": "shìpín",
   "t": {
    "en": "video",
    "ko": "동영상",
    "es": "vídeo",
    "ja": "動画"
   },
   "ex": {
    "zh": "发视频",
    "pinyin": "Fā shìpín",
    "t": {
     "en": "send a video",
     "ko": "동영상을 보내다",
     "es": "Enviar un vídeo",
     "ja": "動画を送る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-38",
   "cat": "work",
   "zh": "照片",
   "pinyin": "zhàopiàn",
   "t": {
    "en": "photo",
    "ko": "사진",
    "es": "foto",
    "ja": "写真"
   },
   "ex": {
    "zh": "拍照片",
    "pinyin": "Pāi zhàopiàn",
    "t": {
     "en": "take photos",
     "ko": "사진을 찍다",
     "es": "Hacer fotos",
     "ja": "写真を撮る"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-39",
   "cat": "work",
   "zh": "音乐",
   "pinyin": "yīnyuè",
   "t": {
    "en": "music",
    "ko": "음악",
    "es": "música",
    "ja": "音楽"
   },
   "ex": {
    "zh": "放音乐",
    "pinyin": "Fàng yīnyuè",
    "t": {
     "en": "play music",
     "ko": "음악을 틀다",
     "es": "Poner música",
     "ja": "音楽をかける"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-40",
   "cat": "work",
   "zh": "电影",
   "pinyin": "diànyǐng",
   "t": {
    "en": "movie",
    "ko": "영화",
    "es": "película",
    "ja": "映画"
   },
   "ex": {
    "zh": "新电影",
    "pinyin": "Xīn diànyǐng",
    "t": {
     "en": "new movie",
     "ko": "새 영화",
     "es": "película nueva",
     "ja": "新作映画"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-41",
   "cat": "work",
   "zh": "游戏",
   "pinyin": "yóuxì",
   "t": {
    "en": "game",
    "ko": "게임",
    "es": "juego",
    "ja": "ゲーム"
   },
   "ex": {
    "zh": "玩手机游戏",
    "pinyin": "Wán shǒujī yóuxì",
    "t": {
     "en": "play mobile games",
     "ko": "휴대폰 게임을 하다",
     "es": "Jugar a juegos del móvil",
     "ja": "スマホゲームをする"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-42",
   "cat": "work",
   "zh": "网站",
   "pinyin": "wǎngzhàn",
   "t": {
    "en": "website",
    "ko": "웹사이트",
    "es": "sitio web",
    "ja": "ウェブサイト"
   },
   "ex": {
    "zh": "打开网站",
    "pinyin": "Dǎkāi wǎngzhàn",
    "t": {
     "en": "open the website",
     "ko": "웹사이트를 열다",
     "es": "Abrir el sitio web",
     "ja": "サイトを開く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-43",
   "cat": "work",
   "zh": "搜索",
   "pinyin": "sōusuǒ",
   "t": {
    "en": "to search",
    "ko": "검색하다",
    "es": "buscar",
    "ja": "検索する"
   },
   "ex": {
    "zh": "搜索地址",
    "pinyin": "Sōusuǒ dìzhǐ",
    "t": {
     "en": "search the address",
     "ko": "주소를 검색하다",
     "es": "Buscar la dirección",
     "ja": "住所を検索する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-44",
   "cat": "work",
   "zh": "分享",
   "pinyin": "fēnxiǎng",
   "t": {
    "en": "to share",
    "ko": "공유하다",
    "es": "compartir",
    "ja": "シェアする"
   },
   "ex": {
    "zh": "分享照片",
    "pinyin": "Fēnxiǎng zhàopiàn",
    "t": {
     "en": "share photos",
     "ko": "사진을 공유하다",
     "es": "Compartir fotos",
     "ja": "写真をシェアする"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-45",
   "cat": "work",
   "zh": "评论",
   "pinyin": "pínglùn",
   "t": {
    "en": "comment; review",
    "ko": "댓글; 평론",
    "es": "comentario",
    "ja": "コメント"
   },
   "ex": {
    "zh": "写评论",
    "pinyin": "Xiě pínglùn",
    "t": {
     "en": "write a review",
     "ko": "댓글을 쓰다",
     "es": "Escribir un comentario",
     "ja": "コメントを書く"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-46",
   "cat": "work",
   "zh": "关注",
   "pinyin": "guānzhù",
   "t": {
    "en": "to follow",
    "ko": "팔로우하다",
    "es": "seguir",
    "ja": "フォローする"
   },
   "ex": {
    "zh": "关注我",
    "pinyin": "Guānzhù wǒ",
    "t": {
     "en": "follow me",
     "ko": "팔로우해 주세요",
     "es": "Sígueme",
     "ja": "フォローして"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-47",
   "cat": "work",
   "zh": "点赞",
   "pinyin": "diǎnzàn",
   "t": {
    "en": "to like (a post)",
    "ko": "좋아요를 누르다",
    "es": "dar me gusta",
    "ja": "いいねする"
   },
   "ex": {
    "zh": "给我点赞",
    "pinyin": "Gěi wǒ diǎnzàn",
    "t": {
     "en": "like my post",
     "ko": "좋아요 눌러 주세요",
     "es": "Dame un me gusta",
     "ja": "いいねして"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-48",
   "cat": "work",
   "zh": "人工智能",
   "pinyin": "réngōng zhìnéng",
   "t": {
    "en": "artificial intelligence",
    "ko": "인공지능",
    "es": "inteligencia artificial",
    "ja": "人工知能"
   },
   "ex": {
    "zh": "学人工智能",
    "pinyin": "Xué réngōng zhìnéng",
    "t": {
     "en": "study AI",
     "ko": "인공지능을 배우다",
     "es": "Estudiar inteligencia artificial",
     "ja": "人工知能を学ぶ"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-49",
   "cat": "work",
   "zh": "线上",
   "pinyin": "xiànshàng",
   "t": {
    "en": "online",
    "ko": "온라인",
    "es": "en línea",
    "ja": "オンライン"
   },
   "ex": {
    "zh": "线上开会",
    "pinyin": "Xiànshàng kāihuì",
    "t": {
     "en": "meet online",
     "ko": "온라인 회의하다",
     "es": "Reunirse en línea",
     "ja": "オンラインで会議する"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-50",
   "cat": "work",
   "zh": "电池",
   "pinyin": "diànchí",
   "t": {
    "en": "battery",
    "ko": "배터리",
    "es": "batería",
    "ja": "電池"
   },
   "ex": {
    "zh": "换电池",
    "pinyin": "Huàn diànchí",
    "t": {
     "en": "change the battery",
     "ko": "배터리를 교체하다",
     "es": "Cambiar la batería",
     "ja": "電池を交換する"
    }
   },
   "tier": "pro"
  }
 ]
};
window.MALPOP_ZH_VOCAB_PACKS = window.MALPOP_ZH_VOCAB_PACKS || [];
