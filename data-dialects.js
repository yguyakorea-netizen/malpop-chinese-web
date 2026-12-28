/* MalPop Chinese — Regional & Dialect comparisons (160): Mainland vs Taiwan (70) · Cantonese (30) · Shanghainese (20)
   · Beijing (20) · Sichuanese (10) · Dongbei (10). Same meaning, different vibe.
   SAMPLE: first 10 Taiwan + first 5 of every other region (35) · PRO: the other 125.
   Fields: id, region, scene{en,ko,es,ja}, a{hanzi,pinyin,lang}, b{hanzi,pinyin,lang}, meaning{4}, note{4}, tier.
   100% original; no textbook text. */
window.MALPOP_ZH_DIALECTS = {
 "version": 2,
 "counts": {
  "total": 160,
  "sample": 35,
  "pro": 125
 },
 "regions": [
  {
   "id": "tw",
   "flag": "🧋",
   "tint": "coral",
   "name": {
    "en": "Mainland vs Taiwan",
    "ko": "본토 vs 대만",
    "es": "China continental vs Taiwán",
    "ja": "中国本土 vs 台湾"
   },
   "desc": {
    "en": "Same language, different everyday words — swaps that show where you are.",
    "ko": "같은 중국어, 다른 단어 — 어디에 있는지 알려 주는 일상 표현.",
    "es": "El mismo idioma, otras palabras: cambios que delatan dónde estás.",
    "ja": "同じ中国語でも言葉が違う——いる場所がわかる日常の言い換え。"
   },
   "a": {
    "en": "Mainland",
    "ko": "본토",
    "es": "China continental",
    "ja": "中国本土"
   },
   "b": {
    "en": "Taiwan",
    "ko": "대만",
    "es": "Taiwán",
    "ja": "台湾"
   }
  },
  {
   "id": "cantonese",
   "flag": "🥟",
   "tint": "sky",
   "name": {
    "en": "Cantonese (Hong Kong)",
    "ko": "광둥어 (홍콩)",
    "es": "Cantonés (Hong Kong)",
    "ja": "広東語（香港）"
   },
   "desc": {
    "en": "How Hong Kong says it, side by side with Standard Mandarin.",
    "ko": "표준 중국어와 홍콩 광둥어를 나란히 비교.",
    "es": "Cómo se dice en Hong Kong frente al mandarín estándar.",
    "ja": "標準中国語と香港の広東語を並べて比較。"
   },
   "a": {
    "en": "Mandarin",
    "ko": "표준 중국어",
    "es": "Mandarín",
    "ja": "標準中国語"
   },
   "b": {
    "en": "Cantonese",
    "ko": "광둥어",
    "es": "Cantonés",
    "ja": "広東語"
   }
  },
  {
   "id": "shanghai",
   "flag": "🌉",
   "tint": "mint",
   "name": {
    "en": "Shanghainese",
    "ko": "상하이어",
    "es": "Shanghainés",
    "ja": "上海語"
   },
   "desc": {
    "en": "The soft, fast local flavor of Shanghai — still alive in lanes and teahouses.",
    "ko": "골목과 찻집에 살아 있는 상하이 특유의 부드럽고 빠른 말투.",
    "es": "El acento suave y rápido de Shanghái, vivo en callejones y casas de té.",
    "ja": "路地や茶館に息づく、上海の柔らかく速い現地の言葉。"
   },
   "a": {
    "en": "Mandarin",
    "ko": "표준 중국어",
    "es": "Mandarín",
    "ja": "標準中国語"
   },
   "b": {
    "en": "Shanghainese",
    "ko": "상하이어",
    "es": "Shanghainés",
    "ja": "上海語"
   }
  },
  {
   "id": "beijing",
   "flag": "🏯",
   "tint": "sand",
   "name": {
    "en": "Beijing dialect",
    "ko": "베이징 사투리",
    "es": "Dialecto de Pekín",
    "ja": "北京弁"
   },
   "desc": {
    "en": "Rolled “er” endings and slangy shortcuts from the capital.",
    "ko": "수도 특유의 '얼화(儿化)'와 능청스러운 줄임말.",
    "es": "Finales con «er» y atajos coloquiales de la capital.",
    "ja": "首都ならではの「儿化」とくだけた省略表現。"
   },
   "a": {
    "en": "Mandarin",
    "ko": "표준 중국어",
    "es": "Mandarín",
    "ja": "標準中国語"
   },
   "b": {
    "en": "Beijing",
    "ko": "베이징 말",
    "es": "Pekín",
    "ja": "北京弁"
   }
  },
  {
   "id": "sichuan",
   "flag": "🌶️",
   "tint": "coral",
   "name": {
    "en": "Sichuanese",
    "ko": "쓰촨어",
    "es": "Sichuanés",
    "ja": "四川語"
   },
   "desc": {
    "en": "Spicy, quick and playful — 啥子, 巴适, 耍 and friends from Sichuan.",
    "ko": "맵고 빠르고 장난스러운 쓰촨 말 — 啥子·巴适·耍.",
    "es": "Picante, rápido y juguetón: 啥子, 巴适, 耍 y compañía.",
    "ja": "辛口で軽快、遊び心のある四川の言葉——啥子・巴适・耍。"
   },
   "a": {
    "en": "Mandarin",
    "ko": "표준 중국어",
    "es": "Mandarín",
    "ja": "標準中国語"
   },
   "b": {
    "en": "Sichuanese",
    "ko": "쓰촨어",
    "es": "Sichuanés",
    "ja": "四川語"
   }
  },
  {
   "id": "dongbei",
   "flag": "❄️",
   "tint": "sky",
   "name": {
    "en": "Dongbei (Northeast)",
    "ko": "둥베이 말",
    "es": "Dongbei (noreste)",
    "ja": "東北弁"
   },
   "desc": {
    "en": "Hearty and funny Northeast speech — 咋整, 唠嗑, 贼好.",
    "ko": "성격 좋고 유머 넘치는 둥베이 말 — 咋整·唠嗑·贼好.",
    "es": "Habla franca y divertida del noreste: 咋整, 唠嗑, 贼好.",
    "ja": "豪快でユーモアのある東北の言葉——咋整・唠嗑・贼好。"
   },
   "a": {
    "en": "Mandarin",
    "ko": "표준 중국어",
    "es": "Mandarín",
    "ja": "標準中国語"
   },
   "b": {
    "en": "Dongbei",
    "ko": "둥베이 말",
    "es": "Dongbei",
    "ja": "東北弁"
   }
  }
 ],
 "items": [
  {
   "id": "dl-tw-01",
   "region": "tw",
   "scene": {
    "en": "Taxi",
    "ko": "택시",
    "es": "Taxi",
    "ja": "タクシー"
   },
   "a": {
    "hanzi": "出租车",
    "pinyin": "chūzūchē",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "計程車",
    "pinyin": "jìchéngchē",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Taxi",
    "ko": "택시",
    "es": "Taxi",
    "ja": "タクシー"
   },
   "note": {
    "en": "In the Mainland you hail a 出租车; in Taiwan it's a 計程車 — locals nickname it 小黃 (xiǎohuáng), “little yellow”.",
    "ko": "본토에서는 出租车, 대만은 計程車. 대만 사람들은 小黃(샤오황, '노란 택시')이라고도 불러요.",
    "es": "En la China continental es un 出租车; en Taiwán, 計程車, apodado 小黃 («el amarillito»).",
    "ja": "本土では出租车、台湾では計程車。現地では小黃（黄色い車）とも呼ばれます。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-tw-02",
   "region": "tw",
   "scene": {
    "en": "Subway",
    "ko": "지하철",
    "es": "Metro",
    "ja": "地下鉄"
   },
   "a": {
    "hanzi": "地铁",
    "pinyin": "dìtiě",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "捷運",
    "pinyin": "jiéyùn",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Subway / metro",
    "ko": "지하철",
    "es": "Metro",
    "ja": "地下鉄"
   },
   "note": {
    "en": "Taipei's MRT is the 捷運 — the word on every sign and station. The Mainland says 地铁.",
    "ko": "타이베이 지하철은 捷運 — 모든 표지판에 쓰이는 단어예요. 본토는 地铁.",
    "es": "El metro de Taipéi es el 捷運, la palabra de todos los carteles; en la China continental es 地铁.",
    "ja": "台北のMRTは捷運。表示も駅もぜんぶ捷運です。本土は地铁。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-tw-03",
   "region": "tw",
   "scene": {
    "en": "City bus",
    "ko": "시내버스",
    "es": "Autobús urbano",
    "ja": "市内バス"
   },
   "a": {
    "hanzi": "公交车",
    "pinyin": "gōngjiāochē",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "公車",
    "pinyin": "gōngchē",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "City bus",
    "ko": "시내버스",
    "es": "Autobús urbano",
    "ja": "市内バス"
   },
   "note": {
    "en": "Mainland cities say 公交车 (short: 公交); Taiwan says 公車.",
    "ko": "본토 도시는 公交车(줄여서 公交), 대만은 公車예요.",
    "es": "En la China continental se dice 公交车 (o 公交); en Taiwán, 公車.",
    "ja": "本土の都市では公交车（略して公交）、台湾では公車。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-tw-04",
   "region": "tw",
   "scene": {
    "en": "Bicycle",
    "ko": "자전거",
    "es": "Bicicleta",
    "ja": "自転車"
   },
   "a": {
    "hanzi": "自行车",
    "pinyin": "zìxíngchē",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "腳踏車",
    "pinyin": "jiǎotàchē",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Bicycle",
    "ko": "자전거",
    "es": "Bicicleta",
    "ja": "自転車"
   },
   "note": {
    "en": "Taiwan also says 單車 — and the shared bikes are YouBike. Mainland shared bikes are 共享单车.",
    "ko": "대만은 單車라고도 하고 공유 자전거는 YouBike예요. 본토 공유 자전거는 共享单车.",
    "es": "En Taiwán también dicen 單車 y las bicis compartidas son YouBike; en la China continental, 共享单车.",
    "ja": "台湾では單車とも言い、シェアサイクルはYouBike。本土は共享单车。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-tw-05",
   "region": "tw",
   "scene": {
    "en": "Scooter",
    "ko": "오토바이",
    "es": "Moto",
    "ja": "バイク"
   },
   "a": {
    "hanzi": "摩托车",
    "pinyin": "mótuōchē",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "機車",
    "pinyin": "jīchē",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Scooter / motorbike",
    "ko": "오토바이·스쿠터",
    "es": "Moto / scooter",
    "ja": "バイク・スクーター"
   },
   "note": {
    "en": "Taiwan is scooter country — 機車 is every other vehicle on the road. In the Mainland it's 摩托车.",
    "ko": "대만은 오토바이의 나라 — 도로 위 차량 절반이 機車예요. 본토는 摩托车.",
    "es": "Taiwán es tierra de scooters: 機車 está en cada esquina. En la China continental, 摩托车.",
    "ja": "台湾はスクーターの国。道を行く車の半分は機車です。本土は摩托车。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-tw-06",
   "region": "tw",
   "scene": {
    "en": "Potato (false friend!)",
    "ko": "감자 (함정 단어)",
    "es": "Patata (falso amigo)",
    "ja": "じゃがいも（要注意）"
   },
   "a": {
    "hanzi": "土豆",
    "pinyin": "tǔdòu",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "馬鈴薯",
    "pinyin": "mǎlíngshǔ",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Potato",
    "ko": "감자",
    "es": "Patata",
    "ja": "じゃがいも"
   },
   "note": {
    "en": "A classic trap! In the Mainland 土豆 = potato, but in Taiwan 土豆 (tǔdòu) means peanut. The potato is 馬鈴薯.",
    "ko": "함정 단어! 본토에서 土豆는 감자지만, 대만에서 土豆(tǔdòu)는 땅콩이에요. 감자는 馬鈴薯.",
    "es": "¡Trampa clásica! En la China continental 土豆 = patata, pero en Taiwán 土豆 (tǔdòu) = cacahuete. La patata es 馬鈴薯.",
    "ja": "定番の落とし穴！本土の土豆はじゃがいもですが、台湾の土豆（tǔdòu）はピーナッツ。じゃがいもは馬鈴薯です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-07",
   "region": "tw",
   "scene": {
    "en": "Tomato",
    "ko": "토마토",
    "es": "Tomate",
    "ja": "トマト"
   },
   "a": {
    "hanzi": "西红柿",
    "pinyin": "xīhóngshì",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "番茄",
    "pinyin": "fānqié",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Tomato",
    "ko": "토마토",
    "es": "Tomate",
    "ja": "トマト"
   },
   "note": {
    "en": "Both are understood, but 西红柿 is the Mainland everyday word and 番茄 is the Taiwan default.",
    "ko": "둘 다 통해요. 하지만 본토 일상어는 西红柿, 대만 기본어는 番茄예요.",
    "es": "Ambas se entienden, pero 西红柿 es la palabra diaria en la China continental y 番茄 la de Taiwán.",
    "ja": "どちらも通じますが、本土の日常語は西红柿、台湾の基本語は番茄です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-08",
   "region": "tw",
   "scene": {
    "en": "Pineapple",
    "ko": "파인애플",
    "es": "Piña",
    "ja": "パイナップル"
   },
   "a": {
    "hanzi": "菠萝",
    "pinyin": "bōluó",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "鳳梨",
    "pinyin": "fènglí",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Pineapple",
    "ko": "파인애플",
    "es": "Piña",
    "ja": "パイナップル"
   },
   "note": {
    "en": "Taiwan's famous 鳳梨 is also a lucky gift for shop openings — it sounds like prosperity.",
    "ko": "대만의 유명한 鳳梨는 개업 축하 선물로도 인기 — 번창한다는 의미가 담겨 있어요.",
    "es": "La famosa 鳳梨 de Taiwán es también un regalo de suerte para inauguraciones.",
    "ja": "台湾の有名な鳳梨は開店祝いの縁起物でもあります。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-09",
   "region": "tw",
   "scene": {
    "en": "Yogurt",
    "ko": "요거트",
    "es": "Yogur",
    "ja": "ヨーグルト"
   },
   "a": {
    "hanzi": "酸奶",
    "pinyin": "suānnǎi",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "優格",
    "pinyin": "yōugé",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Yogurt",
    "ko": "요거트",
    "es": "Yogur",
    "ja": "ヨーグルト"
   },
   "note": {
    "en": "Mainland yogurt is usually a drinkable 酸奶; Taiwan's 優格 (from the Japanese word) is thick and eaten with a spoon.",
    "ko": "본토 요거트는 마시는 酸奶가 흔하고, 대만의 優格은 일본어 차용어로 숟가락으로 떠먹는 진한 요거트예요.",
    "es": "En la China continental el yogur suele ser la bebida 酸奶; el 優格 de Taiwán es espeso y se come con cuchara.",
    "ja": "本土のヨーグルトは飲む酸奶が一般的。台湾の優格は日本語由来で、スプーンで食べる固めのヨーグルトです。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-10",
   "region": "tw",
   "scene": {
    "en": "Good morning",
    "ko": "좋은 아침",
    "es": "Buenos días",
    "ja": "おはよう"
   },
   "a": {
    "hanzi": "早上好",
    "pinyin": "zǎoshang hǎo",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "早安",
    "pinyin": "zǎo'ān",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Good morning",
    "ko": "좋은 아침",
    "es": "Buenos días",
    "ja": "おはようございます"
   },
   "note": {
    "en": "Mainland classrooms and shops say 早上好; in Taiwan 早安 is the natural greeting every morning.",
    "ko": "본토 교실·상점에서는 早上好, 대만 아침에는 早安이 자연스러워요.",
    "es": "En la China continental se dice 早上好; en Taiwán, 早安 es el saludo natural cada mañana.",
    "ja": "本土の教室や店では早上好、台湾の朝は早安が自然です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-11",
   "region": "tw",
   "scene": {
    "en": "Instant noodles",
    "ko": "컵라면·라면",
    "es": "Fideos instantáneos",
    "ja": "インスタント麺"
   },
   "a": {
    "hanzi": "方便面",
    "pinyin": "fāngbiànmiàn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "泡麵",
    "pinyin": "pàomiàn",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Instant noodles",
    "ko": "라면·인스턴트 면",
    "es": "Fideos instantáneos",
    "ja": "インスタントラーメン"
   },
   "note": {
    "en": "Taiwan's 泡麵 is a national obsession — 泡 means to soak in hot water.",
    "ko": "대만의 泡麵은 국민 음식 — 泡는 뜨거운 물에 불린다는 뜻이에요.",
    "es": "El 泡麵 de Taiwán es una pasión nacional: 泡 = remojar en agua caliente.",
    "ja": "台湾の泡麵は国民的定番。泡はお湯に浸すという意味です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-12",
   "region": "tw",
   "scene": {
    "en": "Boxed lunch",
    "ko": "도시락",
    "es": "Comida para llevar",
    "ja": "お弁当"
   },
   "a": {
    "hanzi": "盒饭",
    "pinyin": "héfàn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "便當",
    "pinyin": "biàndāng",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Boxed lunch",
    "ko": "도시락",
    "es": "Fiambrera / comida para llevar",
    "ja": "お弁当"
   },
   "note": {
    "en": "Taiwan's 便當 (from the Japanese bento) is sold on every train and corner shop; the Mainland says 盒饭.",
    "ko": "대만의 便當은 일본어 벤토에서 온 말로 기차·골목 어디서나 팔아요. 본토는 盒饭.",
    "es": "El 便當 de Taiwán (del japonés bento) se vende en trenes y tiendas; en la China continental se dice 盒饭.",
    "ja": "台湾の便當は日本語の弁当由来で、列車や街角の店で必ず見かけます。本土は盒饭。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-13",
   "region": "tw",
   "scene": {
    "en": "Food delivery",
    "ko": "배달 음식",
    "es": "Comida a domicilio",
    "ja": "フードデリバリー"
   },
   "a": {
    "hanzi": "外卖",
    "pinyin": "wàimài",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "外送",
    "pinyin": "wàisòng",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Food delivery",
    "ko": "배달 음식",
    "es": "Comida a domicilio",
    "ja": "出前・デリバリー"
   },
   "note": {
    "en": "Mainland delivery apps (Meituan, Ele.me) say 外卖; in Taiwan it's 外送.",
    "ko": "본토 배달 앱(메이투안·어러머)은 外卖, 대만은 外送이에요.",
    "es": "Las apps de reparto de la China continental (Meituan, Ele.me) dicen 外卖; en Taiwán, 外送.",
    "ja": "本土のデリバリーアプリ（美団・餓了麼）は外卖、台湾では外送。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-14",
   "region": "tw",
   "scene": {
    "en": "Waiter / server",
    "ko": "종업원",
    "es": "Camarero",
    "ja": "店員・ウェイター"
   },
   "a": {
    "hanzi": "服务员",
    "pinyin": "fúwùyuán",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "服務生",
    "pinyin": "fúwùshēng",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Waiter / server",
    "ko": "종업원·서버",
    "es": "Camarero / mesero",
    "ja": "店員・ウェイター"
   },
   "note": {
    "en": "Calling 服务员 is normal in the Mainland; in Taiwan 服務生 is politer — or just 不好意思.",
    "ko": "본토에서는 服务员라고 부르는 게 자연스럽고, 대만에서는 服務生이 더 공손해요.",
    "es": "Llamar 服务员 es normal en la China continental; en Taiwán 服務生 es más cortés.",
    "ja": "本土では服务员が普通。台湾では服務生か「不好意思」のほうが丁寧です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-15",
   "region": "tw",
   "scene": {
    "en": "Restroom",
    "ko": "화장실",
    "es": "Baño",
    "ja": "お手洗い"
   },
   "a": {
    "hanzi": "卫生间",
    "pinyin": "wèishēngjiān",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "廁所",
    "pinyin": "cèsuǒ",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Restroom",
    "ko": "화장실",
    "es": "Baño / aseos",
    "ja": "お手洗い"
   },
   "note": {
    "en": "Mainland signs say 卫生间 or 洗手间; Taiwan says 廁所 — and 廁所 is understood everywhere.",
    "ko": "본토 표지판은 卫生间·洗手间, 대만은 廁所 — 廁所는 어디서나 통해요.",
    "es": "En la China continental los carteles dicen 卫生间 o 洗手间; en Taiwán, 廁所 (se entiende en todas partes).",
    "ja": "本土の表示は卫生间か洗手间、台湾は廁所。廁所はどこでも通じます。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-16",
   "region": "tw",
   "scene": {
    "en": "Power bank",
    "ko": "보조배터리",
    "es": "Batería portátil",
    "ja": "モバイルバッテリー"
   },
   "a": {
    "hanzi": "充电宝",
    "pinyin": "chōngdiànbǎo",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "行動電源",
    "pinyin": "xíngdòng diànyuán",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Power bank",
    "ko": "보조배터리",
    "es": "Batería portátil",
    "ja": "モバイルバッテリー"
   },
   "note": {
    "en": "Shared power-bank kiosks are everywhere in Mainland malls — scan to rent a 充电宝. Taiwan says 行動電源.",
    "ko": "본토 쇼핑몰에는 공유 보조배터리 키오스크가 흔해요 — QR로 充电宝을 빌려요. 대만은 行動電源.",
    "es": "En los centros comerciales de la China continental hay quioscos de baterías compartidas: escanea y alquila un 充电宝. En Taiwán, 行動電源.",
    "ja": "本土のモールにはシェア充電器がずらり。スキャンして充电宝を借ります。台湾は行動電源。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-17",
   "region": "tw",
   "scene": {
    "en": "Air conditioner",
    "ko": "에어컨",
    "es": "Aire acondicionado",
    "ja": "エアコン"
   },
   "a": {
    "hanzi": "空调",
    "pinyin": "kōngtiáo",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "冷氣",
    "pinyin": "lěngqì",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Air conditioner",
    "ko": "에어컨",
    "es": "Aire acondicionado",
    "ja": "エアコン"
   },
   "note": {
    "en": "In Taiwan you turn on the 冷氣 (literally “cold air”); on the Mainland it's 空调.",
    "ko": "대만에서는 冷氣('찬 공기')를 켜고, 본토에서는 空调를 켜요.",
    "es": "En Taiwán se enciende el 冷氣 («aire frío»); en la China continental, el 空调.",
    "ja": "台湾では冷氣（冷たい空気）をつけ、本土では空调をつけます。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-18",
   "region": "tw",
   "scene": {
    "en": "Internet",
    "ko": "인터넷",
    "es": "Internet",
    "ja": "インターネット"
   },
   "a": {
    "hanzi": "网络",
    "pinyin": "wǎngluò",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "網路",
    "pinyin": "wǎnglù",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Internet / network",
    "ko": "인터넷·네트워크",
    "es": "Internet / red",
    "ja": "インターネット"
   },
   "note": {
    "en": "Listen for the ending: wǎngluò (Mainland) vs wǎnglù (Taiwan). Mobile data on the Mainland is 流量.",
    "ko": "끝소리가 달라요: wǎngluò(본토) vs wǎnglù(대만). 본토 휴대폰 데이터는 流量.",
    "es": "Fíjate en el final: wǎngluò (China continental) frente a wǎnglù (Taiwán).",
    "ja": "語尾が違います：本土はwǎngluò、台湾はwǎnglù。本土のモバイル通信は流量。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-19",
   "region": "tw",
   "scene": {
    "en": "Screen",
    "ko": "화면",
    "es": "Pantalla",
    "ja": "画面"
   },
   "a": {
    "hanzi": "屏幕",
    "pinyin": "píngmù",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "螢幕",
    "pinyin": "yíngmù",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Screen",
    "ko": "화면·스크린",
    "es": "Pantalla",
    "ja": "画面・スクリーン"
   },
   "note": {
    "en": "Both are understood; the Mainland prefers 屏幕, Taiwan 螢幕.",
    "ko": "둘 다 통해요. 본토는 屏幕, 대만은 螢幕.",
    "es": "Ambas se entienden: la China continental prefiere 屏幕 y Taiwán 螢幕.",
    "ja": "どちらも通じますが、本土は屏幕、台湾は螢幕。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-20",
   "region": "tw",
   "scene": {
    "en": "Mouse",
    "ko": "마우스",
    "es": "Ratón",
    "ja": "マウス"
   },
   "a": {
    "hanzi": "鼠标",
    "pinyin": "shǔbiāo",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "滑鼠",
    "pinyin": "huáshǔ",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Computer mouse",
    "ko": "마우스",
    "es": "Ratón (de ordenador)",
    "ja": "マウス"
   },
   "note": {
    "en": "Literally “rat marker” vs “sliding rat” — both nickname the computer mouse.",
    "ko": "글자 그대로 '쥐 표식' vs '미끄러지는 쥐' — 둘 다 마우스를 재치 있게 부르는 말이에요.",
    "es": "Literalmente «marcador de rata» frente a «rata deslizante»: ambos apodan al ratón.",
    "ja": "直訳すると「ネズミの印」と「滑るネズミ」。どちらもマウスの愛称です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-21",
   "region": "tw",
   "scene": {
    "en": "Printer",
    "ko": "프린터",
    "es": "Impresora",
    "ja": "プリンター"
   },
   "a": {
    "hanzi": "打印机",
    "pinyin": "dǎyìnjī",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "印表機",
    "pinyin": "yìnbǎojī",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Printer",
    "ko": "프린터",
    "es": "Impresora",
    "ja": "プリンター"
   },
   "note": {
    "en": "Mainland 打印机 vs Taiwan 印表機 — and the verb is 打印 vs 列印.",
    "ko": "본토 打印机 vs 대만 印表機 — 동사도 打印 vs 列印으로 달라요.",
    "es": "China continental: 打印机; Taiwán: 印表機. El verbo es 打印 frente a 列印.",
    "ja": "本土は打印机、台湾は印表機。動詞も打印と列印で違います。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-22",
   "region": "tw",
   "scene": {
    "en": "Software",
    "ko": "소프트웨어",
    "es": "Software",
    "ja": "ソフトウェア"
   },
   "a": {
    "hanzi": "软件",
    "pinyin": "ruǎnjiàn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "軟體",
    "pinyin": "ruǎntǐ",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Software",
    "ko": "소프트웨어",
    "es": "Software",
    "ja": "ソフトウェア"
   },
   "note": {
    "en": "One of the most obvious tech tells: Mainland 软件, Taiwan 軟體.",
    "ko": "가장 뚜렷한 기술 용어 차이: 본토 软件, 대만 軟體.",
    "es": "Una de las diferencias tecnológicas más claras: 软件 en la China continental, 軟體 en Taiwán.",
    "ja": "IT用語のわかりやすい違い：本土の软件、台湾の軟體。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-23",
   "region": "tw",
   "scene": {
    "en": "Video",
    "ko": "동영상",
    "es": "Vídeo",
    "ja": "動画"
   },
   "a": {
    "hanzi": "视频",
    "pinyin": "shìpín",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "影片",
    "pinyin": "yǐngpiàn",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Video",
    "ko": "동영상",
    "es": "Vídeo",
    "ja": "動画"
   },
   "note": {
    "en": "Mainland apps say 视频; Taiwan says 影片 — “short video” is 短视频 vs 短影片.",
    "ko": "본토 앱은 视频, 대만은 影片 — '숏폼'은 短视频 vs 短影片.",
    "es": "Las apps de la China continental dicen 视频; en Taiwán, 影片 («vídeo corto»: 短视频 vs 短影片).",
    "ja": "本土アプリは视频、台湾は影片。ショート動画は短视频と短影片。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-24",
   "region": "tw",
   "scene": {
    "en": "Text message",
    "ko": "문자 메시지",
    "es": "Mensaje de texto",
    "ja": "SMS・メッセージ"
   },
   "a": {
    "hanzi": "短信",
    "pinyin": "duǎnxìn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "簡訊",
    "pinyin": "jiǎnxùn",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Text message",
    "ko": "문자 메시지",
    "es": "Mensaje de texto",
    "ja": "ショートメッセージ"
   },
   "note": {
    "en": "To send one: 发短信 (Mainland) vs 傳簡訊 (Taiwan).",
    "ko": "보내기는 发短信(본토) vs 傳簡訊(대만).",
    "es": "Para enviarlo: 发短信 (China continental) frente a 傳簡訊 (Taiwán).",
    "ja": "送るときは本土が发短信、台湾が傳簡訊。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-25",
   "region": "tw",
   "scene": {
    "en": "Blog",
    "ko": "블로그",
    "es": "Blog",
    "ja": "ブログ"
   },
   "a": {
    "hanzi": "博客",
    "pinyin": "bókè",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "部落格",
    "pinyin": "bùluògé",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Blog",
    "ko": "블로그",
    "es": "Blog",
    "ja": "ブログ"
   },
   "note": {
    "en": "Mainland 博客 (bókè) is a sound-alike of “blog”; Taiwan 部落格 transliterates the same word.",
    "ko": "본토 博客(bókè)는 'blog'의 음차, 대만 部落格도 같은 단어를 음차한 말이에요.",
    "es": "El 博客 (bókè) de la China continental imita el sonido de «blog»; el 部落格 de Taiwán también lo translitera.",
    "ja": "本土の博客（bókè）は「blog」の音訳、台湾の部落格も同じ単語の音訳です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-26",
   "region": "tw",
   "scene": {
    "en": "Log in",
    "ko": "로그인",
    "es": "Iniciar sesión",
    "ja": "ログイン"
   },
   "a": {
    "hanzi": "登录",
    "pinyin": "dēnglù",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "登入",
    "pinyin": "dēngrù",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "To log in",
    "ko": "로그인하다",
    "es": "Iniciar sesión",
    "ja": "ログインする"
   },
   "note": {
    "en": "Mainland 登录 vs Taiwan 登入 — you'll see it on every Wi-Fi and app screen you meet.",
    "ko": "본토 登录 vs 대만 登入 — 와이파이·앱 화면에서 매일 보게 되는 단어예요.",
    "es": "China continental 登录 frente a Taiwán 登入: aparece en cada pantalla de Wi-Fi y app.",
    "ja": "本土は登录、台湾は登入。Wi-Fiやアプリの画面で必ず見かけます。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-27",
   "region": "tw",
   "scene": {
    "en": "To print",
    "ko": "인쇄하다",
    "es": "Imprimir",
    "ja": "印刷する"
   },
   "a": {
    "hanzi": "打印",
    "pinyin": "dǎyìn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "列印",
    "pinyin": "lièyìn",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "To print",
    "ko": "인쇄하다",
    "es": "Imprimir",
    "ja": "印刷する"
   },
   "note": {
    "en": "At a Taiwan convenience-store kiosk choose 列印; on the Mainland choose 打印.",
    "ko": "대만 편의점 키오스크에서는 列印, 본토에서는 打印를 고르세요.",
    "es": "En los quioscos de las tienditas de Taiwán elige 列印; en la China continental, 打印.",
    "ja": "台湾のコンビニ端末では列印、本土では打印を選びます。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-28",
   "region": "tw",
   "scene": {
    "en": "Traffic jam",
    "ko": "교통 체증",
    "es": "Atasco",
    "ja": "渋滞"
   },
   "a": {
    "hanzi": "堵车",
    "pinyin": "dǔchē",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "塞車",
    "pinyin": "sāichē",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Traffic jam",
    "ko": "차가 막히다·교통 체증",
    "es": "Atasco de tráfico",
    "ja": "渋滞"
   },
   "note": {
    "en": "Both are understood everywhere, but 堵车 dominates the Mainland and 塞車 Taiwan.",
    "ko": "둘 다 통해요. 하지만 본토는 堵车, 대만은 塞車가 압도적이에요.",
    "es": "Ambas se entienden, pero 堵车 domina en la China continental y 塞車 en Taiwán.",
    "ja": "どちらも通じますが、本土は堵车、台湾は塞車が主流です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-29",
   "region": "tw",
   "scene": {
    "en": "Garbage",
    "ko": "쓰레기",
    "es": "Basura",
    "ja": "ゴミ"
   },
   "a": {
    "hanzi": "垃圾",
    "pinyin": "lājī",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "垃圾",
    "pinyin": "lèsè",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Garbage / rubbish",
    "ko": "쓰레기",
    "es": "Basura",
    "ja": "ゴミ"
   },
   "note": {
    "en": "Same characters, different sound: lājī on the Mainland, lèsè in Taiwan — where the garbage truck plays music.",
    "ko": "같은 글자, 다른 소리: 본토는 lājī, 대만은 lèsè. 대만 쓰레기차는 음악을 틀며 다녀요.",
    "es": "Mismos caracteres, otro sonido: lājī en la China continental, lèsè en Taiwán, donde el camión de basura pasa con música.",
    "ja": "同じ汉字でも読みが違います：本土はlājī、台湾はlèsè。台湾のゴミ収集車は音楽を流して回ります。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-30",
   "region": "tw",
   "scene": {
    "en": "Hotel",
    "ko": "호텔",
    "es": "Hotel",
    "ja": "ホテル"
   },
   "a": {
    "hanzi": "酒店",
    "pinyin": "jiǔdiàn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "飯店",
    "pinyin": "fàndiàn",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Hotel",
    "ko": "호텔",
    "es": "Hotel",
    "ja": "ホテル"
   },
   "note": {
    "en": "Mainland 酒店 = hotel (in the south it can also mean a liquor shop); Taiwan 飯店 = hotel, while 酒店 can mean a bar.",
    "ko": "본토 酒店은 호텔(남부에서는 주류점 뜻도); 대만 飯店은 호텔이고 酒店는 바를 뜻하기도 해요.",
    "es": "En la China continental 酒店 = hotel (en el sur también tienda de licores); en Taiwán 飯店 = hotel y 酒店 puede ser un bar.",
    "ja": "本土の酒店はホテル（南部では酒屋の意味も）。台湾の飯店はホテルで、酒店はバーを指すことも。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-01",
   "region": "cantonese",
   "scene": {
    "en": "Thanks (for a service)",
    "ko": "감사(서비스에)",
    "es": "Gracias (por un servicio)",
    "ja": "ありがとう（サービスに）"
   },
   "a": {
    "hanzi": "谢谢",
    "pinyin": "xièxie",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "唔該",
    "pinyin": "m4 goi1",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "Thanks",
    "ko": "고마워요",
    "es": "Gracias",
    "ja": "ありがとう"
   },
   "note": {
    "en": "唔該 (m4 goi1) thanks someone for a service — ordering, holding a door. For a gift say 多謝 (do1 ze6).",
    "ko": "唔該(m4 goi1)는 주문·문 잡아주기 같은 호의에 하는 감사. 선물에는 多謝(do1 ze6)를 써요.",
    "es": "唔該 (m4 goi1) agradece un servicio (pedir, que te abran la puerta). Por un regalo se dice 多謝 (do1 ze6).",
    "ja": "唔該（m4 goi1）は注文やドアを押さえてもらった時などのお礼。贈り物には多謝（do1 ze6）を使います。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-cantonese-02",
   "region": "cantonese",
   "scene": {
    "en": "Sorry",
    "ko": "미안해요",
    "es": "Lo siento",
    "ja": "ごめんなさい"
   },
   "a": {
    "hanzi": "对不起",
    "pinyin": "duìbuqǐ",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "對唔住",
    "pinyin": "deoi3 m4 zyu6",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "Sorry",
    "ko": "죄송해요",
    "es": "Lo siento",
    "ja": "ごめんなさい"
   },
   "note": {
    "en": "對唔住 (deoi3 m4 zyu6) literally means “can't face you” — a real apology. For a small bump, 唔好意思 (m4 hou2 ji3 si1).",
    "ko": "對唔住는 '마주 볼 수 없다'는 뜻의 진지한 사과. 살짝 부딪혔을 때는 唔好意思(m4 hou2 ji3 si1).",
    "es": "對唔住 (deoi3 m4 zyu6) significa «no puedo mirarte a la cara»: una disculpa seria. Para un roce, 唔好意思.",
    "ja": "對唔住は「顔向けできない」という本格的なお詫び。軽い衝突には唔好意思（m4 hou2 ji3 si1）。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-cantonese-03",
   "region": "cantonese",
   "scene": {
    "en": "How much?",
    "ko": "얼마예요?",
    "es": "¿Cuánto cuesta?",
    "ja": "いくらですか？"
   },
   "a": {
    "hanzi": "多少钱？",
    "pinyin": "duōshao qián?",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "幾多錢？",
    "pinyin": "gei2 do1 cin2",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "How much?",
    "ko": "얼마예요?",
    "es": "¿Cuánto cuesta?",
    "ja": "いくらですか？"
   },
   "note": {
    "en": "幾多 (gei2 do1) = how much / how many — the Cantonese twin of 多少.",
    "ko": "幾多(gei2 do1)는 '얼마·몇' — 표준 중국어 多少의 광둥어 짝이에요.",
    "es": "幾多 (gei2 do1) = cuánto / cuántos: el gemelo cantonés de 多少.",
    "ja": "幾多（gei2 do1）は「いくら・いくつ」。標準中国語の多少に当たる広東語です。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-cantonese-04",
   "region": "cantonese",
   "scene": {
    "en": "Delicious",
    "ko": "맛있다",
    "es": "Delicioso",
    "ja": "美味しい"
   },
   "a": {
    "hanzi": "好吃",
    "pinyin": "hǎochī",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "好食",
    "pinyin": "hou2 sek6",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "Delicious",
    "ko": "맛있다",
    "es": "Delicioso",
    "ja": "美味しい"
   },
   "note": {
    "en": "Cantonese 食 (sek6) = eat, so 好食 (hou2 sek6) = tasty. For drinks it's 好飲 (hou2 jam2).",
    "ko": "광둥어 食(sek6)은 먹다, 그래서 好食(맛있다). 음료는 好飲(hou2 jam2).",
    "es": "En cantonés 食 (sek6) = comer, así que 好食 (hou2 sek6) = sabroso. Para bebidas, 好飲 (hou2 jam2).",
    "ja": "広東語の食（sek6）は食べる。だから好食（hou2 sek6）が美味しい。飲み物は好飲（hou2 jam2）。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-cantonese-05",
   "region": "cantonese",
   "scene": {
    "en": "Don't want",
    "ko": "안 필요해요",
    "es": "No quiero",
    "ja": "いりません"
   },
   "a": {
    "hanzi": "不要",
    "pinyin": "bú yào",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "唔要",
    "pinyin": "m4 jiu3",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "Don't want",
    "ko": "싫어요·필요 없어요",
    "es": "No quiero",
    "ja": "いりません"
   },
   "note": {
    "en": "唔 (m4) is the Cantonese “not” — it shows up in 唔該, 唔好 and 唔要.",
    "ko": "唔(m4)은 광둥어의 '안/~않다' — 唔該·唔好·唔要 모두 여기서 나와요.",
    "es": "唔 (m4) es el «no» cantonés: aparece en 唔該, 唔好 y 唔要.",
    "ja": "唔（m4）は広東語の「〜ない」。唔該・唔好・唔要のすべてに使われています。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-cantonese-06",
   "region": "cantonese",
   "scene": {
    "en": "Where are you?",
    "ko": "어디 있어요?",
    "es": "¿Dónde estás?",
    "ja": "どこにいるの？"
   },
   "a": {
    "hanzi": "你在哪里？",
    "pinyin": "nǐ zài nǎlǐ?",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "你喺邊度？",
    "pinyin": "nei5 hai2 bin1 dou6",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "Where are you?",
    "ko": "어디 있어요?",
    "es": "¿Dónde estás?",
    "ja": "どこにいるの？"
   },
   "note": {
    "en": "喺 (hai2) = at / in; 邊度 (bin1 dou6) = where — priceless when meeting friends in Hong Kong.",
    "ko": "喺(hai2)는 '~에 있다', 邊度(bin1 dou6)는 '어디' — 홍콩에서 친구 만날 때 필수.",
    "es": "喺 (hai2) = en; 邊度 (bin1 dou6) = dónde: imprescindible para encontrar a amigos en Hong Kong.",
    "ja": "喺（hai2）は「〜にいる」、邊度（bin1 dou6）は「どこ」。香港で待ち合わせに便利。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-07",
   "region": "cantonese",
   "scene": {
    "en": "What",
    "ko": "뭐",
    "es": "Qué",
    "ja": "何"
   },
   "a": {
    "hanzi": "什么",
    "pinyin": "shénme",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "乜嘢",
    "pinyin": "mat1 je5",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "What",
    "ko": "뭐",
    "es": "Qué",
    "ja": "何"
   },
   "note": {
    "en": "乜嘢 (mat1 je5) = what; in fast speech it shortens to 咩 (me1).",
    "ko": "乜嘢(mat1 je5)는 '뭐'. 빠른 말에서는 咩(me1)로 줄어요.",
    "es": "乜嘢 (mat1 je5) = qué; al hablar rápido se acorta a 咩 (me1).",
    "ja": "乜嘢（mat1 je5）は「何」。速く言うと咩（me1）に縮みます。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-08",
   "region": "cantonese",
   "scene": {
    "en": "OK / can",
    "ko": "돼요",
    "es": "Vale",
    "ja": "できる・OK"
   },
   "a": {
    "hanzi": "可以",
    "pinyin": "kěyǐ",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "得",
    "pinyin": "dak1",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "OK / can",
    "ko": "돼요·할 수 있어요",
    "es": "Vale / se puede",
    "ja": "できる・OK"
   },
   "note": {
    "en": "得 (dak1) = can / OK, and 唔得 (m4 dak1) = can't. One syllable answers anything.",
    "ko": "得(dak1)은 '된다·돼요', 唔得(m4 dak1)은 '안 돼요'. 한 음절로 모든 걸 답해요.",
    "es": "得 (dak1) = se puede / vale; 唔得 (m4 dak1) = no se puede. Una sílaba lo responde todo.",
    "ja": "得（dak1）は「できる・OK」、唔得（m4 dak1）は「できない」。1音節で何でも答えられます。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-09",
   "region": "cantonese",
   "scene": {
    "en": "A little",
    "ko": "조금",
    "es": "Un poquito",
    "ja": "少し"
   },
   "a": {
    "hanzi": "一点点",
    "pinyin": "yìdiǎndiǎn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "少少",
    "pinyin": "siu2 siu2",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "A little",
    "ko": "조금",
    "es": "Un poquito",
    "ja": "少し"
   },
   "note": {
    "en": "Repeating the word makes it small and cute: 少少 (siu2 siu2) = just a little.",
    "ko": "같은 말을 겹치면 '조금'이 돼요: 少少(siu2 siu2).",
    "es": "Repetir la palabra la hace pequeña y simpática: 少少 (siu2 siu2) = solo un poquito.",
    "ja": "言葉を重ねると「ほんの少し」の響きに：少少（siu2 siu2）。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-10",
   "region": "cantonese",
   "scene": {
    "en": "I really like it",
    "ko": "정말 좋아해요",
    "es": "Me gusta mucho",
    "ja": "とても好き"
   },
   "a": {
    "hanzi": "我很喜欢",
    "pinyin": "wǒ hěn xǐhuan",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "我好鍾意",
    "pinyin": "ngo5 hou2 zung1 ji3",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "I really like it",
    "ko": "정말 좋아해요",
    "es": "Me gusta mucho",
    "ja": "とても好きです"
   },
   "note": {
    "en": "鍾意 (zung1 ji3) = to like; 好 (hou2) before an adjective means “very”.",
    "ko": "鍾意(zung1 ji3)는 '좋아하다', 好(hou2)는 형용사 앞에서 '매우'.",
    "es": "鍾意 (zung1 ji3) = gustar; 好 (hou2) delante de un adjetivo = «muy». ",
    "ja": "鍾意（zung1 ji3）は「好き」、好（hou2）は形容詞の前で「とても」。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-shanghai-01",
   "region": "shanghai",
   "scene": {
    "en": "Hello",
    "ko": "안녕하세요",
    "es": "Hola",
    "ja": "こんにちは"
   },
   "a": {
    "hanzi": "你好",
    "pinyin": "nǐ hǎo",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "侬好",
    "pinyin": "nóng hǎo",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Hello",
    "ko": "안녕하세요",
    "es": "Hola",
    "ja": "こんにちは"
   },
   "note": {
    "en": "侬 (nóng) = you in Shanghainese — the city's most famous word. TTS reads it in Mandarin; listen for the local shape.",
    "ko": "侬(nóng)은 상하이어의 '너' — 이 도시를 대표하는 말이에요. 음성은 표준어로 읽히니 현지 어감은 글자로 느껴 보세요.",
    "es": "侬 (nóng) = tú en shanghainés, la palabra más famosa de la ciudad. El audio lee en mandarín estándar.",
    "ja": "侬（nóng）は上海語の「あなた」で、この街を代表する言葉。音声は標準語読みです。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-shanghai-02",
   "region": "shanghai",
   "scene": {
    "en": "We / us",
    "ko": "우리",
    "es": "Nosotros",
    "ja": "私たち"
   },
   "a": {
    "hanzi": "我们",
    "pinyin": "wǒmen",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "阿拉",
    "pinyin": "ālā",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "We / us",
    "ko": "우리",
    "es": "Nosotros",
    "ja": "私たち"
   },
   "note": {
    "en": "阿拉 (ālā) = we / our. Shanghainese kept its own pronouns through a century of Mandarin.",
    "ko": "阿拉(ālā)는 '우리'. 상하이어는 오랜 세월 표준어와 나란히 자기 대명사를 간직했어요.",
    "es": "阿拉 (ālā) = nosotros / nuestro. El shanghainés conservó sus propios pronombres.",
    "ja": "阿拉（ālā）は「私たち」。上海語は独自の代名詞を今も守っています。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-shanghai-03",
   "region": "shanghai",
   "scene": {
    "en": "What",
    "ko": "뭐",
    "es": "Qué",
    "ja": "何"
   },
   "a": {
    "hanzi": "什么",
    "pinyin": "shénme",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "啥",
    "pinyin": "sà",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "What",
    "ko": "뭐",
    "es": "Qué",
    "ja": "何"
   },
   "note": {
    "en": "啥 (sà) = what — also heard in Beijing speech; Shanghainese uses it the same way. Fast and light.",
    "ko": "啥(sà)는 '뭐' — 베이징 말에서도 듣고, 상하이어도 같은 방식으로 써요. 짧고 가볍게.",
    "es": "啥 (sà) = qué; también se oye en Pekín y el shanghainés lo usa igual, corto y ligero.",
    "ja": "啥（sà）は「何」。北京でも聞きますが、上海語も同じように使います。短く軽い響き。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-shanghai-04",
   "region": "shanghai",
   "scene": {
    "en": "Where",
    "ko": "어디",
    "es": "Dónde",
    "ja": "どこ"
   },
   "a": {
    "hanzi": "哪里",
    "pinyin": "nǎlǐ",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "啥地方",
    "pinyin": "sà dìfāng",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Where",
    "ko": "어디",
    "es": "Dónde",
    "ja": "どこ"
   },
   "note": {
    "en": "Literally “what place” — 啥地方 (sà dìfāng) = where in Shanghainese.",
    "ko": "글자 그대로 '무슨 곳' — 啥地方(sà dìfāng)은 상하이어의 '어디'.",
    "es": "Literalmente «qué lugar»: 啥地方 (sà dìfāng) = dónde en shanghainés.",
    "ja": "直訳は「何の場所」。啥地方（sà dìfāng）で上海語の「どこ」。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-shanghai-05",
   "region": "shanghai",
   "scene": {
    "en": "Very good",
    "ko": "아주 좋아요",
    "es": "Muy bueno",
    "ja": "とても良い"
   },
   "a": {
    "hanzi": "很好",
    "pinyin": "hěn hǎo",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "老好",
    "pinyin": "lǎo hǎo",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Very good",
    "ko": "아주 좋아요",
    "es": "Muy bueno",
    "ja": "とても良い"
   },
   "note": {
    "en": "老 (lǎo) before an adjective = “very” in Shanghainese: 老好, 老灵 (lǎo líng, very nice).",
    "ko": "상하이어에서 老(lǎo)는 형용사 앞에서 '매우': 老好, 老灵(아주 좋다).",
    "es": "En shanghainés, 老 (lǎo) delante de un adjetivo = «muy»: 老好, 老灵 (muy lindo).",
    "ja": "上海語では老（lǎo）が形容詞の前で「とても」：老好、老灵（とてもいい）。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-shanghai-06",
   "region": "shanghai",
   "scene": {
    "en": "Thank you",
    "ko": "고마워요",
    "es": "Gracias",
    "ja": "ありがとう"
   },
   "a": {
    "hanzi": "谢谢你",
    "pinyin": "xièxie nǐ",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "谢谢侬",
    "pinyin": "xiāxiā nóng",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Thank you",
    "ko": "고마워요",
    "es": "Gracias",
    "ja": "ありがとう"
   },
   "note": {
    "en": "Shanghai thanks = 谢谢侬 — the same thanks with the Shanghainese 侬 for “you”.",
    "ko": "상하이식 감사는 谢谢侬 — 侬('너')를 붙인 감사 인사예요.",
    "es": "El «gracias» de Shanghái es 谢谢侬, con el 侬 local por «tú».",
    "ja": "上海流のありがとうは谢谢侬。上海語の侬（あなた）を添えた言い方です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-shanghai-07",
   "region": "shanghai",
   "scene": {
    "en": "Goodbye",
    "ko": "안녕히 가세요",
    "es": "Adiós",
    "ja": "さようなら"
   },
   "a": {
    "hanzi": "再见",
    "pinyin": "zàijiàn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "再会",
    "pinyin": "zàihuì",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Goodbye / see you again",
    "ko": "안녕히 가세요·또 만나요",
    "es": "Adiós / hasta pronto",
    "ja": "さようなら・また会いましょう"
   },
   "note": {
    "en": "再会 (zàihuì) = “see you again” — still used in Shanghai and by older speakers.",
    "ko": "再会(zàihuì)는 '또 만나요' — 상하이와 어르신들이 즐겨 쓰는 작별 인사.",
    "es": "再会 (zàihuì) = «hasta que nos volvamos a ver»; se oye en Shanghái y entre mayores.",
    "ja": "再会（zàihuì）は「また会いましょう」。上海や年配の方が今も使います。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-shanghai-08",
   "region": "shanghai",
   "scene": {
    "en": "To play / hang out",
    "ko": "놀다",
    "es": "Jugar / salir",
    "ja": "遊ぶ"
   },
   "a": {
    "hanzi": "玩",
    "pinyin": "wán",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "白相",
    "pinyin": "bái xiàng",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "To play / go out for fun",
    "ko": "놀다·구경 다니다",
    "es": "Jugar / salir a divertirse",
    "ja": "遊ぶ・遊びに出かける"
   },
   "note": {
    "en": "白相 (bái xiàng) = to play or go out for fun — you'll hear it in old lanes and teahouses.",
    "ko": "白相(bái xiàng)은 '놀다·재미있게 다니다' — 옛 골목과 찻집에서 듣는 말.",
    "es": "白相 (bái xiàng) = jugar o salir a divertirse; se oye en callejones viejos y casas de té.",
    "ja": "白相（bái xiàng）は「遊ぶ・遊びに出かける」。古い路地や茶館で聞こえます。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-shanghai-09",
   "region": "shanghai",
   "scene": {
    "en": "To sleep",
    "ko": "자다",
    "es": "Dormir",
    "ja": "寝る"
   },
   "a": {
    "hanzi": "睡觉",
    "pinyin": "shuìjiào",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "困觉",
    "pinyin": "kùn jiào",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "To sleep",
    "ko": "자다",
    "es": "Dormir",
    "ja": "寝る"
   },
   "note": {
    "en": "困觉 (kùn jiào) = to sleep in Shanghainese; 困 (kùn) alone also means “sleepy”.",
    "ko": "困觉(kùn jiào)은 '자다'. 困(kùn) 하나만으로도 '졸리다'는 뜻.",
    "es": "困觉 (kùn jiào) = dormir en shanghainés; 困 (kùn) solo ya significa «tener sueño».",
    "ja": "困觉（kùn jiào）は上海語で「寝る」。困（kùn）だけでも「眠い」。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-shanghai-10",
   "region": "shanghai",
   "scene": {
    "en": "Child",
    "ko": "아이",
    "es": "Niño / niña",
    "ja": "子ども"
   },
   "a": {
    "hanzi": "小孩",
    "pinyin": "xiǎohái",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "小囡",
    "pinyin": "xiǎo nān",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Child",
    "ko": "아이·어린이",
    "es": "Niño / niña",
    "ja": "子ども"
   },
   "note": {
    "en": "小囡 (xiǎo nān) = little child — an affectionate Shanghainese word for any kid.",
    "ko": "小囡(xiǎo nān)은 '어린아이' — 상하이 사람들이 다정하게 쓰는 말이에요.",
    "es": "小囡 (xiǎo nān) = niño pequeño, palabra cariñosa del shanghainés.",
    "ja": "小囡（xiǎo nān）は「小さな子」。上海の優しい呼び方です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-beijing-01",
   "region": "beijing",
   "scene": {
    "en": "Here",
    "ko": "여기",
    "es": "Aquí",
    "ja": "ここ"
   },
   "a": {
    "hanzi": "这里",
    "pinyin": "zhèlǐ",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "这儿",
    "pinyin": "zhèr",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Here",
    "ko": "여기",
    "es": "Aquí",
    "ja": "ここ"
   },
   "note": {
    "en": "Beijing loves 儿化 (erhua): 这里 → 这儿, 那里 → 那儿. It sounds warm and local.",
    "ko": "베이징은 '얼화(儿化)' 사랑: 这里 → 这儿, 那里 → 那儿. 따뜻하고 현지 냄새가 나요.",
    "es": "Pekín adora el 儿化 (erhua): 这里 → 这儿, 那里 → 那儿. Suena cálido y local.",
    "ja": "北京は儿化（アール化）が大好き：这里→这儿、那里→那儿。温かく地元っぽい響きです。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-beijing-02",
   "region": "beijing",
   "scene": {
    "en": "Where",
    "ko": "어디",
    "es": "Dónde",
    "ja": "どこ"
   },
   "a": {
    "hanzi": "哪里",
    "pinyin": "nǎlǐ",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "哪儿",
    "pinyin": "nǎr",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Where",
    "ko": "어디",
    "es": "Dónde",
    "ja": "どこ"
   },
   "note": {
    "en": "哪儿 (nǎr) is the Beijing way to say 哪里 — “where?” with a little bounce.",
    "ko": "哪儿(nǎr)는 베이징식 哪里 — 통통 튀는 '어디?'.",
    "es": "哪儿 (nǎr) es el 哪里 de Pekín: «¿dónde?» con un saltito.",
    "ja": "哪儿（nǎr）は北京流の哪里。弾むような「どこ？」です。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-beijing-03",
   "region": "beijing",
   "scene": {
    "en": "A little",
    "ko": "조금",
    "es": "Un poco",
    "ja": "少し"
   },
   "a": {
    "hanzi": "一点",
    "pinyin": "yìdiǎn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "一点儿",
    "pinyin": "yìdiǎnr",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "A little",
    "ko": "조금",
    "es": "Un poco",
    "ja": "少し"
   },
   "note": {
    "en": "Adding 儿 (r) to 一点 gives 一点儿 — softer and very Beijing.",
    "ko": "一点에 儿(r)를 붙이면 一点儿 — 더 부드럽고 베이징 냄새가 나요.",
    "es": "Añadir 儿 (r) a 一点 da 一点儿: más suave y muy de Pekín.",
    "ja": "一点に儿（r）を付けると一点儿。やわらかく、とても北京らしい言い方です。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-beijing-04",
   "region": "beijing",
   "scene": {
    "en": "How",
    "ko": "어떻게",
    "es": "Cómo",
    "ja": "どう"
   },
   "a": {
    "hanzi": "怎么",
    "pinyin": "zěnme",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "咋",
    "pinyin": "zǎ",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "How / why",
    "ko": "어떻게·왜",
    "es": "Cómo",
    "ja": "どう・なぜ"
   },
   "note": {
    "en": "咋 (zǎ) = 怎么 in northern speech: 咋办? (what to do?), 咋样? (how's it going?).",
    "ko": "咋(zǎ)는 북방 말의 怎么: 咋办?(어떡해?), 咋样?(어때?).",
    "es": "咋 (zǎ) = 怎么 en el norte: 咋办? (¿qué hago?), 咋样? (¿qué tal?).",
    "ja": "咋（zǎ）は北方の怎么：咋办?（どうする？）、咋样?（どう？）。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-beijing-05",
   "region": "beijing",
   "scene": {
    "en": "Fun",
    "ko": "재미있다",
    "es": "Divertido",
    "ja": "楽しい"
   },
   "a": {
    "hanzi": "好玩",
    "pinyin": "hǎowán",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "好玩儿",
    "pinyin": "hǎowánr",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Fun",
    "ko": "재미있다",
    "es": "Divertido",
    "ja": "楽しい"
   },
   "note": {
    "en": "儿化 on 好玩 gives 好玩儿 (hǎowánr) — the classic Beijing “super fun”.",
    "ko": "好玩에 儿화를 붙인 好玩儿 — 베이징식 '재밌다'.",
    "es": "Con 儿化, 好玩 se vuelve 好玩儿 (hǎowánr): el clásico «qué divertido» de Pekín.",
    "ja": "好玩に儿化を付けた好玩儿（hǎowánr）が北京流の「楽しい」。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-beijing-06",
   "region": "beijing",
   "scene": {
    "en": "No problem",
    "ko": "괜찮아요",
    "es": "No pasa nada",
    "ja": "大丈夫"
   },
   "a": {
    "hanzi": "没关系",
    "pinyin": "méi guānxi",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "没事儿",
    "pinyin": "méishìr",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "No problem / it's nothing",
    "ko": "괜찮아요",
    "es": "No pasa nada",
    "ja": "大丈夫・何でもない"
   },
   "note": {
    "en": "没事儿 (méishìr) is the casual Beijing “no worries” — warmer and looser than 没关系.",
    "ko": "没事儿(méishìr)는 베이징식 '아무것도 아니야' — 没关系보다 편하고 정감 있게 들려요.",
    "es": "没事儿 (méishìr) es el «no pasa nada» informal de Pekín, más cálido que 没关系.",
    "ja": "没事儿（méishìr）は北京のくだけた「大丈夫」。没关系より親しみやすい表現です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-beijing-07",
   "region": "beijing",
   "scene": {
    "en": "To chat",
    "ko": "수다 떨다",
    "es": "Charlar",
    "ja": "おしゃべりする"
   },
   "a": {
    "hanzi": "聊天",
    "pinyin": "liáotiān",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "聊天儿",
    "pinyin": "liáotiānr",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "To chat",
    "ko": "수다 떨다·이야기 나누다",
    "es": "Charlar",
    "ja": "おしゃべりする"
   },
   "note": {
    "en": "聊天儿 (liáotiānr) = “chat” in Beijing; in the Northeast it's 唠嗑 (làokē).",
    "ko": "聊天儿는 베이징식 '수다'. 동북 지방에서는 唠嗑(làokē).",
    "es": "聊天儿 (liáotiānr) = charlar en Pekín; en el noreste es 唠嗑 (làokē).",
    "ja": "聊天儿（liáotiānr）は北京流の「おしゃべり」。東北では唠嗑（làokē）。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-beijing-08",
   "region": "beijing",
   "scene": {
    "en": "Immediately",
    "ko": "즉시",
    "es": "De inmediato",
    "ja": "すぐに"
   },
   "a": {
    "hanzi": "立刻",
    "pinyin": "lìkè",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "立马",
    "pinyin": "lìmǎ",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Immediately",
    "ko": "즉시·바로",
    "es": "De inmediato",
    "ja": "すぐに"
   },
   "note": {
    "en": "立马 (lìmǎ) = 立刻, colloquial and northern — “right away”.",
    "ko": "立马(lìmǎ)는 立刻의 구어 북방어 — '바로'. ",
    "es": "立马 (lìmǎ) = 立刻, coloquial del norte: «ahora mismo». ",
    "ja": "立马（lìmǎ）は立刻のくだけた北方語。「すぐに」"
   },
   "tier": "pro"
  },
  {
   "id": "dl-beijing-09",
   "region": "beijing",
   "scene": {
    "en": "Super good",
    "ko": "엄청 좋아요",
    "es": "Buenísimo",
    "ja": "超良い"
   },
   "a": {
    "hanzi": "很好",
    "pinyin": "hěn hǎo",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "倍儿好",
    "pinyin": "bèir hǎo",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Super good",
    "ko": "엄청 좋아요",
    "es": "Buenísimo",
    "ja": "超良い"
   },
   "note": {
    "en": "倍儿 (bèir) = “extra / super” in Beijing slang: 倍儿香, 倍儿爽.",
    "ko": "倍儿(bèir)는 베이징 은어로 '훨씬·엄청': 倍儿香, 倍儿爽.",
    "es": "倍儿 (bèir) = «súper» en la jerga de Pekín: 倍儿香, 倍儿爽.",
    "ja": "倍儿（bèir）は北京スラングで「めっちゃ」：倍儿香、倍儿爽。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-beijing-10",
   "region": "beijing",
   "scene": {
    "en": "Don't rush",
    "ko": "서두르지 마세요",
    "es": "No te apures",
    "ja": "急がないで"
   },
   "a": {
    "hanzi": "别着急",
    "pinyin": "bié zháojí",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "甭着急",
    "pinyin": "béng zháojí",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Don't rush / no need to worry",
    "ko": "서두르지 마세요·걱정 마세요",
    "es": "No te apures",
    "ja": "急がないで"
   },
   "note": {
    "en": "甭 (béng) is a Beijing contraction of 不用 (búyòng) = don't need to: 甭客气 (no need to be polite).",
    "ko": "甭(béng)은 不用(búyòng)의 베이징 축약형: 甭客气(사양 말고).",
    "es": "甭 (béng) es la contracción pekinesa de 不用 (búyòng) = no hace falta: 甭客气.",
    "ja": "甭（béng）は不用（búyòng）の北京式短縮：甭客气（遠慮はいらない）。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-31",
   "region": "tw",
   "scene": {
    "en": "Orange",
    "ko": "오렌지",
    "es": "Naranja",
    "ja": "オレンジ"
   },
   "a": {
    "hanzi": "橙子",
    "pinyin": "chéngzi",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "柳丁",
    "pinyin": "liǔdīng",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Orange",
    "ko": "오렌지",
    "es": "Naranja",
    "ja": "オレンジ"
   },
   "note": {
    "en": "In the Mainland it's 橙子; in Taiwan 柳丁 (from 柳橙) — a glass of orange juice is 柳丁汁 on every breakfast-shop menu.",
    "ko": "본토는 橙子, 대만은 柳丁(柳橙에서 온 말)이에요. 아침 식당 메뉴의 오렌지주스는 柳丁汁이에요.",
    "es": "En la China continental es 橙子; en Taiwán, 柳丁: el zumo de naranja es 柳丁汁 en cualquier desayunador.",
    "ja": "本土では橙子、台湾では柳丁。朝ごはん屋のオレンジジュースは柳丁汁です。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-tw-32",
   "region": "tw",
   "scene": {
    "en": "Kiwi",
    "ko": "키위",
    "es": "Kiwi",
    "ja": "キウイ"
   },
   "a": {
    "hanzi": "猕猴桃",
    "pinyin": "míhóutáo",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "奇異果",
    "pinyin": "qíyìguǒ",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Kiwi fruit",
    "ko": "키위",
    "es": "Kiwi",
    "ja": "キウイフルーツ"
   },
   "note": {
    "en": "Taiwan took 奇異果 from the English “kiwi”; the Mainland’s 猕猴桃 is the older Chinese name.",
    "ko": "대만은 영어 'kiwi'에서 온 奇異果를 쓰고, 본토의 猕猴桃는 더 오래된 중국어 이름이에요.",
    "es": "Taiwán adoptó 奇異果 del inglés «kiwi»; el 猕猴桃 del continente es el nombre chino más antiguo.",
    "ja": "台湾は英語「kiwi」から奇異果、本土の猕猴桃は古くからの中国語名です。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-tw-33",
   "region": "tw",
   "scene": {
    "en": "Cabbage",
    "ko": "양배추",
    "es": "Col",
    "ja": "キャベツ"
   },
   "a": {
    "hanzi": "卷心菜",
    "pinyin": "juǎnxīncài",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "高麗菜",
    "pinyin": "gāolìcài",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Cabbage",
    "ko": "양배추",
    "es": "Col",
    "ja": "キャベツ"
   },
   "note": {
    "en": "Taiwan 高麗菜 is on every bento and hotpot menu; the Mainland says 卷心菜 or 包菜.",
    "ko": "대만 高麗菜는 도시락·훠궈 메뉴에 빠지지 않아요. 본토는 卷心菜 또는 包菜예요.",
    "es": "La 高麗菜 taiwanesa está en todos los bentos y hotpots; en el continente es 卷心菜 o 包菜.",
    "ja": "台湾の高麗菜はお弁当にも火鍋にも必ず登場。本土では卷心菜か包菜です。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-tw-34",
   "region": "tw",
   "scene": {
    "en": "Broccoli",
    "ko": "브로콜리",
    "es": "Brócoli",
    "ja": "ブロッコリー"
   },
   "a": {
    "hanzi": "西兰花",
    "pinyin": "xīlánhuā",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "花椰菜",
    "pinyin": "huāyēcài",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Broccoli",
    "ko": "브로콜리",
    "es": "Brócoli",
    "ja": "ブロッコリー"
   },
   "note": {
    "en": "In Taiwan 花椰菜 usually means broccoli (白花椰菜 is cauliflower); the Mainland calls broccoli 西兰花.",
    "ko": "대만에서 花椰菜는 보통 브로콜리(白花椰菜는 콜리플라워), 본토는 西兰花예요.",
    "es": "En Taiwán 花椰菜 suele ser brócoli (白花椰菜 es coliflor); en el continente el brócoli es 西兰花.",
    "ja": "台湾の花椰菜はふつうブロッコリー（白花椰菜はカリフラワー）。本土では西兰花です。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-tw-35",
   "region": "tw",
   "scene": {
    "en": "Sweet potato",
    "ko": "고구마",
    "es": "Boniato",
    "ja": "さつまいも"
   },
   "a": {
    "hanzi": "红薯",
    "pinyin": "hóngshǔ",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "地瓜",
    "pinyin": "dìguā",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Sweet potato",
    "ko": "고구마",
    "es": "Boniato",
    "ja": "さつまいも"
   },
   "note": {
    "en": "Taiwan night markets sell 地瓜球 (sweet-potato balls) everywhere; the Mainland says 红薯 (or 地瓜 in the north).",
    "ko": "대만 야시장에는 地瓜球(고구마볼)이 어디에나 있어요. 본토는 红薯(북방은 地瓜)예요.",
    "es": "En los mercados nocturnos de Taiwán venden 地瓜球 por todas partes; en el continente es 红薯 (o 地瓜 en el norte).",
    "ja": "台湾の夜市では地瓜球がどこにでも。本土では红薯（北部では地瓜）です。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-tw-36",
   "region": "tw",
   "scene": {
    "en": "Popsicle",
    "ko": "아이스바",
    "es": "Polo helado",
    "ja": "アイスキャンディー"
   },
   "a": {
    "hanzi": "冰棍",
    "pinyin": "bīnggùn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "冰棒",
    "pinyin": "bīngbàng",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Popsicle / ice lolly",
    "ko": "아이스바",
    "es": "Polo helado",
    "ja": "アイスキャンディー"
   },
   "note": {
    "en": "At a Taiwan convenience store ask for 冰棒; Mainland freezer signs say 冰棍 or 冰糕.",
    "ko": "대만 편의점에서는 冰棒, 본토 냉동고에는 冰棍·冰糕라고 써 있어요.",
    "es": "En una tienda de Taiwán pide 冰棒; en el continente el congelador dice 冰棍 o 冰糕.",
    "ja": "台湾のコンビニでは冰棒、本土の冷凍ケースには冰棍・冰糕と書いてあります。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-37",
   "region": "tw",
   "scene": {
    "en": "Potato chips",
    "ko": "감자칩",
    "es": "Patatas fritas",
    "ja": "ポテトチップス"
   },
   "a": {
    "hanzi": "薯片",
    "pinyin": "shǔpiàn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "洋芋片",
    "pinyin": "yángyùpiàn",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Potato chips / crisps",
    "ko": "감자칩",
    "es": "Patatas fritas",
    "ja": "ポテトチップス"
   },
   "note": {
    "en": "Taiwan uses 洋芋 for potato in snacks, so chips are 洋芋片; the Mainland says 薯片.",
    "ko": "대만은 과자에서 감자를 洋芋라고 해서 감자칩이 洋芋片이에요. 본토는 薯片.",
    "es": "En Taiwán la patata de los snacks es 洋芋, así que las patatas fritas son 洋芋片; en el continente, 薯片.",
    "ja": "台湾ではスナックのジャガイモを洋芋というので、ポテトチップスは洋芋片。本土は薯片です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-38",
   "region": "tw",
   "scene": {
    "en": "Plastic bag",
    "ko": "비닐봉지",
    "es": "Bolsa de plástico",
    "ja": "レジ袋"
   },
   "a": {
    "hanzi": "塑料袋",
    "pinyin": "sùliàodài",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "塑膠袋",
    "pinyin": "sùjiāodài",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Plastic bag",
    "ko": "비닐봉지",
    "es": "Bolsa de plástico",
    "ja": "レジ袋"
   },
   "note": {
    "en": "Taiwan calls it 塑膠袋 (膠 vs 料) and many shops charge for one — bring your own bag.",
    "ko": "대만은 塑膠袋라고 해요(胶 대신 膠). 많은 가게가 봉지 값을 받으니 장바구니를 챙기세요.",
    "es": "En Taiwán se dice 塑膠袋 (膠 en vez de 料) y muchas tiendas cobran por ella: lleva tu bolsa.",
    "ja": "台湾では塑膠袋（胶ではなく膠）と言い、有料の店も多いのでマイバッグを持ちましょう。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-39",
   "region": "tw",
   "scene": {
    "en": "Panda",
    "ko": "판다",
    "es": "Panda",
    "ja": "パンダ"
   },
   "a": {
    "hanzi": "熊猫",
    "pinyin": "xióngmāo",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "貓熊",
    "pinyin": "māoxióng",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Giant panda",
    "ko": "판다",
    "es": "Oso panda",
    "ja": "パンダ"
   },
   "note": {
    "en": "Taiwan says 貓熊 — literally “cat bear”, in the opposite order; the Taipei Zoo’s pandas are 大貓熊.",
    "ko": "대만은 貓熊(고양이 곰)이라고 순서를 바꿔 불러요. 타이베이 동물원 판다는 大貓熊예요.",
    "es": "En Taiwán dicen 貓熊 («oso gato», al revés); los pandas del zoo de Taipéi son 大貓熊.",
    "ja": "台湾では貓熊（猫＋熊、順序が逆）。台北動物園のパンダは大貓熊です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-40",
   "region": "tw",
   "scene": {
    "en": "Elementary school",
    "ko": "초등학교",
    "es": "Escuela primaria",
    "ja": "小学校"
   },
   "a": {
    "hanzi": "小学",
    "pinyin": "xiǎoxué",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "國小",
    "pinyin": "guóxiǎo",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Elementary school",
    "ko": "초등학교",
    "es": "Escuela primaria",
    "ja": "小学校"
   },
   "note": {
    "en": "Taiwan schools run 國小 → 國中 → 高中; the Mainland says 小学 → 初中 → 高中.",
    "ko": "대만 학제는 國小 → 國中 → 高中, 본토는 小学 → 初中 → 高中이에요.",
    "es": "En Taiwán la escuela va 國小 → 國中 → 高中; en el continente, 小学 → 初中 → 高中.",
    "ja": "台湾は國小→國中→高中、本土は小学→初中→高中。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-41",
   "region": "tw",
   "scene": {
    "en": "Junior high school",
    "ko": "중학교",
    "es": "Instituto",
    "ja": "中学校"
   },
   "a": {
    "hanzi": "初中",
    "pinyin": "chūzhōng",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "國中",
    "pinyin": "guózhōng",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Junior high school",
    "ko": "중학교",
    "es": "Escuela secundaria",
    "ja": "中学校"
   },
   "note": {
    "en": "After 國小, Taiwanese kids go to 國中; the Mainland’s three years are called 初中.",
    "ko": "國小 다음은 대만에서 國中, 본토에서는 3년 과정을 初中이라고 해요.",
    "es": "Tras la 國小, en Taiwán se pasa a 國中; los tres años del continente se llaman 初中.",
    "ja": "國小の次は台湾で國中、本土の3年間は初中と呼びます。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-42",
   "region": "tw",
   "scene": {
    "en": "Kindergarten",
    "ko": "유치원",
    "es": "Jardín de infancia",
    "ja": "幼稚園"
   },
   "a": {
    "hanzi": "幼儿园",
    "pinyin": "yòu'éryuán",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "幼稚園",
    "pinyin": "yòuzhìyuán",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Kindergarten",
    "ko": "유치원",
    "es": "Jardín de infancia",
    "ja": "幼稚園"
   },
   "note": {
    "en": "Taiwan’s 幼稚園 uses different characters from 幼儿园; both refer to preschool (often 幼兒園 today).",
    "ko": "대만 幼稚園은 幼儿园과 글자가 달라요. 둘 다 유치원이고, 요즘은 幼兒園도 많이 써요.",
    "es": "La 幼稚園 taiwanesa usa caracteres distintos de 幼儿园; ambas son preescolar (hoy también 幼兒園).",
    "ja": "台湾の幼稚園は幼儿园と字が違うだけで同じ幼稚園。近年は幼兒園も使われます。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-43",
   "region": "tw",
   "scene": {
    "en": "Convenience store",
    "ko": "편의점",
    "es": "Tienda de conveniencia",
    "ja": "コンビニ"
   },
   "a": {
    "hanzi": "便利店",
    "pinyin": "biànlìdiàn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "超商",
    "pinyin": "chāoshāng",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Convenience store",
    "ko": "편의점",
    "es": "Tienda de conveniencia",
    "ja": "コンビニ"
   },
   "note": {
    "en": "In Taiwan everyone says 超商 (short for 便利商店) — and they print, pay bills and collect parcels too.",
    "ko": "대만에서는 超商(편의점)이라고 줄여 불러요. 인쇄·공과금·택배 수령까지 해요.",
    "es": "En Taiwán todos dicen 超商 (forma corta de 便利商店): también imprimen, pagan recibos y reciben paquetes.",
    "ja": "台湾ではみんな超商（便利商店の略）。印刷、公共料金の支払い、荷物の受け取りもできます。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-44",
   "region": "tw",
   "scene": {
    "en": "Home delivery",
    "ko": "택배",
    "es": "Entrega a domicilio",
    "ja": "宅配便"
   },
   "a": {
    "hanzi": "快递",
    "pinyin": "kuàidì",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "宅配",
    "pinyin": "zháipèi",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Parcel / home delivery",
    "ko": "택배",
    "es": "Paquete / envío a domicilio",
    "ja": "宅配便"
   },
   "note": {
    "en": "Taiwan says 宅配 for home delivery; picking parcels up at a convenience store (超商取貨) is the local habit.",
    "ko": "대만은 집배송을 宅配라고 해요. 편의점에서 찾는 超商取貨가 현지 문화예요.",
    "es": "En Taiwán el reparto a domicilio es 宅配; recoger el paquete en una tienda (超商取貨) es lo habitual.",
    "ja": "台湾では宅配といい、コンビニで荷物を受け取る超商取貨が定着しています。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-45",
   "region": "tw",
   "scene": {
    "en": "Photocopy",
    "ko": "복사",
    "es": "Fotocopia",
    "ja": "コピー"
   },
   "a": {
    "hanzi": "复印",
    "pinyin": "fùyìn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "影印",
    "pinyin": "yǐngyìn",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "To photocopy",
    "ko": "복사하다",
    "es": "Fotocopiar",
    "ja": "コピーする"
   },
   "note": {
    "en": "Around Taiwan universities you’ll see 影印店 everywhere; on the Mainland it’s a 复印店.",
    "ko": "대만 대학가에는 影印店(복사집)이 많아요. 본토는 复印店이에요.",
    "es": "Junto a las universidades de Taiwán abundan las 影印店; en el continente son 复印店.",
    "ja": "台湾の大学の近くには影印店がいっぱい。本土では复印店です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-46",
   "region": "tw",
   "scene": {
    "en": "Top up",
    "ko": "충전",
    "es": "Recargar",
    "ja": "チャージ"
   },
   "a": {
    "hanzi": "充值",
    "pinyin": "chōngzhí",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "儲值",
    "pinyin": "chǔzhí",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "To top up (a card / balance)",
    "ko": "충전하다",
    "es": "Recargar (una tarjeta)",
    "ja": "チャージする"
   },
   "note": {
    "en": "In Taiwan you 儲值 an EasyCard (悠遊卡) at the metro station; the Mainland’s word is 充值.",
    "ko": "대만에서는 지하철역에서 이지카드를 儲值(충전)해요. 본토는 充值이에요.",
    "es": "En Taiwán se hace 儲值 de la tarjeta EasyCard (悠遊卡) en el metro; en el continente se dice 充值.",
    "ja": "台湾では地下鉄の駅で悠遊カードを儲值（チャージ）。本土では充值です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-47",
   "region": "tw",
   "scene": {
    "en": "ATM",
    "ko": "현금인출기",
    "es": "Cajero automático",
    "ja": "ATM"
   },
   "a": {
    "hanzi": "取款机",
    "pinyin": "qǔkuǎnjī",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "提款機",
    "pinyin": "tíkuǎnjī",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "ATM / cash machine",
    "ko": "현금인출기",
    "es": "Cajero automático",
    "ja": "ATM"
   },
   "note": {
    "en": "Taiwan’s 提款機 (or just ATM) is the Mainland’s 取款机 — look for the bank logo on the street.",
    "ko": "대만은 提款機(또는 ATM), 본토는 取款机이에요. 거리에서 은행 로고를 찾으세요.",
    "es": "La 提款機 (o ATM) de Taiwán es la 取款机 del continente: busca el logo del banco en la calle.",
    "ja": "台湾の提款機（またはATM）は本土の取款机。街で銀行のロゴを探しましょう。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-48",
   "region": "tw",
   "scene": {
    "en": "Pharmacy",
    "ko": "약국",
    "es": "Farmacia",
    "ja": "薬局"
   },
   "a": {
    "hanzi": "药店",
    "pinyin": "yàodiàn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "藥局",
    "pinyin": "yàojú",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Pharmacy",
    "ko": "약국",
    "es": "Farmacia",
    "ja": "薬局"
   },
   "note": {
    "en": "In Taiwan ask for a 藥局; the green-cross shops on the Mainland are 药店.",
    "ko": "대만에서는 藥局을 찾으세요. 본토의 초록 십자 가게는 药店예요.",
    "es": "En Taiwán busca una 藥局; en el continente, las tiendas de cruz verde son 药店.",
    "ja": "台湾では藥局を探しましょう。本土の緑の十字の店は药店です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-49",
   "region": "tw",
   "scene": {
    "en": "Health insurance",
    "ko": "건강보험",
    "es": "Seguro médico",
    "ja": "健康保険"
   },
   "a": {
    "hanzi": "医保",
    "pinyin": "yībǎo",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "健保",
    "pinyin": "jiànbǎo",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Health insurance",
    "ko": "건강보험",
    "es": "Seguro médico",
    "ja": "健康保険"
   },
   "note": {
    "en": "Taiwan’s famous 全民健保 (NHI) is shortened to 健保; the Mainland’s is 医保.",
    "ko": "대만의 유명한 全民健保(NHI)를 健保라고 줄여요. 본토는 医保예요.",
    "es": "El famoso 全民健保 (NHI) de Taiwán se abrevia 健保; en el continente es 医保.",
    "ja": "台湾の有名な全民健保（NHI）は健保と略します。本土は医保です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-50",
   "region": "tw",
   "scene": {
    "en": "IV drip",
    "ko": "링거",
    "es": "Suero intravenoso",
    "ja": "点滴"
   },
   "a": {
    "hanzi": "输液",
    "pinyin": "shūyè",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "打點滴",
    "pinyin": "dǎ diǎndī",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "To get an IV drip",
    "ko": "링거를 맞다",
    "es": "Poner suero",
    "ja": "点滴をする"
   },
   "note": {
    "en": "A clinic in Taiwan will say 打點滴 (or 吊點滴); the Mainland says 输液 or 打点滴.",
    "ko": "대만 병원에서는 打點滴(或 吊點滴)이라고 해요. 본토는 输液 또는 打点滴예요.",
    "es": "En Taiwán dicen 打點滴 (o 吊點滴); en el continente, 输液 o 打点滴.",
    "ja": "台湾の病院では打點滴（または吊點滴）。本土では输液か打点滴です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-11",
   "region": "cantonese",
   "scene": {
    "en": "Good morning",
    "ko": "좋은 아침",
    "es": "Buenos días",
    "ja": "おはよう"
   },
   "a": {
    "hanzi": "早上好",
    "pinyin": "zǎo shang hǎo",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "早晨",
    "pinyin": "zou2 san4",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "Good morning",
    "ko": "좋은 아침",
    "es": "Buenos días",
    "ja": "おはようございます"
   },
   "note": {
    "en": "Cantonese 早晨 (zou2 san4) is used all morning long in Hong Kong; 早安 sounds more written.",
    "ko": "홍콩에서는 오전 내내 早晨(zou2 san4)이라고 해요. 早安은 더 글로 느껴져요.",
    "es": "El 早晨 (zou2 san4) cantonés se usa toda la mañana en Hong Kong; 早安 suena más escrito.",
    "ja": "香港では午前中ずっと早晨（zou2 san4）。早安は書き言葉寄りです。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-12",
   "region": "cantonese",
   "scene": {
    "en": "Good night",
    "ko": "안녕히 주무세요",
    "es": "Buenas noches",
    "ja": "おやすみなさい"
   },
   "a": {
    "hanzi": "晚安",
    "pinyin": "wǎn'ān",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "早唞",
    "pinyin": "zou2 tau2",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "Good night / sleep well",
    "ko": "안녕히 주무세요",
    "es": "Buenas noches",
    "ja": "おやすみ"
   },
   "note": {
    "en": "早唞 literally means “rest early” — what Hongkongers say when saying goodnight.",
    "ko": "早唞는 '일찍 쉬세요'라는 뜻으로, 홍콩 사람들이 잘 자라는 인사로 써요.",
    "es": "早唞 significa literalmente «descansa pronto»: lo que dicen en Hong Kong al dar las buenas noches.",
    "ja": "早唞は「早く休んで」の意味で、香港でおやすみの挨拶として使います。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-13",
   "region": "cantonese",
   "scene": {
    "en": "Why",
    "ko": "왜",
    "es": "Por qué",
    "ja": "なぜ"
   },
   "a": {
    "hanzi": "为什么",
    "pinyin": "wèishénme",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "點解",
    "pinyin": "dim2 gaai2",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "Why",
    "ko": "왜",
    "es": "Por qué",
    "ja": "なぜ"
   },
   "note": {
    "en": "點解 (dim2 gaai2) is the everyday Cantonese “why” — you’ll hear it in every HK conversation.",
    "ko": "點解(dim2 gaai2)는 홍콩 일상 광둥어의 '왜'예요. 홍콩 대화에서 늘 들어요.",
    "es": "點解 (dim2 gaai2) es el «por qué» cotidiano en cantonés: se oye en toda conversación de Hong Kong.",
    "ja": "點解（dim2 gaai2）は香港の日常会話の「なぜ」。いつでも耳にします。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-14",
   "region": "cantonese",
   "scene": {
    "en": "It's okay",
    "ko": "괜찮아요",
    "es": "No pasa nada",
    "ja": "大丈夫です"
   },
   "a": {
    "hanzi": "没关系",
    "pinyin": "méi guānxi",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "唔緊要",
    "pinyin": "m4 gan2 jiu3",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "Never mind / it's okay",
    "ko": "괜찮아요",
    "es": "No importa",
    "ja": "気にしないで"
   },
   "note": {
    "en": "唔緊要 (m4 gan2 jiu3) = never mind; 唔使客氣 is “you're welcome”.",
    "ko": "唔緊要(m4 gan2 jiu3)는 '괜찮아요', 唔使客氣는 '천만에요'예요.",
    "es": "唔緊要 (m4 gan2 jiu3) = no importa; 唔使客氣 es «de nada».",
    "ja": "唔緊要（m4 gan2 jiu3）は「気にしないで」、唔使客氣は「どういたしまして」。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-15",
   "region": "cantonese",
   "scene": {
    "en": "Now",
    "ko": "지금",
    "es": "Ahora",
    "ja": "今"
   },
   "a": {
    "hanzi": "现在",
    "pinyin": "xiànzài",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "而家",
    "pinyin": "ji4 gaa1",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "Now",
    "ko": "지금",
    "es": "Ahora",
    "ja": "今"
   },
   "note": {
    "en": "Cantonese speakers say 而家 (ji4 gaa1) for “now”; 現在 appears mostly in formal writing.",
    "ko": "광둥어에서는 '지금'을 而家(ji4 gaa1)라고 해요. 現在는 주로 격식체 글이에요.",
    "es": "En cantonés «ahora」 es 而家 (ji4 gaa1); 現在 aparece sobre todo por escrito y formal.",
    "ja": "広東語の「今」は而家（ji4 gaa1）。現在は主に書き言葉です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-16",
   "region": "cantonese",
   "scene": {
    "en": "The bill, please",
    "ko": "계산서 주세요",
    "es": "La cuenta, por favor",
    "ja": "お会計お願いします"
   },
   "a": {
    "hanzi": "买单",
    "pinyin": "mǎidān",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "埋單",
    "pinyin": "maai4 daan1",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "The bill, please",
    "ko": "계산서 주세요",
    "es": "La cuenta, por favor",
    "ja": "お勘定をお願いします"
   },
   "note": {
    "en": "In a Hong Kong restaurant call 埋單 (maai4 daan1) when you want the bill; 結賬 is also heard.",
    "ko": "홍콩 식당에서는 계산할 때 埋單(maai4 daan1)이라고 해요. 結賬도 들어요.",
    "es": "En un restaurante de Hong Kong pide 埋單 (maai4 daan1) para pagar; también se oye 結賬.",
    "ja": "香港のレストランではお会計のとき埋單（maai4 daan1）。結賬も聞きます。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-17",
   "region": "cantonese",
   "scene": {
    "en": "A bit cheaper",
    "ko": "조금 더 싸게",
    "es": "Un poco más barato",
    "ja": "もう少し安く"
   },
   "a": {
    "hanzi": "便宜一点",
    "pinyin": "piányi yìdiǎn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "平啲",
    "pinyin": "peng4 di1",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "A bit cheaper",
    "ko": "조금 더 싸게",
    "es": "Un poco más barato",
    "ja": "もう少し安く"
   },
   "note": {
    "en": "平 (peng4) = cheap, 啲 (di1) = a bit — the market bargaining line in Hong Kong.",
    "ko": "平(peng4)은 '싸다', 啲(di1)은 '조금' — 홍콩 시장 흥정 표현이에요.",
    "es": "平 (peng4) = barato y 啲 (di1) = un poco: la frase para regatear en los mercados de Hong Kong.",
    "ja": "平（peng4）は安い、啲（di1）は少し。香港の市場での値切り文句です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-18",
   "region": "cantonese",
   "scene": {
    "en": "Don't have / there isn't",
    "ko": "없어요",
    "es": "No hay / no tengo",
    "ja": "ない"
   },
   "a": {
    "hanzi": "没有",
    "pinyin": "méiyǒu",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "冇",
    "pinyin": "mou5",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "Don't have / there isn't any",
    "ko": "없다",
    "es": "No hay / no tener",
    "ja": "ない"
   },
   "note": {
    "en": "冇 (mou5) is one of the most common Cantonese characters — you’ll see it on signs and menus.",
    "ko": "冇(mou5)는 가장 흔한 광둥어 글자 중 하나예요. 간판과 메뉴에서 자주 보여요.",
    "es": "冇 (mou5) es uno de los caracteres cantonenses más comunes: se ve en carteles y menús.",
    "ja": "冇（mou5）は最もよく使う広東語の字の一つ。看板やメニューで見かけます。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-19",
   "region": "cantonese",
   "scene": {
    "en": "Wait a moment",
    "ko": "잠깐만요",
    "es": "Espere un momento",
    "ja": "ちょっと待って"
   },
   "a": {
    "hanzi": "等一会儿",
    "pinyin": "děng yíhuìr",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "等陣",
    "pinyin": "dang2 zan6",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "Wait a moment",
    "ko": "잠깐만요",
    "es": "Espere un momento",
    "ja": "ちょっと待って"
   },
   "note": {
    "en": "等陣 (dang2 zan6) = wait a bit; 等陣先 is the fuller “hold on first”.",
    "ko": "等陣(dang2 zan6)은 '잠깐 기다려', 等陣先은 '일단 좀 기다려'예요.",
    "es": "等陣 (dang2 zan6) = espera un poco; 等陣先 es el «espera primero» más completo.",
    "ja": "等陣（dang2 zan6）は「ちょっと待って」、等陣先は「まず待って」の形です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-20",
   "region": "cantonese",
   "scene": {
    "en": "Awesome / impressive",
    "ko": "대단하다",
    "es": "Increíble / impresionante",
    "ja": "すごい"
   },
   "a": {
    "hanzi": "很厉害",
    "pinyin": "hěn lìhai",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "好犀利",
    "pinyin": "hou2 sai1 lei6",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "Awesome / impressive",
    "ko": "대단하다",
    "es": "Impresionante",
    "ja": "すごい・さすが"
   },
   "note": {
    "en": "犀利 (sai1 lei6) = sharp, impressive; 你好犀利呀！ is high praise in Hong Kong.",
    "ko": "犀利(sai1 lei6)는 '날카롭다·대단하다'. 你好犀利呀!는 홍콩의 큰 칭찬이에요.",
    "es": "犀利 (sai1 lei6) = agudo, impresionante; 你好犀利呀！ es un gran elogio en Hong Kong.",
    "ja": "犀利（sai1 lei6）は「鋭い・すごい」。你好犀利呀！は香港での大絶賛です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-shanghai-11",
   "region": "shanghai",
   "scene": {
    "en": "Sorry",
    "ko": "죄송합니다",
    "es": "Lo siento",
    "ja": "ごめんなさい"
   },
   "a": {
    "hanzi": "对不起",
    "pinyin": "duìbuqǐ",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "对勿起",
    "pinyin": "de vi qi",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Sorry",
    "ko": "미안해요",
    "es": "Lo siento",
    "ja": "すみません・ごめんなさい"
   },
   "note": {
    "en": "Shanghainese 勿 (veq) means 不 (not): 对勿起 is the local “sorry”.",
    "ko": "상하이어 勿는 不(아니다)라는 뜻: 对勿起는 상하이식 '미안해요'예요.",
    "es": "En shanghainés 勿 significa 不 (no): 对勿起 es el «lo siento» local.",
    "ja": "上海語の勿は不（〜ない）。对勿起は地元の「ごめんなさい」です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-shanghai-12",
   "region": "shanghai",
   "scene": {
    "en": "It's okay",
    "ko": "괜찮아요",
    "es": "No pasa nada",
    "ja": "大丈夫です"
   },
   "a": {
    "hanzi": "没关系",
    "pinyin": "méi guānxi",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "勿要紧",
    "pinyin": "veq iau cin",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "It's okay / no problem",
    "ko": "괜찮아요",
    "es": "No importa",
    "ja": "大丈夫・気にしないで"
   },
   "note": {
    "en": "勿要紧 (veq iau cin) = it doesn’t matter — a very Shanghainese reassurance.",
    "ko": "勿要紧(veq iau cin)은 '괜찮아요·문제없어요'라는 상하이식 안심시키기예요.",
    "es": "勿要紧 (veq iau cin) = no importa: una tranquilización muy shanghainesa.",
    "ja": "勿要紧（veq iau cin）は「大丈夫・気にしないで」。上海らしいなだめ言葉です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-shanghai-13",
   "region": "shanghai",
   "scene": {
    "en": "Today",
    "ko": "오늘",
    "es": "Hoy",
    "ja": "今日"
   },
   "a": {
    "hanzi": "今天",
    "pinyin": "jīntiān",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "今朝",
    "pinyin": "jin zao",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Today",
    "ko": "오늘",
    "es": "Hoy",
    "ja": "今日"
   },
   "note": {
    "en": "今朝 (jin zao) is Shanghainese for today; tomorrow is 明朝 (min zao).",
    "ko": "今朝(jin zao)는 상하이어로 '오늘', 내일은 明朝(min zao)예요.",
    "es": "今朝 (jin zao) es «hoy» en shanghainés; mañana es 明朝 (min zao).",
    "ja": "今朝（jin zao）は上海語で「今日」、明日は明朝（min zao）。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-shanghai-14",
   "region": "shanghai",
   "scene": {
    "en": "Tomorrow",
    "ko": "내일",
    "es": "Mañana",
    "ja": "明日"
   },
   "a": {
    "hanzi": "明天",
    "pinyin": "míngtiān",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "明朝",
    "pinyin": "min zao",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Tomorrow",
    "ko": "내일",
    "es": "Mañana",
    "ja": "明日"
   },
   "note": {
    "en": "明朝 (min zao) = tomorrow — older Shanghai locals say it every day.",
    "ko": "明朝(min zao)는 '내일' — 상하이 어르신들이 매일 써요.",
    "es": "明朝 (min zao) = mañana: los vecinos mayores de Shanghái lo dicen a diario.",
    "ja": "明朝（min zao）は「明日」。上海のお年寄りは毎日使います。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-shanghai-15",
   "region": "shanghai",
   "scene": {
    "en": "To know",
    "ko": "알다",
    "es": "Saber",
    "ja": "分かる・知っている"
   },
   "a": {
    "hanzi": "知道",
    "pinyin": "zhīdào",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "晓得",
    "pinyin": "xiao deq",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "To know",
    "ko": "알다",
    "es": "Saber",
    "ja": "知っている・分かる"
   },
   "note": {
    "en": "Shanghainese 晓得 (xiao deq) = know; 我勿晓得 = I don’t know.",
    "ko": "상하이어 晓得(xiao deq)는 '알다', 我勿晓得는 '몰라요'예요.",
    "es": "En shanghainés 晓得 (xiao deq) = saber; 我勿晓得 = no lo sé.",
    "ja": "上海語の晓得（xiao deq）は「知っている」、我勿晓得は「知らない」。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-beijing-11",
   "region": "beijing",
   "scene": {
    "en": "Extremely / super",
    "ko": "엄청",
    "es": "Súper",
    "ja": "めっちゃ"
   },
   "a": {
    "hanzi": "非常",
    "pinyin": "fēicháng",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "贼",
    "pinyin": "zéi",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Extremely / super",
    "ko": "엄청·되게",
    "es": "Súper / muy",
    "ja": "めちゃくちゃ・すごく"
   },
   "note": {
    "en": "贼 (zéi) as an adverb means “super” in Beijing slang: 贼好吃 = super tasty (very casual).",
    "ko": "贼(zéi)는 베이징 은어에서 부사 '엄청': 贼好吃 = 엄청 맛있다(아주 구어).",
    "es": "贼 (zéi) como adverbio significa «súper» en la jerga de Pekín: 贼好吃 = súper rico (muy coloquial).",
    "ja": "贼（zéi）は北京スラングの副詞で「めっちゃ」：贼好吃＝めちゃうまい（とてもくだけた言い方）。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-beijing-12",
   "region": "beijing",
   "scene": {
    "en": "Take a stroll",
    "ko": "산책하다",
    "es": "Dar un paseo",
    "ja": "散歩する"
   },
   "a": {
    "hanzi": "散步",
    "pinyin": "sànbù",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "遛弯儿",
    "pinyin": "liùwānr",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "To take a stroll",
    "ko": "산책하다",
    "es": "Dar un paseo",
    "ja": "散歩する"
   },
   "note": {
    "en": "遛弯儿 (liùwānr) = go for a walk around the block — classic Beijing hutong life.",
    "ko": "遛弯儿(liùwānr)은 동네 한 바퀴 산책 — 베이징 후퉁의 전형적인 일상이에요.",
    "es": "遛弯儿 (liùwānr) = dar una vuelta por el barrio: vida clásica de los hutongs de Pekín.",
    "ja": "遛弯儿（liùwānr）は近所をひと回り散歩すること。北京の胡同の定番風景です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-beijing-13",
   "region": "beijing",
   "scene": {
    "en": "Neighbors",
    "ko": "이웃",
    "es": "Vecinos",
    "ja": "ご近所さん"
   },
   "a": {
    "hanzi": "邻居",
    "pinyin": "línjū",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "街坊",
    "pinyin": "jiēfang",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Neighbors",
    "ko": "이웃",
    "es": "Vecinos",
    "ja": "近所の人たち"
   },
   "note": {
    "en": "街坊 (jiēfang) = the neighbors, the folks of the neighborhood — warmer than 邻居.",
    "ko": "街坊(jiēfang)은 '이웃·동네 사람들' — 邻居보다 정겨워요.",
    "es": "街坊 (jiēfang) = los vecinos, la gente del barrio: más cálido que 邻居.",
    "ja": "街坊（jiēfang）は「ご近所さん・町の人たち」。邻居より温かみがあります。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-beijing-14",
   "region": "beijing",
   "scene": {
    "en": "Place",
    "ko": "곳",
    "es": "Sitio / lugar",
    "ja": "場所"
   },
   "a": {
    "hanzi": "地方",
    "pinyin": "dìfang",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "地儿",
    "pinyin": "dìr",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Place",
    "ko": "장소·곳",
    "es": "Sitio / lugar",
    "ja": "場所"
   },
   "note": {
    "en": "地儿 (dìr) is 地方 with Beijing 儿化: 这地儿不错 = this place is nice.",
    "ko": "地儿(dìr)는 地方에 베이징 얼화를 붙인 말: 这地儿不错 = 여기 괜찮네요.",
    "es": "地儿 (dìr) es 地方 con el 儿化 de Pekín: 这地儿不错 = este sitio está bien.",
    "ja": "地儿（dìr）は地方に北京の儿化を付けた形：这地儿不错＝ここいいね。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-beijing-15",
   "region": "beijing",
   "scene": {
    "en": "Yesterday",
    "ko": "어제",
    "es": "Ayer",
    "ja": "昨日"
   },
   "a": {
    "hanzi": "昨天",
    "pinyin": "zuótiān",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "昨儿",
    "pinyin": "zuór",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Yesterday",
    "ko": "어제",
    "es": "Ayer",
    "ja": "昨日"
   },
   "note": {
    "en": "昨儿 (zuór) = yesterday; 昨儿晚上 = last night — very Beijing in casual speech.",
    "ko": "昨儿(zuór)는 '어제', 昨儿晚上은 '어젯밤' — 아주 베이징다운 구어예요.",
    "es": "昨儿 (zuór) = ayer; 昨儿晚上 = anoche: muy de Pekín en el habla coloquial.",
    "ja": "昨儿（zuór）は「昨日」、昨儿晚上は「昨夜」。とても北京らしいくだけた言い方です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-51",
   "region": "tw",
   "scene": {
    "en": "Hailing a ride",
    "ko": "택시 잡기",
    "es": "Pedir un taxi",
    "ja": "タクシーを呼ぶ"
   },
   "a": {
    "hanzi": "打车",
    "pinyin": "dǎ chē",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "叫車",
    "pinyin": "jiàochē",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Call a taxi / ride",
    "ko": "택시·차량 부르기",
    "es": "Pedir un taxi o coche",
    "ja": "タクシーを呼ぶ"
   },
   "note": {
    "en": "In the Mainland you 打车; in Taiwan you 叫車 — the app button says 叫車.",
    "ko": "본토는 打车, 대만은 叫車 — 앱 버튼도 叫車예요.",
    "es": "En el continente se dice 打车; en Taiwán, 叫車, la palabra que usa la app.",
    "ja": "本土では打车、台湾では叫車。アプリのボタンも叫車です。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-52",
   "region": "tw",
   "scene": {
    "en": "Long-distance coach",
    "ko": "장거리 버스",
    "es": "Autocar de larga distancia",
    "ja": "長距離バス"
   },
   "a": {
    "hanzi": "大巴",
    "pinyin": "dàbā",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "客運",
    "pinyin": "kèyùn",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Coach bus",
    "ko": "장거리 버스",
    "es": "Autocar",
    "ja": "長距離バス"
   },
   "note": {
    "en": "大巴 is a big coach on the Mainland; Taiwan calls the intercity coach 客運.",
    "ko": "본토 대형 버스는 大巴, 대만 시외버스는 客運.",
    "es": "En el continente el gran autocar es 大巴; en Taiwán, 客運.",
    "ja": "本土の大型バスは大巴、台湾の都市間バスは客運。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-53",
   "region": "tw",
   "scene": {
    "en": "Transit card",
    "ko": "교통카드",
    "es": "Tarjeta de transporte",
    "ja": "交通系ICカード"
   },
   "a": {
    "hanzi": "公交卡",
    "pinyin": "gōngjiāokǎ",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "悠遊卡",
    "pinyin": "yōuyóukǎ",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Transit card",
    "ko": "교통카드",
    "es": "Tarjeta de transporte",
    "ja": "交通系カード"
   },
   "note": {
    "en": "Mainland cities have their own 公交卡; Taiwan's card is 悠遊卡 (EasyCard).",
    "ko": "본토 도시마다 公交卡; 대만은 悠遊卡(EasyCard).",
    "es": "Cada ciudad usa su 公交卡; en Taiwán es la 悠遊卡 (EasyCard).",
    "ja": "本土は都市ごとの公交卡、台湾は悠遊卡（EasyCard）。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-54",
   "region": "tw",
   "scene": {
    "en": "Driver (cabbie)",
    "ko": "기사님(택시)",
    "es": "Conductor de taxi",
    "ja": "運転手（タクシー）"
   },
   "a": {
    "hanzi": "司机",
    "pinyin": "sījī",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "運將",
    "pinyin": "yùnjiàng",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Taxi driver",
    "ko": "택시 기사",
    "es": "Taxista",
    "ja": "タクシー運転手"
   },
   "note": {
    "en": "運將 is a friendly Taiwanese word for a taxi driver — from Japanese.",
    "ko": "運將은 대만에서 택시 기사를 다정하게 부르는 말(일본어에서).",
    "es": "運將 es la palabra cariñosa taiwanesa para taxista.",
    "ja": "運將は台湾でタクシー運転手を親しみを込めて呼ぶ言葉。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-55",
   "region": "tw",
   "scene": {
    "en": "Canteen / cafeteria",
    "ko": "구내식당",
    "es": "Comedor",
    "ja": "学食・社食"
   },
   "a": {
    "hanzi": "食堂",
    "pinyin": "shítáng",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "餐廳",
    "pinyin": "cāntīng",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Canteen",
    "ko": "구내식당",
    "es": "Comedor",
    "ja": "食堂"
   },
   "note": {
    "en": "In Taiwan a school or company canteen is usually called 餐廳 rather than 食堂.",
    "ko": "대만에서는 학교·회사 구내식당을 보통 餐廳이라고 불러요.",
    "es": "En Taiwán la cantina escolar o de empresa suele llamarse 餐廳.",
    "ja": "台湾では学校や会社の食堂をふつう餐廳と呼びます。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-56",
   "region": "tw",
   "scene": {
    "en": "App",
    "ko": "앱",
    "es": "Aplicación",
    "ja": "アプリ"
   },
   "a": {
    "hanzi": "应用程序",
    "pinyin": "yìngyòng chéngxù",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "應用程式",
    "pinyin": "yìngyòng chéngshì",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "App",
    "ko": "앱",
    "es": "Aplicación",
    "ja": "アプリ"
   },
   "note": {
    "en": "Mainland phones say 应用程序; Taiwan phones say 應用程式 (short: App).",
    "ko": "본토는 应用程序, 대만은 應用程式(줄여서 App).",
    "es": "En el continente, 应用程序; en Taiwán, 應用程式 (App).",
    "ja": "本土のスマホは应用程序、台湾は應用程式（App）。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-57",
   "region": "tw",
   "scene": {
    "en": "Hard drive",
    "ko": "하드디스크",
    "es": "Disco duro",
    "ja": "ハードディスク"
   },
   "a": {
    "hanzi": "硬盘",
    "pinyin": "yìngpán",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "硬碟",
    "pinyin": "yìngdié",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Hard drive",
    "ko": "하드디스크",
    "es": "Disco duro",
    "ja": "ハードディスク"
   },
   "note": {
    "en": "Bottom-up tech terms differ: 硬盘 on the Mainland, 硬碟 in Taiwan.",
    "ko": "하드웨어 용어도 달라요: 본토 硬盘, 대만 硬碟.",
    "es": "Hasta el hardware cambia: 硬盘 en el continente, 硬碟 en Taiwán.",
    "ja": "ハードウェア用語も違います：本土は硬盘、台湾は硬碟。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-58",
   "region": "tw",
   "scene": {
    "en": "Memory (RAM)",
    "ko": "메모리",
    "es": "Memoria RAM",
    "ja": "メモリ"
   },
   "a": {
    "hanzi": "内存",
    "pinyin": "nèicún",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "記憶體",
    "pinyin": "jìyìtǐ",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Memory",
    "ko": "메모리",
    "es": "Memoria",
    "ja": "メモリ"
   },
   "note": {
    "en": "内存 on the Mainland; 記憶體 in Taiwan.",
    "ko": "본토는 内存, 대만은 記憶體.",
    "es": "En el continente, 内存; en Taiwán, 記憶體.",
    "ja": "本土は内存、台湾は記憶體。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-59",
   "region": "tw",
   "scene": {
    "en": "Short video",
    "ko": "숏폼 영상",
    "es": "Vídeo corto",
    "ja": "ショート動画"
   },
   "a": {
    "hanzi": "短视频",
    "pinyin": "duǎnshìpín",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "短影音",
    "pinyin": "duǎnyǐngyīn",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Short video",
    "ko": "숏폼 영상",
    "es": "Vídeo corto",
    "ja": "ショート動画"
   },
   "note": {
    "en": "Mainland platforms say 短视频; Taiwan media say 短影音.",
    "ko": "본토 플랫폼은 短视频, 대만 언론은 短影音.",
    "es": "Las plataformas del continente dicen 短视频; los medios taiwaneses, 短影音.",
    "ja": "本土の配信は短视频、台湾メディアは短影音。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-60",
   "region": "tw",
   "scene": {
    "en": "To like (a post)",
    "ko": "좋아요를 누르다",
    "es": "Dar me gusta",
    "ja": "いいねする"
   },
   "a": {
    "hanzi": "点赞",
    "pinyin": "diǎn zàn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "按讚",
    "pinyin": "àn zàn",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "To like (a post)",
    "ko": "좋아요 누르기",
    "es": "Dar me gusta",
    "ja": "いいねする"
   },
   "note": {
    "en": "Mainland apps say 点赞; Taiwan's Facebook-era habit is 按讚.",
    "ko": "본토 앱은 点赞, 대만은 페이스북 시절부터 按讚.",
    "es": "Las apps del continente dicen 点赞; en Taiwán se quedó 按讚.",
    "ja": "本土アプリは点赞、台湾は Facebook 時代の按讚が定着。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-61",
   "region": "tw",
   "scene": {
    "en": "Message / information",
    "ko": "메시지·정보",
    "es": "Mensaje / información",
    "ja": "メッセージ・情報"
   },
   "a": {
    "hanzi": "信息",
    "pinyin": "xìnxī",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "訊息",
    "pinyin": "xùnxī",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Message",
    "ko": "메시지",
    "es": "Mensaje",
    "ja": "メッセージ"
   },
   "note": {
    "en": "信息 is information on the Mainland; Taiwan uses 訊息 for a message or info.",
    "ko": "본토 信息는 정보; 대만은 메시지·정보 모두 訊息.",
    "es": "信息 es información en el continente; Taiwán usa 訊息 para mensaje o dato.",
    "ja": "本土の信息は情報、台湾の訊息はメッセージや情報。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-62",
   "region": "tw",
   "scene": {
    "en": "To withdraw (money)",
    "ko": "출금하다",
    "es": "Retirar dinero",
    "ja": "引き出す"
   },
   "a": {
    "hanzi": "提现",
    "pinyin": "tíxiàn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "提領",
    "pinyin": "tí lǐng",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Withdraw cash",
    "ko": "출금",
    "es": "Retirar efectivo",
    "ja": "お金を引き出す"
   },
   "note": {
    "en": "提现 is the Mainland app term; Taiwan banks say 提領.",
    "ko": "본토 앱은 提现, 대만 은행은 提領.",
    "es": "En apps del continente es 提现; los bancos taiwaneses dicen 提領.",
    "ja": "本土アプリは提现、台湾の銀行は提領。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-63",
   "region": "tw",
   "scene": {
    "en": "E-scooter",
    "ko": "전동 스쿠터",
    "es": "Patinete eléctrico",
    "ja": "電動スクーター"
   },
   "a": {
    "hanzi": "电动车",
    "pinyin": "diàndòngchē",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "電動機車",
    "pinyin": "diàndòng jīchē",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Electric scooter",
    "ko": "전동 스쿠터",
    "es": "Motocicleta eléctrica",
    "ja": "電動スクーター"
   },
   "note": {
    "en": "Mainland 电动车 usually means an e-bike; Taiwan's 電動機車 is a scooter.",
    "ko": "본토 电动车은 대개 전동 자전거; 대만 電動機車은 스쿠터.",
    "es": "En el continente 电动车 suele ser bici eléctrica; en Taiwán, escúter.",
    "ja": "本土の电动车は主に電動自転車、台湾の電動機車はスクーター。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-64",
   "region": "tw",
   "scene": {
    "en": "Shared bike",
    "ko": "공유 자전거",
    "es": "Bicicleta compartida",
    "ja": "シェアサイクル"
   },
   "a": {
    "hanzi": "共享单车",
    "pinyin": "gòngxiǎng dānchē",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "公共自行車",
    "pinyin": "gōnggòng zìxíngchē",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Shared bike",
    "ko": "공유 자전거",
    "es": "Bicicleta pública",
    "ja": "シェアサイクル"
   },
   "note": {
    "en": "Mainland 共享单车 (the blue and yellow ones); Taiwan's 公共自行車 is YouBike.",
    "ko": "본토는 共享单车, 대만 公共自行車은 YouBike예요.",
    "es": "En el continente, 共享单车; la 公共自行車 de Taiwán es YouBike.",
    "ja": "本土は共享单车、台湾の公共自行車は YouBike。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-65",
   "region": "tw",
   "scene": {
    "en": "Delivery rider",
    "ko": "배달원",
    "es": "Repartidor",
    "ja": "配達員"
   },
   "a": {
    "hanzi": "外卖员",
    "pinyin": "wàimàiyuán",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "外送員",
    "pinyin": "wàisòng yuán",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Delivery rider",
    "ko": "배달원",
    "es": "Repartidor",
    "ja": "配達員"
   },
   "note": {
    "en": "外卖员 on the Mainland; 外送員 in Taiwan — matching 外卖 → 外送.",
    "ko": "본토는 外卖员, 대만은 外送員 (外卖→外送).",
    "es": "En el continente, 外卖员; en Taiwán, 外送員 (外卖 → 外送).",
    "ja": "本土は外卖员、台湾は外送員（外卖→外送）。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-66",
   "region": "tw",
   "scene": {
    "en": "Disposable chopsticks",
    "ko": "일회용 젓가락",
    "es": "Palillos desechables",
    "ja": "使い捨ての箸"
   },
   "a": {
    "hanzi": "一次性筷子",
    "pinyin": "yícìxìng kuàizi",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "免洗筷",
    "pinyin": "miǎn xǐ kuài",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Disposable chopsticks",
    "ko": "일회용 젓가락",
    "es": "Palillos desechables",
    "ja": "使い捨ての箸"
   },
   "note": {
    "en": "Mainland 一次性筷子; Taiwan's shops and canteens say 免洗筷.",
    "ko": "본토는 一次性筷子, 대만은 免洗筷.",
    "es": "En el continente, 一次性筷子; en Taiwán se dice 免洗筷.",
    "ja": "本土は一次性筷子、台湾では免洗筷。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-67",
   "region": "tw",
   "scene": {
    "en": "To go (takeaway)",
    "ko": "포장",
    "es": "Para llevar",
    "ja": "持ち帰り"
   },
   "a": {
    "hanzi": "打包",
    "pinyin": "dǎbāo",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "外帶",
    "pinyin": "wàidài",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Takeaway",
    "ko": "포장",
    "es": "Para llevar",
    "ja": "お持ち帰り"
   },
   "note": {
    "en": "打包 on the Mainland; Taiwan says 外帶 (and 外送 for delivery).",
    "ko": "본토는 打包, 대만은 外帶.",
    "es": "En el continente, 打包; en Taiwán, 外帶.",
    "ja": "本土は打包、台湾は外帶。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-68",
   "region": "tw",
   "scene": {
    "en": "Dine in",
    "ko": "매장 식사",
    "es": "Comer en el local",
    "ja": "店内飲食"
   },
   "a": {
    "hanzi": "堂食",
    "pinyin": "tángshí",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "內用",
    "pinyin": "nèiyòng",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Dine in",
    "ko": "매장 식사",
    "es": "Comer allí",
    "ja": "店内飲食"
   },
   "note": {
    "en": "Mainland 堂食; Taiwan menu buttons say 內用 (opposite of 外帶).",
    "ko": "본토는 堂食, 대만은 內用 (外帶의 반대).",
    "es": "En el continente, 堂食; en Taiwán, 內用 (lo contrario de 外帶).",
    "ja": "本土は堂食、台湾は內用（外帶の反対）。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-69",
   "region": "tw",
   "scene": {
    "en": "Escalator",
    "ko": "에스컬레이터",
    "es": "Escalera mecánica",
    "ja": "エスカレーター"
   },
   "a": {
    "hanzi": "扶梯",
    "pinyin": "fútī",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "電扶梯",
    "pinyin": "diànfútī",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Escalator",
    "ko": "에스컬레이터",
    "es": "Escalera mecánica",
    "ja": "エスカレーター"
   },
   "note": {
    "en": "Short 扶梯 on the Mainland; Taiwan says the full 電扶梯.",
    "ko": "본토는 扶梯, 대만은 電扶梯.",
    "es": "En el continente, 扶梯; en Taiwán, 電扶梯.",
    "ja": "本土は扶梯、台湾は電扶梯。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-tw-70",
   "region": "tw",
   "scene": {
    "en": "Security guard",
    "ko": "경비원",
    "es": "Guardia de seguridad",
    "ja": "警備員"
   },
   "a": {
    "hanzi": "保安",
    "pinyin": "bǎo'ān",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "保全",
    "pinyin": "bǎoquán",
    "lang": "zh-TW"
   },
   "meaning": {
    "en": "Security guard",
    "ko": "경비원",
    "es": "Vigilante",
    "ja": "警備員"
   },
   "note": {
    "en": "保安 on the Mainland; Taiwan's building guards are 保全.",
    "ko": "본토는 保安, 대만 빌딩 경비원은 保全.",
    "es": "En el continente, 保安; el vigilante de edificio en Taiwán es 保全.",
    "ja": "本土は保安、台湾のビル警備員は保全。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-21",
   "region": "cantonese",
   "scene": {
    "en": "To be / is",
    "ko": "~이다",
    "es": "Ser",
    "ja": "〜だ"
   },
   "a": {
    "hanzi": "是",
    "pinyin": "shì",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "係",
    "pinyin": "hai6",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "Is / to be",
    "ko": "이다",
    "es": "Es",
    "ja": "だ"
   },
   "note": {
    "en": "Cantonese uses 係 (hai6) where Mandarin says 是.",
    "ko": "광둥어는 是 자리에 係(hai6)를 써요.",
    "es": "El cantonés usa 係 (hai6) donde el mandarín dice 是.",
    "ja": "広東語では是の代わりに係（hai6）を使います。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-22",
   "region": "cantonese",
   "scene": {
    "en": "He / she",
    "ko": "그 / 그녀",
    "es": "Él / ella",
    "ja": "彼・彼女"
   },
   "a": {
    "hanzi": "他 / 她",
    "pinyin": "tā / tā",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "佢",
    "pinyin": "keoi5",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "He / she",
    "ko": "그·그녀",
    "es": "Él / ella",
    "ja": "彼・彼女"
   },
   "note": {
    "en": "One Cantonese word, 佢 (keoi5), covers both he and she.",
    "ko": "광둥어는 佢(keoi5) 하나로 남녀를 다 나타내요.",
    "es": "En cantonés 佢 (keoi5) sirve para él y ella.",
    "ja": "広東語では佢（keoi5）一つで彼も彼女も表します。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-23",
   "region": "cantonese",
   "scene": {
    "en": "Possessive particle",
    "ko": "~의",
    "es": "Partícula posesiva",
    "ja": "〜の"
   },
   "a": {
    "hanzi": "的",
    "pinyin": "de",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "嘅",
    "pinyin": "ge3",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "Possessive particle",
    "ko": "소유 조사",
    "es": "Partícula posesiva",
    "ja": "〜の"
   },
   "note": {
    "en": "Where Mandarin says 的, Cantonese says 嘅 (ge3).",
    "ko": "是 자리에 嘅(ge3).",
    "es": "Donde el mandarín dice 的, el cantonés dice 嘅 (ge3).",
    "ja": "的の代わりに嘅（ge3）。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-24",
   "region": "cantonese",
   "scene": {
    "en": "To look / watch",
    "ko": "보다",
    "es": "Mirar",
    "ja": "見る"
   },
   "a": {
    "hanzi": "看",
    "pinyin": "kàn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "睇",
    "pinyin": "tai2",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "To look",
    "ko": "보다",
    "es": "Ver",
    "ja": "見る"
   },
   "note": {
    "en": "看 → 睇 (tai2): 睇戲 = watch a film.",
    "ko": "看 → 睇(tai2): 睇戲 = 영화 보기.",
    "es": "看 → 睇 (tai2): 睇戲 = ver una película.",
    "ja": "看→睇（tai2）。睇戲＝映画を見る。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-25",
   "region": "cantonese",
   "scene": {
    "en": "To eat",
    "ko": "먹다",
    "es": "Comer",
    "ja": "食べる"
   },
   "a": {
    "hanzi": "吃",
    "pinyin": "chī",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "食",
    "pinyin": "sik6",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "To eat",
    "ko": "먹다",
    "es": "Comer",
    "ja": "食べる"
   },
   "note": {
    "en": "Eat = 食 (sik6) in Cantonese: 食飯 = eat a meal.",
    "ko": "먹다는 食(sik6): 食飯 = 밥 먹기.",
    "es": "Comer es 食 (sik6): 食飯 = comer.",
    "ja": "食べるは食（sik6）：食飯＝ご飯を食べる。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-26",
   "region": "cantonese",
   "scene": {
    "en": "To drink",
    "ko": "마시다",
    "es": "Beber",
    "ja": "飲む"
   },
   "a": {
    "hanzi": "喝",
    "pinyin": "hē",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "飲",
    "pinyin": "jam2",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "To drink",
    "ko": "마시다",
    "es": "Beber",
    "ja": "飲む"
   },
   "note": {
    "en": "Drink = 飲 (jam2): 飲茶 = yum cha, drink tea.",
    "ko": "마시다는 飲(jam2): 飲茶 = 얌차.",
    "es": "Beber es 飲 (jam2): 飲茶 = tomar dim sum con té.",
    "ja": "飲むは飲（jam2）：飲茶＝お茶を飲む。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-27",
   "region": "cantonese",
   "scene": {
    "en": "To give",
    "ko": "주다",
    "es": "Dar",
    "ja": "あげる"
   },
   "a": {
    "hanzi": "给",
    "pinyin": "gěi",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "畀",
    "pinyin": "bei2",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "To give",
    "ko": "주다",
    "es": "Dar",
    "ja": "与える"
   },
   "note": {
    "en": "给 → 畀 (bei2): 畀你 = give you.",
    "ko": "给 → 畀(bei2): 畀你 = 너에게 주다.",
    "es": "给 → 畀 (bei2): 畀你 = darte.",
    "ja": "给→畀（bei2）：畀你＝あなたにあげる。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-28",
   "region": "cantonese",
   "scene": {
    "en": "At / in (place)",
    "ko": "~에 있다",
    "es": "En (lugar)",
    "ja": "〜にある"
   },
   "a": {
    "hanzi": "在",
    "pinyin": "zài",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "喺",
    "pinyin": "hai2",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "At / in",
    "ko": "~에 있다",
    "es": "En",
    "ja": "〜にある"
   },
   "note": {
    "en": "喺 (hai2) marks where something is: 喺屋企 = at home.",
    "ko": "喺(hai2)는 장소를 표시: 喺屋企 = 집에.",
    "es": "喺 (hai2) marca el lugar: 喺屋企 = en casa.",
    "ja": "喺（hai2）は場所を示す：喺屋企＝家にいる。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-29",
   "region": "cantonese",
   "scene": {
    "en": "Not yet",
    "ko": "아직 ~않다",
    "es": "Todavía no",
    "ja": "まだ〜ない"
   },
   "a": {
    "hanzi": "还没有",
    "pinyin": "hái méi yǒu",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "未",
    "pinyin": "mei6",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "Not yet",
    "ko": "아직",
    "es": "Aún no",
    "ja": "まだ〜ない"
   },
   "note": {
    "en": "Cantonese 未 (mei6) alone means \"not yet\": 未食 = haven't eaten.",
    "ko": "광둥어 未(mei6) 하나로 '아직 안 했다': 未食.",
    "es": "未 (mei6) solo ya significa \"aún no\": 未食 = sin comer todavía.",
    "ja": "広東語の未（mei6）だけで「まだ〜ない」：未食。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-cantonese-30",
   "region": "cantonese",
   "scene": {
    "en": "Thank you (for a gift)",
    "ko": "고맙습니다(선물)",
    "es": "Gracias (por un regalo)",
    "ja": "ありがとう（贈り物）"
   },
   "a": {
    "hanzi": "谢谢",
    "pinyin": "xièxie",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "多謝",
    "pinyin": "do1 ze6",
    "lang": "zh-HK"
   },
   "meaning": {
    "en": "Thanks (for a gift)",
    "ko": "고맙습니다(선물)",
    "es": "Gracias (regalo)",
    "ja": "ありがとう（贈り物）"
   },
   "note": {
    "en": "Use 多謝 (do1 ze6) for a gift or favour; 唔該 is for a service.",
    "ko": "선물·호의에는 多謝(do1 ze6), 서비스에는 唔該.",
    "es": "Para un regalo se usa 多謝 (do1 ze6); 唔該 es por un servicio.",
    "ja": "贈り物には多謝（do1 ze6）、サービスには唔該。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-shanghai-16",
   "region": "shanghai",
   "scene": {
    "en": "He / she",
    "ko": "그 / 그녀",
    "es": "Él / ella",
    "ja": "彼・彼女"
   },
   "a": {
    "hanzi": "他 / 她",
    "pinyin": "tā / tā",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "伊",
    "pinyin": "yī",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "He / she",
    "ko": "그·그녀",
    "es": "Él / ella",
    "ja": "彼・彼女"
   },
   "note": {
    "en": "Shanghainese says 伊 (yī) for he and she.",
    "ko": "상하이어는 伊(yī)로 그·그녀를 다 말해요.",
    "es": "El shanghainés dice 伊 (yī) para él y ella.",
    "ja": "上海語では伊（yī）で彼も彼女も表します。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-shanghai-17",
   "region": "shanghai",
   "scene": {
    "en": "This",
    "ko": "이것",
    "es": "Esto",
    "ja": "これ"
   },
   "a": {
    "hanzi": "这个",
    "pinyin": "zhège",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "搿个",
    "pinyin": "gè ge",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "This",
    "ko": "이것",
    "es": "Esto",
    "ja": "これ"
   },
   "note": {
    "en": "搿 (ge) is Shanghainese \"this\" — 搿个 = this one.",
    "ko": "搿(ge)는 상하이어의 '이': 搿个 = 이거.",
    "es": "搿 (ge) es el \"este\" shanghainés: 搿个 = este.",
    "ja": "搿（ge）は上海語の「この」：搿个＝これ。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-shanghai-18",
   "region": "shanghai",
   "scene": {
    "en": "Very",
    "ko": "매우",
    "es": "Muy",
    "ja": "とても"
   },
   "a": {
    "hanzi": "非常",
    "pinyin": "fēicháng",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "交关",
    "pinyin": "jiāoguān",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Very",
    "ko": "매우",
    "es": "Muy",
    "ja": "とても"
   },
   "note": {
    "en": "交关 (jiāoguān) = very: 交关好 = very good.",
    "ko": "交关(jiāoguān) = 매우: 交关好 = 아주 좋다.",
    "es": "交关 (jiāoguān) = muy: 交关好 = muy bueno.",
    "ja": "交关（jiāoguān）＝とても：交关好＝とても良い。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-shanghai-19",
   "region": "shanghai",
   "scene": {
    "en": "A tiny bit",
    "ko": "아주 조금",
    "es": "Un poquito",
    "ja": "ほんの少し"
   },
   "a": {
    "hanzi": "一点点",
    "pinyin": "yìdiǎndiǎn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "一眼眼",
    "pinyin": "yìyǎnyǎn",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "A tiny bit",
    "ko": "아주 조금",
    "es": "Un poquito",
    "ja": "ほんの少し"
   },
   "note": {
    "en": "一眼眼 (yìyǎnyǎn) literally \"one glance worth\" — just a tiny bit.",
    "ko": "一眼眼은 '한눈' 정도, 아주 조금이에요.",
    "es": "一眼眼 es «lo que cabe en una mirada»: un poquito.",
    "ja": "一眼眼は「ひと目の量」で、ほんの少し。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-shanghai-20",
   "region": "shanghai",
   "scene": {
    "en": "Don't want",
    "ko": "싫다·필요 없다",
    "es": "No quiero",
    "ja": "要らない"
   },
   "a": {
    "hanzi": "不要",
    "pinyin": "bú yào",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "覅",
    "pinyin": "fiào",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Don't want",
    "ko": "필요 없다",
    "es": "No quiero",
    "ja": "いらない"
   },
   "note": {
    "en": "覅 (fiào) is 勿要 fused into one character and one syllable — Shanghainese's signature word.",
    "ko": "覅(fiào)는 勿要가 한 글자로 합쳐진 말 — 상하이어의 대표 단어.",
    "es": "覅 (fiào) es 勿要 fundido en un solo carácter: la palabra estrella del shanghainés.",
    "ja": "覅（fiào）は「勿要」が一文字になった上海語を象徴する言葉。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-beijing-16",
   "region": "beijing",
   "scene": {
    "en": "Today",
    "ko": "오늘",
    "es": "Hoy",
    "ja": "今日"
   },
   "a": {
    "hanzi": "今天",
    "pinyin": "jīntiān",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "今儿",
    "pinyin": "jīnr",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Today",
    "ko": "오늘",
    "es": "Hoy",
    "ja": "今日"
   },
   "note": {
    "en": "Beijing erhua: 今天 → 今儿 (jīnr).",
    "ko": "베이징 얼화: 今天 → 今儿.",
    "es": "Erhua de Pekín: 今天 → 今儿.",
    "ja": "北京の儿化：今天→今儿。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-beijing-17",
   "region": "beijing",
   "scene": {
    "en": "Tomorrow",
    "ko": "내일",
    "es": "Mañana",
    "ja": "明日"
   },
   "a": {
    "hanzi": "明天",
    "pinyin": "míngtiān",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "明儿",
    "pinyin": "míngr",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Tomorrow",
    "ko": "내일",
    "es": "Mañana",
    "ja": "明日"
   },
   "note": {
    "en": "明天 → 明儿 (míngr), a classic Beijing shortening.",
    "ko": "明天 → 明儿, 대표적인 베이징 준말.",
    "es": "明天 → 明儿, abreviatura clásica de Pekín.",
    "ja": "明天→明儿は北京らしい短縮。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-beijing-18",
   "region": "beijing",
   "scene": {
    "en": "Together",
    "ko": "함께",
    "es": "Juntos",
    "ja": "一緒に"
   },
   "a": {
    "hanzi": "一起",
    "pinyin": "yìqǐ",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "一块儿",
    "pinyin": "yíkuàir",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Together",
    "ko": "함께",
    "es": "Juntos",
    "ja": "一緒に"
   },
   "note": {
    "en": "一起 becomes 一块儿 (yíkuàir) in Beijing speech — erhua plus a sound change.",
    "ko": "一起이 一块儿(yíkuàir)로 바뀌어요 — 얼화와 소리 변화.",
    "es": "一起 se vuelve 一块儿 (yíkuàir) en Pekín: erhua y cambio de sonido.",
    "ja": "一起が一块儿（yíkuàir）に。儿化と音の変化もあります。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-beijing-19",
   "region": "beijing",
   "scene": {
    "en": "Especially / very",
    "ko": "특히·매우",
    "es": "Especialmente",
    "ja": "特に・とても"
   },
   "a": {
    "hanzi": "特别",
    "pinyin": "tèbié",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "特",
    "pinyin": "tè",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Very / especially",
    "ko": "특히·매우",
    "es": "Muy",
    "ja": "とても"
   },
   "note": {
    "en": "Beijing cuts 特别 to 特: 特好吃 = super tasty.",
    "ko": "特别를 特로 줄여요: 特好吃 = 아주 맛있다.",
    "es": "Pekín acorta 特别 a 特: 特好吃 = buenísimo.",
    "ja": "特别を特と短縮：特好吃＝とてもおいしい。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-beijing-20",
   "region": "beijing",
   "scene": {
    "en": "OK / sure",
    "ko": "좋아·알겠어",
    "es": "Vale",
    "ja": "いいよ・わかった"
   },
   "a": {
    "hanzi": "行 / 可以",
    "pinyin": "xíng / kěyǐ",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "成",
    "pinyin": "chéng",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "OK / all right",
    "ko": "좋아·알았어",
    "es": "Vale",
    "ja": "いいよ"
   },
   "note": {
    "en": "A Beijing friend says 成 (chéng) where others say 行 or 可以.",
    "ko": "베이징 친구는 行·可以 대신 成이라고 해요.",
    "es": "Un amigo de Pekín dice 成 (chéng) en lugar de 行 o 可以.",
    "ja": "北京の友達は行や可以の代わりに成（chéng）と言います。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-sichuan-01",
   "region": "sichuan",
   "scene": {
    "en": "What",
    "ko": "뭐",
    "es": "Qué",
    "ja": "何"
   },
   "a": {
    "hanzi": "什么",
    "pinyin": "shénme",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "啥子",
    "pinyin": "sházi",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "What",
    "ko": "뭐",
    "es": "Qué",
    "ja": "何"
   },
   "note": {
    "en": "Sichuanese asks 啥子 (sházi) where Mandarin says 什么.",
    "ko": "쓰촨어는 什么 대신 啥子(sházi)라고 물어요.",
    "es": "El sichuanés pregunta 啥子 (sházi) en vez de 什么.",
    "ja": "四川語では什么の代わりに啥子（sházi）と聞きます。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-sichuan-02",
   "region": "sichuan",
   "scene": {
    "en": "Comfortable / great",
    "ko": "편하다·멋지다",
    "es": "Cómodo / genial",
    "ja": "気持ちいい・最高"
   },
   "a": {
    "hanzi": "舒服",
    "pinyin": "shūfu",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "巴适",
    "pinyin": "bāshì",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Comfortable / awesome",
    "ko": "편하다·끝내준다",
    "es": "Cómodo / genial",
    "ja": "気持ちいい・最高"
   },
   "note": {
    "en": "巴适 (bāshì) is Sichuan's favourite praise: 巴适得很 = super comfortable.",
    "ko": "巴适(bāshì)는 쓰촨의 대표 칭찬: 巴适得很 = 아주 편하고 좋다.",
    "es": "巴适 (bāshì) es el elogio estrella de Sichuan: 巴适得很.",
    "ja": "巴适（bāshì）は四川を代表するほめ言葉：巴适得很。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-sichuan-03",
   "region": "sichuan",
   "scene": {
    "en": "To play / hang out",
    "ko": "놀다",
    "es": "Jugar / salir",
    "ja": "遊ぶ"
   },
   "a": {
    "hanzi": "玩",
    "pinyin": "wán",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "耍",
    "pinyin": "shuǎ",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "To play",
    "ko": "놀다",
    "es": "Jugar",
    "ja": "遊ぶ"
   },
   "note": {
    "en": "耍 (shuǎ) is the Sichuanese way to say 玩: 出去耍.",
    "ko": "耍(shuǎ)는 쓰촨어의 玩: 出去耍 = 놀러 나가다.",
    "es": "耍 (shuǎ) es 玩 en sichuanés: 出去耍 = salir a divertirse.",
    "ja": "耍（shuǎ）は四川語の玩：出去耍＝遊びに出かける。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-sichuan-04",
   "region": "sichuan",
   "scene": {
    "en": "How / why",
    "ko": "어떻게",
    "es": "Cómo",
    "ja": "どう"
   },
   "a": {
    "hanzi": "怎么",
    "pinyin": "zěnme",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "咋个",
    "pinyin": "zǎge",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "How",
    "ko": "어떻게",
    "es": "Cómo",
    "ja": "どう"
   },
   "note": {
    "en": "咋个 (zǎge) = 怎么 in Sichuan speech: 咋个办？",
    "ko": "咋个(zǎge) = 쓰촨어의 怎么: 咋个办? = 어쩌지?",
    "es": "咋个 (zǎge) = 怎么 en Sichuan: 咋个办？",
    "ja": "咋个（zǎge）は四川語の怎么：咋个办？"
   },
   "tier": "sample"
  },
  {
   "id": "dl-sichuan-05",
   "region": "sichuan",
   "scene": {
    "en": "To chat",
    "ko": "수다 떨다",
    "es": "Chismear",
    "ja": "おしゃべりする"
   },
   "a": {
    "hanzi": "聊天",
    "pinyin": "liáotiān",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "摆龙门阵",
    "pinyin": "bǎi lóngménzhèn",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Chat",
    "ko": "수다 떨기",
    "es": "Charlar",
    "ja": "おしゃべり"
   },
   "note": {
    "en": "摆龙门阵 (bǎi lóngménzhèn) — \"set out the Dragon Gate array\" — means to sit and chat at length.",
    "ko": "摆龙门阵은 '용문진을 펼치다' — 앉아서 길게 수다 떠는 거예요.",
    "es": "摆龙门阵 — «desplegar el ejército de la Puerta del Dragón» — es charlar largamente.",
    "ja": "摆龙门阵（欄門陣）は腰を据えて長くおしゃべりすること。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-sichuan-06",
   "region": "sichuan",
   "scene": {
    "en": "It's nothing / no problem",
    "ko": "별거 아니다",
    "es": "No pasa nada",
    "ja": "大したことない"
   },
   "a": {
    "hanzi": "没事",
    "pinyin": "méi shì",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "没得事",
    "pinyin": "méi de shì",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "No problem",
    "ko": "문제없어",
    "es": "No hay problema",
    "ja": "大丈夫"
   },
   "note": {
    "en": "没得事 (méi de shì) — Sichuanese adds 得 where Mandarin has none.",
    "ko": "没得事(méi de shì) — 쓰촨어는 得을 넣어요.",
    "es": "没得事 (méi de shì): el sichuanés mete 得 donde el mandarín no.",
    "ja": "没得事——四川語は得を入れて言います。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-sichuan-07",
   "region": "sichuan",
   "scene": {
    "en": "Cheap",
    "ko": "싸다",
    "es": "Barato",
    "ja": "安い"
   },
   "a": {
    "hanzi": "便宜",
    "pinyin": "piányi",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "相因",
    "pinyin": "xiāngyīn",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Cheap",
    "ko": "싸다",
    "es": "Barato",
    "ja": "安い"
   },
   "note": {
    "en": "相因 (xiāngyīn) is the classic Sichuan word for cheap: 好相因！",
    "ko": "相因(xiāngyīn)은 쓰촨 방언의 '싸다': 好相因!",
    "es": "相因 (xiāngyīn) es la palabra clásica de Sichuan para barato: 好相因！",
    "ja": "相因（xiāngyīn）は四川方言で「安い」：好相因！"
   },
   "tier": "pro"
  },
  {
   "id": "dl-sichuan-08",
   "region": "sichuan",
   "scene": {
    "en": "Annoying / unlikeable",
    "ko": "밉다",
    "es": "Antipático",
    "ja": "嫌い・うざい"
   },
   "a": {
    "hanzi": "讨厌",
    "pinyin": "tǎoyàn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "讨嫌",
    "pinyin": "tǎoxián",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Annoying",
    "ko": "밉살스럽다",
    "es": "Antipático",
    "ja": "うざい"
   },
   "note": {
    "en": "讨嫌 (tǎoxián) = 讨厌, with a Sichuanese lilt.",
    "ko": "讨嫌(tǎoxián) = 쓰촨어식 讨厌.",
    "es": "讨嫌 (tǎoxián) = 讨厌 con acento de Sichuan.",
    "ja": "讨嫌＝四川語なまりの讨厌。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-sichuan-09",
   "region": "sichuan",
   "scene": {
    "en": "Kid",
    "ko": "아이",
    "es": "Niño",
    "ja": "子ども"
   },
   "a": {
    "hanzi": "孩子",
    "pinyin": "háizi",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "娃儿",
    "pinyin": "wár",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Kid",
    "ko": "아이",
    "es": "Niño",
    "ja": "子ども"
   },
   "note": {
    "en": "娃儿 (wár) is an affectionate Sichuan word for a child.",
    "ko": "娃儿(wár)는 쓰촨에서 아이를 다정하게 부르는 말.",
    "es": "娃儿 (wár) es una forma cariñosa de decir niño en Sichuan.",
    "ja": "娃儿（wár）は四川の子どもへの親しみある呼び方。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-sichuan-10",
   "region": "sichuan",
   "scene": {
    "en": "Don't / stop",
    "ko": "~하지 마라",
    "es": "No / no hagas",
    "ja": "〜するな"
   },
   "a": {
    "hanzi": "不要",
    "pinyin": "bú yào",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "莫",
    "pinyin": "mò",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Don't",
    "ko": "~하지 마라",
    "es": "No",
    "ja": "〜するな"
   },
   "note": {
    "en": "Sichuanese 莫 (mò) = 别 or 不要: 莫慌 = don't panic.",
    "ko": "쓰촨어 莫(mò) = 别·不要: 莫慌 = 당황하지 마.",
    "es": "El 莫 (mò) de Sichuan = 别 o 不要: 莫慌 = no te pongas nervioso.",
    "ja": "四川語の莫（mò）は别・不要：莫慌＝慌てるな。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-dongbei-01",
   "region": "dongbei",
   "scene": {
    "en": "What to do",
    "ko": "어떡하지",
    "es": "Qué hacer",
    "ja": "どうしよう"
   },
   "a": {
    "hanzi": "怎么办",
    "pinyin": "zěnme bàn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "咋整",
    "pinyin": "zǎzhěng",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "What to do",
    "ko": "어떡하지",
    "es": "Qué hacer",
    "ja": "どうしよう"
   },
   "note": {
    "en": "Northeast 咋整 (zǎzhěng) — blunt and friendly: 这咋整？",
    "ko": "동베이 咋整(zǎzhěng) — 투박하고 친근함: 这咋整?",
    "es": "El 咋整 (zǎzhěng) del noreste, directo y amistoso: 这咋整？",
    "ja": "東北の咋整（zǎzhěng）は率直で親しみやすい：这咋整？"
   },
   "tier": "sample"
  },
  {
   "id": "dl-dongbei-02",
   "region": "dongbei",
   "scene": {
    "en": "To chat",
    "ko": "수다 떨다",
    "es": "Chismear",
    "ja": "おしゃべりする"
   },
   "a": {
    "hanzi": "聊天",
    "pinyin": "liáotiān",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "唠嗑",
    "pinyin": "làokē",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Chat",
    "ko": "수다 떨기",
    "es": "Charla",
    "ja": "おしゃべり"
   },
   "note": {
    "en": "唠嗑 (làokē) is the Northeast's favourite pastime: 坐下唠会儿嗑.",
    "ko": "唠嗑(làokē)은 동베이 사람들의 낙: 坐下唠会儿嗑.",
    "es": "唠嗑 (làokē) es el pasatiempo favorito del noreste: 坐下唠会儿嗑.",
    "ja": "唠嗑（làokē）は東北の定番のおしゃべり：坐下唠会儿嗑。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-dongbei-03",
   "region": "dongbei",
   "scene": {
    "en": "Very / really",
    "ko": "매우",
    "es": "Muy",
    "ja": "とても"
   },
   "a": {
    "hanzi": "很",
    "pinyin": "hěn",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "老",
    "pinyin": "lǎo",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Very",
    "ko": "매우",
    "es": "Muy",
    "ja": "とても"
   },
   "note": {
    "en": "Northeast 老 (lǎo) = very: 老好了 = really good.",
    "ko": "동베이 老(lǎo) = 매우: 老好了 = 정말 좋다.",
    "es": "El 老 (lǎo) del noreste = muy: 老好了 = buenísimo.",
    "ja": "東北の老（lǎo）は「とても」：老好了。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-dongbei-04",
   "region": "dongbei",
   "scene": {
    "en": "Here",
    "ko": "여기",
    "es": "Aquí",
    "ja": "ここ"
   },
   "a": {
    "hanzi": "这里",
    "pinyin": "zhèlǐ",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "这疙瘩",
    "pinyin": "zhè gēda",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Here",
    "ko": "여기",
    "es": "Aquí",
    "ja": "ここ"
   },
   "note": {
    "en": "这疙瘩 (zhè gēda) — \"this lump\" — means right here.",
    "ko": "这疙瘩(zhè gēda)는 '이 덩어리' — 바로 여기.",
    "es": "这疙瘩 (zhè gēda), «este bulto», es aquí mismo.",
    "ja": "这疙瘩は「この塊」で、まさにここ。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-dongbei-05",
   "region": "dongbei",
   "scene": {
    "en": "Where",
    "ko": "어디",
    "es": "Dónde",
    "ja": "どこ"
   },
   "a": {
    "hanzi": "哪里",
    "pinyin": "nǎlǐ",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "哪疙瘩",
    "pinyin": "nǎ gēda",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Where",
    "ko": "어디",
    "es": "Dónde",
    "ja": "どこ"
   },
   "note": {
    "en": "哪疙瘩 (nǎ gēda) = where abouts.",
    "ko": "哪疙瘩(nǎ gēda) = 어디쯤.",
    "es": "哪疙瘩 (nǎ gēda) = dónde.",
    "ja": "哪疙瘩＝どこらへん。"
   },
   "tier": "sample"
  },
  {
   "id": "dl-dongbei-06",
   "region": "dongbei",
   "scene": {
    "en": "Anxious / impatient",
    "ko": "초조하다",
    "es": "Nervioso",
    "ja": "焦る"
   },
   "a": {
    "hanzi": "着急",
    "pinyin": "zháojí",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "急眼",
    "pinyin": "jíyǎn",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "To get worked up",
    "ko": "초조해지다",
    "es": "Ponerse nervioso",
    "ja": "カッとなる"
   },
   "note": {
    "en": "急眼 (jíyǎn) = get worked up or lose patience.",
    "ko": "急眼(jíyǎn) = 초조해지다·짜증내다.",
    "es": "急眼 (jíyǎn) = ponerse nervioso o perder la paciencia.",
    "ja": "急眼＝焦ってカッとなる。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-dongbei-07",
   "region": "dongbei",
   "scene": {
    "en": "To stroll",
    "ko": "어슬렁거리다",
    "es": "Dar un paseo",
    "ja": "ぶらぶら歩く"
   },
   "a": {
    "hanzi": "散步",
    "pinyin": "sànbù",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "溜达",
    "pinyin": "liūda",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Stroll",
    "ko": "어슬렁거리며 걷기",
    "es": "Pasear",
    "ja": "ぶらつく"
   },
   "note": {
    "en": "溜达 (liūda) is a relaxed stroll with no goal.",
    "ko": "溜达(liūda)는 목적 없이 느긋하게 걷기.",
    "es": "溜达 (liūda) es pasear sin rumbo, con calma.",
    "ja": "溜达はあてもなくのんびり歩くこと。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-dongbei-08",
   "region": "dongbei",
   "scene": {
    "en": "Thing / stuff",
    "ko": "물건·것",
    "es": "Cosa",
    "ja": "もの"
   },
   "a": {
    "hanzi": "东西",
    "pinyin": "dōngxi",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "玩意儿",
    "pinyin": "wányìr",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "Thing",
    "ko": "물건",
    "es": "Chisme",
    "ja": "もの"
   },
   "note": {
    "en": "玩意儿 (wányìr) = 东西, often a bit playful.",
    "ko": "玩意儿(wányìr) = 东西, 장난스러운 느낌.",
    "es": "玩意儿 (wányìr) = 东西, con tono juguetón.",
    "ja": "玩意儿＝东西。少し茶化した言い方。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-dongbei-09",
   "region": "dongbei",
   "scene": {
    "en": "Don't bother / no need",
    "ko": "필요 없다",
    "es": "No hace falta",
    "ja": "いいよ・要らない"
   },
   "a": {
    "hanzi": "不用",
    "pinyin": "bú yòng",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "别介",
    "pinyin": "biéjie",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "No need",
    "ko": "사양할게",
    "es": "No hace falta",
    "ja": "遠慮するよ"
   },
   "note": {
    "en": "别介 (biéjie) — \"don't do that\" — a Northeast way to say no thanks.",
    "ko": "别介(biéjie) = '그러지 마요' — 동베이식 사양.",
    "es": "别介 (biéjie): «no hace falta» al estilo del noreste.",
    "ja": "别介＝「やめておいて」という東北流のお断り。"
   },
   "tier": "pro"
  },
  {
   "id": "dl-dongbei-10",
   "region": "dongbei",
   "scene": {
    "en": "What are you doing",
    "ko": "뭐 해",
    "es": "Qué haces",
    "ja": "何してる"
   },
   "a": {
    "hanzi": "干什么",
    "pinyin": "gàn shénme",
    "lang": "zh-CN"
   },
   "b": {
    "hanzi": "干哈",
    "pinyin": "gàn há",
    "lang": "zh-CN"
   },
   "meaning": {
    "en": "What are you doing",
    "ko": "뭐 해",
    "es": "Qué haces",
    "ja": "何してる"
   },
   "note": {
    "en": "干哈 (gàn há) is a Northeastern contraction of 干什么.",
    "ko": "干哈(gàn há)는 干什么의 동베이 준말.",
    "es": "干哈 (gàn há) es la contracción del noreste de 干什么.",
    "ja": "干哈は干什么の東北での縮約。"
   },
   "tier": "pro"
  }
 ]
};
window.MALPOP_ZH_DIALECTS_PACKS = window.MALPOP_ZH_DIALECTS_PACKS || [];
