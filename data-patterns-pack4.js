/* MalPop Chinese — Core Patterns Pack 4 (+300 formulas · +100 per level → 600 total).
   Beginner: everyday building blocks (degree, ordinals, time, location, modal verbs).
   Travel / Daily: airport, hotel, payment, directions, food-allergy and taxi formulas.
   Polite / Natural: workplace & service Chinese, phone and email etiquette.
   Modular: window.MALPOP_ZH_PATTERNS_PACKS is an array — append more packs with the same item shape.
   Item fields: id, level(beginner|travel|daily), formula (Hanzi + [Slots]), pinyin (tone-marked),
   slot{en,ko,es,ja}, nuance{en,ko,es,ja}, ex[2]{h,p,t{en,ko,es,ja}}, tier(sample|pro).
   100% original; no textbook text. */
window.MALPOP_ZH_PATTERNS_PACKS = window.MALPOP_ZH_PATTERNS_PACKS || [];
window.MALPOP_ZH_PATTERNS_PACKS.push({
 "packId": "pack4-300",
 "version": 1,
 "counts": {
  "added": 300,
  "sample": 18,
  "pro": 282
 },
 "items": [
  {
   "id": "pt-b-101",
   "level": "beginner",
   "formula": "挺 + [Adj] + 的",
   "pinyin": "tǐng + [Adj] + de",
   "slot": {
    "en": "Adj = 好吃, 好看, 舒服… 挺…的 = quite / pretty.",
    "ko": "Adj 자리에 好吃, 好看, 舒服…: 꽤 ~하다.",
    "es": "Adj = 好吃, 好看, 舒服… 挺…的 = bastante.",
    "ja": "Adjには好吃・好看・舒服…：けっこう〜だ。"
   },
   "nuance": {
    "en": "挺…的 is a warm, spoken way to say \"quite\" — softer than 很, more casual than 非常.",
    "ko": "挺…的는 말할 때 쓰는 부드러운 '꽤' — 很보다 부드럽고 非常보다 구어적이에요.",
    "es": "挺…的 es un \"bastante\" cálido y hablado: más suave que 很 y más informal que 非常.",
    "ja": "挺…的は話し言葉の温かい「けっこう」：很より柔らかく、非常よりくだけています。"
   },
   "ex": [
    {
     "h": "这家店挺好吃的。",
     "p": "Zhè jiā diàn tǐng hǎochī de.",
     "t": {
      "en": "This shop is pretty tasty.",
      "ko": "이 집 꽤 맛있어요.",
      "es": "Este sitio está bastante bueno.",
      "ja": "この店、けっこうおいしいです。"
     }
    },
    {
     "h": "今天挺暖和的。",
     "p": "Jīntiān tǐng nuǎnhuo de.",
     "t": {
      "en": "It's quite warm today.",
      "ko": "오늘 꽤 따뜻해요.",
      "es": "Hoy hace bastante calorcito.",
      "ja": "今日はけっこう暖かいです。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-102",
   "level": "beginner",
   "formula": "[A] + 没有 + [B] + [Adj]",
   "pinyin": "[A] + méiyǒu + [B] + [Adj]",
   "slot": {
    "en": "A is not as adjective as B: 上海没有北京大。",
    "ko": "A가 B만큼 ~하지 않다: 上海没有北京大.",
    "es": "A no es tan + adj como B: 上海没有北京大.",
    "ja": "AはBほど〜ではない：上海没有北京大。"
   },
   "nuance": {
    "en": "Use 没有 for \"not as … as\". 比 says \"more\"; 没有 says \"less\".",
    "ko": "'…만큼 ~하지 않다'는 没有. 比는 '더', 没有는 '덜'이에요.",
    "es": "Con 没有 se dice «no tan… como». 比 indica «más»; 没有, «menos».",
    "ja": "「〜ほど…ない」は没有。比が「より上」、没有が「より下」です。"
   },
   "ex": [
    {
     "h": "上海没有北京大。",
     "p": "Shànghǎi méiyǒu Běijīng dà.",
     "t": {
      "en": "Shanghai isn't as big as Beijing.",
      "ko": "상하이는 베이징만큼 크지 않아요.",
      "es": "Shanghái no es tan grande como Pekín.",
      "ja": "上海は北京ほど大きくない。"
     }
    },
    {
     "h": "今天没有昨天冷。",
     "p": "Jīntiān méiyǒu zuótiān lěng.",
     "t": {
      "en": "Today isn't as cold as yesterday.",
      "ko": "오늘은 어제만큼 춥지 않아요.",
      "es": "Hoy no hace tanto frío como ayer.",
      "ja": "今日は昨日ほど寒くない。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-103",
   "level": "beginner",
   "formula": "更 + [Adj]",
   "pinyin": "gèng + [Adj]",
   "slot": {
    "en": "更 = even more: 更好, 更便宜, 更快.",
    "ko": "更는 '더': 更好, 更便宜, 更快.",
    "es": "更 = aún más: 更好, 更便宜, 更快.",
    "ja": "更は「さらに」：更好・更便宜・更快。"
   },
   "nuance": {
    "en": "更 compares two things when both are already good; often with 比: 比这个更好.",
    "ko": "更는 둘 다 괜찮을 때 '더'를 비교해요. 比와 자주 써요: 比这个更好.",
    "es": "更 compara dos cosas que ya son buenas; suele ir con 比: 比这个更好.",
    "ja": "更は両方が良い時に「さらに」を比べる。比とよく使う：比这个更好。"
   },
   "ex": [
    {
     "h": "这个更便宜。",
     "p": "Zhège gèng piányi.",
     "t": {
      "en": "This one is even cheaper.",
      "ko": "이게 더 싸요.",
      "es": "Este es aún más barato.",
      "ja": "こちらの方が安い。"
     }
    },
    {
     "h": "他跑得更快。",
     "p": "Tā pǎo de gèng kuài.",
     "t": {
      "en": "He runs even faster.",
      "ko": "그는 더 빨리 달려요.",
      "es": "Él corre aún más rápido.",
      "ja": "彼はもっと速く走る。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-104",
   "level": "beginner",
   "formula": "好像 + [Sentence]",
   "pinyin": "hǎoxiàng + [Sentence]",
   "slot": {
    "en": "好像 = it seems / looks like + sentence.",
    "ko": "好像는 '~인 것 같다': 문장 앞에.",
    "es": "好像 = parece que + oración.",
    "ja": "好像は「〜のようだ」＋文。"
   },
   "nuance": {
    "en": "好像 makes a guess from what you see or hear — not certain.",
    "ko": "好像는 보고 들은 것으로 추측하는 거예요. 확실하진 않아요.",
    "es": "好像 hace una suposición por lo que ves u oyes; no es seguro.",
    "ja": "好像は見聞きしたことからの推測。確実ではありません。"
   },
   "ex": [
    {
     "h": "好像要下雨了。",
     "p": "Hǎoxiàng yào xiàyǔ le.",
     "t": {
      "en": "It looks like it's going to rain.",
      "ko": "비가 올 것 같아요.",
      "es": "Parece que va a llover.",
      "ja": "雨が降りそうだ。"
     }
    },
    {
     "h": "他好像是韩国人。",
     "p": "Tā hǎoxiàng shì Hánguórén.",
     "t": {
      "en": "He seems to be Korean.",
      "ko": "그는 한국인인 것 같아요.",
      "es": "Parece coreano.",
      "ja": "彼は韓国人のようです。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-105",
   "level": "beginner",
   "formula": "[Noun / Sentence] + 怎么样？",
   "pinyin": "[Noun / Sentence] + zěnmeyàng?",
   "slot": {
    "en": "Ask for an opinion or make a suggestion: 这个怎么样？",
    "ko": "의견 묻기·제안: 这个怎么样?",
    "es": "Pedir opinión o sugerir: 这个怎么样？",
    "ja": "意見を聞く・提案する：这个怎么样？"
   },
   "nuance": {
    "en": "怎么样 = how about it? Use it for opinions and suggestions.",
    "ko": "怎么样는 '어때요?'. 의견을 묻거나 제안할 때.",
    "es": "怎么样 = ¿qué tal? Sirve para opiniones y sugerencias.",
    "ja": "怎么样は「どう？」。意見や提案に使います。"
   },
   "ex": [
    {
     "h": "这个怎么样？",
     "p": "Zhège zěnmeyàng?",
     "t": {
      "en": "How about this one?",
      "ko": "이거 어때요?",
      "es": "¿Qué tal este?",
      "ja": "これはどう？"
     }
    },
    {
     "h": "我们去吃火锅，怎么样？",
     "p": "Wǒmen qù chī huǒguō, zěnmeyàng?",
     "t": {
      "en": "Let's go eat hotpot, how about it?",
      "ko": "우리 훠궈 먹으러 가는 거 어때요?",
      "es": "Vamos a comer hotpot, ¿qué tal?",
      "ja": "火鍋を食べに行くのはどう？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-106",
   "level": "beginner",
   "formula": "第 + [Number] + 次",
   "pinyin": "dì + [Number] + cì",
   "slot": {
    "en": "第 makes an ordinal: 第一次, 第二次…",
    "ko": "第는 서수: 第一次, 第二次…",
    "es": "第 forma el ordinal: 第一次, 第二次…",
    "ja": "第で序数：第一次・第二次…"
   },
   "nuance": {
    "en": "第一次 = the first time. 第 turns a count into an order.",
    "ko": "第一次 = 처음. 第는 숫자를 순서로 바꿔요.",
    "es": "第一次 = la primera vez. 第 convierte un número en orden.",
    "ja": "第一次＝初めて。第は数を順番に変えます。"
   },
   "ex": [
    {
     "h": "这是我第一次来中国。",
     "p": "Zhè shì wǒ dì-yī cì lái Zhōngguó.",
     "t": {
      "en": "This is my first time in China.",
      "ko": "중국에 처음 왔어요.",
      "es": "Es la primera vez que vengo a China.",
      "ja": "中国に来るのは初めてです。"
     }
    },
    {
     "h": "第二次会好一点。",
     "p": "Dì-èr cì huì hǎo yìdiǎn.",
     "t": {
      "en": "The second time will be a bit better.",
      "ko": "두 번째에는 좀 나을 거예요.",
      "es": "La segunda vez irá mejor.",
      "ja": "2回目はもう少し良くなるでしょう。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-107",
   "level": "beginner",
   "formula": "第 + [Number] + [Measure] + [Noun]",
   "pinyin": "dì + [Number] + [liàngcí] + [Noun]",
   "slot": {
    "en": "Ordinal + measure word + noun: 第三个路口, 第二本书。",
    "ko": "서수+양사+명사: 第三个路口, 第二本书.",
    "es": "Ordinal + clasificador + sustantivo: 第三个路口, 第二本书.",
    "ja": "序数＋量詞＋名詞：第三个路口、第二本书。"
   },
   "nuance": {
    "en": "Same order as counting — just put 第 in front.",
    "ko": "세는 순서와 같고 앞에 第만 붙여요.",
    "es": "Mismo orden que al contar; solo añade 第 delante.",
    "ja": "数える時と同じ順で、前に第を付けるだけ。"
   },
   "ex": [
    {
     "h": "请到第三个路口拐弯。",
     "p": "Qǐng dào dì-sān ge lùkǒu guǎiwān.",
     "t": {
      "en": "Please turn at the third intersection.",
      "ko": "세 번째 사거리에서 도세요.",
      "es": "Gire en el tercer cruce, por favor.",
      "ja": "3つ目の交差点で曲がってください。"
     }
    },
    {
     "h": "这是第二本书。",
     "p": "Zhè shì dì-èr běn shū.",
     "t": {
      "en": "This is the second book.",
      "ko": "두 번째 책이에요.",
      "es": "Es el segundo libro.",
      "ja": "2冊目の本です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-108",
   "level": "beginner",
   "formula": "[Number] + 楼",
   "pinyin": "[Number] + lóu",
   "slot": {
    "en": "Floor: 一楼 = ground floor, 三楼 = 3F.",
    "ko": "층: 一楼=1층, 三楼=3층.",
    "es": "Planta: 一楼 = planta baja, 三楼 = 3.ª.",
    "ja": "階：一楼＝1階、三楼＝3階。"
   },
   "nuance": {
    "en": "In Mainland China 一楼 is the ground floor and 二楼 the second floor.",
    "ko": "중국 본토에서 一楼는 1층, 二楼는 2층이에요.",
    "es": "En China continental 一楼 es la planta baja y 二楼 la segunda.",
    "ja": "中国本土では一楼が1階、二楼が2階です。"
   },
   "ex": [
    {
     "h": "我住五楼。",
     "p": "Wǒ zhù wǔ lóu.",
     "t": {
      "en": "I live on the fifth floor.",
      "ko": "5층에 살아요.",
      "es": "Vivo en el quinto piso.",
      "ja": "5階に住んでいます。"
     }
    },
    {
     "h": "洗手间在三楼。",
     "p": "Xǐshǒujiān zài sān lóu.",
     "t": {
      "en": "The restroom is on the third floor.",
      "ko": "화장실은 3층에 있어요.",
      "es": "El baño está en la tercera planta.",
      "ja": "お手洗いは3階です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-109",
   "level": "beginner",
   "formula": "[Number] + 号",
   "pinyin": "[Number] + hào",
   "slot": {
    "en": "Number or date: 八号 = the 8th; 120号 = No. 120.",
    "ko": "번호·날짜: 八号=8일, 120号=120번.",
    "es": "Número o fecha: 八号 = día 8; 120号 = n.º 120.",
    "ja": "番号・日付：八号＝8日、120号＝120番。"
   },
   "nuance": {
    "en": "号 is used for dates and for street or order numbers.",
    "ko": "号는 날짜와 길·주문 번호에 써요.",
    "es": "号 se usa para fechas y números de calle o pedido.",
    "ja": "号は日付や住所・注文番号に使います。"
   },
   "ex": [
    {
     "h": "今天几号？",
     "p": "Jīntiān jǐ hào?",
     "t": {
      "en": "What's the date today?",
      "ko": "오늘 며칠이에요?",
      "es": "¿Qué día es hoy?",
      "ja": "今日は何日ですか？"
     }
    },
    {
     "h": "我住十二号。",
     "p": "Wǒ zhù shí'èr hào.",
     "t": {
      "en": "I live at No. 12.",
      "ko": "12호에 살아요.",
      "es": "Vivo en el número 12.",
      "ja": "12号に住んでいます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-110",
   "level": "beginner",
   "formula": "半 + [Measure] + [Noun]",
   "pinyin": "bàn + [liàngcí] + [Noun]",
   "slot": {
    "en": "Half: 半杯 = half a cup, 半个小时 = half an hour.",
    "ko": "반: 半杯=반 컵, 半个小时=30분.",
    "es": "Medio: 半杯 = media taza, 半个小时 = media hora.",
    "ja": "半分：半杯＝半分のカップ、半个小时＝30分。"
   },
   "nuance": {
    "en": "半 goes before the measure word.",
    "ko": "半은 양사 앞에 와요.",
    "es": "半 va antes del clasificador.",
    "ja": "半は量詞の前に置きます。"
   },
   "ex": [
    {
     "h": "半杯就够了。",
     "p": "Bàn bēi jiù gòu le.",
     "t": {
      "en": "Half a cup is enough.",
      "ko": "반 컵이면 충분해요.",
      "es": "Media taza basta.",
      "ja": "半分のカップで十分です。"
     }
    },
    {
     "h": "等了半个小时。",
     "p": "Děng le bàn ge xiǎoshí.",
     "t": {
      "en": "Waited half an hour.",
      "ko": "30분 기다렸어요.",
      "es": "Esperé media hora.",
      "ja": "30分待ちました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-111",
   "level": "beginner",
   "formula": "要 + [Verb]",
   "pinyin": "yào + [Verb]",
   "slot": {
    "en": "Want or will do: 我要去, 你要吃什么？",
    "ko": "원하다·~할 것이다: 我要去, 你要吃什么?",
    "es": "Querer o ir a: 我要去, 你要吃什么？",
    "ja": "〜したい・〜するつもり：我要去、你要吃什么？"
   },
   "nuance": {
    "en": "要 + verb = want to / be going to — more direct than 想.",
    "ko": "要+동사는 '~하고 싶다·~할 거다' — 想보다 직접적이에요.",
    "es": "要 + verbo = querer / ir a, más directo que 想.",
    "ja": "要＋動詞は「〜したい・〜する」。想より直接的。"
   },
   "ex": [
    {
     "h": "我要去超市。",
     "p": "Wǒ yào qù chāoshì.",
     "t": {
      "en": "I'm going to the supermarket.",
      "ko": "슈퍼에 가려고요.",
      "es": "Voy al supermercado.",
      "ja": "スーパーに行きます。"
     }
    },
    {
     "h": "你要吃什么？",
     "p": "Nǐ yào chī shénme?",
     "t": {
      "en": "What do you want to eat?",
      "ko": "뭐 먹을래요?",
      "es": "¿Qué quieres comer?",
      "ja": "何を食べますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-112",
   "level": "beginner",
   "formula": "喜欢 + [Verb]",
   "pinyin": "xǐhuan + [Verb]",
   "slot": {
    "en": "Like doing: 喜欢吃辣, 喜欢看电影。",
    "ko": "~하는 걸 좋아하다: 喜欢吃辣, 喜欢看电影.",
    "es": "Gustar de hacer: 喜欢吃辣, 喜欢看电影。",
    "ja": "〜するのが好き：喜欢吃辣、喜欢看电影。"
   },
   "nuance": {
    "en": "喜欢 + verb = like doing something.",
    "ko": "喜欢+동사는 '~하는 걸 좋아하다'.",
    "es": "喜欢 + verbo = gustar de hacer algo.",
    "ja": "喜欢＋動詞＝〜するのが好き。"
   },
   "ex": [
    {
     "h": "我喜欢吃辣。",
     "p": "Wǒ xǐhuan chī là.",
     "t": {
      "en": "I like spicy food.",
      "ko": "저는 매운 걸 좋아해요.",
      "es": "Me gusta la comida picante.",
      "ja": "辛い物が好きです。"
     }
    },
    {
     "h": "她喜欢看电影。",
     "p": "Tā xǐhuan kàn diànyǐng.",
     "t": {
      "en": "She likes watching movies.",
      "ko": "그녀는 영화 보는 걸 좋아해요.",
      "es": "Le gusta ver películas.",
      "ja": "彼女は映画を見るのが好きです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-113",
   "level": "beginner",
   "formula": "爱 + [Verb]",
   "pinyin": "ài + [Verb]",
   "slot": {
    "en": "Love doing (stronger than 喜欢): 爱吃, 爱玩。",
    "ko": "~하는 걸 사랑하다·즐기다 (喜欢보다 강함): 爱吃, 爱玩.",
    "es": "Encantar hacer (más fuerte que 喜欢): 爱吃, 爱玩。",
    "ja": "〜するのが大好き（喜欢より強い）：爱吃、爱玩。"
   },
   "nuance": {
    "en": "爱 + verb is stronger and more colloquial: 他爱开玩笑。",
    "ko": "爱+동사는 더 강하고 구어적: 他爱开玩笑.",
    "es": "爱 + verbo es más fuerte y coloquial: 他爱开玩笑.",
    "ja": "爱＋動詞はより強く口語的：他爱开玩笑。"
   },
   "ex": [
    {
     "h": "我爱吃甜食。",
     "p": "Wǒ ài chī tiánshí.",
     "t": {
      "en": "I love sweets.",
      "ko": "단 음식을 좋아해요.",
      "es": "Me encantan los dulces.",
      "ja": "甘い物が大好きです。"
     }
    },
    {
     "h": "弟弟爱玩游戏。",
     "p": "Dìdi ài wán yóuxì.",
     "t": {
      "en": "My little brother loves games.",
      "ko": "남동생은 게임을 좋아해요.",
      "es": "A mi hermano le encantan los juegos.",
      "ja": "弟はゲームが大好きです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-114",
   "level": "beginner",
   "formula": "怕 + [Noun / Verb]",
   "pinyin": "pà + [Noun / Verb]",
   "slot": {
    "en": "Be afraid of: 怕辣, 怕狗, 怕迟到。",
    "ko": "~을 무서워하다·못 견디다: 怕辣, 怕狗, 怕迟到.",
    "es": "Temer: 怕辣, 怕狗, 怕迟到。",
    "ja": "苦手・怖い：怕辣、怕狗、怕迟到。"
   },
   "nuance": {
    "en": "怕 = fear; with spicy food or weather it means \"can't handle\".",
    "ko": "怕는 '무서워하다'; 매운 것·날씨에는 '못 견디다'.",
    "es": "怕 = temer; con la comida picante o el clima significa \"no aguantar\".",
    "ja": "怕＝恐れる。辛い物や天気では「苦手」。"
   },
   "ex": [
    {
     "h": "我不怕辣。",
     "p": "Wǒ bú pà là.",
     "t": {
      "en": "I'm not afraid of spicy food.",
      "ko": "저는 매운 거 무섭지 않아요.",
      "es": "El picante no me da miedo.",
      "ja": "辛い物は平気です。"
     }
    },
    {
     "h": "他怕一个人在家。",
     "p": "Tā pà yí ge rén zài jiā.",
     "t": {
      "en": "He's scared to be home alone.",
      "ko": "그는 혼자 집에 있는 걸 무서워해요.",
      "es": "Le da miedo estar solo en casa.",
      "ja": "彼は一人で家にいるのが怖いです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-115",
   "level": "beginner",
   "formula": "知道 + [Sentence]",
   "pinyin": "zhīdào + [Sentence]",
   "slot": {
    "en": "Know that + fact: 我知道他叫什么。",
    "ko": "~라는 걸 알다: 我知道他叫什么.",
    "es": "Saber que + dato: 我知道他叫什么。",
    "ja": "〜ということを知っている：我知道他叫什么。"
   },
   "nuance": {
    "en": "知道 takes a whole clause without extra words.",
    "ko": "知道는 문장을 그대로 받아요.",
    "es": "知道 admite directamente una oración completa.",
    "ja": "知道は文をそのまま続けます。"
   },
   "ex": [
    {
     "h": "我知道他住哪儿。",
     "p": "Wǒ zhīdào tā zhù nǎr.",
     "t": {
      "en": "I know where he lives.",
      "ko": "그가 어디 사는지 알아요.",
      "es": "Sé dónde vive.",
      "ja": "彼がどこに住んでいるか知っています。"
     }
    },
    {
     "h": "你知道附近有超市吗？",
     "p": "Nǐ zhīdào fùjìn yǒu chāoshì ma?",
     "t": {
      "en": "Do you know if there's a supermarket nearby?",
      "ko": "근처에 슈퍼가 있는지 알아요?",
      "es": "¿Sabes si hay un supermercado cerca?",
      "ja": "近くにスーパーがあるか知っていますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-116",
   "level": "beginner",
   "formula": "忘了 + [Verb]",
   "pinyin": "wàng le + [Verb]",
   "slot": {
    "en": "Forgot to do: 忘了买, 忘了带。",
    "ko": "~하는 걸 깜빡하다: 忘了买, 忘了带.",
    "es": "Olvidó hacer: 忘了买, 忘了带。",
    "ja": "〜し忘れる：忘了买、忘了带。"
   },
   "nuance": {
    "en": "忘了 + verb = forgot to do something.",
    "ko": "忘了+동사는 '~하는 걸 잊다'.",
    "es": "忘了 + verbo = olvidó hacer algo.",
    "ja": "忘了＋動詞＝〜し忘れる。"
   },
   "ex": [
    {
     "h": "我忘了带伞。",
     "p": "Wǒ wàng le dài sǎn.",
     "t": {
      "en": "I forgot to bring an umbrella.",
      "ko": "우산 가져오는 걸 깜빡했어요.",
      "es": "Olvidé traer el paraguas.",
      "ja": "傘を持ってくるのを忘れました。"
     }
    },
    {
     "h": "他忘了关门。",
     "p": "Tā wàng le guān mén.",
     "t": {
      "en": "He forgot to close the door.",
      "ko": "그는 문 닫는 걸 잊었어요.",
      "es": "Olvidó cerrar la puerta.",
      "ja": "彼はドアを閉めるのを忘れました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-117",
   "level": "beginner",
   "formula": "开始 + [Verb]",
   "pinyin": "kāishǐ + [Verb]",
   "slot": {
    "en": "Start doing: 开始下雨, 开始工作。",
    "ko": "~하기 시작하다: 开始下雨, 开始工作.",
    "es": "Empezar a: 开始下雨, 开始工作。",
    "ja": "〜し始める：开始下雨、开始工作。"
   },
   "nuance": {
    "en": "开始 + verb = start to do.",
    "ko": "开始+동사는 '~하기 시작하다'.",
    "es": "开始 + verbo = empezar a hacer.",
    "ja": "开始＋動詞＝〜し始める。"
   },
   "ex": [
    {
     "h": "开始下雨了。",
     "p": "Kāishǐ xiàyǔ le.",
     "t": {
      "en": "It started to rain.",
      "ko": "비가 오기 시작했어요.",
      "es": "Empezó a llover.",
      "ja": "雨が降り始めました。"
     }
    },
    {
     "h": "我们九点开始工作。",
     "p": "Wǒmen jiǔ diǎn kāishǐ gōngzuò.",
     "t": {
      "en": "We start work at nine.",
      "ko": "우리는 9시에 일을 시작해요.",
      "es": "Empezamos a trabajar a las nueve.",
      "ja": "私たちは9時に仕事を始めます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-118",
   "level": "beginner",
   "formula": "打算 + [Verb]",
   "pinyin": "dǎsuan + [Verb]",
   "slot": {
    "en": "Plan to do: 打算去, 打算学。",
    "ko": "~할 계획이다: 打算去, 打算学.",
    "es": "Pensar hacer: 打算去, 打算学。",
    "ja": "〜するつもり：打算去、打算学。"
   },
   "nuance": {
    "en": "打算 = intend to; a plan you have already thought about.",
    "ko": "打算는 이미 생각해 둔 계획이에요.",
    "es": "打算 = tener pensado; un plan ya meditado.",
    "ja": "打算はすでに考えてある計画。"
   },
   "ex": [
    {
     "h": "我打算明天去上海。",
     "p": "Wǒ dǎsuan míngtiān qù Shànghǎi.",
     "t": {
      "en": "I plan to go to Shanghai tomorrow.",
      "ko": "내일 상하이에 갈 생각이에요.",
      "es": "Pienso ir a Shanghái mañana.",
      "ja": "明日上海に行くつもりです。"
     }
    },
    {
     "h": "你打算学什么？",
     "p": "Nǐ dǎsuan xué shénme?",
     "t": {
      "en": "What do you plan to study?",
      "ko": "뭘 배울 생각이에요?",
      "es": "¿Qué piensas estudiar?",
      "ja": "何を学ぶつもりですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-119",
   "level": "beginner",
   "formula": "准备 + [Verb]",
   "pinyin": "zhǔnbèi + [Verb]",
   "slot": {
    "en": "Prepare to do: 准备考试, 准备出发。",
    "ko": "~할 준비를 하다: 准备考试, 准备出发.",
    "es": "Prepararse para: 准备考试, 准备出发。",
    "ja": "〜する準備をする：准备考试、准备出发。"
   },
   "nuance": {
    "en": "准备 + verb = get ready to do.",
    "ko": "准备+동사는 '~할 준비를 하다'.",
    "es": "准备 + verbo = prepararse para.",
    "ja": "准备＋動詞＝〜する準備をする。"
   },
   "ex": [
    {
     "h": "我准备出发了。",
     "p": "Wǒ zhǔnbèi chūfā le.",
     "t": {
      "en": "I'm getting ready to leave.",
      "ko": "출발할 준비를 하고 있어요.",
      "es": "Me estoy preparando para salir.",
      "ja": "出発の準備をしています。"
     }
    },
    {
     "h": "她准备做蛋糕。",
     "p": "Tā zhǔnbèi zuò dàngāo.",
     "t": {
      "en": "She's getting ready to make a cake.",
      "ko": "그녀는 케이크를 만들 준비를 해요.",
      "es": "Se prepara para hacer un pastel.",
      "ja": "彼女はケーキを作る準備をしています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-120",
   "level": "beginner",
   "formula": "教 + [Person] + [Noun]",
   "pinyin": "jiāo + [Person] + [Noun]",
   "slot": {
    "en": "Teach someone sth: 教我中文。",
    "ko": "~에게 ~을 가르치다: 教我中文.",
    "es": "Enseñar algo a alguien: 教我中文。",
    "ja": "人に〜を教える：教我中文。"
   },
   "nuance": {
    "en": "教 (jiāo) = to teach; the person comes first.",
    "ko": "教(jiāo)는 '가르치다'; 사람이 먼저 와요.",
    "es": "教 (jiāo) = enseñar; la persona va primero.",
    "ja": "教（jiāo）は教える。人の後に物。"
   },
   "ex": [
    {
     "h": "老师教我们中文。",
     "p": "Lǎoshī jiāo wǒmen Zhōngwén.",
     "t": {
      "en": "The teacher teaches us Chinese.",
      "ko": "선생님이 우리에게 중국어를 가르쳐요.",
      "es": "El profesor nos enseña chino.",
      "ja": "先生が私たちに中国語を教えます。"
     }
    },
    {
     "h": "你教我怎么做。",
     "p": "Nǐ jiāo wǒ zěnme zuò.",
     "t": {
      "en": "Teach me how to do it.",
      "ko": "어떻게 하는지 가르쳐 줘.",
      "es": "Enséñame cómo se hace.",
      "ja": "やり方を教えて。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-121",
   "level": "beginner",
   "formula": "问 + [Person] + [Question]",
   "pinyin": "wèn + [Person] + [Question]",
   "slot": {
    "en": "Ask someone: 问老师问题。",
    "ko": "~에게 묻다: 问老师问题.",
    "es": "Preguntar a alguien: 问老师问题。",
    "ja": "人に聞く：问老师问题。"
   },
   "nuance": {
    "en": "问 takes the person, then the thing you ask.",
    "ko": "问는 사람 다음에 물을 내용이 와요.",
    "es": "问 lleva la persona y luego lo que preguntas.",
    "ja": "问は人の後に聞く内容を続けます。"
   },
   "ex": [
    {
     "h": "我问一下服务员。",
     "p": "Wǒ wèn yíxià fúwùyuán.",
     "t": {
      "en": "Let me ask the waiter.",
      "ko": "직원에게 좀 물어볼게요.",
      "es": "Voy a preguntar al camarero.",
      "ja": "店員に聞いてみます。"
     }
    },
    {
     "h": "我想问你一个问题。",
     "p": "Wǒ xiǎng wèn nǐ yí ge wèntí.",
     "t": {
      "en": "I want to ask you a question.",
      "ko": "너에게 한 가지 물어보고 싶어.",
      "es": "Quiero hacerte una pregunta.",
      "ja": "一つ聞きたいことがあります。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-122",
   "level": "beginner",
   "formula": "告诉 + [Person] + [Information]",
   "pinyin": "gàosu + [Person] + [Information]",
   "slot": {
    "en": "Tell someone sth: 告诉他地址。",
    "ko": "~에게 ~을 알려 주다: 告诉他地址.",
    "es": "Decir algo a alguien: 告诉他地址。",
    "ja": "人に〜を伝える：告诉他地址。"
   },
   "nuance": {
    "en": "告诉 is \"tell\": person first, then what.",
    "ko": "告诉는 '알리다': 사람 다음에 내용.",
    "es": "告诉 es «decir»: primero la persona, luego el dato.",
    "ja": "告诉は「伝える」。人の後に内容。"
   },
   "ex": [
    {
     "h": "请告诉我地址。",
     "p": "Qǐng gàosu wǒ dìzhǐ.",
     "t": {
      "en": "Please tell me the address.",
      "ko": "주소를 알려 주세요.",
      "es": "Dígame la dirección, por favor.",
      "ja": "住所を教えてください。"
     }
    },
    {
     "h": "我告诉你一个好消息。",
     "p": "Wǒ gàosu nǐ yí ge hǎo xiāoxi.",
     "t": {
      "en": "I'll tell you some good news.",
      "ko": "좋은 소식 하나 알려 줄게.",
      "es": "Te cuento una buena noticia.",
      "ja": "いい知らせを教えてあげます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-123",
   "level": "beginner",
   "formula": "给 + [Person] + 买 + [Noun]",
   "pinyin": "gěi + [Person] + mǎi + [Noun]",
   "slot": {
    "en": "Buy sth for someone: 给妈妈买礼物。",
    "ko": "~를 위해 사 주다: 给妈妈买礼物.",
    "es": "Comprar algo para alguien: 给妈妈买礼物。",
    "ja": "人のために買う：给妈妈买礼物。"
   },
   "nuance": {
    "en": "给 + person + verb = do something for someone.",
    "ko": "给+사람+동사는 '~를 위해 ~해 주다'.",
    "es": "给 + persona + verbo = hacer algo para alguien.",
    "ja": "给＋人＋動詞＝その人のために〜する。"
   },
   "ex": [
    {
     "h": "我给妈妈买了围巾。",
     "p": "Wǒ gěi māma mǎi le wéijīn.",
     "t": {
      "en": "I bought my mom a scarf.",
      "ko": "엄마에게 목도리를 사 드렸어요.",
      "es": "Le compré una bufanda a mi madre.",
      "ja": "母にマフラーを買いました。"
     }
    },
    {
     "h": "他给孩子买了一个书包。",
     "p": "Tā gěi háizi mǎi le yí ge shūbāo.",
     "t": {
      "en": "He bought his child a schoolbag.",
      "ko": "그는 아이에게 책가방을 사 줬어요.",
      "es": "Le compró una mochila a su hijo.",
      "ja": "彼は子どもにランドセルを買いました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-124",
   "level": "beginner",
   "formula": "帮 + [Person] + [Verb]",
   "pinyin": "bāng + [Person] + [Verb]",
   "slot": {
    "en": "Help someone do sth: 帮我拿一下。",
    "ko": "~가 ~하는 걸 돕다: 帮我拿一下.",
    "es": "Ayudar a alguien a hacer algo: 帮我拿一下。",
    "ja": "人の〜を手伝う：帮我拿一下。"
   },
   "nuance": {
    "en": "帮 + person + verb; 帮忙 alone is intransitive.",
    "ko": "帮+사람+동사; 帮忙는 혼자만 써요.",
    "es": "帮 + persona + verbo; 帮忙 solo es intransitivo.",
    "ja": "帮＋人＋動詞。帮忙は単独で使う。"
   },
   "ex": [
    {
     "h": "请帮我提一下行李。",
     "p": "Qǐng bāng wǒ tí yíxià xíngli.",
     "t": {
      "en": "Please help me lift the luggage.",
      "ko": "짐 좀 들어 주세요.",
      "es": "Ayúdeme a levantar el equipaje, por favor.",
      "ja": "荷物を少し持ってもらえますか。"
     }
    },
    {
     "h": "他帮我修了自行车。",
     "p": "Tā bāng wǒ xiū le zìxíngchē.",
     "t": {
      "en": "He helped me fix my bike.",
      "ko": "그가 자전거를 고쳐 줬어요.",
      "es": "Me ayudó a arreglar la bicicleta.",
      "ja": "彼が自転車を直してくれました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-125",
   "level": "beginner",
   "formula": "送 + [Person] + [Gift]",
   "pinyin": "sòng + [Person] + [Gift]",
   "slot": {
    "en": "Give or send a gift: 送她花。",
    "ko": "~에게 선물을 주다: 送她花.",
    "es": "Regalar algo a alguien: 送她花。",
    "ja": "人に贈り物をする：送她花。"
   },
   "nuance": {
    "en": "送 = give as a gift, or see someone off.",
    "ko": "送는 선물을 주다, 또는 배웅하다.",
    "es": "送 = regalar, o despedir a alguien.",
    "ja": "送は贈る、または見送る。"
   },
   "ex": [
    {
     "h": "他送了她一束花。",
     "p": "Tā sòng le tā yí shù huā.",
     "t": {
      "en": "He gave her a bunch of flowers.",
      "ko": "그는 그녀에게 꽃다발을 줬어요.",
      "es": "Le regaló un ramo de flores.",
      "ja": "彼は彼女に花束を贈りました。"
     }
    },
    {
     "h": "我送你一件小礼物。",
     "p": "Wǒ sòng nǐ yí jiàn xiǎo lǐwù.",
     "t": {
      "en": "I'll give you a small gift.",
      "ko": "작은 선물 하나 줄게요.",
      "es": "Te regalo un pequeño detalle.",
      "ja": "小さなプレゼントをあげます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-126",
   "level": "beginner",
   "formula": "借 + [Person] + [Noun]",
   "pinyin": "jiè + [Person] + [Noun]",
   "slot": {
    "en": "Lend or borrow sth: 借我一支笔。",
    "ko": "~에게 ~을 빌리다·빌려주다: 借我一支笔.",
    "es": "Prestar o pedir prestado: 借我一支笔。",
    "ja": "借りる・貸す：借我一支笔。"
   },
   "nuance": {
    "en": "借 can mean borrow or lend; the person tells you which.",
    "ko": "借는 빌리다·빌려주다 둘 다예요.",
    "es": "借 puede ser prestar o pedir prestado.",
    "ja": "借は借りる・貸すの両方。"
   },
   "ex": [
    {
     "h": "借我一支笔好吗？",
     "p": "Jiè wǒ yì zhī bǐ hǎo ma?",
     "t": {
      "en": "Can I borrow a pen?",
      "ko": "펜 하나 빌려도 돼요?",
      "es": "¿Me prestas un bolígrafo?",
      "ja": "ペンを一本借りてもいい？"
     }
    },
    {
     "h": "他借了我一本书。",
     "p": "Tā jiè le wǒ yì běn shū.",
     "t": {
      "en": "He lent me a book.",
      "ko": "그가 책 한 권을 빌려줬어요.",
      "es": "Me prestó un libro.",
      "ja": "彼は本を一冊貸してくれました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-127",
   "level": "beginner",
   "formula": "花 + [Money] + 买 + [Noun]",
   "pinyin": "huā + [Money] + mǎi + [Noun]",
   "slot": {
    "en": "Spend money on sth: 花五十块买。",
    "ko": "돈을 들여 사다: 花五十块买.",
    "es": "Gastar dinero en comprar: 花五十块买。",
    "ja": "お金をかけて買う：花五十块买。"
   },
   "nuance": {
    "en": "花 + money + 买 + thing = spend money to buy.",
    "ko": "花+돈+买+물건 = 돈을 들여 사다.",
    "es": "花 + dinero + 买 + cosa = gastar en comprar.",
    "ja": "花＋お金＋买＋物＝お金を払って買う。"
   },
   "ex": [
    {
     "h": "我花一百块买了这个。",
     "p": "Wǒ huā yìbǎi kuài mǎi le zhège.",
     "t": {
      "en": "I spent 100 yuan on this.",
      "ko": "100위안 주고 이걸 샀어요.",
      "es": "Gasté cien yuanes en esto.",
      "ja": "100元でこれを買いました。"
     }
    },
    {
     "h": "他花了很多钱买手机。",
     "p": "Tā huā le hěn duō qián mǎi shǒujī.",
     "t": {
      "en": "He spent a lot on a phone.",
      "ko": "그는 휴대폰 사는 데 돈을 많이 썼어요.",
      "es": "Gastó mucho dinero en un móvil.",
      "ja": "彼はスマホにたくさんお金を使いました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-128",
   "level": "beginner",
   "formula": "从 + [Place] + 买 + [Noun]",
   "pinyin": "cóng + [Place] + mǎi + [Noun]",
   "slot": {
    "en": "Buy from a place: 从网上买。",
    "ko": "~에서 사다: 从网上买.",
    "es": "Comprar en un lugar: 从网上买。",
    "ja": "〜で買う：从网上买。"
   },
   "nuance": {
    "en": "从 marks the source: from where it was bought.",
    "ko": "从은 출처: 어디서 샀는지.",
    "es": "从 marca el origen: dónde se compró.",
    "ja": "从は買った場所。"
   },
   "ex": [
    {
     "h": "我从网上买的。",
     "p": "Wǒ cóng wǎngshàng mǎi de.",
     "t": {
      "en": "I bought it online.",
      "ko": "인터넷에서 샀어요.",
      "es": "Lo compré por internet.",
      "ja": "ネットで買いました。"
     }
    },
    {
     "h": "他从那家店买了水果。",
     "p": "Tā cóng nà jiā diàn mǎi le shuǐguǒ.",
     "t": {
      "en": "He bought fruit from that shop.",
      "ko": "그는 그 가게에서 과일을 샀어요.",
      "es": "Compró fruta en esa tienda.",
      "ja": "彼はあの店で果物を買いました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-129",
   "level": "beginner",
   "formula": "在家 + [Verb]",
   "pinyin": "zài jiā + [Verb]",
   "slot": {
    "en": "Do sth at home: 在家休息。",
    "ko": "집에서 ~하다: 在家休息.",
    "es": "Hacer algo en casa: 在家休息。",
    "ja": "家で〜する：在家休息。"
   },
   "nuance": {
    "en": "在家 + verb = at home doing.",
    "ko": "在家+동사는 '집에서 ~하다'.",
    "es": "在家 + verbo = en casa haciendo.",
    "ja": "在家＋動詞＝家で〜する。"
   },
   "ex": [
    {
     "h": "周末在家休息。",
     "p": "Zhōumò zài jiā xiūxi.",
     "t": {
      "en": "Rest at home on weekends.",
      "ko": "주말엔 집에서 쉬어요.",
      "es": "El fin de semana descanso en casa.",
      "ja": "週末は家で休みます。"
     }
    },
    {
     "h": "今天我们就在家吃吧。",
     "p": "Jīntiān wǒmen jiù zài jiā chī ba.",
     "t": {
      "en": "Let's eat at home today.",
      "ko": "오늘은 그냥 집에서 먹어요.",
      "es": "Hoy comamos en casa.",
      "ja": "今日は家で食べましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-130",
   "level": "beginner",
   "formula": "[Place] + 很 + [Adj]",
   "pinyin": "[Place] + hěn + [Adj]",
   "slot": {
    "en": "Places take adjectives directly: 这里很热闹。",
    "ko": "장소+很+형용사: 这里很热闹.",
    "es": "Un lugar + adjetivo directo: 这里很热闹。",
    "ja": "場所＋很＋形容詞：这里很热闹。"
   },
   "nuance": {
    "en": "The place is the subject — no 是 or 在 needed.",
    "ko": "장소가 주어라서 是·在가 필요 없어요.",
    "es": "El lugar es el sujeto: no hace falta 是 ni 在.",
    "ja": "場所が主語なので是や在はいりません。"
   },
   "ex": [
    {
     "h": "这里很热闹。",
     "p": "Zhèlǐ hěn rènao.",
     "t": {
      "en": "This place is lively.",
      "ko": "여기 활기차요.",
      "es": "Aquí hay mucho ambiente.",
      "ja": "ここはにぎやかです。"
     }
    },
    {
     "h": "这家店很干净。",
     "p": "Zhè jiā diàn hěn gānjìng.",
     "t": {
      "en": "This shop is very clean.",
      "ko": "이 가게 깨끗해요.",
      "es": "Esta tienda está muy limpia.",
      "ja": "この店はとてもきれいです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-131",
   "level": "beginner",
   "formula": "没有 + [Noun] + 了",
   "pinyin": "méiyǒu + [Noun] + le",
   "slot": {
    "en": "No more: 没有水了 = out of water.",
    "ko": "더 이상 없다: 没有水了.",
    "es": "Ya no queda: 没有水了 = se acabó el agua.",
    "ja": "もう〜がない：没有水了。"
   },
   "nuance": {
    "en": "…了 signals the change: there's none left now.",
    "ko": "…了는 상태 변화: 이제 다 떨어졌다.",
    "es": "…了 marca el cambio: ya no queda.",
    "ja": "…了は変化を表す：もう無くなった。"
   },
   "ex": [
    {
     "h": "家里没有牛奶了。",
     "p": "Jiālǐ méiyǒu niúnǎi le.",
     "t": {
      "en": "There's no milk at home.",
      "ko": "집에 우유가 다 떨어졌어요.",
      "es": "Ya no queda leche en casa.",
      "ja": "家に牛乳がもうありません。"
     }
    },
    {
     "h": "已经没有位子了。",
     "p": "Yǐjīng méiyǒu wèizi le.",
     "t": {
      "en": "There are no seats left.",
      "ko": "이미 자리가 없어요.",
      "es": "Ya no quedan asientos.",
      "ja": "もう席がありません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-132",
   "level": "beginner",
   "formula": "[Place] + 有 + [Number] + 个 + [Noun]",
   "pinyin": "[Place] + yǒu + [Number] + ge + [Noun]",
   "slot": {
    "en": "There are N … in a place: 学校有三个食堂。",
    "ko": "장소에 ~가 N개 있다: 学校有三个食堂.",
    "es": "Hay N … en un lugar: 学校有三个食堂。",
    "ja": "場所にN個ある：学校有三个食堂。"
   },
   "nuance": {
    "en": "For counting, insert number + 个 between 有 and the noun.",
    "ko": "세려면 有와 명사 사이에 숫자+个를 넣어요.",
    "es": "Para contar, mete número + 个 entre 有 y el sustantivo.",
    "ja": "数える時は有と名詞の間に数＋个を入れる。"
   },
   "ex": [
    {
     "h": "学校有三个食堂。",
     "p": "Xuéxiào yǒu sān ge shítáng.",
     "t": {
      "en": "The school has three canteens.",
      "ko": "학교에 식당이 세 개 있어요.",
      "es": "La escuela tiene tres comedores.",
      "ja": "学校には食堂が三つあります。"
     }
    },
    {
     "h": "公园里有很多人。",
     "p": "Gōngyuán lǐ yǒu hěn duō rén.",
     "t": {
      "en": "There are many people in the park.",
      "ko": "공원에 사람이 많아요.",
      "es": "Hay mucha gente en el parque.",
      "ja": "公園に人がたくさんいます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-133",
   "level": "beginner",
   "formula": "几 + 岁",
   "pinyin": "jǐ + suì",
   "slot": {
    "en": "Asking age: 你孩子几岁？",
    "ko": "나이 묻기: 你孩子几岁?",
    "es": "Preguntar la edad: 你孩子几岁？",
    "ja": "年を聞く：你孩子几岁？"
   },
   "nuance": {
    "en": "几岁 for children or general age; 多大 for adults.",
    "ko": "几岁는 아이·일반 나이, 多大는 어른에게.",
    "es": "几岁 para niños o edad general; 多大 para adultos.",
    "ja": "几岁は子どもや一般的な年齢、多大は大人に。"
   },
   "ex": [
    {
     "h": "你孩子几岁了？",
     "p": "Nǐ háizi jǐ suì le?",
     "t": {
      "en": "How old is your child?",
      "ko": "아이가 몇 살이에요?",
      "es": "¿Cuántos años tiene tu hijo?",
      "ja": "お子さんは何歳ですか？"
     }
    },
    {
     "h": "小狗几岁了？",
     "p": "Xiǎogǒu jǐ suì le?",
     "t": {
      "en": "How old is the puppy?",
      "ko": "강아지가 몇 살이에요?",
      "es": "¿Cuántos años tiene el perrito?",
      "ja": "子犬は何歳？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-134",
   "level": "beginner",
   "formula": "几 + 点",
   "pinyin": "jǐ + diǎn",
   "slot": {
    "en": "Asking time: 现在几点？",
    "ko": "시간 묻기: 现在几点?",
    "es": "Preguntar la hora: 现在几点？",
    "ja": "時間を聞く：现在几点？"
   },
   "nuance": {
    "en": "几 + 点 = what time.",
    "ko": "几+点 = '몇 시'.",
    "es": "几 + 点 = qué hora.",
    "ja": "几＋点＝何時。"
   },
   "ex": [
    {
     "h": "现在几点了？",
     "p": "Xiànzài jǐ diǎn le?",
     "t": {
      "en": "What time is it now?",
      "ko": "지금 몇 시예요?",
      "es": "¿Qué hora es ahora?",
      "ja": "今何時ですか？"
     }
    },
    {
     "h": "你几点起床？",
     "p": "Nǐ jǐ diǎn qǐchuáng?",
     "t": {
      "en": "What time do you get up?",
      "ko": "몇 시에 일어나요?",
      "es": "¿A qué hora te levantas?",
      "ja": "何時に起きますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-135",
   "level": "beginner",
   "formula": "几 + 月",
   "pinyin": "jǐ + yuè",
   "slot": {
    "en": "Asking the month: 现在几月？",
    "ko": "몇 월 묻기: 现在几月?",
    "es": "Preguntar el mes: 现在几月？",
    "ja": "月を聞く：现在几月？"
   },
   "nuance": {
    "en": "几月 = which month.",
    "ko": "几月 = '몇 월'.",
    "es": "几月 = qué mes.",
    "ja": "几月＝何月。"
   },
   "ex": [
    {
     "h": "你几月去北京？",
     "p": "Nǐ jǐ yuè qù Běijīng?",
     "t": {
      "en": "Which month are you going to Beijing?",
      "ko": "몇 월에 베이징에 가요?",
      "es": "¿En qué mes vas a Pekín?",
      "ja": "何月に北京へ行きますか？"
     }
    },
    {
     "h": "现在几月？",
     "p": "Xiànzài jǐ yuè?",
     "t": {
      "en": "Which month is it now?",
      "ko": "지금 몇 월이에요?",
      "es": "¿En qué mes estamos?",
      "ja": "今何月ですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-136",
   "level": "beginner",
   "formula": "从 + [Time] + 就…",
   "pinyin": "cóng + [Time] + jiù…",
   "slot": {
    "en": "Since a time …: 从早上就开始下雨。",
    "ko": "~부터 계속 ~하다: 从早上就开始下雨.",
    "es": "Desde + tiempo: 从早上就开始下雨。",
    "ja": "〜からずっと：从早上就开始下雨。"
   },
   "nuance": {
    "en": "从 … 就 marks something that started earlier and continues.",
    "ko": "从…就是 더 일찍 시작해 계속되는 것.",
    "es": "从 … 就 marca algo que empezó antes y sigue.",
    "ja": "从…就は早くから始まり続いていること。"
   },
   "ex": [
    {
     "h": "从早上就开始下雨。",
     "p": "Cóng zǎoshang jiù kāishǐ xiàyǔ.",
     "t": {
      "en": "It's been raining since this morning.",
      "ko": "아침부터 비가 오기 시작했어요.",
      "es": "Está lloviendo desde la mañana.",
      "ja": "朝から雨が降り続いています。"
     }
    },
    {
     "h": "他从昨天就没吃东西。",
     "p": "Tā cóng zuótiān jiù méi chī dōngxi.",
     "t": {
      "en": "He hasn't eaten since yesterday.",
      "ko": "그는 어제부터 아무것도 안 먹었어요.",
      "es": "No ha comido desde ayer.",
      "ja": "彼は昨日から何も食べていません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-137",
   "level": "beginner",
   "formula": "刚 + [Verb]",
   "pinyin": "gāng + [Verb]",
   "slot": {
    "en": "Just did: 刚到, 刚买。",
    "ko": "방금 ~했다: 刚到, 刚买.",
    "es": "Acabar de: 刚到, 刚买。",
    "ja": "たった今〜した：刚到、刚买。"
   },
   "nuance": {
    "en": "刚 + verb = just did a moment ago.",
    "ko": "刚+동사는 '방금 ~했다'.",
    "es": "刚 + verbo = acabar de hacer.",
    "ja": "刚＋動詞＝たった今〜した。"
   },
   "ex": [
    {
     "h": "我刚到家。",
     "p": "Wǒ gāng dào jiā.",
     "t": {
      "en": "I just got home.",
      "ko": "나 방금 집에 도착했어.",
      "es": "Acabo de llegar a casa.",
      "ja": "たった今家に着きました。"
     }
    },
    {
     "h": "他刚走。",
     "p": "Tā gāng zǒu.",
     "t": {
      "en": "He just left.",
      "ko": "그는 방금 갔어요.",
      "es": "Se acaba de ir.",
      "ja": "彼はたった今出ました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-138",
   "level": "beginner",
   "formula": "刚才 + [Verb]",
   "pinyin": "gāngcái + [Verb]",
   "slot": {
    "en": "A moment ago: 刚才说, 刚才看。",
    "ko": "조금 전에: 刚才说, 刚才看.",
    "es": "Hace un momento: 刚才说, 刚才看。",
    "ja": "さっき：刚才说、刚才看。"
   },
   "nuance": {
    "en": "刚才 is a time word; it goes before or after the subject.",
    "ko": "刚才는 시간어; 주어 앞이나 뒤에 와요.",
    "es": "刚才 es palabra de tiempo; va antes o después del sujeto.",
    "ja": "刚才は時の言葉。主語の前後どちらでも。"
   },
   "ex": [
    {
     "h": "刚才有人找你。",
     "p": "Gāngcái yǒu rén zhǎo nǐ.",
     "t": {
      "en": "Someone was looking for you just now.",
      "ko": "아까 누가 너를 찾았어.",
      "es": "Hace un momento alguien te buscaba.",
      "ja": "さっき誰かがあなたを訪ねてきました。"
     }
    },
    {
     "h": "我刚才没看见你。",
     "p": "Wǒ gāngcái méi kànjiàn nǐ.",
     "t": {
      "en": "I didn't see you just now.",
      "ko": "나 아까 너 못 봤어.",
      "es": "Hace un momento no te vi.",
      "ja": "さっきあなたが見えませんでした。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-139",
   "level": "beginner",
   "formula": "正好 + [Sentence]",
   "pinyin": "zhènghǎo + [Sentence]",
   "slot": {
    "en": "Just right / perfect timing: 正好有空。",
    "ko": "마침·딱 좋다: 正好有空.",
    "es": "Justo / en el momento justo: 正好有空。",
    "ja": "ちょうど〜：正好有空。"
   },
   "nuance": {
    "en": "正好 = exactly right, by coincidence.",
    "ko": "正好는 '마침 딱'.",
    "es": "正好 = justo, por casualidad.",
    "ja": "正好は「ちょうど・ぴったり」。"
   },
   "ex": [
    {
     "h": "我正好有空。",
     "p": "Wǒ zhènghǎo yǒu kòng.",
     "t": {
      "en": "I happen to have time.",
      "ko": "마침 시간이 있어요.",
      "es": "Justo tengo tiempo libre.",
      "ja": "ちょうど空いています。"
     }
    },
    {
     "h": "这件衣服正好合适。",
     "p": "Zhè jiàn yīfu zhènghǎo héshì.",
     "t": {
      "en": "This piece of clothing fits just right.",
      "ko": "이 옷 마침 딱 맞아요.",
      "es": "Esta prenda queda justo a la medida.",
      "ja": "この服、ちょうどぴったりです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-140",
   "level": "beginner",
   "formula": "当然 + [Sentence]",
   "pinyin": "dāngrán + [Sentence]",
   "slot": {
    "en": "Of course: 当然可以。",
    "ko": "당연하죠: 当然可以.",
    "es": "Por supuesto: 当然可以。",
    "ja": "もちろん：当然可以。"
   },
   "nuance": {
    "en": "当然 answers positively and strongly.",
    "ko": "当然은 긍정적이고 단호한 대답.",
    "es": "当然 responde de forma positiva y rotunda.",
    "ja": "当然は強く肯定的な答え。"
   },
   "ex": [
    {
     "h": "当然可以！",
     "p": "Dāngrán kěyǐ!",
     "t": {
      "en": "Of course you can!",
      "ko": "당연히 되죠!",
      "es": "¡Por supuesto que sí!",
      "ja": "もちろんいいですよ！"
     }
    },
    {
     "h": "我当然愿意去。",
     "p": "Wǒ dāngrán yuànyì qù.",
     "t": {
      "en": "Of course I'm willing to go.",
      "ko": "당연히 가고 싶어요.",
      "es": "Por supuesto que quiero ir.",
      "ja": "もちろん喜んで行きます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-141",
   "level": "beginner",
   "formula": "确实 + [Sentence]",
   "pinyin": "quèshí + [Sentence]",
   "slot": {
    "en": "Indeed / really: 确实不错。",
    "ko": "정말·확실히: 确实不错.",
    "es": "Efectivamente / de verdad: 确实不错。",
    "ja": "確かに・本当に：确实不错。"
   },
   "nuance": {
    "en": "确实 confirms a fact the other person mentioned.",
    "ko": "确实는 상대가 말한 사실을 확인해요.",
    "es": "确实 confirma un dato que el otro mencionó.",
    "ja": "确实は相手が言った事実を確かめる。"
   },
   "ex": [
    {
     "h": "这里确实很漂亮。",
     "p": "Zhèlǐ quèshí hěn piàoliang.",
     "t": {
      "en": "It really is beautiful here.",
      "ko": "여기 정말 예뻐요.",
      "es": "Aquí es de verdad precioso.",
      "ja": "ここは確かにきれいです。"
     }
    },
    {
     "h": "他确实说对了。",
     "p": "Tā quèshí shuō duì le.",
     "t": {
      "en": "He was indeed right.",
      "ko": "그가 정말 맞게 말했어요.",
      "es": "Efectivamente tenía razón.",
      "ja": "彼は確かに正しかったです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-142",
   "level": "beginner",
   "formula": "特别是 + [Noun]",
   "pinyin": "tèbié shì + [Noun]",
   "slot": {
    "en": "Especially: 特别是周末。",
    "ko": "특히: 特别是周末.",
    "es": "Especialmente: 特别是周末。",
    "ja": "特に：特别是周末。"
   },
   "nuance": {
    "en": "特别是 singles out one example.",
    "ko": "特别是는 한 가지 예를 콕 집어요.",
    "es": "特别是 destaca un ejemplo concreto.",
    "ja": "特别是は一つの例を特に取り上げる。"
   },
   "ex": [
    {
     "h": "我喜欢水果，特别是西瓜。",
     "p": "Wǒ xǐhuan shuǐguǒ, tèbié shì xīguā.",
     "t": {
      "en": "I like fruit, especially watermelon.",
      "ko": "과일을 좋아해요, 특히 수박이요.",
      "es": "Me gusta la fruta, sobre todo la sandía.",
      "ja": "果物が好きです、特にスイカが。"
     }
    },
    {
     "h": "这里很挤，特别是晚上。",
     "p": "Zhèlǐ hěn jǐ, tèbié shì wǎnshang.",
     "t": {
      "en": "It's crowded here, especially at night.",
      "ko": "여기 붐벼요, 특히 밤에요.",
      "es": "Aquí hay mucha gente, sobre todo por la noche.",
      "ja": "ここは混んでいます、特に夜は。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-143",
   "level": "beginner",
   "formula": "像 + [Noun] + 一样",
   "pinyin": "xiàng + [Noun] + yíyàng",
   "slot": {
    "en": "Like / as … as: 像春天一样。",
    "ko": "~처럼: 像春天一样.",
    "es": "Como / tan … como: 像春天一样。",
    "ja": "〜のように：像春天一样。"
   },
   "nuance": {
    "en": "像…一样 = like / the same as.",
    "ko": "像…一样 = '~처럼'.",
    "es": "像…一样 = como / igual que.",
    "ja": "像…一样＝〜のように。"
   },
   "ex": [
    {
     "h": "今天像春天一样暖和。",
     "p": "Jīntiān xiàng chūntiān yíyàng nuǎnhuo.",
     "t": {
      "en": "Today is as warm as spring.",
      "ko": "오늘은 봄처럼 따뜻해요.",
      "es": "Hoy hace un calor como de primavera.",
      "ja": "今日は春のように暖かいです。"
     }
    },
    {
     "h": "他像孩子一样开心。",
     "p": "Tā xiàng háizi yíyàng kāixīn.",
     "t": {
      "en": "He's as happy as a child.",
      "ko": "그는 아이처럼 기뻐해요.",
      "es": "Está tan feliz como un niño.",
      "ja": "彼は子どものように嬉しそうです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-144",
   "level": "beginner",
   "formula": "跟 + [A] + 不一样",
   "pinyin": "gēn + [A] + bù yíyàng",
   "slot": {
    "en": "Different from: 跟这个不一样。",
    "ko": "~와 다르다: 跟这个不一样.",
    "es": "Diferente de: 跟这个不一样。",
    "ja": "〜と違う：跟这个不一样。"
   },
   "nuance": {
    "en": "跟…一样 = same; 跟…不一样 = different.",
    "ko": "跟…一样 = 같다, 跟…不一样 = 다르다.",
    "es": "跟…一样 = igual; 跟…不一样 = diferente.",
    "ja": "跟…一样＝同じ、跟…不一样＝違う。"
   },
   "ex": [
    {
     "h": "这个跟那个不一样。",
     "p": "Zhège gēn nàge bù yíyàng.",
     "t": {
      "en": "This one is different from that one.",
      "ko": "이거는 저거랑 달라요.",
      "es": "Este es diferente de aquel.",
      "ja": "これはあれと違います。"
     }
    },
    {
     "h": "我的想法跟你不一样。",
     "p": "Wǒ de xiǎngfǎ gēn nǐ bù yíyàng.",
     "t": {
      "en": "My idea is different from yours.",
      "ko": "내 생각은 너와 달라.",
      "es": "Mi idea es distinta de la tuya.",
      "ja": "私の考えはあなたと違います。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-145",
   "level": "beginner",
   "formula": "[A] + 比 + [B] + [Adj] + 多了",
   "pinyin": "[A] + bǐ + [B] + [Adj] + duō le",
   "slot": {
    "en": "Much more adj than: 比昨天热多了。",
    "ko": "훨씬 더 ~하다: 比昨天热多了.",
    "es": "Mucho más + adj que: 比昨天热多了。",
    "ja": "ずっと〜だ：比昨天热多了。"
   },
   "nuance": {
    "en": "+ 多了 / + 得多 stresses a big difference.",
    "ko": "+多了·+得多는 차이가 크다는 걸 강조해요.",
    "es": "+ 多了 / + 得多 resalta una gran diferencia.",
    "ja": "+多了・+得多は差が大きいことを強調。"
   },
   "ex": [
    {
     "h": "今天比昨天热多了。",
     "p": "Jīntiān bǐ zuótiān rè duō le.",
     "t": {
      "en": "Today is much hotter than yesterday.",
      "ko": "오늘은 어제보다 훨씬 더워요.",
      "es": "Hoy hace mucho más calor que ayer.",
      "ja": "今日は昨日よりずっと暑いです。"
     }
    },
    {
     "h": "飞机比火车快得多。",
     "p": "Fēijī bǐ huǒchē kuài de duō.",
     "t": {
      "en": "Planes are much faster than trains.",
      "ko": "비행기가 기차보다 훨씬 빨라요.",
      "es": "El avión es mucho más rápido que el tren.",
      "ja": "飛行機は電車よりずっと速いです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-146",
   "level": "beginner",
   "formula": "有 + [Number] + [Measure] + [Adj]",
   "pinyin": "yǒu + [Number] + [liàngcí] + [Adj]",
   "slot": {
    "en": "Measure: 有三米高, 有两公斤重。",
    "ko": "치수: 有三米高, 有两公斤重.",
    "es": "Medida: 有三米高, 有两公斤重。",
    "ja": "寸法：有三米高、有两公斤重。"
   },
   "nuance": {
    "en": "有 + number + measure + adjective = is N tall / long / heavy.",
    "ko": "有+숫자+양사+형용사 = 높이·길이·무게가 ~이다.",
    "es": "有 + número + clasificador + adjetivo = mide N.",
    "ja": "有＋数＋量詞＋形容詞＝高さ・長さ・重さが〜。"
   },
   "ex": [
    {
     "h": "这棵树有五米高。",
     "p": "Zhè kē shù yǒu wǔ mǐ gāo.",
     "t": {
      "en": "This tree is five meters tall.",
      "ko": "이 나무는 5미터 높이예요.",
      "es": "Este árbol mide cinco metros.",
      "ja": "この木は高さ5メートルです。"
     }
    },
    {
     "h": "这个西瓜有十斤重。",
     "p": "Zhège xīguā yǒu shí jīn zhòng.",
     "t": {
      "en": "This watermelon weighs ten jin.",
      "ko": "이 수박은 열 근이에요.",
      "es": "Esta sandía pesa diez jin.",
      "ja": "このスイカは10斤の重さです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-147",
   "level": "beginner",
   "formula": "往 + [Direction] + 走",
   "pinyin": "wǎng + [Direction] + zǒu",
   "slot": {
    "en": "Go toward a direction: 往前走, 往左走。",
    "ko": "~쪽으로 가다: 往前走, 往左走.",
    "es": "Ir hacia una dirección: 往前走, 往左走。",
    "ja": "〜の方向へ進む：往前走、往左走。"
   },
   "nuance": {
    "en": "往 + direction + 走/拐 = head that way.",
    "ko": "往+방향+走/拐 = 그쪽으로 가다.",
    "es": "往 + dirección + 走/拐 = ir hacia allá.",
    "ja": "往＋方向＋走・拐＝その方向へ進む。"
   },
   "ex": [
    {
     "h": "往前走五分钟。",
     "p": "Wǎng qián zǒu wǔ fēnzhōng.",
     "t": {
      "en": "Walk ahead for five minutes.",
      "ko": "앞으로 5분 걸으세요.",
      "es": "Camine hacia delante cinco minutos.",
      "ja": "前へ5分歩いてください。"
     }
    },
    {
     "h": "往左走就到了。",
     "p": "Wǎng zuǒ zǒu jiù dào le.",
     "t": {
      "en": "Go left and you're there.",
      "ko": "왼쪽으로 가면 도착해요.",
      "es": "Yendo a la izquierda ya llega.",
      "ja": "左へ行けば着きます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-148",
   "level": "beginner",
   "formula": "往 + [Direction] + 拐",
   "pinyin": "wǎng + [Direction] + guǎi",
   "slot": {
    "en": "Turn to a direction: 往右拐。",
    "ko": "~쪽으로 돌다: 往右拐.",
    "es": "Girar hacia: 往右拐。",
    "ja": "〜へ曲がる：往右拐。"
   },
   "nuance": {
    "en": "拐 = to turn; 往右拐 = turn right.",
    "ko": "拐는 '돌다'; 往右拐 = 오른쪽으로 돌다.",
    "es": "拐 = girar; 往右拐 = girar a la derecha.",
    "ja": "拐は曲がる。往右拐＝右へ曲がる。"
   },
   "ex": [
    {
     "h": "到路口往右拐。",
     "p": "Dào lùkǒu wǎng yòu guǎi.",
     "t": {
      "en": "Turn right at the intersection.",
      "ko": "사거리에서 오른쪽으로 도세요.",
      "es": "Gire a la derecha en el cruce.",
      "ja": "交差点で右へ曲がってください。"
     }
    },
    {
     "h": "往左拐，就在前面。",
     "p": "Wǎng zuǒ guǎi, jiù zài qiánmiàn.",
     "t": {
      "en": "Turn left, it's right ahead.",
      "ko": "왼쪽으로 돌면 바로 앞이에요.",
      "es": "Gire a la izquierda, está justo delante.",
      "ja": "左へ曲がればすぐ前です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-149",
   "level": "beginner",
   "formula": "[Place] + 到了",
   "pinyin": "[Place] + dào le",
   "slot": {
    "en": "We've arrived at …: 酒店到了。",
    "ko": "~에 도착했다: 酒店到了.",
    "es": "Hemos llegado a …: 酒店到了。",
    "ja": "〜に着いた：酒店到了。"
   },
   "nuance": {
    "en": "到了 = arrived. 到 + place + 了.",
    "ko": "到了 = 도착; 到+장소+了.",
    "es": "到了 = llegamos. 到 + lugar + 了.",
    "ja": "到了＝着いた。到＋場所＋了。"
   },
   "ex": [
    {
     "h": "到了，到了！",
     "p": "Dào le, dào le!",
     "t": {
      "en": "We're here, we're here!",
      "ko": "도착했어요, 도착!",
      "es": "¡Llegamos, llegamos!",
      "ja": "着いた、着いた！"
     }
    },
    {
     "h": "酒店到了。",
     "p": "Jiǔdiàn dào le.",
     "t": {
      "en": "We've arrived at the hotel.",
      "ko": "호텔에 도착했어요.",
      "es": "Hemos llegado al hotel.",
      "ja": "ホテルに着きました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-150",
   "level": "beginner",
   "formula": "[Noun] + 上 / 里 / 下",
   "pinyin": "[Noun] + shàng / lǐ / xià",
   "slot": {
    "en": "Location: 桌子上, 房间里, 床下。",
    "ko": "위치: 桌子上, 房间里, 床下.",
    "es": "Ubicación: 桌子上, 房间里, 床下。",
    "ja": "位置：桌子上、房间里、床下。"
   },
   "nuance": {
    "en": "Put 上/里/下 after the noun for on / in / under.",
    "ko": "명사 뒤에 上/里/下를 붙여 위·안·아래.",
    "es": "Pon 上/里/下 tras el sustantivo: encima / dentro / debajo.",
    "ja": "名詞の後に上・里・下を置く：上・中・下。"
   },
   "ex": [
    {
     "h": "手机在包里。",
     "p": "Shǒujī zài bāo lǐ.",
     "t": {
      "en": "The phone is in the bag.",
      "ko": "휴대폰은 가방 안에 있어요.",
      "es": "El móvil está en el bolso.",
      "ja": "スマホはかばんの中です。"
     }
    },
    {
     "h": "猫在床下。",
     "p": "Māo zài chuáng xià.",
     "t": {
      "en": "The cat is under the bed.",
      "ko": "고양이는 침대 밑에 있어요.",
      "es": "El gato está debajo de la cama.",
      "ja": "猫はベッドの下です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-151",
   "level": "beginner",
   "formula": "[Noun] + 前面 / 后面",
   "pinyin": "[Noun] + qiánmiàn / hòumiàn",
   "slot": {
    "en": "In front of / behind: 商店前面, 学校后面。",
    "ko": "~ 앞·뒤: 商店前面, 学校后面.",
    "es": "Delante / detrás: 商店前面, 学校后面。",
    "ja": "〜の前・後ろ：商店前面、学校后面。"
   },
   "nuance": {
    "en": "Guiànmian and hòumiàn come after the place.",
    "ko": "장소 뒤에 붙여 '앞·뒤'를 표현해요.",
    "es": "Приходят после места: «delante / detrás».",
    "ja": "場所の後に置いて「前・後ろ」。"
   },
   "ex": [
    {
     "h": "银行在邮局前面。",
     "p": "Yínháng zài yóujú qiánmiàn.",
     "t": {
      "en": "The bank is in front of the post office.",
      "ko": "은행은 우체국 앞에 있어요.",
      "es": "El banco está delante de Correos.",
      "ja": "銀行は郵便局の前にあります。"
     }
    },
    {
     "h": "停车场在大楼后面。",
     "p": "Tíngchēchǎng zài dàlóu hòumiàn.",
     "t": {
      "en": "The parking lot is behind the building.",
      "ko": "주차장은 빌딩 뒤에 있어요.",
      "es": "El aparcamiento está detrás del edificio.",
      "ja": "駐車場はビルの裏です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-152",
   "level": "beginner",
   "formula": "[Noun] + 旁边 / 对面",
   "pinyin": "[Noun] + pángbiān / duìmiàn",
   "slot": {
    "en": "Next to / opposite: 我旁边, 银行对面。",
    "ko": "~ 옆·맞은편: 我旁边, 银行对面.",
    "es": "Al lado / enfrente: 我旁边, 银行对面。",
    "ja": "〜の隣・向かい：我旁边、银行对面。"
   },
   "nuance": {
    "en": "旁边 = beside; 对面 = across the road or table.",
    "ko": "旁边는 옆, 对面는 길·탁자 건너편.",
    "es": "旁边 = al lado; 对面 = enfrente.",
    "ja": "旁边＝隣、对面＝向かい。"
   },
   "ex": [
    {
     "h": "咖啡店在书店旁边。",
     "p": "Kāfēidiàn zài shūdiàn pángbiān.",
     "t": {
      "en": "The cafe is next to the bookstore.",
      "ko": "카페는 서점 옆에 있어요.",
      "es": "La cafetería está al lado de la librería.",
      "ja": "カフェは書店の隣です。"
     }
    },
    {
     "h": "超市在马路对面。",
     "p": "Chāoshì zài mǎlù duìmiàn.",
     "t": {
      "en": "The supermarket is across the road.",
      "ko": "슈퍼는 길 건너편에 있어요.",
      "es": "El supermercado está al otro lado de la calle.",
      "ja": "スーパーは道の向かいです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-153",
   "level": "beginner",
   "formula": "各 + [Noun]",
   "pinyin": "gè + [Noun]",
   "slot": {
    "en": "Each / every: 各国, 各个地方。",
    "ko": "각: 各国, 各个地方.",
    "es": "Cada: 各国, 各个地方。",
    "ja": "各〜：各国、各个地方。"
   },
   "nuance": {
    "en": "各 picks out each one separately, often before one noun.",
    "ko": "各는 각각 하나하나를 집어요.",
    "es": "各 señala cada uno por separado.",
    "ja": "各は一つずつを個別に指す。"
   },
   "ex": [
    {
     "h": "各国的人都在这里。",
     "p": "Gè guó de rén dōu zài zhèlǐ.",
     "t": {
      "en": "People from every country are here.",
      "ko": "각국 사람들이 다 여기 있어요.",
      "es": "Hay gente de todos los países.",
      "ja": "各国の人がここにいます。"
     }
    },
    {
     "h": "各个学生都有一本书。",
     "p": "Gè gè xuéshēng dōu yǒu yì běn shū.",
     "t": {
      "en": "Every student has a book.",
      "ko": "학생마다 책이 한 권씩 있어요.",
      "es": "Cada estudiante tiene un libro.",
      "ja": "学生は一人ずつ本を持っています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-154",
   "level": "beginner",
   "formula": "所有 + [Noun]",
   "pinyin": "suǒyǒu + [Noun]",
   "slot": {
    "en": "All: 所有的人, 所有的问题。",
    "ko": "모든: 所有的人, 所有的问题.",
    "es": "Todo: 所有的人, 所有的问题。",
    "ja": "すべての：所有的人、所有的问题。"
   },
   "nuance": {
    "en": "所有 = all of them, no exceptions.",
    "ko": "所有는 예외 없이 전부.",
    "es": "所有 = todos, sin excepción.",
    "ja": "所有は例外なく全部。"
   },
   "ex": [
    {
     "h": "所有的人都到了。",
     "p": "Suǒyǒu de rén dōu dào le.",
     "t": {
      "en": "Everyone has arrived.",
      "ko": "모든 사람이 다 왔어요.",
      "es": "Todos han llegado.",
      "ja": "全員が来ました。"
     }
    },
    {
     "h": "我花完了所有的钱。",
     "p": "Wǒ huā wán le suǒyǒu de qián.",
     "t": {
      "en": "I spent all my money.",
      "ko": "돈을 다 써 버렸어요.",
      "es": "Me gasté todo el dinero.",
      "ja": "お金を全部使いました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-155",
   "level": "beginner",
   "formula": "全 + [Noun]",
   "pinyin": "quán + [Noun]",
   "slot": {
    "en": "All / whole: 全班, 全家, 全世界。",
    "ko": "전체: 全班, 全家, 全世界.",
    "es": "Todo: 全班, 全家, 全世界。",
    "ja": "全体：全班、全家、全世界。"
   },
   "nuance": {
    "en": "全 attaches to a noun like family or class: 全家都很开心。",
    "ko": "全는 가족·반 같은 명사에 붙어요: 全家都很开心.",
    "es": "全 se une a un sustantivo: 全家都很开心.",
    "ja": "全は家族やクラスなどに付く：全家都很开心。"
   },
   "ex": [
    {
     "h": "全家都很开心。",
     "p": "Quánjiā dōu hěn kāixīn.",
     "t": {
      "en": "The whole family is happy.",
      "ko": "온 가족이 다 기뻐요.",
      "es": "Toda la familia está contenta.",
      "ja": "家族全員が喜んでいます。"
     }
    },
    {
     "h": "全班同学都来了。",
     "p": "Quánbān tóngxué dōu lái le.",
     "t": {
      "en": "The whole class came.",
      "ko": "반 친구들이 다 왔어요.",
      "es": "Toda la clase vino.",
      "ja": "クラス全員が来ました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-156",
   "level": "beginner",
   "formula": "[Person] + 自己",
   "pinyin": "[Person] + zìjǐ",
   "slot": {
    "en": "Oneself: 我自己, 他自己。",
    "ko": "자기 자신: 我自己, 他自己.",
    "es": "Uno mismo: 我自己, 他自己。",
    "ja": "自分自身：我自己、他自己。"
   },
   "nuance": {
    "en": "自己 goes after the person or pronoun: 我自己做的。",
    "ko": "自己는 사람·대명사 뒤에: 我自己做的.",
    "es": "自己 va después de la persona o pronombre: 我自己做的.",
    "ja": "自己は人や代名詞の後に：我自己做的。"
   },
   "ex": [
    {
     "h": "这是我自己做的。",
     "p": "Zhè shì wǒ zìjǐ zuò de.",
     "t": {
      "en": "I made this myself.",
      "ko": "이건 제가 직접 만들었어요.",
      "es": "Lo hice yo mismo.",
      "ja": "これは自分で作りました。"
     }
    },
    {
     "h": "他自己会洗衣服。",
     "p": "Tā zìjǐ huì xǐ yīfu.",
     "t": {
      "en": "He can wash his own clothes.",
      "ko": "그는 스스로 빨래를 할 수 있어요.",
      "es": "Él mismo sabe lavar la ropa.",
      "ja": "彼は自分で服を洗えます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-157",
   "level": "beginner",
   "formula": "大家 + [Verb]",
   "pinyin": "dàjiā + [Verb]",
   "slot": {
    "en": "Everyone + verb: 大家都来了。",
    "ko": "여러분·모두: 大家都来了.",
    "es": "Todos + verbo: 大家都来了。",
    "ja": "みんな：大家都来了。"
   },
   "nuance": {
    "en": "大家 = everybody, used as the subject.",
    "ko": "大家는 '모두'라는 주어.",
    "es": "大家 = todos, como sujeto.",
    "ja": "大家は「みんな」という主語。"
   },
   "ex": [
    {
     "h": "大家都来了。",
     "p": "Dàjiā dōu lái le.",
     "t": {
      "en": "Everyone is here.",
      "ko": "다들 왔어요.",
      "es": "Todos han venido.",
      "ja": "みんな来ました。"
     }
    },
    {
     "h": "大家一起吃吧。",
     "p": "Dàjiā yìqǐ chī ba.",
     "t": {
      "en": "Let's all eat together.",
      "ko": "다 같이 먹어요.",
      "es": "Comamos todos juntos.",
      "ja": "みんなで一緒に食べましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-158",
   "level": "beginner",
   "formula": "互相 + [Verb]",
   "pinyin": "hùxiāng + [Verb]",
   "slot": {
    "en": "Each other: 互相帮助, 互相理解。",
    "ko": "서로: 互相帮助, 互相理解.",
    "es": "Unos a otros: 互相帮助, 互相理解。",
    "ja": "お互いに：互相帮助、互相理解。"
   },
   "nuance": {
    "en": "互相 goes right before the verb.",
    "ko": "互相는 동사 바로 앞에 와요.",
    "es": "互相 va justo antes del verbo.",
    "ja": "互相は動詞の直前に置く。"
   },
   "ex": [
    {
     "h": "我们应该互相帮助。",
     "p": "Wǒmen yīnggāi hùxiāng bāngzhù.",
     "t": {
      "en": "We should help each other.",
      "ko": "우리는 서로 도와야 해요.",
      "es": "Deberíamos ayudarnos unos a otros.",
      "ja": "私たちはお互いに助け合うべきです。"
     }
    },
    {
     "h": "朋友要互相理解。",
     "p": "Péngyou yào hùxiāng lǐjiě.",
     "t": {
      "en": "Friends should understand each other.",
      "ko": "친구는 서로 이해해야 해요.",
      "es": "Los amigos deben entenderse.",
      "ja": "友達はお互いを理解すべきです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-159",
   "level": "beginner",
   "formula": "该 + [Verb] + 了",
   "pinyin": "gāi + [Verb] + le",
   "slot": {
    "en": "It's time to: 该走了, 该吃饭了。",
    "ko": "~할 때다: 该走了, 该吃饭了.",
    "es": "Es hora de: 该走了, 该吃饭了。",
    "ja": "〜する時間だ：该走了、该吃饭了。"
   },
   "nuance": {
    "en": "该…了 = it's about time to do something.",
    "ko": "该…了 = '이제 ~할 때다'.",
    "es": "该…了 = ya es hora de.",
    "ja": "该…了＝もう〜する時間だ。"
   },
   "ex": [
    {
     "h": "该走了。",
     "p": "Gāi zǒu le.",
     "t": {
      "en": "Time to go.",
      "ko": "가야겠어요.",
      "es": "Es hora de irse.",
      "ja": "もう行く時間です。"
     }
    },
    {
     "h": "该吃药了。",
     "p": "Gāi chī yào le.",
     "t": {
      "en": "Time to take your medicine.",
      "ko": "약 먹을 시간이에요.",
      "es": "Es hora de la medicina.",
      "ja": "薬を飲む時間です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-160",
   "level": "beginner",
   "formula": "可以 + [Verb] + 了",
   "pinyin": "kěyǐ + [Verb] + le",
   "slot": {
    "en": "Can do now: 可以吃了。",
    "ko": "이제 ~해도 된다: 可以吃了.",
    "es": "Ya se puede: 可以吃了。",
    "ja": "もう〜できる：可以吃了。"
   },
   "nuance": {
    "en": "了 shows a state has changed to permission.",
    "ko": "了는 이제 가능해졌다는 변화.",
    "es": "了 indica que ahora ya se puede.",
    "ja": "了はもう可能になった変化。"
   },
   "ex": [
    {
     "h": "饭好了，可以吃了。",
     "p": "Fàn hǎo le, kěyǐ chī le.",
     "t": {
      "en": "Food's ready — let's eat.",
      "ko": "밥 다 됐어요, 이제 먹어도 돼요.",
      "es": "La comida está lista, ya se puede comer.",
      "ja": "ご飯ができた、もう食べられます。"
     }
    },
    {
     "h": "现在可以进去了。",
     "p": "Xiànzài kěyǐ jìnqù le.",
     "t": {
      "en": "You can go in now.",
      "ko": "이제 들어가도 돼요.",
      "es": "Ya se puede entrar.",
      "ja": "もう入って大丈夫です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-161",
   "level": "beginner",
   "formula": "不 + [Verb] + 了",
   "pinyin": "bù + [Verb] + le",
   "slot": {
    "en": "Not anymore: 不吃了, 不去了。",
    "ko": "이제 안 ~하다: 不吃了, 不去了.",
    "es": "Ya no: 不吃了, 不去了。",
    "ja": "もう〜しない：不吃了、不去了。"
   },
   "nuance": {
    "en": "了 marks a change of mind or state.",
    "ko": "了는 생각·상태의 변화.",
    "es": "了 marca un cambio de idea o estado.",
    "ja": "了は気持ちや状態の変化。"
   },
   "ex": [
    {
     "h": "我吃饱了，不吃了。",
     "p": "Wǒ chī bǎo le, bù chī le.",
     "t": {
      "en": "I'm full — no more for me.",
      "ko": "배불러서 더 안 먹어요.",
      "es": "Estoy lleno, ya no como más.",
      "ja": "お腹いっぱい、もう食べません。"
     }
    },
    {
     "h": "今天不去了。",
     "p": "Jīntiān bú qù le.",
     "t": {
      "en": "I'm not going today after all.",
      "ko": "오늘은 안 갈래요.",
      "es": "Hoy ya no voy.",
      "ja": "今日は行かないことにしました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-162",
   "level": "beginner",
   "formula": "先别 + [Verb]",
   "pinyin": "xiān bié + [Verb]",
   "slot": {
    "en": "Don't … yet: 先别走。",
    "ko": "아직 ~하지 마라: 先别走.",
    "es": "No … todavía: 先别走。",
    "ja": "まだ〜しないで：先别走。"
   },
   "nuance": {
    "en": "先别 softens an order: wait before doing it.",
    "ko": "先别는 아직 하지 말라는 부드러운 말.",
    "es": "先别 suaviza la orden: espera antes de hacerlo.",
    "ja": "先别は「まだ〜しないで」のやわらかい指示。"
   },
   "ex": [
    {
     "h": "先别走，等一下。",
     "p": "Xiān bié zǒu, děng yíxià.",
     "t": {
      "en": "Don't go yet, wait a moment.",
      "ko": "아직 가지 말고 잠깐 기다려요.",
      "es": "No te vayas aún, espera un momento.",
      "ja": "まだ行かないで、ちょっと待って。"
     }
    },
    {
     "h": "先别点菜。",
     "p": "Xiān bié diǎn cài.",
     "t": {
      "en": "Don't order yet.",
      "ko": "아직 주문하지 마세요.",
      "es": "No pidan todavía.",
      "ja": "まだ注文しないで。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-163",
   "level": "beginner",
   "formula": "没 + [Verb]",
   "pinyin": "méi + [Verb]",
   "slot": {
    "en": "Didn't: 没去, 没买。",
    "ko": "~하지 않았다: 没去, 没买.",
    "es": "No (pasado): 没去, 没买。",
    "ja": "〜しなかった：没去、没买。"
   },
   "nuance": {
    "en": "没 negates a past action; 不 is for habits.",
    "ko": "没는 과거 행동 부정; 不는 습관.",
    "es": "没 niega el pasado; 不 es para hábitos.",
    "ja": "没は過去の否定、不是は習慣。— hmm avoid 不是 duplicate text okay. keep."
   },
   "ex": [
    {
     "h": "我昨天没去上班。",
     "p": "Wǒ zuótiān méi qù shàngbān.",
     "t": {
      "en": "I didn't go to work yesterday.",
      "ko": "어제 출근하지 않았어요.",
      "es": "Ayer no fui a trabajar.",
      "ja": "昨日は出勤しませんでした。"
     }
    },
    {
     "h": "他没吃早饭。",
     "p": "Tā méi chī zǎofàn.",
     "t": {
      "en": "He didn't eat breakfast.",
      "ko": "그는 아침을 안 먹었어요.",
      "es": "No desayunó.",
      "ja": "彼は朝ごはんを食べませんでした。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-164",
   "level": "beginner",
   "formula": "没 + [Verb] + 过",
   "pinyin": "méi + [Verb] + guò",
   "slot": {
    "en": "Have never V-ed: 没吃过。",
    "ko": "~해 본 적 없다: 没吃过.",
    "es": "Nunca ha hecho: 没吃过。",
    "ja": "〜したことがない：没吃过。"
   },
   "nuance": {
    "en": "过 marks experience; 没…过 = never have.",
    "ko": "过는 경험; 没…过 = 해 본 적 없다.",
    "es": "过 marca experiencia; 没…过 = nunca ha.",
    "ja": "过は経験、没…过は一度もない。"
   },
   "ex": [
    {
     "h": "我没吃过火锅。",
     "p": "Wǒ méi chī guò huǒguō.",
     "t": {
      "en": "I've never eaten hotpot.",
      "ko": "훠궈를 먹어 본 적 없어요.",
      "es": "Nunca he comido hotpot.",
      "ja": "火鍋を食べたことがありません。"
     }
    },
    {
     "h": "他没去过北京。",
     "p": "Tā méi qù guò Běijīng.",
     "t": {
      "en": "He has never been to Beijing.",
      "ko": "그는 베이징에 가 본 적 없어요.",
      "es": "Nunca ha estado en Pekín.",
      "ja": "彼は北京に行ったことがありません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-165",
   "level": "beginner",
   "formula": "还没 + [Verb]",
   "pinyin": "hái méi + [Verb]",
   "slot": {
    "en": "Not yet: 还没到。",
    "ko": "아직 ~하지 않았다: 还没到.",
    "es": "Aún no: 还没到。",
    "ja": "まだ〜ていない：还没到。"
   },
   "nuance": {
    "en": "还没 + verb = hasn't happened yet.",
    "ko": "还没+동사는 '아직 ~하지 않았다'.",
    "es": "还没 + verbo = todavía no.",
    "ja": "还没＋動詞＝まだ〜ていない。"
   },
   "ex": [
    {
     "h": "他还没到。",
     "p": "Tā hái méi dào.",
     "t": {
      "en": "He hasn't arrived yet.",
      "ko": "그는 아직 도착하지 않았어요.",
      "es": "Todavía no ha llegado.",
      "ja": "彼はまだ着いていません。"
     }
    },
    {
     "h": "我还没吃饭。",
     "p": "Wǒ hái méi chīfàn.",
     "t": {
      "en": "I haven't eaten yet.",
      "ko": "나 아직 밥 안 먹었어.",
      "es": "Todavía no he comido.",
      "ja": "まだご飯を食べていません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-166",
   "level": "beginner",
   "formula": "就 + [Verb]",
   "pinyin": "jiù + [Verb]",
   "slot": {
    "en": "Then / right away: 我就来。",
    "ko": "곧·바로: 我就来.",
    "es": "Entonces / enseguida: 我就来。",
    "ja": "すぐ・そのまま：我就来。"
   },
   "nuance": {
    "en": "就 makes the action sound immediate and easy.",
    "ko": "就는 행동이 곧·쉽다는 느낌.",
    "es": "就 hace la acción inmediata y fácil.",
    "ja": "就是→すぐ・あっさり。"
   },
   "ex": [
    {
     "h": "我就来！",
     "p": "Wǒ jiù lái!",
     "t": {
      "en": "I'm coming right now!",
      "ko": "금방 갈게요!",
      "es": "¡Ya voy!",
      "ja": "すぐ行きます！"
     }
    },
    {
     "h": "他吃了饭就走。",
     "p": "Tā chī le fàn jiù zǒu.",
     "t": {
      "en": "He left right after eating.",
      "ko": "그는 밥 먹고 바로 갔어요.",
      "es": "Se fue justo después de comer.",
      "ja": "彼はご飯を食べてすぐ出ました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-167",
   "level": "beginner",
   "formula": "马上 + [Verb]",
   "pinyin": "mǎshàng + [Verb]",
   "slot": {
    "en": "Right away: 马上到。",
    "ko": "곧: 马上到.",
    "es": "En seguida: 马上到。",
    "ja": "すぐに：马上到。"
   },
   "nuance": {
    "en": "马上 = in a very short moment.",
    "ko": "马上는 '곧·금방'.",
    "es": "马上 = en un instante.",
    "ja": "马上は「すぐに」。"
   },
   "ex": [
    {
     "h": "我马上到。",
     "p": "Wǒ mǎshàng dào.",
     "t": {
      "en": "I'll be there right away.",
      "ko": "금방 도착해요.",
      "es": "Llego enseguida.",
      "ja": "すぐ着きます。"
     }
    },
    {
     "h": "马上就好。",
     "p": "Mǎshàng jiù hǎo.",
     "t": {
      "en": "It'll be ready in a moment.",
      "ko": "곧 돼요.",
      "es": "Estará listo enseguida.",
      "ja": "すぐできます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-168",
   "level": "beginner",
   "formula": "先 + [Verb] + 一下",
   "pinyin": "xiān + [Verb] + yíxià",
   "slot": {
    "en": "Do … briefly first: 先看一下。",
    "ko": "먼저 잠깐 ~하다: 先看一下.",
    "es": "Primero hacer un rato: 先看一下。",
    "ja": "まず少し〜する：先看一下。"
   },
   "nuance": {
    "en": "先 + verb + 一下 = do it briefly before anything else.",
    "ko": "先+동사+一下 = 먼저 잠깐 해 보다.",
    "es": "先 + verbo + 一下 = hacerlo un poco antes que nada.",
    "ja": "先＋動詞＋一下＝まず少しやってみる。"
   },
   "ex": [
    {
     "h": "我先看一下菜单。",
     "p": "Wǒ xiān kàn yíxià càidān.",
     "t": {
      "en": "Let me look at the menu first.",
      "ko": "메뉴 먼저 좀 볼게요.",
      "es": "Primero echemos un vistazo al menú.",
      "ja": "まずメニューを見ます。"
     }
    },
    {
     "h": "先休息一下再说。",
     "p": "Xiān xiūxi yíxià zài shuō.",
     "t": {
      "en": "Let's rest a bit first, then talk.",
      "ko": "먼저 좀 쉬고 나서 얘기해요.",
      "es": "Primero descansemos un poco y luego hablamos.",
      "ja": "まず少し休んでから話しましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-169",
   "level": "beginner",
   "formula": "[Sentence] + 啊",
   "pinyin": "[Sentence] + a",
   "slot": {
    "en": "Softens a sentence: 好啊, 谢谢啊。",
    "ko": "문장을 부드럽게: 好啊, 谢谢啊.",
    "es": "Suaviza la frase: 好啊, 谢谢啊。",
    "ja": "文をやわらげる：好啊、谢谢啊。"
   },
   "nuance": {
    "en": "啊 at the end adds warmth or surprise.",
    "ko": "啊는 끝에 붙여 따뜻함·놀람을 더해요.",
    "es": "啊 al final añade calidez o sorpresa.",
    "ja": "啊は文末で温かさや驚きを添える。"
   },
   "ex": [
    {
     "h": "好啊，谢谢啊！",
     "p": "Hǎo a, xièxie a!",
     "t": {
      "en": "Sure, thanks!",
      "ko": "좋아요, 고마워요!",
      "es": "¡Vale, gracias!",
      "ja": "いいですよ、ありがとう！"
     }
    },
    {
     "h": "快走啊！",
     "p": "Kuài zǒu a!",
     "t": {
      "en": "Come on, hurry!",
      "ko": "빨리 가요!",
      "es": "¡Vamos, rápido!",
      "ja": "早く行こう！"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-170",
   "level": "beginner",
   "formula": "[Sentence] + 嘛",
   "pinyin": "[Sentence] + ma",
   "slot": {
    "en": "Soft reminder: 别急嘛。",
    "ko": "부드러운 권유: 别急嘛.",
    "es": "Recordatorio suave: 别急嘛。",
    "ja": "やわらかな促し：别急嘛。"
   },
   "nuance": {
    "en": "嘛 makes a coaxing or \"obvious\" tone.",
    "ko": "嘛는 다독이거나 '당연하잖아' 느낌.",
    "es": "嘛 da un tono de ruego o de obviedad.",
    "ja": "嘛はなだめる、または「当たり前でしょ」の調子。"
   },
   "ex": [
    {
     "h": "别着急嘛。",
     "p": "Bié zháojí ma.",
     "t": {
      "en": "Come on, don't rush.",
      "ko": "서두르지 마세요, 네?",
      "es": "Vamos, no te apures.",
      "ja": "焦らないでよ。"
     }
    },
    {
     "h": "一起去嘛！",
     "p": "Yìqǐ qù ma!",
     "t": {
      "en": "Come along, won't you?",
      "ko": "같이 가요, 응?",
      "es": "¡Vamos juntos, anda!",
      "ja": "一緒に行こうよ！"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-171",
   "level": "beginner",
   "formula": "对，[Sentence]",
   "pinyin": "duì, [Sentence]",
   "slot": {
    "en": "Right / yes + sentence: 对，是这样。",
    "ko": "맞아요: 对，是这样.",
    "es": "Sí, así es: 对，是这样。",
    "ja": "そう：对，是这样。"
   },
   "nuance": {
    "en": "对 opens an agreement before continuing.",
    "ko": "对는 동의를 열고 이어 말해요.",
    "es": "对 abre un acuerdo antes de seguir.",
    "ja": "对は同意で始めて続ける。"
   },
   "ex": [
    {
     "h": "对，就是这样。",
     "p": "Duì, jiù shì zhèyàng.",
     "t": {
      "en": "Yes, that's exactly it.",
      "ko": "맞아요, 바로 그거예요.",
      "es": "Sí, exactamente así.",
      "ja": "そう、その通りです。"
     }
    },
    {
     "h": "对，我也这么想。",
     "p": "Duì, wǒ yě zhème xiǎng.",
     "t": {
      "en": "Right, I think so too.",
      "ko": "맞아요, 저도 그렇게 생각해요.",
      "es": "Sí, yo también lo creo.",
      "ja": "そう、私もそう思います。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-172",
   "level": "beginner",
   "formula": "不是吧？",
   "pinyin": "bú shì ba?",
   "slot": {
    "en": "No way! / Really?",
    "ko": "설마?",
    "es": "¿En serio? / ¡No me digas!",
    "ja": "まさか？"
   },
   "nuance": {
    "en": "Surprise or disbelief — often playful.",
    "ko": "놀람·못 믿겠다는 반응, 장난스럽기도.",
    "es": "Sorpresa o incredulidad, a menudo en broma.",
    "ja": "驚きや疑い、冗談っぽくも。"
   },
   "ex": [
    {
     "h": "不是吧？这么贵！",
     "p": "Bú shì ba? Zhème guì!",
     "t": {
      "en": "No way! That's so expensive!",
      "ko": "설마? 이렇게 비싸다고!",
      "es": "¿En serio? ¡Qué caro!",
      "ja": "まさか、そんなに高いの！"
     }
    },
    {
     "h": "不是吧，他明天就走？",
     "p": "Bú shì ba, tā míngtiān jiù zǒu?",
     "t": {
      "en": "Really? He's leaving tomorrow?",
      "ko": "설마, 그가 내일 간다고?",
      "es": "¿En serio se va mañana?",
      "ja": "まさか、彼明日行っちゃうの？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-173",
   "level": "beginner",
   "formula": "连 + [X] + 都 + [Verb]",
   "pinyin": "lián + [X] + dōu + [Verb]",
   "slot": {
    "en": "Even …: 连饭都没吃。",
    "ko": "~조차: 连饭都没吃.",
    "es": "Hasta …: 连饭都没吃。",
    "ja": "〜さえも：连饭都没吃。"
   },
   "nuance": {
    "en": "连 highlights an extreme example with 都/也.",
    "ko": "连는 都·也와 짝을 이뤄 극단 예를 강조.",
    "es": "连 destaca un caso extremo con 都/也.",
    "ja": "连は都・也とセットで極端な例を強調。"
   },
   "ex": [
    {
     "h": "他连早饭都没吃。",
     "p": "Tā lián zǎofàn dōu méi chī.",
     "t": {
      "en": "He didn't even eat breakfast.",
      "ko": "그는 아침조차 안 먹었어요.",
      "es": "Ni siquiera desayunó.",
      "ja": "彼は朝ごはんさえ食べていません。"
     }
    },
    {
     "h": "连小孩都知道。",
     "p": "Lián xiǎohái dōu zhīdào.",
     "t": {
      "en": "Even children know.",
      "ko": "아이도 알아요.",
      "es": "Hasta los niños lo saben.",
      "ja": "子どもさえ知っています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-174",
   "level": "beginner",
   "formula": "光 + [Noun] + 就",
   "pinyin": "guāng + [Noun] + jiù",
   "slot": {
    "en": "Just … alone: 光机票就三千。",
    "ko": "~만으로도: 光机票就三千.",
    "es": "Solo … ya: 光机票就三千。",
    "ja": "〜だけでも：光机票就三千。"
   },
   "nuance": {
    "en": "光 + noun + 就 = just this one item already…",
    "ko": "光+명사+就 = 이것만으로도 벌써.",
    "es": "光 + sustantivo + 就 = solo esto ya…",
    "ja": "光＋名詞＋就＝それだけで既に。"
   },
   "ex": [
    {
     "h": "光机票就三千块。",
     "p": "Guāng jīpiào jiù sānqiān kuài.",
     "t": {
      "en": "The ticket alone is 3,000 yuan.",
      "ko": "항공권만 3천 위안이에요.",
      "es": "Solo el billete cuesta tres mil yuanes.",
      "ja": "航空券だけで3千元です。"
     }
    },
    {
     "h": "光等车就等了一小时。",
     "p": "Guāng děng chē jiù děng le yì xiǎoshí.",
     "t": {
      "en": "Just waiting for the bus took an hour.",
      "ko": "차 기다리기만 한 시간이에요.",
      "es": "Solo esperar el bus tardé una hora.",
      "ja": "バス待ちだけで1時間かかりました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-175",
   "level": "beginner",
   "formula": "到处都是 + [Noun]",
   "pinyin": "dàochù dōu shì + [Noun]",
   "slot": {
    "en": "… everywhere: 到处都是人。",
    "ko": "어디에나 ~가 있다: 到处都是人.",
    "es": "… por todas partes: 到处都是人。",
    "ja": "どこも〜だらけ：到处都是人。"
   },
   "nuance": {
    "en": "到处都是 = … is all over the place.",
    "ko": "到处都是 = '어디에나 ~가 있다'.",
    "es": "到处都是 = está por todas partes.",
    "ja": "到处都是＝どこにでも〜。"
   },
   "ex": [
    {
     "h": "街上到处都是人。",
     "p": "Jiē shàng dàochù dōu shì rén.",
     "t": {
      "en": "There are people everywhere on the street.",
      "ko": "거리에 사람이 넘쳐요.",
      "es": "Hay gente por todas partes en la calle.",
      "ja": "通りはどこも人だらけです。"
     }
    },
    {
     "h": "房间到处都是书。",
     "p": "Fángjiān dàochù dōu shì shū.",
     "t": {
      "en": "There are books all over the room.",
      "ko": "방 곳곳에 책이 있어요.",
      "es": "Hay libros por toda la habitación.",
      "ja": "部屋中どこも本だらけです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-176",
   "level": "beginner",
   "formula": "[Noun] + 太多了",
   "pinyin": "[Noun] + tài duō le",
   "slot": {
    "en": "Too many: 人太多了。",
    "ko": "너무 많다: 人太多了.",
    "es": "Demasiados: 人太多了。",
    "ja": "多すぎる：人太多了。"
   },
   "nuance": {
    "en": "太多了 = too much / too many.",
    "ko": "太多了 = '너무 많다'.",
    "es": "太多了 = demasiado.",
    "ja": "太多了＝多すぎる。"
   },
   "ex": [
    {
     "h": "人太多了。",
     "p": "Rén tài duō le.",
     "t": {
      "en": "There are too many people.",
      "ko": "사람이 너무 많아요.",
      "es": "Hay demasiada gente.",
      "ja": "人が多すぎます。"
     }
    },
    {
     "h": "辣的菜太多了。",
     "p": "Là de cài tài duō le.",
     "t": {
      "en": "There are too many spicy dishes.",
      "ko": "매운 요리가 너무 많아요.",
      "es": "Hay demasiados platos picantes.",
      "ja": "辛い料理が多すぎます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-177",
   "level": "beginner",
   "formula": "[Noun] + 不够",
   "pinyin": "[Noun] + bú gòu",
   "slot": {
    "en": "Not enough: 时间不够。",
    "ko": "부족하다: 时间不够.",
    "es": "No es suficiente: 时间不够。",
    "ja": "足りない：时间不够。"
   },
   "nuance": {
    "en": "不够 = not enough.",
    "ko": "不够 = '부족하다'.",
    "es": "不够 = no basta.",
    "ja": "不够＝足りない。"
   },
   "ex": [
    {
     "h": "时间不够了。",
     "p": "Shíjiān bú gòu le.",
     "t": {
      "en": "There isn't enough time.",
      "ko": "시간이 부족해요.",
      "es": "Ya no hay tiempo suficiente.",
      "ja": "時間が足りません。"
     }
    },
    {
     "h": "盐不够。",
     "p": "Yán bú gòu.",
     "t": {
      "en": "There's not enough salt.",
      "ko": "소금이 부족해요.",
      "es": "No hay suficiente sal.",
      "ja": "塩が足りません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-178",
   "level": "beginner",
   "formula": "[Noun] + 满了",
   "pinyin": "[Noun] + mǎn le",
   "slot": {
    "en": "Full: 车满了。",
    "ko": "가득 찼다: 车满了.",
    "es": "Lleno: 车满了。",
    "ja": "いっぱいだ：车满了。"
   },
   "nuance": {
    "en": "满了 = became full.",
    "ko": "满了 = '가득 찼다'.",
    "es": "满了 = se llenó.",
    "ja": "满了＝いっぱいになった。"
   },
   "ex": [
    {
     "h": "停车场满了。",
     "p": "Tíngchēchǎng mǎn le.",
     "t": {
      "en": "The parking lot is full.",
      "ko": "주차장이 꽉 찼어요.",
      "es": "El aparcamiento está lleno.",
      "ja": "駐車場がいっぱいです。"
     }
    },
    {
     "h": "杯子满了。",
     "p": "Bēizi mǎn le.",
     "t": {
      "en": "The cup is full.",
      "ko": "컵이 가득 찼어요.",
      "es": "La taza está llena.",
      "ja": "コップがいっぱいです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-179",
   "level": "beginner",
   "formula": "再来 + [Number] + [Measure]",
   "pinyin": "zàilái + [Number] + [liàngcí]",
   "slot": {
    "en": "Another …: 再来一瓶。",
    "ko": "하나 더: 再来一瓶.",
    "es": "Otro más: 再来一瓶。",
    "ja": "もう一つ：再来一瓶。"
   },
   "nuance": {
    "en": "再来 = bring another one.",
    "ko": "再来 = '하나 더'.",
    "es": "再来 = otro más.",
    "ja": "再来＝もう一つ。"
   },
   "ex": [
    {
     "h": "再来一瓶啤酒。",
     "p": "Zàilái yì píng píjiǔ.",
     "t": {
      "en": "Another bottle of beer.",
      "ko": "맥주 한 병 더요.",
      "es": "Otra botella de cerveza.",
      "ja": "ビールをもう一本。"
     }
    },
    {
     "h": "再来两个包子。",
     "p": "Zàilái liǎng ge bāozi.",
     "t": {
      "en": "Two more steamed buns.",
      "ko": "바오쯔 두 개 더요.",
      "es": "Dos bollos al vapor más.",
      "ja": "肉まんをもう二つ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-180",
   "level": "beginner",
   "formula": "加 + [Noun]",
   "pinyin": "jiā + [Noun]",
   "slot": {
    "en": "Add: 加冰, 加糖。",
    "ko": "넣다·추가: 加冰, 加糖.",
    "es": "Añadir: 加冰, 加糖。",
    "ja": "加える：加冰、加糖。"
   },
   "nuance": {
    "en": "加 works for drinks, food and additions.",
    "ko": "加는 음료·음식에 넣을 때.",
    "es": "加 sirve para bebidas y comida.",
    "ja": "加は飲み物や食べ物の追加に。"
   },
   "ex": [
    {
     "h": "咖啡加糖吗？",
     "p": "Kāfēi jiā táng ma?",
     "t": {
      "en": "Sugar in your coffee?",
      "ko": "커피에 설탕 넣을까요?",
      "es": "¿Azúcar en el café?",
      "ja": "コーヒーに砂糖を入れますか？"
     }
    },
    {
     "h": "加一点冰。",
     "p": "Jiā yìdiǎn bīng.",
     "t": {
      "en": "Add a little ice.",
      "ko": "얼음 조금 넣어 주세요.",
      "es": "Añade un poco de hielo.",
      "ja": "氷を少し入れてください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-181",
   "level": "beginner",
   "formula": "[Noun] + 放 + [Place]",
   "pinyin": "[Noun] + fàng + [Place]",
   "slot": {
    "en": "Put sth somewhere: 放桌上。",
    "ko": "~을 ~에 놓다: 放桌上.",
    "es": "Poner algo en un lugar: 放桌上。",
    "ja": "〜を〜に置く：放桌上。"
   },
   "nuance": {
    "en": "放 + place = put it there.",
    "ko": "放+장소 = 거기에 두다.",
    "es": "放 + lugar = ponerlo ahí.",
    "ja": "放＋場所＝そこに置く。"
   },
   "ex": [
    {
     "h": "行李放哪儿？",
     "p": "Xíngli fàng nǎr?",
     "t": {
      "en": "Where should I put the luggage?",
      "ko": "짐 어디에 둬요?",
      "es": "¿Dónde pongo el equipaje?",
      "ja": "荷物はどこに置きますか？"
     }
    },
    {
     "h": "书放桌子上吧。",
     "p": "Shū fàng zhuōzi shàng ba.",
     "t": {
      "en": "Put the books on the desk.",
      "ko": "책은 책상 위에 두죠.",
      "es": "Pon los libros en la mesa.",
      "ja": "本は机の上に置きましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-182",
   "level": "beginner",
   "formula": "[Noun] + 是 + [Color] + 的",
   "pinyin": "[Noun] + shì + [Color] + de",
   "slot": {
    "en": "… is (a) color: 是红色的。",
    "ko": "~는 ~색이다: 是红色的.",
    "es": "… es de color: 是红色的。",
    "ja": "〜は〜色だ：是红色的。"
   },
   "nuance": {
    "en": "是…的 highlights the color.",
    "ko": "是…的로 색을 강조해요.",
    "es": "是…的 destaca el color.",
    "ja": "是…的で色を強調。"
   },
   "ex": [
    {
     "h": "我的车是白色的。",
     "p": "Wǒ de chē shì báisè de.",
     "t": {
      "en": "My car is white.",
      "ko": "제 차는 흰색이에요.",
      "es": "Mi coche es blanco.",
      "ja": "私の車は白です。"
     }
    },
    {
     "h": "这个包是黑色的。",
     "p": "Zhège bāo shì hēisè de.",
     "t": {
      "en": "This bag is black.",
      "ko": "이 가방은 검은색이에요.",
      "es": "Este bolso es negro.",
      "ja": "このかばんは黒です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-183",
   "level": "beginner",
   "formula": "哪个 + [Noun]？",
   "pinyin": "nǎge + [Noun]?",
   "slot": {
    "en": "Which + noun?",
    "ko": "어느 ~?",
    "es": "¿Qué / cuál + sustantivo?",
    "ja": "どの〜？"
   },
   "nuance": {
    "en": "哪个 asks which one of several.",
    "ko": "哪个는 여러 개 중 '어느'.",
    "es": "哪个 pregunta cuál de varios.",
    "ja": "哪个はいくつかの中の「どれ」。"
   },
   "ex": [
    {
     "h": "你喜欢哪个颜色？",
     "p": "Nǐ xǐhuan nǎge yánsè?",
     "t": {
      "en": "Which color do you like?",
      "ko": "어떤 색 좋아해요?",
      "es": "¿Qué color te gusta?",
      "ja": "どの色が好きですか？"
     }
    },
    {
     "h": "哪个站下车？",
     "p": "Nǎge zhàn xià chē?",
     "t": {
      "en": "At which stop do I get off?",
      "ko": "어느 역에서 내려요?",
      "es": "¿En qué parada me bajo?",
      "ja": "どの駅で降りますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-184",
   "level": "beginner",
   "formula": "哪 + [Measure] + [Noun]？",
   "pinyin": "nǎ + [liàngcí] + [Noun]?",
   "slot": {
    "en": "Which one (with measure): 哪本书？",
    "ko": "어느 + 양사 + 명사: 哪本书?",
    "es": "Cuál + clasificador + sustantivo: 哪本书？",
    "ja": "どの＋量詞＋名詞：哪本书？"
   },
   "nuance": {
    "en": "哪 goes with the measure word for that noun.",
    "ko": "哪는 명사에 맞는 양사와 써요.",
    "es": "哪 va con el clasificador del sustantivo.",
    "ja": "哪は名詞の量詞と一緒に使う。"
   },
   "ex": [
    {
     "h": "你要哪本书？",
     "p": "Nǐ yào nǎ běn shū?",
     "t": {
      "en": "Which book do you want?",
      "ko": "어느 책을 원해요?",
      "es": "¿Qué libro quieres?",
      "ja": "どの本が欲しいですか？"
     }
    },
    {
     "h": "你要哪杯？",
     "p": "Nǐ yào nǎ bēi?",
     "t": {
      "en": "Which cup do you want?",
      "ko": "어느 잔으로 드릴까요?",
      "es": "¿Cuál vaso quieres?",
      "ja": "どのカップにしますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-185",
   "level": "beginner",
   "formula": "一些 + [Noun]",
   "pinyin": "yìxiē + [Noun]",
   "slot": {
    "en": "Some: 一些水果。",
    "ko": "약간의: 一些水果.",
    "es": "Algunos: 一些水果。",
    "ja": "いくつかの：一些水果。"
   },
   "nuance": {
    "en": "一些 = some, a few.",
    "ko": "一些 = '약간의'.",
    "es": "一些 = algunos.",
    "ja": "一些＝いくつかの。"
   },
   "ex": [
    {
     "h": "我买了一些水果。",
     "p": "Wǒ mǎi le yìxiē shuǐguǒ.",
     "t": {
      "en": "I bought some fruit.",
      "ko": "과일을 좀 샀어요.",
      "es": "Compré algo de fruta.",
      "ja": "果物をいくつか買いました。"
     }
    },
    {
     "h": "有一些问题想问你。",
     "p": "Yǒu yìxiē wèntí xiǎng wèn nǐ.",
     "t": {
      "en": "I have a few questions for you.",
      "ko": "몇 가지 물어볼 게 있어요.",
      "es": "Tengo unas preguntas para ti.",
      "ja": "いくつか聞きたいことがあります。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-186",
   "level": "beginner",
   "formula": "两 + [Measure] + [Noun]",
   "pinyin": "liǎng + [liàngcí] + [Noun]",
   "slot": {
    "en": "Two + measure: 两本书, 两杯茶。",
    "ko": "둘 + 양사: 两本书, 两杯茶.",
    "es": "Dos + clasificador: 两本书, 两杯茶。",
    "ja": "二＋量詞：两本书、两杯茶。"
   },
   "nuance": {
    "en": "Use 两 before measure words, not 二.",
    "ko": "양사 앞에는 二가 아니라 两를 써요.",
    "es": "Ante clasificadores se usa 两, no 二.",
    "ja": "量詞の前は二ではなく两を使う。"
   },
   "ex": [
    {
     "h": "我要两杯茶。",
     "p": "Wǒ yào liǎng bēi chá.",
     "t": {
      "en": "I'd like two cups of tea.",
      "ko": "차 두 잔 주세요.",
      "es": "Quiero dos tazas de té.",
      "ja": "お茶を二杯ください。"
     }
    },
    {
     "h": "他买了两个苹果。",
     "p": "Tā mǎi le liǎng ge píngguǒ.",
     "t": {
      "en": "He bought two apples.",
      "ko": "그는 사과 두 개를 샀어요.",
      "es": "Compró dos manzanas.",
      "ja": "彼はりんごを二つ買いました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-187",
   "level": "beginner",
   "formula": "好多 + [Noun]",
   "pinyin": "hǎo duō + [Noun]",
   "slot": {
    "en": "Lots of: 好多人。",
    "ko": "많은: 好多人.",
    "es": "Muchos: 好多人。",
    "ja": "たくさんの：好多人。"
   },
   "nuance": {
    "en": "好多 = lots of, conversational.",
    "ko": "好多 = 구어로 '많은'.",
    "es": "好多 = un montón de.",
    "ja": "好多＝たくさんの（口語）。"
   },
   "ex": [
    {
     "h": "街上好多人。",
     "p": "Jiē shàng hǎo duō rén.",
     "t": {
      "en": "There are so many people on the street.",
      "ko": "거리에 사람이 정말 많아요.",
      "es": "Hay muchísima gente en la calle.",
      "ja": "通りに人がたくさんいます。"
     }
    },
    {
     "h": "我买了好多东西。",
     "p": "Wǒ mǎi le hǎo duō dōngxi.",
     "t": {
      "en": "I bought lots of things.",
      "ko": "물건을 많이 샀어요.",
      "es": "Compré un montón de cosas.",
      "ja": "たくさん買いました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-188",
   "level": "beginner",
   "formula": "不少 + [Noun]",
   "pinyin": "bù shǎo + [Noun]",
   "slot": {
    "en": "Quite a few: 不少人。",
    "ko": "적지 않은: 不少人.",
    "es": "Bastantes: 不少人。",
    "ja": "かなりの：不少人。"
   },
   "nuance": {
    "en": "不少 = quite a lot, more than expected.",
    "ko": "不少 = 생각보다 꽤 많은.",
    "es": "不少 = bastante, más de lo esperado.",
    "ja": "不少＝思ったよりかなり多い。"
   },
   "ex": [
    {
     "h": "这里有不少好吃的。",
     "p": "Zhèlǐ yǒu bù shǎo hǎochī de.",
     "t": {
      "en": "There's quite a lot of good food here.",
      "ko": "여기 먹을 게 꽤 많아요.",
      "es": "Aquí hay bastante comida buena.",
      "ja": "ここにはおいしいものが結構あります。"
     }
    },
    {
     "h": "来了不少人。",
     "p": "Lái le bù shǎo rén.",
     "t": {
      "en": "Quite a few people came.",
      "ko": "꽤 많은 사람이 왔어요.",
      "es": "Vino bastante gente.",
      "ja": "結構な人数が来ました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-189",
   "level": "beginner",
   "formula": "[Noun] + 的一半",
   "pinyin": "[Noun] + de yíbàn",
   "slot": {
    "en": "Half of: 时间的一半。",
    "ko": "~의 절반: 时间的一半.",
    "es": "La mitad de: 时间的一半。",
    "ja": "〜の半分：时间的一半。"
   },
   "nuance": {
    "en": "一半 = half; put 的 before it.",
    "ko": "一半 = '절반'; 앞에 的.",
    "es": "一半 = mitad; lleva 的 delante.",
    "ja": "一半は半分。前に的を付ける。"
   },
   "ex": [
    {
     "h": "时间的一半过去了。",
     "p": "Shíjiān de yíbàn guòqù le.",
     "t": {
      "en": "Half the time has passed.",
      "ko": "시간의 절반이 지났어요.",
      "es": "Ha pasado la mitad del tiempo.",
      "ja": "時間の半分が過ぎました。"
     }
    },
    {
     "h": "我只要水果的一半。",
     "p": "Wǒ zhǐ yào shuǐguǒ de yíbàn.",
     "t": {
      "en": "I only want half of the fruit.",
      "ko": "과일의 절반만 주세요.",
      "es": "Solo quiero la mitad de la fruta.",
      "ja": "果物の半分だけください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-190",
   "level": "beginner",
   "formula": "差 + [Number] + 分 + [Number] + 点",
   "pinyin": "chà + [Number] + fēn + [Number] + diǎn",
   "slot": {
    "en": "Time: 差五分八点。",
    "ko": "시간: 差五分八点.",
    "es": "Hora: 差五分八点。",
    "ja": "時刻：差五分八点。"
   },
   "nuance": {
    "en": "差…分…点 = N minutes to the hour.",
    "ko": "差…分…点 = ~시 몇 분 전.",
    "es": "差…分…点 = faltan N minutos para las…",
    "ja": "差…分…点＝〜時のN分前。"
   },
   "ex": [
    {
     "h": "现在差五分八点。",
     "p": "Xiànzài chà wǔ fēn bā diǎn.",
     "t": {
      "en": "It's five minutes to eight.",
      "ko": "지금 8시 5분 전이에요.",
      "es": "Son las ocho menos cinco.",
      "ja": "今8時5分前です。"
     }
    },
    {
     "h": "差十分九点。",
     "p": "Chà shí fēn jiǔ diǎn.",
     "t": {
      "en": "It's ten to nine.",
      "ko": "9시 10분 전이에요.",
      "es": "Son las nueve menos diez.",
      "ja": "9時10分前です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-191",
   "level": "beginner",
   "formula": "从 + [Number] + 点 + 到 + [Number] + 点",
   "pinyin": "cóng + [Number] + diǎn + dào + [Number] + diǎn",
   "slot": {
    "en": "From … to … (hours): 从九点到五点。",
    "ko": "~시부터 ~시까지: 从九点到五点.",
    "es": "De … a … (horas): 从九点到五点。",
    "ja": "〜時から〜時まで：从九点到五点。"
   },
   "nuance": {
    "en": "从…到… covers a span of time.",
    "ko": "从…到…는 시간 범위.",
    "es": "从…到… abarca un tramo de tiempo.",
    "ja": "从…到…は時間の範囲。"
   },
   "ex": [
    {
     "h": "我上班从九点到六点。",
     "p": "Wǒ shàngbān cóng jiǔ diǎn dào liù diǎn.",
     "t": {
      "en": "I work from nine to six.",
      "ko": "9시부터 6시까지 일해요.",
      "es": "Trabajo de nueve a seis.",
      "ja": "9時から6時まで働きます。"
     }
    },
    {
     "h": "考试从两点到四点。",
     "p": "Kǎoshì cóng liǎng diǎn dào sì diǎn.",
     "t": {
      "en": "The exam is from two to four.",
      "ko": "시험은 2시부터 4시까지예요.",
      "es": "El examen es de dos a cuatro.",
      "ja": "試験は2時から4時までです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-192",
   "level": "beginner",
   "formula": "上午 / 下午 + [Number] + 点",
   "pinyin": "shàngwǔ / xiàwǔ + [Number] + diǎn",
   "slot": {
    "en": "Time with am/pm",
    "ko": "오전·오후 + 시",
    "es": "Hora con mañana / tarde",
    "ja": "午前・午後＋〜時"
   },
   "nuance": {
    "en": "Put 上午 / 下午 before the hour.",
    "ko": "上午·下午를 시 앞에.",
    "es": "上午 / 下午 va antes de la hora.",
    "ja": "上午・下午は時の前に置く。"
   },
   "ex": [
    {
     "h": "下午三点见。",
     "p": "Xiàwǔ sān diǎn jiàn.",
     "t": {
      "en": "See you at 3 p.m.",
      "ko": "오후 3시에 만나요.",
      "es": "Nos vemos a las tres de la tarde.",
      "ja": "午後3時に会いましょう。"
     }
    },
    {
     "h": "上午十点开会。",
     "p": "Shàngwǔ shí diǎn kāihuì.",
     "t": {
      "en": "The meeting is at 10 a.m.",
      "ko": "오전 10시에 회의예요.",
      "es": "La reunión es a las diez de la mañana.",
      "ja": "午前10時に会議です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-193",
   "level": "beginner",
   "formula": "[Number] + 个 + 小时",
   "pinyin": "[Number] + ge + xiǎoshí",
   "slot": {
    "en": "N hours",
    "ko": "~시간",
    "es": "N horas",
    "ja": "〜時間"
   },
   "nuance": {
    "en": "个 is the measure word for hours.",
    "ko": "시간의 양사는 个.",
    "es": "个 es el clasificador de las horas.",
    "ja": "時間の量詞は个。"
   },
   "ex": [
    {
     "h": "要坐两个小时。",
     "p": "Yào zuò liǎng ge xiǎoshí.",
     "t": {
      "en": "It takes two hours by train.",
      "ko": "두 시간 걸려요.",
      "es": "Hay que viajar dos horas.",
      "ja": "2時間乗ります。"
     }
    },
    {
     "h": "等了三个小时。",
     "p": "Děng le sān ge xiǎoshí.",
     "t": {
      "en": "Waited for three hours.",
      "ko": "세 시간 기다렸어요.",
      "es": "Esperé tres horas.",
      "ja": "3時間待ちました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-194",
   "level": "beginner",
   "formula": "[Number] + 天 + 前 / 后",
   "pinyin": "[Number] + tiān + qián / hòu",
   "slot": {
    "en": "N days ago / later",
    "ko": "~일 전·후",
    "es": "Hace N días / dentro de N días",
    "ja": "〜日前・後"
   },
   "nuance": {
    "en": "前 = ago; 后 = from now.",
    "ko": "前은 '전', 后는 '후'.",
    "es": "前 = hace; 后 = dentro de.",
    "ja": "前は「前」、后は「後」。"
   },
   "ex": [
    {
     "h": "三天后见。",
     "p": "Sān tiān hòu jiàn.",
     "t": {
      "en": "See you in three days.",
      "ko": "사흘 뒤에 만나요.",
      "es": "Nos vemos en tres días.",
      "ja": "3日後に会いましょう。"
     }
    },
    {
     "h": "两天前我到了。",
     "p": "Liǎng tiān qián wǒ dào le.",
     "t": {
      "en": "I arrived two days ago.",
      "ko": "이틀 전에 도착했어요.",
      "es": "Llegué hace dos días.",
      "ja": "2日前に着きました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-195",
   "level": "beginner",
   "formula": "[Noun] + 的钱",
   "pinyin": "[Noun] + de qián",
   "slot": {
    "en": "Money for …: 买书的钱。",
    "ko": "~하는 돈: 买书的钱.",
    "es": "Dinero para …: 买书的钱。",
    "ja": "〜のお金：买书的钱。"
   },
   "nuance": {
    "en": "的钱 turns a verb or noun into \"the money for…\".",
    "ko": "的钱는 '~할 돈'이에요.",
    "es": "的钱 convierte el verbo en «el dinero para…».",
    "ja": "的钱は「〜するお金」。"
   },
   "ex": [
    {
     "h": "这是买书的钱。",
     "p": "Zhè shì mǎi shū de qián.",
     "t": {
      "en": "This is money for books.",
      "ko": "이건 책 살 돈이에요.",
      "es": "Esto es dinero para libros.",
      "ja": "本を買うお金です。"
     }
    },
    {
     "h": "我带了打车的钱。",
     "p": "Wǒ dài le dǎchē de qián.",
     "t": {
      "en": "I brought taxi money.",
      "ko": "택시비를 챙겨 왔어요.",
      "es": "Traje dinero para el taxi.",
      "ja": "タクシー代を持ってきました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-196",
   "level": "beginner",
   "formula": "很 + 有用",
   "pinyin": "hěn + yǒuyòng",
   "slot": {
    "en": "Very useful",
    "ko": "매우 유용하다",
    "es": "Muy útil",
    "ja": "とても役に立つ"
   },
   "nuance": {
    "en": "很有用 = really useful.",
    "ko": "很有用 = '매우 유용하다'.",
    "es": "很有用 = muy útil.",
    "ja": "很有用＝とても役に立つ。"
   },
   "ex": [
    {
     "h": "这个地图很有用。",
     "p": "Zhège dìtú hěn yǒuyòng.",
     "t": {
      "en": "This map is very useful.",
      "ko": "이 지도 아주 유용해요.",
      "es": "Este mapa es muy útil.",
      "ja": "この地図はとても役に立ちます。"
     }
    },
    {
     "h": "很有用的一本书。",
     "p": "Hěn yǒuyòng de yì běn shū.",
     "t": {
      "en": "A very useful book.",
      "ko": "아주 유용한 책 한 권.",
      "es": "Un libro muy útil.",
      "ja": "とても役に立つ一冊の本。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-197",
   "level": "beginner",
   "formula": "对 + [Person] + 很好",
   "pinyin": "duì + [Person] + hěn hǎo",
   "slot": {
    "en": "Be good to someone",
    "ko": "~에게 잘하다",
    "es": "Portarse bien con alguien",
    "ja": "〜に優しくする"
   },
   "nuance": {
    "en": "对 + person + 好 = treat someone well.",
    "ko": "对+사람+好 = ~에게 잘하다.",
    "es": "对 + persona + 好 = tratar bien a alguien.",
    "ja": "对＋人＋好＝優しくする。"
   },
   "ex": [
    {
     "h": "他对我很好。",
     "p": "Tā duì wǒ hěn hǎo.",
     "t": {
      "en": "He treats me very well.",
      "ko": "그는 나에게 정말 잘해 줘요.",
      "es": "Me trata muy bien.",
      "ja": "彼は私にとても優しいです。"
     }
    },
    {
     "h": "老师对我们很好。",
     "p": "Lǎoshī duì wǒmen hěn hǎo.",
     "t": {
      "en": "The teacher is very kind to us.",
      "ko": "선생님이 우리에게 잘해 주세요.",
      "es": "El profesor es muy bueno con nosotros.",
      "ja": "先生は私たちに優しいです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-198",
   "level": "beginner",
   "formula": "跟 + [Person] + 说话",
   "pinyin": "gēn + [Person] + shuōhuà",
   "slot": {
    "en": "Speak with someone",
    "ko": "~와 이야기하다",
    "es": "Hablar con alguien",
    "ja": "〜と話す"
   },
   "nuance": {
    "en": "跟 + person + 说话 = talk with someone.",
    "ko": "跟+사람+说话 = ~와 이야기하다.",
    "es": "跟 + persona + 说话 = hablar con alguien.",
    "ja": "跟＋人＋说话＝その人と話す。"
   },
   "ex": [
    {
     "h": "我想跟你说话。",
     "p": "Wǒ xiǎng gēn nǐ shuōhuà.",
     "t": {
      "en": "I want to talk to you.",
      "ko": "너와 얘기하고 싶어.",
      "es": "Quiero hablar contigo.",
      "ja": "あなたと話がしたいです。"
     }
    },
    {
     "h": "他在跟朋友说话。",
     "p": "Tā zài gēn péngyou shuōhuà.",
     "t": {
      "en": "He's talking with a friend.",
      "ko": "그는 친구와 이야기 중이에요.",
      "es": "Está hablando con un amigo.",
      "ja": "彼は友達と話しています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-199",
   "level": "beginner",
   "formula": "给 + [Person] + 发 + [Noun]",
   "pinyin": "gěi + [Person] + fā + [Noun]",
   "slot": {
    "en": "Send sth to someone: 发消息。",
    "ko": "~에게 ~을 보내다: 发消息.",
    "es": "Enviar algo a alguien: 发消息。",
    "ja": "人に〜を送る：发消息。"
   },
   "nuance": {
    "en": "发 is for sending messages, photos or files.",
    "ko": "发는 메시지·사진·파일을 보낼 때.",
    "es": "发 es para enviar mensajes, fotos o archivos.",
    "ja": "发はメッセージや写真を送る時に使う。"
   },
   "ex": [
    {
     "h": "给你发个消息。",
     "p": "Gěi nǐ fā ge xiāoxi.",
     "t": {
      "en": "I'll send you a message.",
      "ko": "메시지 하나 보낼게.",
      "es": "Te mando un mensaje.",
      "ja": "メッセージを送ります。"
     }
    },
    {
     "h": "我给妈妈发了照片。",
     "p": "Wǒ gěi māma fā le zhàopiàn.",
     "t": {
      "en": "I sent my mom a photo.",
      "ko": "엄마에게 사진을 보냈어요.",
      "es": "Le envié una foto a mi madre.",
      "ja": "母に写真を送りました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-200",
   "level": "beginner",
   "formula": "[Number] + 岁 + 了",
   "pinyin": "[Number] + suì + le",
   "slot": {
    "en": "… years old now",
    "ko": "~살이 됐다",
    "es": "… años (ya)",
    "ja": "〜歳になった"
   },
   "nuance": {
    "en": "了 marks that the age has been reached.",
    "ko": "了는 나이가 됐다는 변화.",
    "es": "了 marca que ya se cumplió la edad.",
    "ja": "了は年齢に達した変化。"
   },
   "ex": [
    {
     "h": "我已经三十岁了。",
     "p": "Wǒ yǐjīng sānshí suì le.",
     "t": {
      "en": "I'm already thirty.",
      "ko": "저는 벌써 서른 살이에요.",
      "es": "Ya tengo treinta años.",
      "ja": "もう30歳になりました。"
     }
    },
    {
     "h": "妹妹今年十八岁了。",
     "p": "Mèimei jīnnián shíbā suì le.",
     "t": {
      "en": "My sister turns eighteen this year.",
      "ko": "여동생은 올해 열여덟 살이 됐어요.",
      "es": "Mi hermana cumple dieciocho este año.",
      "ja": "妹は今年18歳になりました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-101",
   "level": "travel",
   "formula": "[Noun] + 的密码是多少？",
   "pinyin": "[Noun] + de mìmǎ shì duōshao?",
   "slot": {
    "en": "The password for X: Wi-Fi 的密码是多少？",
    "ko": "~의 비밀번호: Wi-Fi 的密码是多少?",
    "es": "¿Cuál es la contraseña de …?: Wi-Fi 的密码是多少？",
    "ja": "〜のパスワード：Wi-Fi 的密码是多少？"
   },
   "nuance": {
    "en": "Ask for the Wi-Fi or door-code password.",
    "ko": "와이파이·도어 비밀번호를 물을 때.",
    "es": "Sirve para la contraseña del wifi o la puerta.",
    "ja": "Wi-Fiやドアの暗証番号を聞く。"
   },
   "ex": [
    {
     "h": "Wi-Fi的密码是多少？",
     "p": "Wi-Fi de mìmǎ shì duōshao?",
     "t": {
      "en": "What's the Wi-Fi password?",
      "ko": "와이파이 비밀번호가 뭐예요?",
      "es": "¿Cuál es la contraseña del wifi?",
      "ja": "Wi-Fiのパスワードは何ですか？"
     }
    },
    {
     "h": "门锁的密码是多少？",
     "p": "Ménsuǒ de mìmǎ shì duōshao?",
     "t": {
      "en": "What's the door code?",
      "ko": "도어 비밀번호가 뭐예요?",
      "es": "¿Cuál es el código de la puerta?",
      "ja": "ドアの暗証番号は何ですか？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-102",
   "level": "travel",
   "formula": "怎么连 + [Noun]？",
   "pinyin": "zěnme lián + [Noun]?",
   "slot": {
    "en": "How to connect to X: 怎么连无线网？",
    "ko": "~에 어떻게 연결해요: 怎么连无线网?",
    "es": "¿Cómo conectarse a …?: 怎么连无线网？",
    "ja": "〜にどうつなぐ：怎么连无线网？"
   },
   "nuance": {
    "en": "连 = connect (Wi-Fi, Bluetooth, a cable).",
    "ko": "连는 연결하다(와이파이·블루투스·케이블).",
    "es": "连 = conectar (wifi, bluetooth, cable).",
    "ja": "连は接続する（Wi-Fi・Bluetooth・ケーブル）。"
   },
   "ex": [
    {
     "h": "怎么连无线网？",
     "p": "Zěnme lián wúxiànwǎng?",
     "t": {
      "en": "How do I connect to the Wi-Fi?",
      "ko": "와이파이 어떻게 연결해요?",
      "es": "¿Cómo me conecto al wifi?",
      "ja": "Wi-Fiはどうやってつなぎますか？"
     }
    },
    {
     "h": "怎么连蓝牙？",
     "p": "Zěnme lián Lányá?",
     "t": {
      "en": "How do I connect Bluetooth?",
      "ko": "블루투스 어떻게 연결해요?",
      "es": "¿Cómo conecto el bluetooth?",
      "ja": "Bluetoothはどうつなぎますか？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-103",
   "level": "travel",
   "formula": "能写下来吗？",
   "pinyin": "néng xiě xiàlái ma?",
   "slot": {
    "en": "Could you write it down?",
    "ko": "적어 주실 수 있나요?",
    "es": "¿Puede escribirlo?",
    "ja": "書いてもらえますか？"
   },
   "nuance": {
    "en": "So much clearer than guessing from audio.",
    "ko": "듣고 헤매기보다 적어 주세요를 부탁해요.",
    "es": "Mejor que adivinar de oídas.",
    "ja": "聞いて推測するより確実。"
   },
   "ex": [
    {
     "h": "能写下来吗？",
     "p": "Néng xiě xiàlái ma?",
     "t": {
      "en": "Could you write it down?",
      "ko": "적어 주실 수 있어요?",
      "es": "¿Puede escribirlo?",
      "ja": "書いてもらえますか？"
     }
    },
    {
     "h": "请写在这里。",
     "p": "Qǐng xiě zài zhèlǐ.",
     "t": {
      "en": "Please write it here.",
      "ko": "여기에 적어 주세요.",
      "es": "Escríbalo aquí, por favor.",
      "ja": "ここに書いてください。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-104",
   "level": "travel",
   "formula": "能在地图上指给我看吗？",
   "pinyin": "néng zài dìtú shàng zhǐ gěi wǒ kàn ma?",
   "slot": {
    "en": "Could you point it out on the map?",
    "ko": "지도에서 짚어 주실 수 있나요?",
    "es": "¿Puede señalarlo en el mapa?",
    "ja": "地図で指してもらえますか？"
   },
   "nuance": {
    "en": "Great for addresses you can't pronounce.",
    "ko": "발음 못 하는 주소를 물을 때 좋아요.",
    "es": "Útil para direcciones difíciles de pronunciar.",
    "ja": "言えない住所に便利。"
   },
   "ex": [
    {
     "h": "能在地图上指给我看吗？",
     "p": "Néng zài dìtú shàng zhǐ gěi wǒ kàn ma?",
     "t": {
      "en": "Could you show me on the map?",
      "ko": "지도에서 좀 짚어 주실 수 있어요?",
      "es": "¿Me lo señala en el mapa?",
      "ja": "地図で指してもらえますか？"
     }
    },
    {
     "h": "就在这个附近。",
     "p": "Jiù zài zhège fùjìn.",
     "t": {
      "en": "It's right around here.",
      "ko": "바로 이 근처예요.",
      "es": "Está por aquí cerca.",
      "ja": "この近くです。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-105",
   "level": "travel",
   "formula": "能说慢一点吗？",
   "pinyin": "néng shuō màn yìdiǎn ma?",
   "slot": {
    "en": "Could you speak a little slower?",
    "ko": "조금만 천천히 말해 주실 수 있나요?",
    "es": "¿Puede hablar un poco más lento?",
    "ja": "もう少しゆっくり話してもらえますか？"
   },
   "nuance": {
    "en": "The lifesaver phrase for every beginner.",
    "ko": "초보 필수 문장.",
    "es": "La frase que salva a todo principiante.",
    "ja": "初心者必須の一言。"
   },
   "ex": [
    {
     "h": "能说慢一点吗？",
     "p": "Néng shuō màn yìdiǎn ma?",
     "t": {
      "en": "Could you speak a bit slower?",
      "ko": "조금 천천히 말해 주실래요?",
      "es": "¿Puede hablar más despacio?",
      "ja": "少しゆっくり言ってもらえますか？"
     }
    },
    {
     "h": "好的，我说慢一点。",
     "p": "Hǎo de, wǒ shuō màn yìdiǎn.",
     "t": {
      "en": "Sure, I'll speak slower.",
      "ko": "네, 천천히 말할게요.",
      "es": "Vale, hablo más despacio.",
      "ja": "はい、ゆっくり話します。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-106",
   "level": "travel",
   "formula": "你会说 + [Language] + 吗？",
   "pinyin": "nǐ huì shuō + [Language] + ma?",
   "slot": {
    "en": "Do you speak + language?",
    "ko": "~할 수 있어요? (语言): 你会说英语吗?",
    "es": "¿Habla usted + idioma?",
    "ja": "〜語を話せますか？"
   },
   "nuance": {
    "en": "Press 语 soft: 英语, 韩语, 日语.",
    "ko": "英语·韩语·日语처럼 语를 붙여요.",
    "es": "复数语 al idioma: 英语, 韩语, 日语.",
    "ja": "英语・韩语・日语のように语を付ける。"
   },
   "ex": [
    {
     "h": "你会说英语吗？",
     "p": "Nǐ huì shuō Yīngyǔ ma?",
     "t": {
      "en": "Do you speak English?",
      "ko": "영어 할 줄 아세요?",
      "es": "¿Habla inglés?",
      "ja": "英語を話せますか？"
     }
    },
    {
     "h": "你会说韩语吗？",
     "p": "Nǐ huì shuō Hányǔ ma?",
     "t": {
      "en": "Do you speak Korean?",
      "ko": "한국어 할 줄 아세요?",
      "es": "¿Habla coreano?",
      "ja": "韓国語を話せますか？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-107",
   "level": "travel",
   "formula": "[Verb] + 不懂",
   "pinyin": "[Verb] + bù dǒng",
   "slot": {
    "en": "Cannot understand: 听不懂, 看不懂。",
    "ko": "못 알아듣다·못 읽다: 听不懂, 看不懂.",
    "es": "No puedo entender: 听不懂, 看不懂。",
    "ja": "分からない：听不懂、看不懂。"
   },
   "nuance": {
    "en": "听不懂 = can't catch it by ear; 看不懂 = can't read it.",
    "ko": "听不懂는 귀로 못 알아듣다; 看不懂은 읽어도 모르다.",
    "es": "听不懂 = no lo capto de oído; 看不懂 = no lo entiendo leyendo.",
    "ja": "听不懂は聞いて分からない、看不懂は読んでも分からない。"
   },
   "ex": [
    {
     "h": "我听不懂。",
     "p": "Wǒ tīngbudǒng.",
     "t": {
      "en": "I don't understand (what I hear).",
      "ko": "못 알아듣겠어요.",
      "es": "No lo entiendo (al oírlo).",
      "ja": "聞いても分かりません。"
     }
    },
    {
     "h": "这个字我看不懂。",
     "p": "Zhège zì wǒ kànbudǒng.",
     "t": {
      "en": "I can't read this character.",
      "ko": "이 글자는 못 읽어요.",
      "es": "No entiendo este carácter.",
      "ja": "この字は読めません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-108",
   "level": "travel",
   "formula": "这是什么意思？",
   "pinyin": "zhè shì shénme yìsi?",
   "slot": {
    "en": "What does this mean?",
    "ko": "무슨 뜻이에요?",
    "es": "¿Qué significa esto?",
    "ja": "これはどういう意味ですか？"
   },
   "nuance": {
    "en": "Point at the word or sign and ask this.",
    "ko": "글자·표지판을 가리키며 물어요.",
    "es": "Señala el cartel y pregunta.",
    "ja": "看板や文字を指して聞く。"
   },
   "ex": [
    {
     "h": "这是什么意思？",
     "p": "Zhè shì shénme yìsi?",
     "t": {
      "en": "What does this mean?",
      "ko": "이게 무슨 뜻이에요?",
      "es": "¿Qué significa esto?",
      "ja": "これはどういう意味ですか？"
     }
    },
    {
     "h": "抱歉，我也说不好。",
     "p": "Bàoqiàn, wǒ yě shuō bu hǎo.",
     "t": {
      "en": "Sorry, I can't explain it well either.",
      "ko": "죄송해요, 저도 잘 설명 못 하겠어요.",
      "es": "Lo siento, yo tampoco sé explicarlo.",
      "ja": "すみません、私もうまく説明できません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-109",
   "level": "travel",
   "formula": "这个用 + [Language] + 怎么说？",
   "pinyin": "zhège yòng + [Language] + zěnme shuō?",
   "slot": {
    "en": "How do you say this in + language?",
    "ko": "이걸 ~로 어떻게 말해요?",
    "es": "¿Cómo se dice esto en …?",
    "ja": "これを〜語で何と言いますか？"
   },
   "nuance": {
    "en": "Hold up the thing and ask.",
    "ko": "물건을 가리키며 물어요.",
    "es": "Señala el objeto y pregunta.",
    "ja": "物を指して聞く。"
   },
   "ex": [
    {
     "h": "这个用中文怎么说？",
     "p": "Zhège yòng Zhōngwén zěnme shuō?",
     "t": {
      "en": "How do you say this in Chinese?",
      "ko": "이거 중국어로 뭐라고 해요?",
      "es": "¿Cómo se dice esto en chino?",
      "ja": "これは中国語で何と言いますか？"
     }
    },
    {
     "h": "这个用英语怎么说？",
     "p": "Zhège yòng Yīngyǔ zěnme shuō?",
     "t": {
      "en": "How do you say this in English?",
      "ko": "이거 영어로 뭐라고 해요?",
      "es": "¿Cómo se dice esto en inglés?",
      "ja": "これは英語で何と言いますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-110",
   "level": "travel",
   "formula": "我在找 + [Place]",
   "pinyin": "[Place] + wǒ zài zhǎo",
   "slot": {
    "en": "I'm looking for + place.",
    "ko": "~를 찾고 있어요.",
    "es": "Estoy buscando + lugar.",
    "ja": "〜を探しています。"
   },
   "nuance": {
    "en": "Use with a place or address.",
    "ko": "장소·주소와 함께.",
    "es": "Con un lugar o dirección.",
    "ja": "場所や住所を入れる。"
   },
   "ex": [
    {
     "h": "我在找这个地址。",
     "p": "Wǒ zài zhǎo zhège dìzhǐ.",
     "t": {
      "en": "I'm looking for this address.",
      "ko": "이 주소를 찾고 있어요.",
      "es": "Busco esta dirección.",
      "ja": "この住所を探しています。"
     }
    },
    {
     "h": "我在找地铁站。",
     "p": "Wǒ zài zhǎo dìtiězhàn.",
     "t": {
      "en": "I'm looking for the subway station.",
      "ko": "지하철역을 찾고 있어요.",
      "es": "Busco la estación de metro.",
      "ja": "地下鉄の駅を探しています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-111",
   "level": "travel",
   "formula": "请去 + [Address]",
   "pinyin": "qǐng qù + [Address]",
   "slot": {
    "en": "Please go to + address.",
    "ko": "~로 가 주세요.",
    "es": "Vaya a + dirección, por favor.",
    "ja": "〜へお願いします。"
   },
   "nuance": {
    "en": "Show the address on your phone as you say it.",
    "ko": "휴대폰 주소를 보여 주며 말해요.",
    "es": "Enseña la dirección en el móvil.",
    "ja": "スマホの住所を見せながら言う。"
   },
   "ex": [
    {
     "h": "请去这个地址。",
     "p": "Qǐng qù zhège dìzhǐ.",
     "t": {
      "en": "Please go to this address.",
      "ko": "이 주소로 가 주세요.",
      "es": "Vaya a esta dirección, por favor.",
      "ja": "この住所へお願いします。"
     }
    },
    {
     "h": "请去人民广场。",
     "p": "Qǐng qù Rénmín Guǎngchǎng.",
     "t": {
      "en": "Please go to People's Square.",
      "ko": "런민광장으로 가 주세요.",
      "es": "Vaya a la Plaza del Pueblo.",
      "ja": "人民広場へお願いします。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-112",
   "level": "travel",
   "formula": "能等一下吗？",
   "pinyin": "néng děng yíxià ma?",
   "slot": {
    "en": "Can you wait a moment?",
    "ko": "잠깐만 기다려 주실 수 있나요?",
    "es": "¿Puede esperar un momento?",
    "ja": "少し待ってもらえますか？"
   },
   "nuance": {
    "en": "Polite way to ask someone to hold on.",
    "ko": "상대에게 잠깐 기다려 달라고 공손히.",
    "es": "Forma cortés de pedir que esperen.",
    "ja": "丁寧に少し待ってもらう。"
   },
   "ex": [
    {
     "h": "能等一下吗？",
     "p": "Néng děng yíxià ma?",
     "t": {
      "en": "Could you wait a moment?",
      "ko": "잠깐만 기다려 주실래요?",
      "es": "¿Me espera un momento?",
      "ja": "ちょっと待ってもらえますか？"
     }
    },
    {
     "h": "我马上回来。",
     "p": "Wǒ mǎshàng huílái.",
     "t": {
      "en": "I'll be right back.",
      "ko": "금방 돌아올게요.",
      "es": "Vuelvo enseguida.",
      "ja": "すぐ戻ります。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-113",
   "level": "travel",
   "formula": "不用找了",
   "pinyin": "bú yòng zhǎo le",
   "slot": {
    "en": "Keep the change.",
    "ko": "거스름돈은 됐어요.",
    "es": "Quede con el cambio.",
    "ja": "お釣りは結構です。"
   },
   "nuance": {
    "en": "Said when the change is a tip.",
    "ko": "거스름돈을 팁으로 드릴 때.",
    "es": "Cuando el cambio es propina.",
    "ja": "お釣りをチップに。"
   },
   "ex": [
    {
     "h": "剩下的不用找了。",
     "p": "Shèngxià de bú yòng zhǎo le.",
     "t": {
      "en": "Keep the rest as change.",
      "ko": "나머지 잔돈은 됐어요.",
      "es": "Quede con el resto.",
      "ja": "残りはお釣りです。"
     }
    },
    {
     "h": "谢谢师傅。",
     "p": "Xièxie shīfu.",
     "t": {
      "en": "Thanks, driver.",
      "ko": "기사님 감사합니다.",
      "es": "Gracias, conductor.",
      "ja": "運転手さん、ありがとう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-114",
   "level": "travel",
   "formula": "可以 + [Payment] + 吗？",
   "pinyin": "kěyǐ + [Payment] + ma?",
   "slot": {
    "en": "Can I pay with + payment?",
    "ko": "~로 낼 수 있나요?",
    "es": "¿Se puede pagar con …?",
    "ja": "〜で払えますか？"
   },
   "nuance": {
    "en": "Payment = 支付宝, 微信支付, 信用卡, 现金.",
    "ko": "支付宝·微信·信用卡·现金.",
    "es": "Pago = 支付宝, 微信支付, 信用卡, 现金.",
    "ja": "支払い＝支付宝・微信支付・信用卡・现金。"
   },
   "ex": [
    {
     "h": "可以刷信用卡吗？",
     "p": "Kěyǐ shuā xìnyòngkǎ ma?",
     "t": {
      "en": "Can I use a credit card?",
      "ko": "신용카드로 낼 수 있어요?",
      "es": "¿Se puede pagar con tarjeta?",
      "ja": "クレジットカードで払えますか？"
     }
    },
    {
     "h": "可以用支付宝吗？",
     "p": "Kěyǐ yòng Zhīfùbǎo ma?",
     "t": {
      "en": "Can I use Alipay?",
      "ko": "알리페이로 낼 수 있어요?",
      "es": "¿Se puede pagar con Alipay?",
      "ja": "アリペイで払えますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-115",
   "level": "travel",
   "formula": "[Noun] + 用不了",
   "pinyin": "[Noun] + yòng bù liǎo",
   "slot": {
    "en": "… doesn't work: 卡用不了。",
    "ko": "~를 못 쓰다: 卡用不了.",
    "es": "… no funciona: 卡用不了。",
    "ja": "〜が使えない：卡用不了。"
   },
   "nuance": {
    "en": "用不了 = can't be used / won't work.",
    "ko": "用不了 = 쓸 수 없다.",
    "es": "用不了 = no se puede usar.",
    "ja": "用不了＝使えない。"
   },
   "ex": [
    {
     "h": "我的卡用不了。",
     "p": "Wǒ de kǎ yòng bù liǎo.",
     "t": {
      "en": "My card doesn't work.",
      "ko": "제 카드가 안 돼요.",
      "es": "Mi tarjeta no funciona.",
      "ja": "私のカードが使えません。"
     }
    },
    {
     "h": "这个密码用不了。",
     "p": "Zhège mìmǎ yòng bù liǎo.",
     "t": {
      "en": "This code doesn't work.",
      "ko": "이 비밀번호 안 돼요.",
      "es": "Este código no sirve.",
      "ja": "この暗証番号は使えません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-116",
   "level": "travel",
   "formula": "[Noun] + 坏了",
   "pinyin": "[Noun] + huài le",
   "slot": {
    "en": "… is broken: 空调坏了。",
    "ko": "~가 고장 났다: 空调坏了.",
    "es": "… está roto: 空调坏了。",
    "ja": "〜が壊れた：空调坏了。"
   },
   "nuance": {
    "en": "坏了 = broke / stopped working.",
    "ko": "坏了 = 고장 나다.",
    "es": "坏了 = se estropeó.",
    "ja": "坏了＝壊れた。"
   },
   "ex": [
    {
     "h": "空调坏了。",
     "p": "Kōngtiáo huài le.",
     "t": {
      "en": "The air conditioner is broken.",
      "ko": "에어컨이 고장 났어요.",
      "es": "El aire acondicionado está roto.",
      "ja": "エアコンが壊れています。"
     }
    },
    {
     "h": "这个电梯坏了。",
     "p": "Zhège diàntī huài le.",
     "t": {
      "en": "This elevator is out of order.",
      "ko": "이 엘리베이터 고장 났어요.",
      "es": "Este ascensor está averiado.",
      "ja": "このエレベーターは故障中です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-117",
   "level": "travel",
   "formula": "[Noun] + 免税吗？",
   "pinyin": "[Noun] + miǎnshuì ma?",
   "slot": {
    "en": "Is it tax-free?",
    "ko": "~ 면세인가요?",
    "es": "¿Está exento de impuestos?",
    "ja": "〜は免税ですか？"
   },
   "nuance": {
    "en": "免税 = tax-free; no duty to pay.",
    "ko": "免税 = 면세.",
    "es": "免税 = libre de impuestos.",
    "ja": "免税＝税金がかからない。"
   },
   "ex": [
    {
     "h": "这个免税吗？",
     "p": "Zhège miǎnshuì ma?",
     "t": {
      "en": "Is this tax-free?",
      "ko": "이거 면세인가요?",
      "es": "¿Esto está exento de impuestos?",
      "ja": "これは免税ですか？"
     }
    },
    {
     "h": "可以办退税吗？",
     "p": "Kěyǐ bàn tuìshuì ma?",
     "t": {
      "en": "Can I get a tax refund?",
      "ko": "세금 환급 받을 수 있어요?",
      "es": "¿Se puede pedir la devolución de impuestos?",
      "ja": "税金の還付はできますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-118",
   "level": "travel",
   "formula": "[Noun] + 太 + [Adj] + 了",
   "pinyin": "[Noun] + tài + [Adj] + le",
   "slot": {
    "en": "… is too adjective: 这个太贵了。",
    "ko": "~가 너무 ~하다: 这个太贵了.",
    "es": "… es demasiado + adj: 这个太贵了。",
    "ja": "〜が〜すぎる：这个太贵了。"
   },
   "nuance": {
    "en": "Same 太…了 pattern with a noun in front.",
    "ko": "太…了 틀에 명사를 앞에.",
    "es": "Mismo 太…了 con un sustantivo delante.",
    "ja": "太…了の前に名詞を置く。"
   },
   "ex": [
    {
     "h": "这个太贵了。",
     "p": "Zhège tài guì le.",
     "t": {
      "en": "This is too expensive.",
      "ko": "이거 너무 비싸요.",
      "es": "Esto es demasiado caro.",
      "ja": "これは高すぎます。"
     }
    },
    {
     "h": "酒店太远了。",
     "p": "Jiǔdiàn tài yuǎn le.",
     "t": {
      "en": "The hotel is too far.",
      "ko": "호텔이 너무 멀어요.",
      "es": "El hotel está demasiado lejos.",
      "ja": "ホテルは遠すぎます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-119",
   "level": "travel",
   "formula": "我要了",
   "pinyin": "wǒ yào le",
   "slot": {
    "en": "I'll take it.",
    "ko": "이걸로 할게요.",
    "es": "Me lo llevo.",
    "ja": "これにします。"
   },
   "nuance": {
    "en": "Decision made after looking or bargaining.",
    "ko": "보고 흥정한 뒤 결정.",
    "es": "Decisión tras mirar o regatear.",
    "ja": "見て値切った後の決定。"
   },
   "ex": [
    {
     "h": "我要了。",
     "p": "Wǒ yào le.",
     "t": {
      "en": "I'll take it.",
      "ko": "이걸로 할게요.",
      "es": "Me lo llevo.",
      "ja": "これください。"
     }
    },
    {
     "h": "好的，给您包起来。",
     "p": "Hǎo de, gěi nín bāo qǐlái.",
     "t": {
      "en": "Sure, I'll wrap it up for you.",
      "ko": "네, 포장해 드릴게요.",
      "es": "Vale, se lo envuelvo.",
      "ja": "はい、お包みします。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-120",
   "level": "travel",
   "formula": "不要 + [A]，要 + [B]",
   "pinyin": "bú yào + [A], yào + [B]",
   "slot": {
    "en": "Not A, I want B.",
    "ko": "A 말고 B.",
    "es": "No A, quiero B.",
    "ja": "AではなくB。"
   },
   "nuance": {
    "en": "Swap the two nouns as you point.",
    "ko": "눈으로 가리키며 명사를 바꿔요.",
    "es": "Señala y cambia los sustantivos.",
    "ja": "指さして名詞を入れ替える。"
   },
   "ex": [
    {
     "h": "不要这个，要那个。",
     "p": "Bú yào zhège, yào nàge.",
     "t": {
      "en": "Not this one, that one.",
      "ko": "이거 말고 저거요.",
      "es": "No este, aquel.",
      "ja": "これではなく、あれ。"
     }
    },
    {
     "h": "不要红色的，要蓝色的。",
     "p": "Bú yào hóngsè de, yào lánsè de.",
     "t": {
      "en": "Not the red one, the blue one.",
      "ko": "빨간색 말고 파란색이요.",
      "es": "No el rojo, el azul.",
      "ja": "赤ではなく青。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-121",
   "level": "travel",
   "formula": "[Noun] + 要 + [Number] + 个",
   "pinyin": "[Noun] + yào + [Number] + ge",
   "slot": {
    "en": "I want N of + noun.",
    "ko": "~ N개 주세요.",
    "es": "Quiero N de …",
    "ja": "〜をN個。"
   },
   "nuance": {
    "en": "Point and say the number.",
    "ko": "가리키며 숫자를 말해요.",
    "es": "Señala y di el número.",
    "ja": "指さして数を行く。"
   },
   "ex": [
    {
     "h": "包子要三个。",
     "p": "Bāozi yào sān ge.",
     "t": {
      "en": "Three steamed buns, please.",
      "ko": "바오쯔 세 개 주세요.",
      "es": "Tres bollos al vapor.",
      "ja": "肉まんを三つ。"
     }
    },
    {
     "h": "矿泉水要两瓶。",
     "p": "Kuàngquánshuǐ yào liǎng píng.",
     "t": {
      "en": "Two bottles of water, please.",
      "ko": "생수 두 병 주세요.",
      "es": "Dos botellas de agua.",
      "ja": "ミネラルウォーターを二本。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-122",
   "level": "travel",
   "formula": "[Noun] + 能退吗？",
   "pinyin": "[Noun] + néng tuì ma?",
   "slot": {
    "en": "Can this + noun be returned?",
    "ko": "~ 환불·반품 되나요?",
    "es": "¿Se puede devolver …?",
    "ja": "〜は返品できますか？"
   },
   "nuance": {
    "en": "能退 = can be returned or refunded.",
    "ko": "能退 = 반품·환불 가능.",
    "es": "能退 = se puede devolver.",
    "ja": "能退＝返品できる。"
   },
   "ex": [
    {
     "h": "这件衣服能退吗？",
     "p": "Zhè jiàn yīfu néng tuì ma?",
     "t": {
      "en": "Can this piece of clothing be returned?",
      "ko": "이 옷 반품돼요?",
      "es": "¿Se puede devolver esta prenda?",
      "ja": "この服は返品できますか？"
     }
    },
    {
     "h": "门票能退吗？",
     "p": "Ménpiào néng tuì ma?",
     "t": {
      "en": "Can the ticket be refunded?",
      "ko": "티켓 환불돼요?",
      "es": "¿Se puede devolver la entrada?",
      "ja": "チケットは払い戻せますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-123",
   "level": "travel",
   "formula": "我有 + [Noun]",
   "pinyin": "wǒ yǒu + [Noun]",
   "slot": {
    "en": "I have + noun: 我有会员卡。",
    "ko": "~ 있어요: 我有会员卡.",
    "es": "Tengo + sustantivo: 我有会员卡。",
    "ja": "〜を持っています：我有会员卡。"
   },
   "nuance": {
    "en": "State what you have — card, booking, ID.",
    "ko": "카드·예약·신분증을 말해요.",
    "es": "Di lo que tienes: tarjeta, reserva, ID.",
    "ja": "カード・予約・身分証を言う。"
   },
   "ex": [
    {
     "h": "我有会员卡。",
     "p": "Wǒ yǒu huìyuánkǎ.",
     "t": {
      "en": "I have a membership card.",
      "ko": "멤버십 카드 있어요.",
      "es": "Tengo tarjeta de socio.",
      "ja": "会員カードを持っています。"
     }
    },
    {
     "h": "我有学生证。",
     "p": "Wǒ yǒu xuéshēngzhèng.",
     "t": {
      "en": "I have a student card.",
      "ko": "학생증 있어요.",
      "es": "Tengo carné de estudiante.",
      "ja": "学生証を持っています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-124",
   "level": "travel",
   "formula": "在 + [Platform] + 订的",
   "pinyin": "zài + [Platform] + dìng de",
   "slot": {
    "en": "Booked on + platform.",
    "ko": "~에서 예약했어요.",
    "es": "Reservado en + plataforma.",
    "ja": "〜で予約した。"
   },
   "nuance": {
    "en": "订的 = booked; name the app or site.",
    "ko": "订的 = 예약한; 앱·사이트 이름.",
    "es": "订的 = reservado; di la app o web.",
    "ja": "订的＝予約した。アプリ名を入れる。"
   },
   "ex": [
    {
     "h": "我在网上订的。",
     "p": "Wǒ zài wǎngshàng dìng de.",
     "t": {
      "en": "I booked it online.",
      "ko": "인터넷으로 예약했어요.",
      "es": "Lo reservé por internet.",
      "ja": "ネットで予約しました。"
     }
    },
    {
     "h": "在携程上订的。",
     "p": "Zài Xiéchéng shàng dìng de.",
     "t": {
      "en": "Booked on Ctrip.",
      "ko": "씨트립에서 예약했어요.",
      "es": "Reservado en Ctrip.",
      "ja": "Ctripで予約しました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-125",
   "level": "travel",
   "formula": "[Noun] + 能 + [Verb] + 吗？",
   "pinyin": "[Noun] + néng + [Verb] + ma?",
   "slot": {
    "en": "Can + noun + verb?",
    "ko": "~가 ~할 수 있나요?",
    "es": "¿Puede + sustantivo + verbo?",
    "ja": "〜は〜できますか？"
   },
   "nuance": {
    "en": "Let the noun lead when it's the topic.",
    "ko": "명사가 주제일 때 앞에.",
    "es": "El sustantivo como tema, delante.",
    "ja": "名詞が主題なら前に出す。"
   },
   "ex": [
    {
     "h": "行李能放这儿吗？",
     "p": "Xíngli néng fàng zhèr ma?",
     "t": {
      "en": "Can I leave my luggage here?",
      "ko": "짐을 여기 둬도 돼요?",
      "es": "¿Puedo dejar el equipaje aquí?",
      "ja": "荷物をここに置けますか？"
     }
    },
    {
     "h": "这个能带上飞机吗？",
     "p": "Zhège néng dài shàng fēijī ma?",
     "t": {
      "en": "Can I take this on the plane?",
      "ko": "이거 비행기에 들고 탈 수 있어요?",
      "es": "¿Puedo llevar esto en el avión?",
      "ja": "これを飛行機に持ち込めますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-126",
   "level": "travel",
   "formula": "[Noun] + 是几点？",
   "pinyin": "[Noun] + shì jǐ diǎn?",
   "slot": {
    "en": "What time is + noun?",
    "ko": "~는 몇 시예요?",
    "es": "¿A qué hora es …?",
    "ja": "〜は何時ですか？"
   },
   "nuance": {
    "en": "Event or schedule first.",
    "ko": "일정·시간이 주어.",
    "es": "El evento o horario primero.",
    "ja": "予定や時間が主語。"
   },
   "ex": [
    {
     "h": "早餐是几点？",
     "p": "Zǎocān shì jǐ diǎn?",
     "t": {
      "en": "What time is breakfast?",
      "ko": "아침 식사는 몇 시예요?",
      "es": "¿A qué hora es el desayuno?",
      "ja": "朝食は何時ですか？"
     }
    },
    {
     "h": "退房是几点？",
     "p": "Tuìfáng shì jǐ diǎn?",
     "t": {
      "en": "What time is check-out?",
      "ko": "체크아웃은 몇 시예요?",
      "es": "¿A qué hora es el check-out?",
      "ja": "チェックアウトは何時ですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-127",
   "level": "travel",
   "formula": "可以打扫一下 + [Noun] + 吗？",
   "pinyin": "kěyǐ dǎsǎo yíxià + [Noun] + ma?",
   "slot": {
    "en": "Could you clean + noun?",
    "ko": "~ 좀 청소해 주실 수 있나요?",
    "es": "¿Puede limpiar …?",
    "ja": "〜を掃除してもらえますか？"
   },
   "nuance": {
    "en": "For a hotel room or a table.",
    "ko": "호텔 방·식탁을 치워 달라고.",
    "es": "Para la habitación o la mesa.",
    "ja": "部屋やテーブルを片付けてもらう。"
   },
   "ex": [
    {
     "h": "可以打扫一下房间吗？",
     "p": "Kěyǐ dǎsǎo yíxià fángjiān ma?",
     "t": {
      "en": "Could you clean the room?",
      "ko": "방 좀 청소해 주실 수 있어요?",
      "es": "¿Puede limpiar la habitación?",
      "ja": "部屋を掃除してもらえますか？"
     }
    },
    {
     "h": "可以打扫一下桌子吗？",
     "p": "Kěyǐ dǎsǎo yíxià zhuōzi ma?",
     "t": {
      "en": "Could you clear the table?",
      "ko": "테이블 좀 치워 주실 수 있어요?",
      "es": "¿Puede recoger la mesa?",
      "ja": "テーブルを片付けてもらえますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-128",
   "level": "travel",
   "formula": "[Noun] + 能存到 + [Time] + 吗？",
   "pinyin": "[Noun] + néng cún dào + [Time] + ma?",
   "slot": {
    "en": "Can + noun be stored until + time?",
    "ko": "~를 ~까지 맡길 수 있나요?",
    "es": "¿Se puede guardar … hasta …?",
    "ja": "〜を〜時まで預かってもらえますか？"
   },
   "nuance": {
    "en": "存 = store / deposit; 到 = until.",
    "ko": "存 = 맡기다; 到 = ~까지.",
    "es": "存 = guardar; 到 = hasta.",
    "ja": "存＝預ける、到＝まで。"
   },
   "ex": [
    {
     "h": "行李能存到下午吗？",
     "p": "Xíngli néng cún dào xiàwǔ ma?",
     "t": {
      "en": "Can the luggage be stored until the afternoon?",
      "ko": "짐을 오후까지 맡길 수 있어요?",
      "es": "¿Se puede guardar el equipaje hasta la tarde?",
      "ja": "荷物を午後まで預かってもらえますか？"
     }
    },
    {
     "h": "箱子能存到六点吗？",
     "p": "Xiāngzi néng cún dào liù diǎn ma?",
     "t": {
      "en": "Can the suitcase be stored until six?",
      "ko": "가방을 6시까지 맡길 수 있어요?",
      "es": "¿Se puede guardar la maleta hasta las seis?",
      "ja": "スーツケースを6時まで預かってもらえますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-129",
   "level": "travel",
   "formula": "能帮我们 + [Verb] + 吗？",
   "pinyin": "néng bāng wǒmen + [Verb] + ma?",
   "slot": {
    "en": "Could you help us + verb?",
    "ko": "우리 ~하는 것 좀 도와주실 수 있나요?",
    "es": "¿Puede ayudarnos a …?",
    "ja": "私たちの〜を手伝ってもらえますか？"
   },
   "nuance": {
    "en": "帮我们 = for the two of us / a group.",
    "ko": "帮我们 = 우리(여러 명)를 도와.",
    "es": "帮我们 = a nosotros (grupo).",
    "ja": "帮我们＝私たち（複数）を手伝う。"
   },
   "ex": [
    {
     "h": "能帮我们拍张照吗？",
     "p": "Néng bāng wǒmen pāi zhāng zhào ma?",
     "t": {
      "en": "Could you take a photo of us?",
      "ko": "우리 사진 좀 찍어 주실 수 있어요?",
      "es": "¿Nos hace una foto?",
      "ja": "私たちの写真を撮ってもらえますか？"
     }
    },
    {
     "h": "能帮我们叫辆车吗？",
     "p": "Néng bāng wǒmen jiào liàng chē ma?",
     "t": {
      "en": "Could you call us a car?",
      "ko": "우리 차 좀 불러 주실 수 있어요?",
      "es": "¿Nos llama un coche?",
      "ja": "車を呼んでもらえますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-130",
   "level": "travel",
   "formula": "[Place] + 往哪边走？",
   "pinyin": "[Place] + wǎng nǎbiān zǒu?",
   "slot": {
    "en": "Which way is + place?",
    "ko": "~는 어느 쪽으로 가요?",
    "es": "¿Por dónde se va a …?",
    "ja": "〜はどちらへ行きますか？"
   },
   "nuance": {
    "en": "For an exit or gate inside a big station.",
    "ko": "큰 역에서 출구·게이트 방향을 물을 때.",
    "es": "Para una salida o puerta en una estación grande.",
    "ja": "大きな駅の出口や改札を聞く。"
   },
   "ex": [
    {
     "h": "出口往哪边走？",
     "p": "Chūkǒu wǎng nǎbiān zǒu?",
     "t": {
      "en": "Which way is the exit?",
      "ko": "출구는 어느 쪽으로 가요?",
      "es": "¿Por dónde se va a la salida?",
      "ja": "出口はどちらですか？"
     }
    },
    {
     "h": "检票口往哪边走？",
     "p": "Jiǎnpiàokǒu wǎng nǎbiān zǒu?",
     "t": {
      "en": "Which way is the ticket gate?",
      "ko": "개찰구는 어느 쪽으로 가요?",
      "es": "¿Por dónde se va al control?",
      "ja": "改札はどちらですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-131",
   "level": "travel",
   "formula": "[Place] + 离这儿 + 有多远？",
   "pinyin": "[Place] + lí zhèr + yǒu duō yuǎn?",
   "slot": {
    "en": "How far is + place from here?",
    "ko": "~는 여기서 얼마나 머나요?",
    "es": "¿A qué distancia está … de aquí?",
    "ja": "〜はここからどれくらい遠いですか？"
   },
   "nuance": {
    "en": "离这儿 = from here.",
    "ko": "离这儿 = 여기서.",
    "es": "离这儿 = desde aquí.",
    "ja": "离这儿＝ここから。"
   },
   "ex": [
    {
     "h": "火车站离这儿有多远？",
     "p": "Huǒchēzhàn lí zhèr yǒu duō yuǎn?",
     "t": {
      "en": "How far is the train station from here?",
      "ko": "기차역은 여기서 얼마나 멀어요?",
      "es": "¿A qué distancia está la estación?",
      "ja": "駅はここからどれくらいですか？"
     }
    },
    {
     "h": "长城离这儿有多远？",
     "p": "Chángchéng lí zhèr yǒu duō yuǎn?",
     "t": {
      "en": "How far is the Great Wall from here?",
      "ko": "만리장성은 여기서 얼마나 멀어요?",
      "es": "¿A qué distancia está la Gran Muralla?",
      "ja": "万里の長城はここからどれくらいですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-132",
   "level": "travel",
   "formula": "这是 + [Place] + 的站台吗？",
   "pinyin": "zhè shì + [Place] + de zhàntái ma?",
   "slot": {
    "en": "Is this the platform for + place?",
    "ko": "이게 ~ 승강장인가요?",
    "es": "¿Es esta la plataforma de …?",
    "ja": "これは〜のホームですか？"
   },
   "nuance": {
    "en": "Check the platform before boarding.",
    "ko": "타기 전에 승강장을 확인해요.",
    "es": "Confirma el andén antes de subir.",
    "ja": "乗る前にホームを確認。"
   },
   "ex": [
    {
     "h": "这是去上海的高铁站台吗？",
     "p": "Zhè shì qù Shànghǎi de gāotiě zhàntái ma?",
     "t": {
      "en": "Is this the high-speed rail platform for Shanghai?",
      "ko": "상하이 가는 고속철 승강장인가요?",
      "es": "¿Es este el andén del AVE a Shanghái?",
      "ja": "上海行き高速鉄道のホームですか？"
     }
    },
    {
     "h": "这是几号站台？",
     "p": "Zhè shì jǐ hào zhàntái?",
     "t": {
      "en": "Which platform is this?",
      "ko": "몇 번 승강장이에요?",
      "es": "¿Qué número de andén es este?",
      "ja": "何番ホームですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-133",
   "level": "travel",
   "formula": "走哪个出口 + [Verb]？",
   "pinyin": "zǒu nǎge chūkǒu + [Verb]?",
   "slot": {
    "en": "Which exit do I take to + verb?",
    "ko": "어느 출구로 나가야 ~해요?",
    "es": "¿Por qué salida salgo para …?",
    "ja": "どの出口から〜しますか？"
   },
   "nuance": {
    "en": "Prep the verb you need, e.g. 换乘, 打车.",
    "ko": "필요한 동사(换乘, 打车)를 붙여요.",
    "es": "Pon el verbo que necesitas, p. ej. 换乘, 打车.",
    "ja": "必要な動詞を付ける：换乘、打车。"
   },
   "ex": [
    {
     "h": "走哪个出口换乘？",
     "p": "Zǒu nǎge chūkǒu huànchéng?",
     "t": {
      "en": "Which exit do I take to transfer?",
      "ko": "어느 출구로 나가면 갈아타요?",
      "es": "¿Por qué salida hago transbordo?",
      "ja": "どの出口で乗り換えますか？"
     }
    },
    {
     "h": "走哪个出口打车？",
     "p": "Zǒu nǎge chūkǒu dǎchē?",
     "t": {
      "en": "Which exit do I take for a taxi?",
      "ko": "택시 타려면 어느 출구로 나가요?",
      "es": "¿Por qué salida salgo para el taxi?",
      "ja": "タクシー乗り場はどの出口ですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-134",
   "level": "travel",
   "formula": "走路 + 能到吗？",
   "pinyin": "zǒulù + néng dào ma?",
   "slot": {
    "en": "Can I get there on foot?",
    "ko": "걸어서 갈 수 있나요?",
    "es": "¿Se puede llegar andando?",
    "ja": "歩いて行けますか？"
   },
   "nuance": {
    "en": "Walk or take transport — same sentence.",
    "ko": "걸어서 갈지 교통수단을 쓸지 물어요.",
    "es": "¿A pie o en transporte?",
    "ja": "徒歩か乗り物かを聞く。"
   },
   "ex": [
    {
     "h": "走路能到吗？",
     "p": "Zǒulù néng dào ma?",
     "t": {
      "en": "Can I walk there?",
      "ko": "걸어서 갈 수 있어요?",
      "es": "¿Se puede ir andando?",
      "ja": "歩いて行けますか？"
     }
    },
    {
     "h": "走路要多久？",
     "p": "Zǒulù yào duōjiǔ?",
     "t": {
      "en": "How long does it take to walk?",
      "ko": "걸어서 얼마나 걸려요?",
      "es": "¿Cuánto se tarda a pie?",
      "ja": "歩いてどのくらいかかりますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-135",
   "level": "travel",
   "formula": "我 + [Time] + 到",
   "pinyin": "wǒ + [Time] + dào",
   "slot": {
    "en": "I'll arrive at + time.",
    "ko": "~시에 도착할게요.",
    "es": "Llego a las …",
    "ja": "〜に着きます。"
   },
   "nuance": {
    "en": "Tell the driver or friend your ETA.",
    "ko": "기사·친구에게 도착 시간을 알려요.",
    "es": "Dile tu hora de llegada al conductor o amigo.",
    "ja": "運転手や友達に到着時間を伝える。"
   },
   "ex": [
    {
     "h": "我五分钟到。",
     "p": "Wǒ wǔ fēnzhōng dào.",
     "t": {
      "en": "I'll be there in five minutes.",
      "ko": "5분 뒤에 도착해요.",
      "es": "Llego en cinco minutos.",
      "ja": "5分で着きます。"
     }
    },
    {
     "h": "我十点到。",
     "p": "Wǒ shí diǎn dào.",
     "t": {
      "en": "I'll arrive at ten.",
      "ko": "10시에 도착해요.",
      "es": "Llego a las diez.",
      "ja": "10時に着きます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-136",
   "level": "travel",
   "formula": "能来接我吗？",
   "pinyin": "néng lái jiē wǒ ma?",
   "slot": {
    "en": "Can you come pick me up?",
    "ko": "마중 나와 주실 수 있나요?",
    "es": "¿Puedes venir a recogerme?",
    "ja": "迎えに来てもらえますか？"
   },
   "nuance": {
    "en": "接 = pick someone up.",
    "ko": "接 = 마중하다.",
    "es": "接 = recoger a alguien.",
    "ja": "接＝迎えに行く。"
   },
   "ex": [
    {
     "h": "能来接我吗？",
     "p": "Néng lái jiē wǒ ma?",
     "t": {
      "en": "Can you come pick me up?",
      "ko": "마중 나와 주실 수 있어요?",
      "es": "¿Puedes venir a buscarme?",
      "ja": "迎えに来てもらえますか？"
     }
    },
    {
     "h": "我在出口等你。",
     "p": "Wǒ zài chūkǒu děng nǐ.",
     "t": {
      "en": "I'm waiting at the exit.",
      "ko": "출구에서 기다릴게요.",
      "es": "Te espero en la salida.",
      "ja": "出口で待っています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-137",
   "level": "travel",
   "formula": "[Place] + 在 + [Direction] + 边",
   "pinyin": "[Place] + zài + [Direction] + biān",
   "slot": {
    "en": "… is on the left / right side.",
    "ko": "~는 왼쪽·오른쪽에 있어요.",
    "es": "… está a la izquierda / derecha.",
    "ja": "〜は左・右側にあります。"
   },
   "nuance": {
    "en": "左手边 = left; 右手边 = right.",
    "ko": "左手边=왼쪽, 右手边=오른쪽.",
    "es": "左手边 = izq.; 右手边 = der.",
    "ja": "左手边＝左、右手边＝右。"
   },
   "ex": [
    {
     "h": "洗手间在左手边。",
     "p": "Xǐshǒujiān zài zuǒshǒu biān.",
     "t": {
      "en": "The restroom is on the left.",
      "ko": "화장실은 왼쪽에 있어요.",
      "es": "El baño está a la izquierda.",
      "ja": "お手洗いは左側です。"
     }
    },
    {
     "h": "银行在右手边。",
     "p": "Yínháng zài yòushǒu biān.",
     "t": {
      "en": "The bank is on the right.",
      "ko": "은행은 오른쪽에 있어요.",
      "es": "El banco está a la derecha.",
      "ja": "銀行は右側です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-138",
   "level": "travel",
   "formula": "[Place] + 在 + [Landmark] + 旁边",
   "pinyin": "[Place] + zài + [Landmark] + pángbiān",
   "slot": {
    "en": "… is next to + landmark.",
    "ko": "~는 ~ 옆에 있어요.",
    "es": "… está al lado de …",
    "ja": "〜は〜の隣にあります。"
   },
   "nuance": {
    "en": "Name a landmark both of you can see.",
    "ko": "둘 다 아는 랜드마크를 넣어요.",
    "es": "Menciona un punto de referencia visible.",
    "ja": "二人とも知る目印を入れる。"
   },
   "ex": [
    {
     "h": "地铁站在那家银行旁边。",
     "p": "Dìtiězhàn zài nà jiā yínháng pángbiān.",
     "t": {
      "en": "The subway station is next to that bank.",
      "ko": "지하철역은 그 은행 옆에 있어요.",
      "es": "El metro está al lado de ese banco.",
      "ja": "地下鉄の駅はあの銀行の隣です。"
     }
    },
    {
     "h": "酒店在公园旁边。",
     "p": "Jiǔdiàn zài gōngyuán pángbiān.",
     "t": {
      "en": "The hotel is next to the park.",
      "ko": "호텔은 공원 옆에 있어요.",
      "es": "El hotel está junto al parque.",
      "ja": "ホテルは公園の隣です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-139",
   "level": "travel",
   "formula": "[Place] + 几点开门？",
   "pinyin": "[Place] + jǐ diǎn kāimén?",
   "slot": {
    "en": "What time does + place open?",
    "ko": "~는 몇 시에 문을 열어요?",
    "es": "¿A qué hora abre …?",
    "ja": "〜は何時に開きますか？"
   },
   "nuance": {
    "en": "开门 = open; 关门 = close.",
    "ko": "开门=열다, 关门=닫다.",
    "es": "开门 = abrir; 关门 = cerrar.",
    "ja": "开门＝開ける、关门＝閉める。"
   },
   "ex": [
    {
     "h": "这家店几点开门？",
     "p": "Zhè jiā diàn jǐ diǎn kāimén?",
     "t": {
      "en": "What time does this shop open?",
      "ko": "이 가게 몇 시에 열어요?",
      "es": "¿A qué hora abre esta tienda?",
      "ja": "この店は何時に開きますか？"
     }
    },
    {
     "h": "博物馆几点开门？",
     "p": "Bówùguǎn jǐ diǎn kāimén?",
     "t": {
      "en": "What time does the museum open?",
      "ko": "박물관 몇 시에 열어요?",
      "es": "¿A qué hora abre el museo?",
      "ja": "博物館は何時に開きますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-140",
   "level": "travel",
   "formula": "有 + [Language] + 的 + [Noun] + 吗？",
   "pinyin": "yǒu + [Language] + de + [Noun] + ma?",
   "slot": {
    "en": "Do you have + noun + in + language?",
    "ko": "~로 된 ~가 있나요?",
    "es": "¿Tiene … en + idioma?",
    "ja": "〜語の〜はありますか？"
   },
   "nuance": {
    "en": "Language = 英文, 中文, 韩文.",
    "ko": "英文·中文·韩文.",
    "es": "Idioma = 英文, 中文, 韩文.",
    "ja": "言語＝英文・中文・韩文。"
   },
   "ex": [
    {
     "h": "有英文菜单吗？",
     "p": "Yǒu Yīngwén càidān ma?",
     "t": {
      "en": "Do you have an English menu?",
      "ko": "영어 메뉴 있어요?",
      "es": "¿Tiene menú en inglés?",
      "ja": "英語のメニューはありますか？"
     }
    },
    {
     "h": "有中文地图吗？",
     "p": "Yǒu Zhōngwén dìtú ma?",
     "t": {
      "en": "Do you have a map in Chinese?",
      "ko": "중국어 지도 있어요?",
      "es": "¿Tiene un mapa en chino?",
      "ja": "中国語の地図はありますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-141",
   "level": "travel",
   "formula": "我对 + [Noun] + 过敏",
   "pinyin": "[Noun] + wǒ duì … guòmǐn",
   "slot": {
    "en": "I'm allergic to + noun.",
    "ko": "~에 알레르기가 있어요.",
    "es": "Soy alérgico a …",
    "ja": "〜にアレルギーがあります。"
   },
   "nuance": {
    "en": "Say the allergy clearly before ordering.",
    "ko": "주문 전에 알레르기를 또박또박 말해요.",
    "es": "Di la alergia con claridad antes de pedir.",
    "ja": "注文前にアレルギーをはっきり伝える。"
   },
   "ex": [
    {
     "h": "我对花生过敏。",
     "p": "Wǒ duì huāshēng guòmǐn.",
     "t": {
      "en": "I'm allergic to peanuts.",
      "ko": "땅콩 알레르기가 있어요.",
      "es": "Soy alérgico a los cacahuetes.",
      "ja": "ピーナッツアレルギーがあります。"
     }
    },
    {
     "h": "我对海鲜过敏。",
     "p": "Wǒ duì hǎixiān guòmǐn.",
     "t": {
      "en": "I'm allergic to seafood.",
      "ko": "해산물 알레르기가 있어요.",
      "es": "Soy alérgico al marisco.",
      "ja": "魚介類アレルギーがあります。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-142",
   "level": "travel",
   "formula": "我不吃 + [Food]",
   "pinyin": "[Food] + wǒ bù chī",
   "slot": {
    "en": "I don't eat + food.",
    "ko": "~ 안 먹어요.",
    "es": "No como …",
    "ja": "〜は食べません。"
   },
   "nuance": {
    "en": "Diet, religion or preference — one line.",
    "ko": "식단·종교·취향을 한 줄로.",
    "es": "Dieta, religión o preferencia en una línea.",
    "ja": "食事制限や好みを一言で。"
   },
   "ex": [
    {
     "h": "我不吃牛肉。",
     "p": "Wǒ bù chī niúròu.",
     "t": {
      "en": "I don't eat beef.",
      "ko": "소고기 안 먹어요.",
      "es": "No como ternera.",
      "ja": "牛肉は食べません。"
     }
    },
    {
     "h": "我不吃猪肉。",
     "p": "Wǒ bù chī zhūròu.",
     "t": {
      "en": "I don't eat pork.",
      "ko": "돼지고기 안 먹어요.",
      "es": "No como cerdo.",
      "ja": "豚肉は食べません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-143",
   "level": "travel",
   "formula": "能做成 + [Adj] + 的吗？",
   "pinyin": "néng zuò chéng + [Adj] + de ma?",
   "slot": {
    "en": "Can you make it + adjective?",
    "ko": "~하게 만들어 주실 수 있나요?",
    "es": "¿Lo puede hacer más …?",
    "ja": "〜にしてもらえますか？"
   },
   "nuance": {
    "en": "Adj = 不辣, 少辣, 少盐, 少油.",
    "ko": "不辣·少辣·少盐·少油.",
    "es": "Adj = 不辣, 少辣, 少盐, 少油.",
    "ja": "形容詞＝不辣・少辣・少盐・少油。"
   },
   "ex": [
    {
     "h": "能做成不辣的吗？",
     "p": "Néng zuò chéng bù là de ma?",
     "t": {
      "en": "Can you make it not spicy?",
      "ko": "안 맵게 만들어 주실 수 있어요?",
      "es": "¿Lo puede hacer sin picante?",
      "ja": "辛くないようにできますか？"
     }
    },
    {
     "h": "能做成少盐的吗？",
     "p": "Néng zuò chéng shǎo yán de ma?",
     "t": {
      "en": "Can you make it with less salt?",
      "ko": "덜 짜게 해 주실 수 있어요?",
      "es": "¿Lo puede hacer con menos sal?",
      "ja": "塩少なめにできますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-144",
   "level": "travel",
   "formula": "不加 + [Noun]",
   "pinyin": "bù jiā + [Noun]",
   "slot": {
    "en": "No + ingredient (added): 不加糖。",
    "ko": "~ 안 넣어요: 不加糖.",
    "es": "Sin: 不加糖。",
    "ja": "〜を入れない：不加糖。"
   },
   "nuance": {
    "en": "加 = add; 不加 = leave it out.",
    "ko": "加=넣다, 不加=빼다.",
    "es": "加 = añadir; 不加 = sin.",
    "ja": "加＝入れる、不加＝入れない。"
   },
   "ex": [
    {
     "h": "咖啡不加糖。",
     "p": "Kāfēi bù jiā táng.",
     "t": {
      "en": "Coffee without sugar.",
      "ko": "커피에 설탕 빼 주세요.",
      "es": "Café sin azúcar.",
      "ja": "コーヒーに砂糖なしで。"
     }
    },
    {
     "h": "不加冰，谢谢。",
     "p": "Bù jiā bīng, xièxie.",
     "t": {
      "en": "No ice, thanks.",
      "ko": "얼음 없이 주세요, 감사합니다.",
      "es": "Sin hielo, gracias.",
      "ja": "氷なしで、ありがとう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-145",
   "level": "travel",
   "formula": "[Noun] + 是素的吗？",
   "pinyin": "[Noun] + shì sù de ma?",
   "slot": {
    "en": "Is + noun vegetarian?",
    "ko": "~는 채식인가요?",
    "es": "¿… es vegetariano?",
    "ja": "〜は精進料理ですか？"
   },
   "nuance": {
    "en": "素 = vegetarian / plain.",
    "ko": "素 = 채식.",
    "es": "素 = vegetariano.",
    "ja": "素＝ベジタリアン向け。"
   },
   "ex": [
    {
     "h": "这个菜是素的吗？",
     "p": "Zhège cài shì sù de ma?",
     "t": {
      "en": "Is this dish vegetarian?",
      "ko": "이 요리 채식이에요?",
      "es": "¿Este plato es vegetariano?",
      "ja": "この料理はベジタリアン用ですか？"
     }
    },
    {
     "h": "汤是素的吗？",
     "p": "Tāng shì sù de ma?",
     "t": {
      "en": "Is the soup vegetarian?",
      "ko": "국이 채식이에요?",
      "es": "¿La sopa es vegetariana?",
      "ja": "スープは精進ですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-146",
   "level": "travel",
   "formula": "[Noun] + 里面有 + [Ingredient] + 吗？",
   "pinyin": "[Noun] + lǐmiàn yǒu + [Ingredient] + ma?",
   "slot": {
    "en": "Does + noun contain + ingredient?",
    "ko": "~ 안에 ~가 들어 있나요?",
    "es": "¿… lleva …?",
    "ja": "〜の中に〜が入っていますか？"
   },
   "nuance": {
    "en": "里面 = inside; great for checking ingredients.",
    "ko": "里面 = 안; 재료 확인에 좋아요.",
    "es": "里面 = dentro; útil para ingredientes.",
    "ja": "里面＝中身。材料の確認に便利。"
   },
   "ex": [
    {
     "h": "这个汤里面有猪肉吗？",
     "p": "Zhège tāng lǐmiàn yǒu zhūròu ma?",
     "t": {
      "en": "Does this soup have pork in it?",
      "ko": "이 국에 돼지고기가 들어 있어요?",
      "es": "¿Esta sopa lleva cerdo?",
      "ja": "このスープに豚肉は入っていますか？"
     }
    },
    {
     "h": "里面里面有花生吗？",
     "p": "Lǐmiàn yǒu huāshēng ma?",
     "t": {
      "en": "Are there peanuts in it?",
      "ko": "안에 땅콩 들어 있어요?",
      "es": "¿Lleva cacahuetes?",
      "ja": "中にピーナッツは入っていますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-147",
   "level": "travel",
   "formula": "[Person] + 推荐 + [Noun]",
   "pinyin": "[Person] + tuījiàn + [Noun]",
   "slot": {
    "en": "Could + person + recommend + noun?",
    "ko": "~가 ~을 추천해요?",
    "es": "¿… recomienda …?",
    "ja": "〜のおすすめは何ですか？"
   },
   "nuance": {
    "en": "Usually 你推荐什么？ or 老板推荐什么？",
    "ko": "보통 你推荐什么?·老板推荐什么?.",
    "es": "Lo normal: 你推荐什么？",
    "ja": "普段は你推荐什么？"
   },
   "ex": [
    {
     "h": "你推荐什么？",
     "p": "Nǐ tuījiàn shénme?",
     "t": {
      "en": "What do you recommend?",
      "ko": "뭐 추천해요?",
      "es": "¿Qué recomiendas?",
      "ja": "おすすめは何ですか？"
     }
    },
    {
     "h": "有什么推荐的菜吗？",
     "p": "Yǒu shénme tuījiàn de cài ma?",
     "t": {
      "en": "Any dishes you'd recommend?",
      "ko": "추천할 만한 요리 있어요?",
      "es": "¿Algún plato que recomiende?",
      "ja": "おすすめの料理はありますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-148",
   "level": "travel",
   "formula": "今天有什么 + [Noun]？",
   "pinyin": "jīntiān yǒu shénme + [Noun]?",
   "slot": {
    "en": "What + noun + do you have today?",
    "ko": "오늘 ~ 뭐 있어요?",
    "es": "¿Qué … tienen hoy?",
    "ja": "今日は何の〜がありますか？"
   },
   "nuance": {
    "en": "Noun = 特价, 推荐, 新鲜水果.",
    "ko": "特价·推荐·新鲜水果.",
    "es": "Sustantivo = 特价, 推荐, 新鲜水果.",
    "ja": "名詞＝特价・推荐・新鲜水果。"
   },
   "ex": [
    {
     "h": "今天有什么特价？",
     "p": "Jīntiān yǒu shénme tèjià?",
     "t": {
      "en": "What's on special today?",
      "ko": "오늘 특가 뭐 있어요?",
      "es": "¿Qué hay de oferta hoy?",
      "ja": "今日の特価品は何ですか？"
     }
    },
    {
     "h": "今天有什么推荐的？",
     "p": "Jīntiān yǒu shénme tuījiàn de?",
     "t": {
      "en": "What do you recommend today?",
      "ko": "오늘 추천 메뉴 뭐 있어요?",
      "es": "¿Qué recomienda hoy?",
      "ja": "今日のおすすめは何ですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-149",
   "level": "travel",
   "formula": "我在 + [Verb]",
   "pinyin": "wǒ zài + [Verb]",
   "slot": {
    "en": "I'm (in the middle of) + verb.",
    "ko": "~하는 중이에요.",
    "es": "Estoy + gerundio.",
    "ja": "〜しています。"
   },
   "nuance": {
    "en": "在 + verb = be doing right now.",
    "ko": "在+동사 = 지금 ~하는 중.",
    "es": "在 + verbo = está haciendo.",
    "ja": "在＋動詞＝今〜している。"
   },
   "ex": [
    {
     "h": "我在等人。",
     "p": "Wǒ zài děng rén.",
     "t": {
      "en": "I'm waiting for someone.",
      "ko": "사람을 기다리는 중이에요.",
      "es": "Estoy esperando a alguien.",
      "ja": "人を待っています。"
     }
    },
    {
     "h": "我在找钱包。",
     "p": "Wǒ zài zhǎo qiánbāo.",
     "t": {
      "en": "I'm looking for my wallet.",
      "ko": "지갑을 찾고 있어요.",
      "es": "Estoy buscando la cartera.",
      "ja": "財布を探しています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-150",
   "level": "travel",
   "formula": "我们 + [Number] + 个人",
   "pinyin": "wǒmen + [Number] + ge rén",
   "slot": {
    "en": "We are N people.",
    "ko": "우리 N명이에요.",
    "es": "Somos N personas.",
    "ja": "私たちはN人です。"
   },
   "nuance": {
    "en": "State your party size at a restaurant.",
    "ko": "식당에서 인원수를 말해요.",
    "es": "Di cuántos son en el restaurante.",
    "ja": "レストランで人数を伝える。"
   },
   "ex": [
    {
     "h": "我们两个人。",
     "p": "Wǒmen liǎng ge rén.",
     "t": {
      "en": "We're two.",
      "ko": "우리 둘이에요.",
      "es": "Somos dos.",
      "ja": "2人です。"
     }
    },
    {
     "h": "我们四个人。",
     "p": "Wǒmen sì ge rén.",
     "t": {
      "en": "We're four.",
      "ko": "우리 넷이에요.",
      "es": "Somos cuatro.",
      "ja": "4人です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-151",
   "level": "travel",
   "formula": "[Place] + 有人吗？",
   "pinyin": "[Place] + yǒu rén ma?",
   "slot": {
    "en": "Is anyone at + place? / Is this seat taken?",
    "ko": "~에 사람 있나요?",
    "es": "¿Hay alguien en …?",
    "ja": "〜に人はいますか？"
   },
   "nuance": {
    "en": "Ask before sitting down at an empty table or seat.",
    "ko": "빈자리에 앉기 전에 물어요.",
    "es": "Pregunta antes de sentarte.",
    "ja": "空席に座る前に聞く。"
   },
   "ex": [
    {
     "h": "这里有人吗？",
     "p": "Zhèlǐ yǒu rén ma?",
     "t": {
      "en": "Is this seat taken?",
      "ko": "여기 사람 있어요?",
      "es": "¿Está ocupado este sitio?",
      "ja": "ここは空いていますか？"
     }
    },
    {
     "h": "旁边有人吗？",
     "p": "Pángbiān yǒu rén ma?",
     "t": {
      "en": "Is someone sitting beside you?",
      "ko": "옆자리 사람 있어요?",
      "es": "¿Hay alguien al lado?",
      "ja": "隣は空いていますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-152",
   "level": "travel",
   "formula": "可以坐 + [Place] + 吗？",
   "pinyin": "kěyǐ zuò + [Place] + ma?",
   "slot": {
    "en": "Can we sit + place?",
    "ko": "~에 앉아도 되나요?",
    "es": "¿Podemos sentarnos en …?",
    "ja": "〜に座ってもいいですか？"
   },
   "nuance": {
    "en": "Place = 外面, 这里, 靠窗.",
    "ko": "外面·这里·靠窗.",
    "es": "Lugar = 外面, 这里, 靠窗.",
    "ja": "場所＝外面・这里・靠窗。"
   },
   "ex": [
    {
     "h": "可以坐外面吗？",
     "p": "Kěyǐ zuò wàimiàn ma?",
     "t": {
      "en": "Can we sit outside?",
      "ko": "밖에 앉아도 돼요?",
      "es": "¿Podemos sentarnos fuera?",
      "ja": "外の席に座れますか？"
     }
    },
    {
     "h": "可以坐靠窗的吗？",
     "p": "Kěyǐ zuò kào chuāng de ma?",
     "t": {
      "en": "Can we sit by the window?",
      "ko": "창가에 앉아도 돼요?",
      "es": "¿Podemos sentarnos junto a la ventana?",
      "ja": "窓際に座れますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-153",
   "level": "travel",
   "formula": "我们 + 分开 + 付",
   "pinyin": "wǒmen + fēnkāi + fù",
   "slot": {
    "en": "We'll pay separately.",
    "ko": "우리 각자 낼게요.",
    "es": "Pagamos por separado.",
    "ja": "別々に払います。"
   },
   "nuance": {
    "en": "At a group meal or shared taxi.",
    "ko": "같이 먹거나 택시 탈 때.",
    "es": "En una comida o taxi compartido.",
    "ja": "食事やタクシーを割り勘で。"
   },
   "ex": [
    {
     "h": "我们分开付吧。",
     "p": "Wǒmen fēnkāi fù ba.",
     "t": {
      "en": "Let's pay separately.",
      "ko": "따로따로 계산해요.",
      "es": "Vamos a pagar por separado.",
      "ja": "別々に払いましょう。"
     }
    },
    {
     "h": "我们分开算。",
     "p": "Wǒmen fēnkāi suàn.",
     "t": {
      "en": "Split the bill, please.",
      "ko": "각자 계산해 주세요.",
      "es": "Haga las cuentas por separado.",
      "ja": "別勘定でお願いします。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-154",
   "level": "travel",
   "formula": "[Noun] + 不对",
   "pinyin": "[Noun] + bú duì",
   "slot": {
    "en": "… is wrong: 找零不对。",
    "ko": "~가 틀렸다: 找零不对.",
    "es": "… está mal: 找零不对。",
    "ja": "〜が違う：找零不对。"
   },
   "nuance": {
    "en": "不对 = wrong / not right.",
    "ko": "不对 = 틀리다·맞지 않다.",
    "es": "不对 = está mal.",
    "ja": "不对＝違っている。"
   },
   "ex": [
    {
     "h": "这个价格不对。",
     "p": "Zhège jiàgé bú duì.",
     "t": {
      "en": "This price is wrong.",
      "ko": "이 가격 잘못됐어요.",
      "es": "Este precio está mal.",
      "ja": "この値段は違います。"
     }
    },
    {
     "h": "找零不对。",
     "p": "Zhǎolíng bú duì.",
     "t": {
      "en": "The change is wrong.",
      "ko": "거스름돈이 틀려요.",
      "es": "El cambio está mal.",
      "ja": "お釣りが違います。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-155",
   "level": "travel",
   "formula": "这不是 + [Noun]",
   "pinyin": "zhè bú shì + [Noun]",
   "slot": {
    "en": "This is not + noun.",
    "ko": "이건 ~가 아니에요.",
    "es": "Esto no es + sustantivo.",
    "ja": "これは〜ではありません。"
   },
   "nuance": {
    "en": "Point at the problem and state what it isn't.",
    "ko": "눈으로 짚으며 아니라고 말해요.",
    "es": "Señala y di lo que no es.",
    "ja": "指さして違うと伝える。"
   },
   "ex": [
    {
     "h": "这不是我点的。",
     "p": "Zhè bú shì wǒ diǎn de.",
     "t": {
      "en": "This isn't what I ordered.",
      "ko": "이건 제가 주문한 게 아니에요.",
      "es": "Esto no es lo que pedí.",
      "ja": "これは注文した物ではありません。"
     }
    },
    {
     "h": "这不是我的行李。",
     "p": "Zhè bú shì wǒ de xíngli.",
     "t": {
      "en": "This isn't my luggage.",
      "ko": "이건 제 짐이 아니에요.",
      "es": "Este no es mi equipaje.",
      "ja": "これは私の荷物ではありません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-156",
   "level": "travel",
   "formula": "我要 + [Verb]",
   "pinyin": "wǒ yào + [Verb]",
   "slot": {
    "en": "I want to / I'm going to + verb.",
    "ko": "~할래요·~해야겠어요.",
    "es": "Voy a / quiero + verbo.",
    "ja": "〜します。"
   },
   "nuance": {
    "en": "Firmer than 我想 — for urgent needs.",
    "ko": "我想보다 단호한, 급한 요청.",
    "es": "Más firme que 我想, para urgencias.",
    "ja": "我想より強め、急ぎの用に。"
   },
   "ex": [
    {
     "h": "我要退票。",
     "p": "Wǒ yào tuì piào.",
     "t": {
      "en": "I want to refund the ticket.",
      "ko": "표 환불해 주세요.",
      "es": "Quiero devolver el billete.",
      "ja": "チケットを払い戻します。"
     }
    },
    {
     "h": "我要投诉。",
     "p": "Wǒ yào tóusù.",
     "t": {
      "en": "I want to make a complaint.",
      "ko": "항의할게요.",
      "es": "Quiero presentar una queja.",
      "ja": "クレームを入れます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-157",
   "level": "travel",
   "formula": "[Noun] + 被偷了",
   "pinyin": "[Noun] + bèi tōu le",
   "slot": {
    "en": "… was stolen.",
    "ko": "~를 도둑맞았어요.",
    "es": "… fue robado.",
    "ja": "〜を盗まれました。"
   },
   "nuance": {
    "en": "被 shows the noun was acted on — stolen.",
    "ko": "被는 당함을 나타내요.",
    "es": "被 indica que sufrió la acción.",
    "ja": "被は被害を受けたことを示す。"
   },
   "ex": [
    {
     "h": "我的相机被偷了。",
     "p": "Wǒ de xiàngjī bèi tōu le.",
     "t": {
      "en": "My camera was stolen.",
      "ko": "카메라를 도둑맞았어요.",
      "es": "Me robaron la cámara.",
      "ja": "カメラを盗まれました。"
     }
    },
    {
     "h": "我的包被偷了。",
     "p": "Wǒ de bāo bèi tōu le.",
     "t": {
      "en": "My bag was stolen.",
      "ko": "가방을 도둑맞았어요.",
      "es": "Me robaron el bolso.",
      "ja": "かばんを盗まれました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-158",
   "level": "travel",
   "formula": "我需要 + [Noun]",
   "pinyin": "wǒ xūyào + [Noun]",
   "slot": {
    "en": "I need + noun.",
    "ko": "~ 필요해요.",
    "es": "Necesito + sustantivo.",
    "ja": "〜が必要です。"
   },
   "nuance": {
    "en": "Need a doctor, invoice, charger.",
    "ko": "의사·영수증·충전기.",
    "es": "Médico, factura, cargador.",
    "ja": "医者・領収書・充電器。"
   },
   "ex": [
    {
     "h": "我需要一个医生。",
     "p": "Wǒ xūyào yí ge yīshēng.",
     "t": {
      "en": "I need a doctor.",
      "ko": "의사가 필요해요.",
      "es": "Necesito un médico.",
      "ja": "医者が必要です。"
     }
    },
    {
     "h": "我需要充电。",
     "p": "Wǒ xūyào chōngdiàn.",
     "t": {
      "en": "I need to charge my phone.",
      "ko": "충전해야 해요.",
      "es": "Necesito cargar.",
      "ja": "充電が必要です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-159",
   "level": "travel",
   "formula": "[Symptom] + 了",
   "pinyin": "[Symptom] + le",
   "slot": {
    "en": "I've got + symptom.",
    "ko": "~하다 (증상): 发烧了.",
    "es": "Tengo + síntoma: 发烧了。",
    "ja": "症状が出た：发烧了。"
   },
   "nuance": {
    "en": "Symptom + 了 = it has come on.",
    "ko": "증상+了는 ~이 생겼다.",
    "es": "Síntoma + 了 = ya me dio.",
    "ja": "症状＋了＝〜くなった。"
   },
   "ex": [
    {
     "h": "我发烧了。",
     "p": "Wǒ fāshāo le.",
     "t": {
      "en": "I have a fever.",
      "ko": "열이 나요.",
      "es": "Tengo fiebre.",
      "ja": "熱があります。"
     }
    },
    {
     "h": "我拉肚子了。",
     "p": "Wǒ lādùzi le.",
     "t": {
      "en": "I have diarrhea.",
      "ko": "설사를 해요.",
      "es": "Tengo diarrea.",
      "ja": "お腹を下しました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-160",
   "level": "travel",
   "formula": "[Noun] + 怎么 + [Verb]？",
   "pinyin": "[Noun] + zěnme + [Verb]?",
   "slot": {
    "en": "How do I + verb + noun?",
    "ko": "~ 어떻게 ~해요?",
    "es": "¿Cómo + verbo + sustantivo?",
    "ja": "〜はどう〜しますか？"
   },
   "nuance": {
    "en": "Noun first, then 怎么 + verb.",
    "ko": "명사 먼저, 그다음 怎么+동사.",
    "es": "Primero el sustantivo, luego 怎么 + verbo.",
    "ja": "名詞を先、次に怎么＋動詞。"
   },
   "ex": [
    {
     "h": "这个药怎么吃？",
     "p": "Zhège yào zěnme chī?",
     "t": {
      "en": "How do I take this medicine?",
      "ko": "이 약은 어떻게 먹어요?",
      "es": "¿Cómo se toma este medicamento?",
      "ja": "この薬はどう飲みますか？"
     }
    },
    {
     "h": "这个机器怎么用？",
     "p": "Zhège jīqì zěnme yòng?",
     "t": {
      "en": "How do I use this machine?",
      "ko": "이 기계 어떻게 써요?",
      "es": "¿Cómo se usa esta máquina?",
      "ja": "この機械はどう使いますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-161",
   "level": "travel",
   "formula": "一天 + [Number] + 次",
   "pinyin": "yì tiān + [Number] + cì",
   "slot": {
    "en": "N times a day.",
    "ko": "하루 ~번.",
    "es": "N veces al día.",
    "ja": "1日N回。"
   },
   "nuance": {
    "en": "For medicine: 一天两次 = twice a day.",
    "ko": "약: 一天两次 = 하루 두 번.",
    "es": "Medicina: 一天两次 = dos veces al día.",
    "ja": "薬：一天两次＝1日2回。"
   },
   "ex": [
    {
     "h": "一天吃三次。",
     "p": "Yì tiān chī sān cì.",
     "t": {
      "en": "Take it three times a day.",
      "ko": "하루 세 번 드세요.",
      "es": "Tómelo tres veces al día.",
      "ja": "1日3回飲んでください。"
     }
    },
    {
     "h": "一天两次，饭后吃。",
     "p": "Yì tiān liǎng cì, fànhòu chī.",
     "t": {
      "en": "Twice a day, after meals.",
      "ko": "하루 두 번, 식후에 드세요.",
      "es": "Dos veces al día, después de comer.",
      "ja": "1日2回、食後に飲んでください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-162",
   "level": "travel",
   "formula": "饭前 / 饭后 + [Verb]",
   "pinyin": "fànqián / fànhòu + [Verb]",
   "slot": {
    "en": "Before / after meals + verb.",
    "ko": "식전·식후에 ~하다.",
    "es": "Antes / después de comer + verbo.",
    "ja": "食前・食後に〜する。"
   },
   "nuance": {
    "en": "饭前 = before meals; 饭后 = after meals.",
    "ko": "饭前=식전, 饭后=식후.",
    "es": "饭前 = antes; 饭后 = después.",
    "ja": "饭前＝食前、饭后＝食後。"
   },
   "ex": [
    {
     "h": "饭后吃药。",
     "p": "Fànhòu chī yào.",
     "t": {
      "en": "Take the medicine after meals.",
      "ko": "식후에 약을 먹어요.",
      "es": "Tomar la medicina después de comer.",
      "ja": "食後に薬を飲みます。"
     }
    },
    {
     "h": "饭前喝一杯水。",
     "p": "Fànqián hē yì bēi shuǐ.",
     "t": {
      "en": "Drink a glass of water before meals.",
      "ko": "식전에 물 한 잔 마셔요.",
      "es": "Beber un vaso de agua antes de comer.",
      "ja": "食前に水を一杯飲みます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-163",
   "level": "travel",
   "formula": "[Fee] + 多少钱？",
   "pinyin": "[Fee] + duōshao qián?",
   "slot": {
    "en": "How much is + fee?",
    "ko": "~는 얼마예요?",
    "es": "¿Cuánto cuesta …?",
    "ja": "〜はいくらですか？"
   },
   "nuance": {
    "en": "Fee = 挂号费, 押金, 门票, 快递费.",
    "ko": "挂号费·押金·门票·快递费.",
    "es": "Tarifa = 挂号费, 押金, 门票, 快递费.",
    "ja": "料金＝挂号费・押金・门票・快递费。"
   },
   "ex": [
    {
     "h": "挂号费多少钱？",
     "p": "Guàhàofèi duōshao qián?",
     "t": {
      "en": "How much is the registration fee?",
      "ko": "접수비 얼마예요?",
      "es": "¿Cuánto cuesta la inscripción?",
      "ja": "受付料はいくらですか？"
     }
    },
    {
     "h": "门票多少钱？",
     "p": "Ménpiào duōshao qián?",
     "t": {
      "en": "How much is the ticket?",
      "ko": "입장료 얼마예요?",
      "es": "¿Cuánto cuesta la entrada?",
      "ja": "入場料はいくらですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-164",
   "level": "travel",
   "formula": "有没有会说 + [Language] + 的 + [Noun]？",
   "pinyin": "yǒu méiyǒu huì shuō + [Language] + de + [Noun]?",
   "slot": {
    "en": "Do you have a + noun + who speaks + language?",
    "ko": "~할 줄 아는 ~가 있나요?",
    "es": "¿Tiene un … que hable + idioma?",
    "ja": "〜語を話せる〜はいますか？"
   },
   "nuance": {
    "en": "At a hospital or service counter.",
    "ko": "병원·서비스 카운터에서.",
    "es": "En un hospital o mostrador.",
    "ja": "病院やサービス窓口で。"
   },
   "ex": [
    {
     "h": "有没有会说英语的医生？",
     "p": "Yǒu méiyǒu huì shuō Yīngyǔ de yīshēng?",
     "t": {
      "en": "Is there a doctor who speaks English?",
      "ko": "영어 하는 의사 있나요?",
      "es": "¿Hay un médico que hable inglés?",
      "ja": "英語が話せる医者はいますか？"
     }
    },
    {
     "h": "有没有会说英语的工作人员？",
     "p": "Yǒu méiyǒu huì shuō Yīngyǔ de gōngzuò rényuán?",
     "t": {
      "en": "Is there an English-speaking staff member?",
      "ko": "영어 하는 직원 있나요?",
      "es": "¿Hay personal que hable inglés?",
      "ja": "英語ができるスタッフはいますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-165",
   "level": "travel",
   "formula": "我想预约 + [Time]",
   "pinyin": "wǒ xiǎng yùyuē + [Time]",
   "slot": {
    "en": "I'd like to book for + time.",
    "ko": "~에 예약하고 싶어요.",
    "es": "Quiero reservar para + hora.",
    "ja": "〜に予約したいです。"
   },
   "nuance": {
    "en": "For a clinic, restaurant or haircut.",
    "ko": "병원·식당·미용실 예약.",
    "es": "Para clínica, restaurante o peluquería.",
    "ja": "病院・レストラン・美容院の予約。"
   },
   "ex": [
    {
     "h": "我想预约明天上午。",
     "p": "Wǒ xiǎng yùyuē míngtiān shàngwǔ.",
     "t": {
      "en": "I'd like to book for tomorrow morning.",
      "ko": "내일 오전으로 예약하고 싶어요.",
      "es": "Quiero reservar para mañana por la mañana.",
      "ja": "明日の午前で予約したいです。"
     }
    },
    {
     "h": "我想预约下午三点。",
     "p": "Wǒ xiǎng yùyuē xiàwǔ sān diǎn.",
     "t": {
      "en": "I'd like to book for 3 p.m.",
      "ko": "오후 3시로 예약하고 싶어요.",
      "es": "Quiero reservar para las tres de la tarde.",
      "ja": "午後3時で予約したいです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-166",
   "level": "travel",
   "formula": "[Time] + 能 + [Verb] + 吗？",
   "pinyin": "[Time] + néng + [Verb] + ma?",
   "slot": {
    "en": "Can we + verb + at + time?",
    "ko": "~시에 ~할 수 있나요?",
    "es": "¿Se puede + verbo + a las …?",
    "ja": "〜時に〜できますか？"
   },
   "nuance": {
    "en": "Ask about today or a specific time.",
    "ko": "오늘·특정 시간에 가능한지 물어요.",
    "es": "Pregunta por hoy o una hora concreta.",
    "ja": "今日や特定の時間に可能か聞く。"
   },
   "ex": [
    {
     "h": "今天能看吗？",
     "p": "Jīntiān néng kàn ma?",
     "t": {
      "en": "Can I be seen today?",
      "ko": "오늘 진료 볼 수 있어요?",
      "es": "¿Me pueden atender hoy?",
      "ja": "今日診てもらえますか？"
     }
    },
    {
     "h": "下午能办吗？",
     "p": "Xiàwǔ néng bàn ma?",
     "t": {
      "en": "Can it be done this afternoon?",
      "ko": "오후에 처리할 수 있어요?",
      "es": "¿Se puede hacer esta tarde?",
      "ja": "午後に手続きできますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-167",
   "level": "travel",
   "formula": "[Person] + 生病了",
   "pinyin": "[Person] + shēngbìng le",
   "slot": {
    "en": "… is sick.",
    "ko": "~가 아팠어요.",
    "es": "… se puso enfermo.",
    "ja": "〜が病気になりました。"
   },
   "nuance": {
    "en": "Use for a child, friend or yourself.",
    "ko": "아이·친구·자신에 대해.",
    "es": "Para un niño, amigo o tú mismo.",
    "ja": "子どもや友人、自分に。"
   },
   "ex": [
    {
     "h": "我孩子生病了。",
     "p": "Wǒ háizi shēngbìng le.",
     "t": {
      "en": "My child is sick.",
      "ko": "아이가 아파요.",
      "es": "Mi hijo está enfermo.",
      "ja": "子どもが病気です。"
     }
    },
    {
     "h": "他生病了。",
     "p": "Tā shēngbìng le.",
     "t": {
      "en": "He's sick.",
      "ko": "그는 아팠어요.",
      "es": "Él está enfermo.",
      "ja": "彼は病気です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-168",
   "level": "travel",
   "formula": "我要联系 + [Place]",
   "pinyin": "[Place] + wǒ yào liánxì",
   "slot": {
    "en": "I need to contact + place.",
    "ko": "~에 연락해야 해요.",
    "es": "Tengo que contactar con …",
    "ja": "〜に連絡したいです。"
   },
   "nuance": {
    "en": "Place = 大使馆, 航空公司, 酒店.",
    "ko": "大使馆·航空公司·酒店.",
    "es": "Lugar = 大使馆, 航空公司, 酒店.",
    "ja": "場所＝大使馆・航空公司・酒店。"
   },
   "ex": [
    {
     "h": "我要联系大使馆。",
     "p": "Wǒ yào liánxì dàshǐguǎn.",
     "t": {
      "en": "I need to contact my embassy.",
      "ko": "대사관에 연락해야 해요.",
      "es": "Tengo que contactar con la embajada.",
      "ja": "大使館に連絡したいです。"
     }
    },
    {
     "h": "我要联系航空公司。",
     "p": "Wǒ yào liánxì hángkōng gōngsī.",
     "t": {
      "en": "I need to contact the airline.",
      "ko": "항공사에 연락해야 해요.",
      "es": "Tengo que contactar con la aerolínea.",
      "ja": "航空会社に連絡したいです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-169",
   "level": "travel",
   "formula": "在哪儿可以 + [Verb]？",
   "pinyin": "zài nǎr kěyǐ + [Verb]?",
   "slot": {
    "en": "Where can I + verb?",
    "ko": "어디서 ~할 수 있나요?",
    "es": "¿Dónde puedo + verbo?",
    "ja": "どこで〜できますか？"
   },
   "nuance": {
    "en": "Loop people, charge phone, buy tickets.",
    "ko": "환전·충전·발권.",
    "es": "Cambiar dinero, cargar, comprar billetes.",
    "ja": "両替・充電・発券。"
   },
   "ex": [
    {
     "h": "在哪儿可以换钱？",
     "p": "Zài nǎr kěyǐ huàn qián?",
     "t": {
      "en": "Where can I change money?",
      "ko": "어디서 환전할 수 있어요?",
      "es": "¿Dónde puedo cambiar dinero?",
      "ja": "どこで両替できますか？"
     }
    },
    {
     "h": "在哪儿可以充电？",
     "p": "Zài nǎr kěyǐ chōngdiàn?",
     "t": {
      "en": "Where can I charge my phone?",
      "ko": "어디서 충전할 수 있어요?",
      "es": "¿Dónde puedo cargar el móvil?",
      "ja": "どこで充電できますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-170",
   "level": "travel",
   "formula": "[Noun] + 不 + [Adj]",
   "pinyin": "[Noun] + bù + [Adj]",
   "slot": {
    "en": "The + noun + isn't + adj.",
    "ko": "~가 ~하지 않다.",
    "es": "El/la + sustantivo + no está + adj.",
    "ja": "〜は〜くない。"
   },
   "nuance": {
    "en": "States a problem with a noun.",
    "ko": "명사의 문제를 말해요.",
    "es": "Señala un problema con el sustantivo.",
    "ja": "名詞の問題を伝える。"
   },
   "ex": [
    {
     "h": "水不热。",
     "p": "Shuǐ bù rè.",
     "t": {
      "en": "The water isn't hot.",
      "ko": "물이 안 뜨거워요.",
      "es": "El agua no está caliente.",
      "ja": "お湯が熱くありません。"
     }
    },
    {
     "h": "房间不干净。",
     "p": "Fángjiān bù gānjìng.",
     "t": {
      "en": "The room isn't clean.",
      "ko": "방이 깨끗하지 않아요.",
      "es": "La habitación no está limpia.",
      "ja": "部屋がきれいではありません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-171",
   "level": "travel",
   "formula": "再要 + [Number] + [Measure] + [Noun]",
   "pinyin": "zài yào + [Number] + [Measure] + [Noun]",
   "slot": {
    "en": "Could I get N more + noun?",
    "ko": "~ N개 더 주세요.",
    "es": "Quiero N más de …",
    "ja": "〜をもうNつください。"
   },
   "nuance": {
    "en": "还要 with a quantity asks for more.",
    "ko": "还要+수량으로 더 요청.",
    "es": "还要 + cantidad pide más.",
    "ja": "还要＋数量で追加を頼む。"
   },
   "ex": [
    {
     "h": "再要两瓶水。",
     "p": "Zài yào liǎng píng shuǐ.",
     "t": {
      "en": "Two more bottles of water, please.",
      "ko": "물 두 병 더 주세요.",
      "es": "Dos botellas de agua más.",
      "ja": "水をもう二本ください。"
     }
    },
    {
     "h": "再要一条毛巾。",
     "p": "Zài yào yì tiáo máojīn.",
     "t": {
      "en": "One more towel, please.",
      "ko": "수건 한 장 더 주세요.",
      "es": "Una toalla más, por favor.",
      "ja": "タオルをもう一枚ください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-172",
   "level": "travel",
   "formula": "能换一下 + [Noun] + 吗？",
   "pinyin": "néng huàn yíxià + [Noun] + ma?",
   "slot": {
    "en": "Could you change the + noun?",
    "ko": "~ 좀 바꿔 주실 수 있나요?",
    "es": "¿Puede cambiar el/la …?",
    "ja": "〜を取り替えてもらえますか？"
   },
   "nuance": {
    "en": "For towels, sheets or a room.",
    "ko": "수건·시트·방을 바꿀 때.",
    "es": "Para toallas, sábanas o habitación.",
    "ja": "タオルやシーツ、部屋の交換に。"
   },
   "ex": [
    {
     "h": "能换一下毛巾吗？",
     "p": "Néng huàn yíxià máojīn ma?",
     "t": {
      "en": "Could you change the towels?",
      "ko": "수건 좀 바꿔 주실 수 있어요?",
      "es": "¿Puede cambiar las toallas?",
      "ja": "タオルを替えてもらえますか？"
     }
    },
    {
     "h": "能换一下床单吗？",
     "p": "Néng huàn yíxià chuángdān ma?",
     "t": {
      "en": "Could you change the sheets?",
      "ko": "시트 좀 갈아 주실 수 있어요?",
      "es": "¿Puede cambiar las sábanas?",
      "ja": "シーツを替えてもらえますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-173",
   "level": "travel",
   "formula": "[Noun] + 有问题",
   "pinyin": "[Noun] + yǒu wèntí",
   "slot": {
    "en": "… has a problem.",
    "ko": "~에 문제가 있어요.",
    "es": "… tiene un problema.",
    "ja": "〜に問題があります。"
   },
   "nuance": {
    "en": "问题 = problem.",
    "ko": "问题 = 문제.",
    "es": "问题 = problema.",
    "ja": "问题＝問題。"
   },
   "ex": [
    {
     "h": "这个房间有问题。",
     "p": "Zhège fángjiān yǒu wèntí.",
     "t": {
      "en": "There's a problem with this room.",
      "ko": "이 방에 문제가 있어요.",
      "es": "Esta habitación tiene un problema.",
      "ja": "この部屋は問題があります。"
     }
    },
    {
     "h": "我的订单有问题。",
     "p": "Wǒ de dìngdān yǒu wèntí.",
     "t": {
      "en": "There's a problem with my order.",
      "ko": "제 주문에 문제가 있어요.",
      "es": "Mi pedido tiene un problema.",
      "ja": "私の注文に問題があります。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-174",
   "level": "travel",
   "formula": "能来看一下吗？",
   "pinyin": "néng lái kàn yíxià ma?",
   "slot": {
    "en": "Could you come take a look?",
    "ko": "와서 좀 봐 주실 수 있나요?",
    "es": "¿Puede venir a echar un vistazo?",
    "ja": "見に来てもらえますか？"
   },
   "nuance": {
    "en": "For a broken AC, tap or lock.",
    "ko": "에어컨·수도·잠금 고장.",
    "es": "Para el aire, el grifo o la cerradura.",
    "ja": "エアコンや蛇口、鍵の故障に。"
   },
   "ex": [
    {
     "h": "空调不凉，能来看一下吗？",
     "p": "Kōngtiáo bù liáng, néng lái kàn yíxià ma?",
     "t": {
      "en": "The AC isn't cooling — could you come look?",
      "ko": "에어컨이 안 시원한데 와서 좀 봐 주실 수 있어요?",
      "es": "El aire no enfría, ¿puede venir a mirar?",
      "ja": "エアコンが効きません、見に来てもらえますか？"
     }
    },
    {
     "h": "水龙头漏水，能来看一下吗？",
     "p": "Shuǐlóngtóu lòushuǐ, néng lái kàn yíxià ma?",
     "t": {
      "en": "The faucet is leaking — could you come look?",
      "ko": "수도꼭지에서 물이 새는데 좀 봐 주실 수 있어요?",
      "es": "El grifo gotea, ¿puede venir a mirar?",
      "ja": "蛇口から水漏れです、見に来てもらえますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-175",
   "level": "travel",
   "formula": "请修一下 + [Noun]",
   "pinyin": "qǐng xiū yíxià + [Noun]",
   "slot": {
    "en": "Please fix + noun.",
    "ko": "~ 좀 고쳐 주세요.",
    "es": "Arregle …, por favor.",
    "ja": "〜を直してください。"
   },
   "nuance": {
    "en": "修 = repair.",
    "ko": "修 = 수리하다.",
    "es": "修 = reparar.",
    "ja": "修＝修理する。"
   },
   "ex": [
    {
     "h": "请修一下空调。",
     "p": "Qǐng xiū yíxià kōngtiáo.",
     "t": {
      "en": "Please fix the air conditioner.",
      "ko": "에어컨 좀 고쳐 주세요.",
      "es": "Arregle el aire acondicionado, por favor.",
      "ja": "エアコンを直してください。"
     }
    },
    {
     "h": "请修一下门锁。",
     "p": "Qǐng xiū yíxià ménsuǒ.",
     "t": {
      "en": "Please fix the door lock.",
      "ko": "도어록 좀 고쳐 주세요.",
      "es": "Arregle la cerradura, por favor.",
      "ja": "ドアロックを直してください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-176",
   "level": "travel",
   "formula": "这是 + [Place] + 的 + [Noun]",
   "pinyin": "zhè shì + [Place] + de + [Noun]",
   "slot": {
    "en": "Is this the + noun + for + place?",
    "ko": "이게 ~ 가는 ~예요?",
    "es": "¿Es este el … para …?",
    "ja": "これは〜行きの〜ですか？"
   },
   "nuance": {
    "en": "Noun = 大巴, 车, 队.",
    "ko": "大巴·车·队.",
    "es": "Sustantivo = 大巴, 车, 队.",
    "ja": "名詞＝大巴・车・队。"
   },
   "ex": [
    {
     "h": "这是机场的大巴吗？",
     "p": "Zhè shì jīchǎng de dàbā ma?",
     "t": {
      "en": "Is this the airport bus?",
      "ko": "공항 버스인가요?",
      "es": "¿Es este el autobús del aeropuerto?",
      "ja": "空港行きのバスですか？"
     }
    },
    {
     "h": "这是去长城的队吗？",
     "p": "Zhè shì qù Chángchéng de duì ma?",
     "t": {
      "en": "Is this the line for the Great Wall?",
      "ko": "만리장성 가는 줄인가요?",
      "es": "¿Es esta la cola para la Gran Muralla?",
      "ja": "万里の長城行きの列ですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-177",
   "level": "travel",
   "formula": "我在 + [Place] + 等你",
   "pinyin": "wǒ zài + [Place] + děng nǐ",
   "slot": {
    "en": "I'll wait for you at + place.",
    "ko": "~에서 기다릴게요.",
    "es": "Te espero en …",
    "ja": "〜で待っています。"
   },
   "nuance": {
    "en": "Tell a driver or friend where you stand.",
    "ko": "기사·친구에게 서 있는 곳을 알려요.",
    "es": "Dile al conductor o amigo dónde estás.",
    "ja": "運転手や友達に居場所を伝える。"
   },
   "ex": [
    {
     "h": "我在南门等你。",
     "p": "Wǒ zài nánmén děng nǐ.",
     "t": {
      "en": "I'll wait for you at the south gate.",
      "ko": "남문에서 기다릴게요.",
      "es": "Te espero en la puerta sur.",
      "ja": "南門で待っています。"
     }
    },
    {
     "h": "我在酒店门口等你。",
     "p": "Wǒ zài jiǔdiàn ménkǒu děng nǐ.",
     "t": {
      "en": "I'll wait at the hotel entrance.",
      "ko": "호텔 입구에서 기다릴게요.",
      "es": "Te espero en la entrada del hotel.",
      "ja": "ホテルの入り口で待っています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-178",
   "level": "travel",
   "formula": "到 + [Place] + 要 + [Number] + 分钟",
   "pinyin": "dào + [Place] + yào + [Number] + fēnzhōng",
   "slot": {
    "en": "It takes N minutes to get to + place.",
    "ko": "~까지 N분 걸려요.",
    "es": "Se tarda N minutos hasta …",
    "ja": "〜までN分かかります。"
   },
   "nuance": {
    "en": "Minutes = time; swap for 小时 if long.",
    "ko": "分钟 대신 小时도 가능.",
    "es": "Cambia 分钟 por 小时 si es más.",
    "ja": "長ければ小时に替える。"
   },
   "ex": [
    {
     "h": "到机场要四十分钟。",
     "p": "Dào jīchǎng yào sìshí fēnzhōng.",
     "t": {
      "en": "It takes forty minutes to the airport.",
      "ko": "공항까지 40분 걸려요.",
      "es": "Se tardan cuarenta minutos al aeropuerto.",
      "ja": "空港まで40分かかります。"
     }
    },
    {
     "h": "到医院要十分钟。",
     "p": "Dào yīyuàn yào shí fēnzhōng.",
     "t": {
      "en": "It takes ten minutes to the hospital.",
      "ko": "병원까지 10분 걸려요.",
      "es": "Se tardan diez minutos al hospital.",
      "ja": "病院まで10分かかります。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-179",
   "level": "travel",
   "formula": "还要 + [Verb] + 多久？",
   "pinyin": "hái yào + [Verb] + duōjiǔ?",
   "slot": {
    "en": "How much longer until + verb?",
    "ko": "앞으로 얼마나 더 ~해야 해요?",
    "es": "¿Cuánto falta para + verbo?",
    "ja": "あとどれくらいで〜できますか？"
   },
   "nuance": {
    "en": "Waiting or traveling.",
    "ko": "기다릴 때·이동할 때.",
    "es": "Esperando o viajando.",
    "ja": "待ち時間や移動中に。"
   },
   "ex": [
    {
     "h": "还要等多久？",
     "p": "Hái yào děng duōjiǔ?",
     "t": {
      "en": "How much longer do we wait?",
      "ko": "얼마나 더 기다려야 해요?",
      "es": "¿Cuánto hay que esperar todavía?",
      "ja": "あとどれくらい待ちますか？"
     }
    },
    {
     "h": "还要开多久？",
     "p": "Hái yào kāi duōjiǔ?",
     "t": {
      "en": "How much longer is the drive?",
      "ko": "얼마나 더 가야 해요?",
      "es": "¿Cuánto queda de trayecto?",
      "ja": "あとどれくらい運転しますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-180",
   "level": "travel",
   "formula": "[Verb] + 好了吗？",
   "pinyin": "[Verb] + hǎo le ma?",
   "slot": {
    "en": "Is … ready / done?",
    "ko": "~ 다 됐나요?",
    "es": "¿Ya está + participio?",
    "ja": "〜はできましたか？"
   },
   "nuance": {
    "en": "好了吗 = is it finished?",
    "ko": "好了吗 = 다 됐어요?.",
    "es": "好了吗 = ¿ya está?",
    "ja": "好了吗＝できた？"
   },
   "ex": [
    {
     "h": "饭好了吗？",
     "p": "Fàn hǎo le ma?",
     "t": {
      "en": "Is the food ready?",
      "ko": "밥 다 됐어요?",
      "es": "¿Ya está la comida?",
      "ja": "ご飯はできましたか？"
     }
    },
    {
     "h": "票买好了吗？",
     "p": "Piào mǎi hǎo le ma?",
     "t": {
      "en": "Did you get the tickets?",
      "ko": "표 샀어요?",
      "es": "¿Ya compraste los billetes?",
      "ja": "チケットは買えましたか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-181",
   "level": "travel",
   "formula": "[Noun] + 要 + [Adj] + 的",
   "pinyin": "[Noun] + yào + [Adj] + de",
   "slot": {
    "en": "I want the + noun + to be + adj.",
    "ko": "~는 ~한 걸로요.",
    "es": "El/la … lo quiero + adj.",
    "ja": "〜は〜のをください。"
   },
   "nuance": {
    "en": "Coffee hot, tea less sweet.",
    "ko": "커피는 뜨거운 것, 차는 덜 단 것.",
    "es": "Café caliente, té menos dulce.",
    "ja": "コーヒーは熱いの、茶は甘さ控えめを。"
   },
   "ex": [
    {
     "h": "咖啡要热的。",
     "p": "Kāfēi yào rè de.",
     "t": {
      "en": "I want the coffee hot.",
      "ko": "커피는 따뜻한 걸로요.",
      "es": "El café, caliente.",
      "ja": "コーヒーはホットで。"
     }
    },
    {
     "h": "奶茶要少糖的。",
     "p": "Nǎichá yào shǎotáng de.",
     "t": {
      "en": "I want the milk tea less sweet.",
      "ko": "밀크티는 덜 단 걸로요.",
      "es": "El té con leche, menos dulce.",
      "ja": "ミルクティーは甘さ控えめで。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-182",
   "level": "travel",
   "formula": "[Number] + 个人 + 的位子",
   "pinyin": "[Number] + ge rén + de wèizi",
   "slot": {
    "en": "A table / seats for N people.",
    "ko": "N인 자리",
    "es": "Mesa para N personas.",
    "ja": "N人の席"
   },
   "nuance": {
    "en": "位子 = seat; 桌子 = table.",
    "ko": "位子=좌석, 桌子=테이블.",
    "es": "位子 = asiento; 桌子 = mesa.",
    "ja": "位子＝席、桌子＝テーブル。"
   },
   "ex": [
    {
     "h": "四个人的位子。",
     "p": "Sì ge rén de wèizi.",
     "t": {
      "en": "A table for four.",
      "ko": "네 명 자리요.",
      "es": "Mesa para cuatro.",
      "ja": "4人の席です。"
     }
    },
    {
     "h": "两个人的位子有吗？",
     "p": "Liǎng ge rén de wèizi yǒu ma?",
     "t": {
      "en": "Do you have seats for two?",
      "ko": "두 명 자리 있어요?",
      "es": "¿Tienen mesa para dos?",
      "ja": "2人席はありますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-183",
   "level": "travel",
   "formula": "可以拼桌吗？",
   "pinyin": "kěyǐ pīnzhuō ma?",
   "slot": {
    "en": "Can we share a table?",
    "ko": "합석해도 되나요?",
    "es": "¿Podemos compartir mesa?",
    "ja": "相席でもいいですか？"
   },
   "nuance": {
    "en": "拼桌 = share a table at a busy restaurant.",
    "ko": "붐비는 식당에서 합석 여부.",
    "es": "Compartir mesa en un restaurante lleno.",
    "ja": "混むレストランで相席の確認。"
   },
   "ex": [
    {
     "h": "可以拼桌吗？",
     "p": "Kěyǐ pīnzhuō ma?",
     "t": {
      "en": "Can we share this table?",
      "ko": "합석해도 돼요?",
      "es": "¿Se puede compartir mesa?",
      "ja": "相席してもいいですか？"
     }
    },
    {
     "h": "不介意拼桌的话，请这边。",
     "p": "Bú jièyì pīnzhuō de huà, qǐng zhèbiān.",
     "t": {
      "en": "If sharing is fine, this way.",
      "ko": "합석 괜찮으시면 이쪽으로요.",
      "es": "Si no le importa compartir, por aquí.",
      "ja": "相席でよければこちらへ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-184",
   "level": "travel",
   "formula": "我的 + [Noun] + 还没到",
   "pinyin": "[Noun] + wǒ de … hái méi dào",
   "slot": {
    "en": "My + noun + hasn't arrived yet.",
    "ko": "제 ~는 아직 안 왔어요.",
    "es": "Mi … aún no ha llegado.",
    "ja": "私の〜はまだ届きません。"
   },
   "nuance": {
    "en": "For luggage, food or a parcel.",
    "ko": "짐·음식·택배가 아직 안 왔을 때.",
    "es": "Para equipaje, comida o paquete.",
    "ja": "荷物・料理・荷物がまだ来ない時。"
   },
   "ex": [
    {
     "h": "我的行李还没到。",
     "p": "Wǒ de xíngli hái méi dào.",
     "t": {
      "en": "My luggage hasn't arrived yet.",
      "ko": "제 짐이 아직 안 왔어요.",
      "es": "Mi equipaje aún no ha llegado.",
      "ja": "私の荷物はまだ来ていません。"
     }
    },
    {
     "h": "我的外卖还没到。",
     "p": "Wǒ de wàimài hái méi dào.",
     "t": {
      "en": "My delivery hasn't arrived yet.",
      "ko": "제 배달 음식이 아직 안 왔어요.",
      "es": "Mi pedido aún no ha llegado.",
      "ja": "出前はまだ届きません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-185",
   "level": "travel",
   "formula": "[Noun] + 在哪儿取？",
   "pinyin": "[Noun] + zài nǎr qǔ?",
   "slot": {
    "en": "Where do I pick up + noun?",
    "ko": "~ 어디서 찾아요?",
    "es": "¿Dónde recojo …?",
    "ja": "〜はどこで受け取りますか？"
   },
   "nuance": {
    "en": "取 = pick up: 票, 行李, 快递.",
    "ko": "取 = 찾다: 票, 行李, 快递.",
    "es": "取 = recoger: 票, 行李, 快递.",
    "ja": "取＝受け取る：票・行李・快递。"
   },
   "ex": [
    {
     "h": "行李在哪儿取？",
     "p": "Xíngli zài nǎr qǔ?",
     "t": {
      "en": "Where do I pick up my luggage?",
      "ko": "짐은 어디서 찾아요?",
      "es": "¿Dónde recojo el equipaje?",
      "ja": "荷物はどこで受け取りますか？"
     }
    },
    {
     "h": "票在哪儿取？",
     "p": "Piào zài nǎr qǔ?",
     "t": {
      "en": "Where do I collect the tickets?",
      "ko": "표는 어디서 받아요?",
      "es": "¿Dónde recojo los billetes?",
      "ja": "チケットはどこで受け取りますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-186",
   "level": "travel",
   "formula": "需要 + [Verb] + 多久？",
   "pinyin": "xūyào + [Verb] + duōjiǔ?",
   "slot": {
    "en": "How long does it take to + verb?",
    "ko": "~하는 데 얼마나 걸려요?",
    "es": "¿Cuánto se tarda en + verbo?",
    "ja": "〜するのにどれくらいかかりますか？"
   },
   "nuance": {
    "en": "Ask about a process's duration.",
    "ko": "절차 시간을 물어요.",
    "es": "Pregunta cuánto dura un trámite.",
    "ja": "手続きの所要時間を聞く。"
   },
   "ex": [
    {
     "h": "需要等多久？",
     "p": "Xūyào děng duōjiǔ?",
     "t": {
      "en": "How long is the wait?",
      "ko": "얼마나 기다려야 해요?",
      "es": "¿Cuánto hay que esperar?",
      "ja": "どれくらい待ちますか？"
     }
    },
    {
     "h": "需要办理多久？",
     "p": "Xūyào bànlǐ duōjiǔ?",
     "t": {
      "en": "How long does the paperwork take?",
      "ko": "수속에 얼마나 걸려요?",
      "es": "¿Cuánto tarda el trámite?",
      "ja": "手続きにどれくらいかかりますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-187",
   "level": "travel",
   "formula": "可以寄存在 + [Place] + 吗？",
   "pinyin": "kěyǐ jìcún zài + [Place] + ma?",
   "slot": {
    "en": "Can I store it at + place?",
    "ko": "~에 맡길 수 있나요?",
    "es": "¿Se puede guardar en …?",
    "ja": "〜に預けられますか？"
   },
   "nuance": {
    "en": "寄存 = leave in storage.",
    "ko": "寄存 = 보관 맡기다.",
    "es": "寄存 = dejar en consigna.",
    "ja": "寄存＝預ける。"
   },
   "ex": [
    {
     "h": "可以寄存在前台吗？",
     "p": "Kěyǐ jìcún zài qiántái ma?",
     "t": {
      "en": "Can I leave it at the front desk?",
      "ko": "프런트에 맡길 수 있어요?",
      "es": "¿Puedo dejarlo en recepción?",
      "ja": "フロントに預けられますか？"
     }
    },
    {
     "h": "可以寄存在酒店吗？",
     "p": "Kěyǐ jìcún zài jiǔdiàn ma?",
     "t": {
      "en": "Can I leave it at the hotel?",
      "ko": "호텔에 맡길 수 있어요?",
      "es": "¿Puedo dejarlo en el hotel?",
      "ja": "ホテルに預けられますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-188",
   "level": "travel",
   "formula": "下一班 + [Noun] + 是几点？",
   "pinyin": "xià yì bān + [Noun] + shì jǐ diǎn?",
   "slot": {
    "en": "When is the next + noun?",
    "ko": "다음 ~는 몇 시예요?",
    "es": "¿A qué hora es el siguiente …?",
    "ja": "次の〜は何時ですか？"
   },
   "nuance": {
    "en": "班 = scheduled service: 车, 地铁, 船.",
    "ko": "班 = 정기편: 车, 地铁, 船.",
    "es": "班 = servicio: 车, 地铁, 船.",
    "ja": "班＝便：车・地铁・船。"
   },
   "ex": [
    {
     "h": "下一班车是几点？",
     "p": "Xià yì bān chē shì jǐ diǎn?",
     "t": {
      "en": "When is the next bus / train?",
      "ko": "다음 차는 몇 시예요?",
      "es": "¿A qué hora pasa el siguiente?",
      "ja": "次の車両は何時ですか？"
     }
    },
    {
     "h": "下一班地铁是几点？",
     "p": "Xià yì bān dìtiě shì jǐ diǎn?",
     "t": {
      "en": "When is the next subway?",
      "ko": "다음 지하철은 몇 시예요?",
      "es": "¿A qué hora es el siguiente metro?",
      "ja": "次の地下鉄は何時ですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-189",
   "level": "travel",
   "formula": "末班 + [Noun] + 是几点？",
   "pinyin": "mòbān + [Noun] + shì jǐ diǎn?",
   "slot": {
    "en": "When is the last + noun?",
    "ko": "막차 ~는 몇 시예요?",
    "es": "¿A qué hora es el último …?",
    "ja": "最終の〜は何時ですか？"
   },
   "nuance": {
    "en": "末班 = last service of the day.",
    "ko": "末班 = 그날 마지막 편.",
    "es": "末班 = último servicio del día.",
    "ja": "末班＝その日の最終便。"
   },
   "ex": [
    {
     "h": "末班车是几点？",
     "p": "Mòbān chē shì jǐ diǎn?",
     "t": {
      "en": "When is the last bus / train?",
      "ko": "막차는 몇 시예요?",
      "es": "¿A qué hora es el último autobús?",
      "ja": "終電は何時ですか？"
     }
    },
    {
     "h": "末班地铁是几点？",
     "p": "Mòbān dìtiě shì jǐ diǎn?",
     "t": {
      "en": "When is the last subway?",
      "ko": "막차 지하철은 몇 시예요?",
      "es": "¿A qué hora es el último metro?",
      "ja": "終電の地下鉄は何時ですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-190",
   "level": "travel",
   "formula": "最早一班 + [Noun] + 是几点？",
   "pinyin": "zuìzǎo yì bān + [Noun] + shì jǐ diǎn?",
   "slot": {
    "en": "When is the earliest + noun?",
    "ko": "첫차 ~는 몇 시예요?",
    "es": "¿A qué hora es el primero …?",
    "ja": "始発の〜は何時ですか？"
   },
   "nuance": {
    "en": "For early flights or trains.",
    "ko": "아침 첫 편을 물을 때.",
    "es": "Para el primer vuelo o tren.",
    "ja": "早朝の便や電車を聞く。"
   },
   "ex": [
    {
     "h": "最早一班高铁是几点？",
     "p": "Zuìzǎo yì bān gāotiě shì jǐ diǎn?",
     "t": {
      "en": "When is the earliest high-speed train?",
      "ko": "첫 고속철은 몇 시예요?",
      "es": "¿A qué hora es el primer AVE?",
      "ja": "始発の高速鉄道は何時ですか？"
     }
    },
    {
     "h": "最早一班飞机是几点？",
     "p": "Zuìzǎo yì bān fēijī shì jǐ diǎn?",
     "t": {
      "en": "When is the earliest flight?",
      "ko": "첫 비행기는 몇 시예요?",
      "es": "¿A qué hora es el primer vuelo?",
      "ja": "始発の飛行機は何時ですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-191",
   "level": "travel",
   "formula": "可以用 + [Payment] + 付吗？",
   "pinyin": "kěyǐ yòng + [Payment] + fù ma?",
   "slot": {
    "en": "Can I pay with + payment?",
    "ko": "~로 낼 수 있나요?",
    "es": "¿Puedo pagar con …?",
    "ja": "〜で払えますか？"
   },
   "nuance": {
    "en": "Payment = 微信, 支付宝, 现金.",
    "ko": "微信·支付宝·现金.",
    "es": "Pago = 微信, 支付宝, 现金.",
    "ja": "支払い＝微信・支付宝・现金。"
   },
   "ex": [
    {
     "h": "可以用微信付吗？",
     "p": "Kěyǐ yòng Wēixìn fù ma?",
     "t": {
      "en": "Can I pay with WeChat?",
      "ko": "위챗으로 낼 수 있어요?",
      "es": "¿Puedo pagar con WeChat?",
      "ja": "WeChatで払えますか？"
     }
    },
    {
     "h": "可以用现金付吗？",
     "p": "Kěyǐ yòng xiànjīn fù ma?",
     "t": {
      "en": "Can I pay in cash?",
      "ko": "현금으로 낼 수 있어요?",
      "es": "¿Puedo pagar en efectivo?",
      "ja": "現金で払えますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-192",
   "level": "travel",
   "formula": "[Noun] + 收 + [Payment] + 吗？",
   "pinyin": "[Noun] + shōu + [Payment] + ma?",
   "slot": {
    "en": "Do you accept + payment?",
    "ko": "~ 받나요?",
    "es": "¿Aceptan …?",
    "ja": "〜は使えますか？"
   },
   "nuance": {
    "en": "收 = accept (payment).",
    "ko": "收 = 받다 (결제).",
    "es": "收 = aceptar (pago).",
    "ja": "收＝支払いを受け付ける。"
   },
   "ex": [
    {
     "h": "这里收微信吗？",
     "p": "Zhèlǐ shōu Wēixìn ma?",
     "t": {
      "en": "Do you accept WeChat here?",
      "ko": "여기 위챗 받나요?",
      "es": "¿Aceptan WeChat aquí?",
      "ja": "ここはWeChat使えますか？"
     }
    },
    {
     "h": "这家店收信用卡吗？",
     "p": "Zhè jiā diàn shōu xìnyòngkǎ ma?",
     "t": {
      "en": "Does this shop accept credit cards?",
      "ko": "이 가게 신용카드 받아요?",
      "es": "¿Esta tienda acepta tarjeta?",
      "ja": "この店はカード使えますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-193",
   "level": "travel",
   "formula": "用现金可以吗？",
   "pinyin": "yòng xiànjīn kěyǐ ma?",
   "slot": {
    "en": "Is cash okay?",
    "ko": "현금으로 돼요?",
    "es": "¿Está bien en efectivo?",
    "ja": "現金でもいいですか？"
   },
   "nuance": {
    "en": "When a QR code payment wasn't possible.",
    "ko": "QR 결제가 안 될 때.",
    "es": "Cuando el pago por QR falla.",
    "ja": "QR決済がだめな時に。"
   },
   "ex": [
    {
     "h": "用现金可以吗？",
     "p": "Yòng xiànjīn kěyǐ ma?",
     "t": {
      "en": "Is cash okay?",
      "ko": "현금으로 내도 돼요?",
      "es": "¿Puedo pagar en efectivo?",
      "ja": "現金でもいいですか？"
     }
    },
    {
     "h": "不好意思，只能扫码。",
     "p": "Bù hǎoyìsi, zhǐ néng sǎomǎ.",
     "t": {
      "en": "Sorry, QR code only.",
      "ko": "죄송하지만 QR만 돼요.",
      "es": "Lo siento, solo código QR.",
      "ja": "すみません、QRのみです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-194",
   "level": "travel",
   "formula": "小费要给吗？",
   "pinyin": "xiǎofèi yào gěi ma?",
   "slot": {
    "en": "Should I tip?",
    "ko": "팁 줘야 해요?",
    "es": "¿Hay que dejar propina?",
    "ja": "チップは必要ですか？"
   },
   "nuance": {
    "en": "Mainland China rarely tips; hotels and guides may.",
    "ko": "중국 본토는 보통 팁 없음; 호텔·가이드는 예외.",
    "es": "En China continental casi no se da propina; hoteles y guías sí.",
    "ja": "中国本土ではほぼ不要、ホテルやガイドは別。"
   },
   "ex": [
    {
     "h": "小费要给吗？",
     "p": "Xiǎofèi yào gěi ma?",
     "t": {
      "en": "Do I need to tip?",
      "ko": "팁 줘야 돼요?",
      "es": "¿Hay que dejar propina?",
      "ja": "チップは必要ですか？"
     }
    },
    {
     "h": "不用，已经包含在账单里了。",
     "p": "Bú yòng, yǐjīng bāohán zài zhàngdān lǐ le.",
     "t": {
      "en": "No need — it's already in the bill.",
      "ko": "아니요, 계산서에 포함돼 있어요.",
      "es": "No hace falta, ya está incluido.",
      "ja": "不要です、会計に含まれています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-195",
   "level": "travel",
   "formula": "包括 + [Noun] + 吗？",
   "pinyin": "bāokuò + [Noun] + ma?",
   "slot": {
    "en": "Does it include + noun?",
    "ko": "~ 포함인가요?",
    "es": "¿Incluye …?",
    "ja": "〜は含まれますか？"
   },
   "nuance": {
    "en": "Noun = 早餐, 服务费, 税费.",
    "ko": "早餐·服务费·税费.",
    "es": "Sustantivo = 早餐, 服务费, 税费.",
    "ja": "名詞＝早餐・服务费・税费。"
   },
   "ex": [
    {
     "h": "包括早餐吗？",
     "p": "Bāokuò zǎocān ma?",
     "t": {
      "en": "Does it include breakfast?",
      "ko": "아침 식사 포함이에요?",
      "es": "¿Incluye desayuno?",
      "ja": "朝食込みですか？"
     }
    },
    {
     "h": "包括服务费吗？",
     "p": "Bāokuò fúwùfèi ma?",
     "t": {
      "en": "Does it include the service charge?",
      "ko": "서비스비 포함이에요?",
      "es": "¿Incluye el servicio?",
      "ja": "サービス料込みですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-196",
   "level": "travel",
   "formula": "房间 + 带 + [Noun] + 吗？",
   "pinyin": "fángjiān + dài + [Noun] + ma?",
   "slot": {
    "en": "Does the room come with + noun?",
    "ko": "객실에 ~ 있나요?",
    "es": "¿La habitación incluye …?",
    "ja": "部屋に〜は付いていますか？"
   },
   "nuance": {
    "en": "带 = come with: 阳台, 浴缸, 窗.",
    "ko": "带 = 포함되다: 阳台, 浴缸, 窗.",
    "es": "带 = incluir: 阳台, 浴缸, 窗.",
    "ja": "带＝付いている：阳台・浴缸・窗。"
   },
   "ex": [
    {
     "h": "房间带阳台吗？",
     "p": "Fángjiān dài yángtái ma?",
     "t": {
      "en": "Does the room have a balcony?",
      "ko": "방에 발코니 있나요?",
      "es": "¿La habitación tiene balcón?",
      "ja": "部屋にバルコニーはありますか？"
     }
    },
    {
     "h": "房间带早餐吗？",
     "p": "Fángjiān dài zǎocān ma?",
     "t": {
      "en": "Does the room come with breakfast?",
      "ko": "객실에 조식 포함인가요?",
      "es": "¿La habitación incluye desayuno?",
      "ja": "部屋に朝食は付いていますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-197",
   "level": "travel",
   "formula": "哪家 + [Adj]？",
   "pinyin": "nǎ jiā + [Adj]?",
   "slot": {
    "en": "Which one (shop) is + adj?",
    "ko": "어느 집이 ~해요?",
    "es": "¿Cuál (tienda) es más …?",
    "ja": "どの店が〜ですか？"
   },
   "nuance": {
    "en": "哪家 asks \"which shop\".",
    "ko": "哪家 = 어느 가게.",
    "es": "哪家 = qué tienda.",
    "ja": "哪家＝どの店。"
   },
   "ex": [
    {
     "h": "哪家好吃？",
     "p": "Nǎ jiā hǎochī?",
     "t": {
      "en": "Which one is good (to eat)?",
      "ko": "어디가 맛있어요?",
      "es": "¿Cuál está más rico?",
      "ja": "どの店がおいしいですか？"
     }
    },
    {
     "h": "哪家便宜？",
     "p": "Nǎ jiā piányi?",
     "t": {
      "en": "Which one is cheaper?",
      "ko": "어디가 싸요?",
      "es": "¿Cuál es más barato?",
      "ja": "どの店が安いですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-198",
   "level": "travel",
   "formula": "[Food] + 好吃吗？",
   "pinyin": "[Food] + hǎochī ma?",
   "slot": {
    "en": "Is + food + tasty?",
    "ko": "~ 맛있어요?",
    "es": "¿Está rico …?",
    "ja": "〜はおいしいですか？"
   },
   "nuance": {
    "en": "Ask before ordering something new.",
    "ko": "새것을 주문하기 전에.",
    "es": "Antes de pedir algo nuevo.",
    "ja": "初めての物を頼む前に。"
   },
   "ex": [
    {
     "h": "这个好吃吗？",
     "p": "Zhège hǎochī ma?",
     "t": {
      "en": "Is this tasty?",
      "ko": "이거 맛있어요?",
      "es": "¿Esto está rico?",
      "ja": "これはおいしいですか？"
     }
    },
    {
     "h": "小笼包好吃吗？",
     "p": "Xiǎolóngbāo hǎochī ma?",
     "t": {
      "en": "Are the soup dumplings good?",
      "ko": "샤오롱바오 맛있어요?",
      "es": "¿Están ricos los xiaolongbao?",
      "ja": "小籠包はおいしいですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-199",
   "level": "travel",
   "formula": "要提前 + [Verb] + 吗？",
   "pinyin": "yào tíqián + [Verb] + ma?",
   "slot": {
    "en": "Do I need to + verb + in advance?",
    "ko": "미리 ~해야 하나요?",
    "es": "¿Hay que + verbo + con antelación?",
    "ja": "事前に〜が必要ですか？"
   },
   "nuance": {
    "en": "提前 = in advance: 预约, 买票, 订座.",
    "ko": "预约·买票·订座.",
    "es": "Reservar, comprar, apartar.",
    "ja": "予約・購入・席の予約。"
   },
   "ex": [
    {
     "h": "要提前预约吗？",
     "p": "Yào tíqián yùyuē ma?",
     "t": {
      "en": "Do I need to book in advance?",
      "ko": "미리 예약해야 해요?",
      "es": "¿Hay que reservar con antelación?",
      "ja": "事前に予約が必要ですか？"
     }
    },
    {
     "h": "要提前买票吗？",
     "p": "Yào tíqián mǎi piào ma?",
     "t": {
      "en": "Do I need to buy tickets in advance?",
      "ko": "미리 표를 사야 해요?",
      "es": "¿Hay que comprar los billetes antes?",
      "ja": "事前にチケットを買う必要がありますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-200",
   "level": "travel",
   "formula": "给我 + [Noun] + 就行",
   "pinyin": "gěi wǒ + [Noun] + jiù xíng",
   "slot": {
    "en": "Just give me + noun.",
    "ko": "~만 주시면 돼요.",
    "es": "Solo deme …",
    "ja": "〜だけもらえれば大丈夫です。"
   },
   "nuance": {
    "en": "就行 = that's all I need.",
    "ko": "就行 = 그거면 돼요.",
    "es": "就行 = con eso basta.",
    "ja": "就行＝それで十分。"
   },
   "ex": [
    {
     "h": "给我一双筷子就行。",
     "p": "Gěi wǒ yì shuāng kuàizi jiù xíng.",
     "t": {
      "en": "Just chopsticks for me, thanks.",
      "ko": "젓가락만 주시면 돼요.",
      "es": "Solo los palillos, gracias.",
      "ja": "お箸だけもらえれば大丈夫です。"
     }
    },
    {
     "h": "给我一个袋子就行。",
     "p": "Gěi wǒ yí ge dàizi jiù xíng.",
     "t": {
      "en": "Just a bag is fine.",
      "ko": "봉지 하나만 주시면 돼요.",
      "es": "Con una bolsa basta.",
      "ja": "袋を一枚もらえれば大丈夫です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-101",
   "level": "daily",
   "formula": "请多关照",
   "pinyin": "qǐng duō guānzhào",
   "slot": {
    "en": "Please look after me / Happy to work with you.",
    "ko": "잘 부탁드립니다.",
    "es": "Encantado; cuento con usted.",
    "ja": "よろしくお願いします。"
   },
   "nuance": {
    "en": "Said when meeting a client, teacher or new colleague.",
    "ko": "고객·선생님·새 동료를 처음 만날 때.",
    "es": "Al conocer a un cliente, profesor o colega.",
    "ja": "顧客・先生・新しい同僚に初めて会う時。"
   },
   "ex": [
    {
     "h": "初次见面，请多关照。",
     "p": "Chūcì jiànmiàn, qǐng duō guānzhào.",
     "t": {
      "en": "Nice to meet you — please look after me.",
      "ko": "처음 뵙겠습니다, 잘 부탁드립니다.",
      "es": "Encantado de conocerle, cuento con usted.",
      "ja": "はじめまして、よろしくお願いします。"
     }
    },
    {
     "h": "以后也请多关照。",
     "p": "Yǐhòu yě qǐng duō guānzhào.",
     "t": {
      "en": "I hope we can keep working together.",
      "ko": "앞으로도 잘 부탁드립니다.",
      "es": "Espero que sigamos trabajando juntos.",
      "ja": "これからもよろしくお願いします。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-102",
   "level": "daily",
   "formula": "麻烦您了",
   "pinyin": "máfan nín le",
   "slot": {
    "en": "Sorry for troubling you / Thanks for your help.",
    "ko": "수고 끼쳐 드려 죄송해요·감사합니다.",
    "es": "Perdone la molestia.",
    "ja": "お手数おかけしました。"
   },
   "nuance": {
    "en": "A warm thanks after someone helps you.",
    "ko": "도움 받은 뒤 따뜻하게 감사.",
    "es": "Agradecimiento tras recibir ayuda.",
    "ja": "助けてもらった後のお礼。"
   },
   "ex": [
    {
     "h": "这件事麻烦您了。",
     "p": "Zhè jiàn shì máfan nín le.",
     "t": {
      "en": "Sorry to trouble you with this.",
      "ko": "이 일 번거롭게 해서 죄송해요.",
      "es": "Perdone la molestia con este asunto.",
      "ja": "この件、お手数おかけします。"
     }
    },
    {
     "h": "麻烦您了，谢谢！",
     "p": "Máfan nín le, xièxie!",
     "t": {
      "en": "Thanks so much for your help!",
      "ko": "수고 많으셨어요, 감사합니다!",
      "es": "¡Gracias por la molestia!",
      "ja": "お手数かけました、ありがとう！"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-103",
   "level": "daily",
   "formula": "不好意思，打扰一下",
   "pinyin": "bù hǎoyìsi, dǎrǎo yíxià",
   "slot": {
    "en": "Excuse me, may I interrupt?",
    "ko": "실례합니다, 잠깐 실례할게요.",
    "es": "Perdón, ¿me permite?",
    "ja": "すみません、ちょっとお邪魔します。"
   },
   "nuance": {
    "en": "Polite opener before asking a favour.",
    "ko": "부탁 전에 쓰는 공손한 도입.",
    "es": "Apertura cortés antes de pedir un favor.",
    "ja": "お願いの前の丁寧な切り出し。"
   },
   "ex": [
    {
     "h": "不好意思，打扰一下，请问几点下班？",
     "p": "Bù hǎoyìsi, dǎrǎo yíxià, qǐngwèn jǐ diǎn xiàbān?",
     "t": {
      "en": "Excuse me, what time do you close?",
      "ko": "실례합니다, 몇 시에 문 닫아요?",
      "es": "Perdón, ¿a qué hora cierran?",
      "ja": "すみません、何時に閉まりますか？"
     }
    },
    {
     "h": "不好意思，打扰一下，能帮个忙吗？",
     "p": "Bù hǎoyìsi, dǎrǎo yíxià, néng bāng ge máng ma?",
     "t": {
      "en": "Excuse me, could you help me a moment?",
      "ko": "실례합니다, 좀 도와주실 수 있나요?",
      "es": "Perdón, ¿me puede ayudar un momento?",
      "ja": "すみません、少しお願いできますか？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-104",
   "level": "daily",
   "formula": "有机会的话 + [Sentence]",
   "pinyin": "yǒu jīhuì de huà + [Sentence]",
   "slot": {
    "en": "If there's a chance, …",
    "ko": "기회가 되면 ~",
    "es": "Si hay ocasión, …",
    "ja": "機会があれば〜"
   },
   "nuance": {
    "en": "Softens an invitation or suggestion.",
    "ko": "권유·제안을 부드럽게.",
    "es": "Suaviza una invitación o sugerencia.",
    "ja": "誘いや提案をやわらげる。"
   },
   "ex": [
    {
     "h": "有机会的话一起吃饭。",
     "p": "Yǒu jīhuì de huà yìqǐ chīfàn.",
     "t": {
      "en": "Let's have a meal together if there's a chance.",
      "ko": "기회 되면 같이 밥 먹어요.",
      "es": "Comamos juntos si hay ocasión.",
      "ja": "機会があれば一緒に食事しましょう。"
     }
    },
    {
     "h": "有机会的话来我们家玩。",
     "p": "Yǒu jīhuì de huà lái wǒmen jiā wán.",
     "t": {
      "en": "Come visit us if you get a chance.",
      "ko": "기회 되면 우리 집에 놀러 와요.",
      "es": "Ven a casa si tienes ocasión.",
      "ja": "機会があれば家に遊びに来てください。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-105",
   "level": "daily",
   "formula": "如果需要 + [Noun]，请告诉我",
   "pinyin": "rúguǒ xūyào + [Noun], qǐng gàosu wǒ",
   "slot": {
    "en": "If you need + noun, please tell me.",
    "ko": "~ 필요하시면 말씀해 주세요.",
    "es": "Si necesita …, dígamelo.",
    "ja": "〜が必要なら教えてください。"
   },
   "nuance": {
    "en": "A helpful offer in service or business.",
    "ko": "서비스·업무에서 돕는 표현.",
    "es": "Oferta útil en servicio o negocios.",
    "ja": "サービスや仕事で役立つ申し出。"
   },
   "ex": [
    {
     "h": "如果需要发票，请告诉我。",
     "p": "Rúguǒ xūyào fāpiào, qǐng gàosu wǒ.",
     "t": {
      "en": "If you need an invoice, please tell me.",
      "ko": "영수증 필요하시면 말씀해 주세요.",
      "es": "Si necesita factura, dígamelo.",
      "ja": "領収書が必要ならお知らせください。"
     }
    },
    {
     "h": "如果需要帮忙，请告诉我。",
     "p": "Rúguǒ xūyào bāngmáng, qǐng gàosu wǒ.",
     "t": {
      "en": "If you need help, please tell me.",
      "ko": "도움이 필요하시면 말씀해 주세요.",
      "es": "Si necesita ayuda, dígamelo.",
      "ja": "手伝いが必要なら言ってください。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-106",
   "level": "daily",
   "formula": "我想确认一下 + [Noun]",
   "pinyin": "wǒ xiǎng quèrèn yíxià + [Noun]",
   "slot": {
    "en": "I'd like to confirm + noun.",
    "ko": "~ 확인하고 싶어요.",
    "es": "Quiero confirmar …",
    "ja": "〜を確認したいのですが。"
   },
   "nuance": {
    "en": "Confirm a time, booking or detail.",
    "ko": "시간·예약·내용을 확인할 때.",
    "es": "Para confirmar hora, reserva o detalle.",
    "ja": "時間や予約、内容の確認に。"
   },
   "ex": [
    {
     "h": "我想确认一下订单。",
     "p": "Wǒ xiǎng quèrèn yíxià dìngdān.",
     "t": {
      "en": "I'd like to confirm my order.",
      "ko": "주문 확인하고 싶어요.",
      "es": "Quiero confirmar mi pedido.",
      "ja": "注文を確認したいのですが。"
     }
    },
    {
     "h": "我想确认一下时间。",
     "p": "Wǒ xiǎng quèrèn yíxià shíjiān.",
     "t": {
      "en": "I'd like to confirm the time.",
      "ko": "시간 확인하고 싶어요.",
      "es": "Quiero confirmar la hora.",
      "ja": "時間を確認したいのですが。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-107",
   "level": "daily",
   "formula": "关于 + [Noun] + 的事",
   "pinyin": "guānyú + [Noun] + de shì",
   "slot": {
    "en": "About + noun (matter).",
    "ko": "~에 관한 일.",
    "es": "Sobre el asunto de …",
    "ja": "〜のことについて。"
   },
   "nuance": {
    "en": "关于 opens a topic politely.",
    "ko": "关于는 화제를 공손히 엽니다.",
    "es": "关于 abre un tema con cortesía.",
    "ja": "关于は話題を丁寧に切り出す。"
   },
   "ex": [
    {
     "h": "关于合同的事，我们再谈谈。",
     "p": "Guānyú hétong de shì, wǒmen zài tántan.",
     "t": {
      "en": "Let's talk again about the contract.",
      "ko": "계약에 관한 일을 다시 얘기해요.",
      "es": "Hablemos otra vez sobre el contrato.",
      "ja": "契約の件、もう一度話しましょう。"
     }
    },
    {
     "h": "关于明天的事，我晚点回复你。",
     "p": "Guānyú míngtiān de shì, wǒ wǎndiǎn huífù nǐ.",
     "t": {
      "en": "About tomorrow — I'll reply later.",
      "ko": "내일에 관한 건 나중에 답할게.",
      "es": "Sobre lo de mañana te respondo luego.",
      "ja": "明日の件、後で返信します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-108",
   "level": "daily",
   "formula": "收到 + [Noun] + 了",
   "pinyin": "shōudào + [Noun] + le",
   "slot": {
    "en": "Received + noun.",
    "ko": "~ 받았어요.",
    "es": "Recibí …",
    "ja": "〜を受け取りました。"
   },
   "nuance": {
    "en": "Email and chat standard: 收到您的邮件了.",
    "ko": "업무 메일·채팅 표준: 收到您的邮件了.",
    "es": "Estándar en correo: 收到您的邮件了.",
    "ja": "メールやチャットの定番：收到您的邮件了。"
   },
   "ex": [
    {
     "h": "收到您的邮件了。",
     "p": "Shōudào nín de yóujiàn le.",
     "t": {
      "en": "I've received your email.",
      "ko": "메일 잘 받았습니다.",
      "es": "He recibido su correo.",
      "ja": "メールを受け取りました。"
     }
    },
    {
     "h": "收到您的消息了，谢谢。",
     "p": "Shōudào nín de xiāoxi le, xièxie.",
     "t": {
      "en": "Got your message, thanks.",
      "ko": "메시지 잘 받았어요, 감사합니다.",
      "es": "Recibí su mensaje, gracias.",
      "ja": "メッセージ受け取りました、ありがとうございます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-109",
   "level": "daily",
   "formula": "请查收 + [Noun]",
   "pinyin": "qǐng cháchá + [Noun]",
   "slot": {
    "en": "Please check / find + noun (sent).",
    "ko": "~ 확인해 주세요.",
    "es": "Revise …, por favor.",
    "ja": "〜をご確認ください。"
   },
   "nuance": {
    "en": "Mostly email: 请查收附件.",
    "ko": "주로 메일: 请查收附件.",
    "es": "Sobre todo correo: 请查收附件.",
    "ja": "主にメール：请查收附件。"
   },
   "ex": [
    {
     "h": "请查收附件。",
     "p": "Qǐng cháchá fùjiàn.",
     "t": {
      "en": "Please find the attachment.",
      "ko": "첨부 파일 확인해 주세요.",
      "es": "Revise el archivo adjunto, por favor.",
      "ja": "添付ファイルをご確認ください。"
     }
    },
    {
     "h": "请查收合同，谢谢。",
     "p": "Qǐng cháchá hétong, xièxie.",
     "t": {
      "en": "Please check the contract, thanks.",
      "ko": "계약서 확인해 주세요, 감사합니다.",
      "es": "Revise el contrato, gracias.",
      "ja": "契約書をご確認ください、ありがとうございます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-110",
   "level": "daily",
   "formula": "请尽快 + [Verb]",
   "pinyin": "qǐng jǐnkuài + [Verb]",
   "slot": {
    "en": "Please + verb + as soon as possible.",
    "ko": "최대한 빨리 ~해 주세요.",
    "es": "Por favor, + verbo + cuanto antes.",
    "ja": "できるだけ早く〜してください。"
   },
   "nuance": {
    "en": "尽快 = as soon as possible.",
    "ko": "尽快 = 최대한 빨리.",
    "es": "尽快 = cuanto antes.",
    "ja": "尽快＝できるだけ早く。"
   },
   "ex": [
    {
     "h": "请尽快回复。",
     "p": "Qǐng jǐnkuài huífù.",
     "t": {
      "en": "Please reply as soon as possible.",
      "ko": "빠른 답변 부탁드립니다.",
      "es": "Responda cuanto antes, por favor.",
      "ja": "できるだけ早く返信してください。"
     }
    },
    {
     "h": "请尽快处理。",
     "p": "Qǐng jǐnkuài chǔlǐ.",
     "t": {
      "en": "Please handle it as soon as possible.",
      "ko": "빨리 처리해 주세요.",
      "es": "Procéselo cuanto antes, por favor.",
      "ja": "早急に処理してください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-111",
   "level": "daily",
   "formula": "如有问题，请 + [Verb]",
   "pinyin": "rú yǒu wèntí, qǐng + [Verb]",
   "slot": {
    "en": "If there's any problem, please + verb.",
    "ko": "문제가 있으면 ~해 주세요.",
    "es": "Si hay algún problema, por favor + verbo.",
    "ja": "問題があれば〜してください。"
   },
   "nuance": {
    "en": "Polite closing in messages.",
    "ko": "메시지 끝의 공손한 마무리.",
    "es": "Cierre cortés en mensajes.",
    "ja": "メッセージの丁寧な結び。"
   },
   "ex": [
    {
     "h": "如有问题，请告诉我。",
     "p": "Rú yǒu wèntí, qǐng gàosu wǒ.",
     "t": {
      "en": "If there's any problem, please tell me.",
      "ko": "문제 있으면 알려 주세요.",
      "es": "Si hay algún problema, dígamelo.",
      "ja": "問題があれば教えてください。"
     }
    },
    {
     "h": "如有问题，请随时联系我。",
     "p": "Rú yǒu wèntí, qǐng suíshí liánxì wǒ.",
     "t": {
      "en": "If there's any problem, contact me anytime.",
      "ko": "문제 있으면 언제든 연락 주세요.",
      "es": "Si hay algún problema, contácteme cuando quiera.",
      "ja": "問題があればいつでも連絡してください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-112",
   "level": "daily",
   "formula": "感谢您 + [Verb]",
   "pinyin": "gǎnxiè nín + [Verb]",
   "slot": {
    "en": "Thank you for + verb.",
    "ko": "~해 주셔서 감사합니다.",
    "es": "Gracias por + verbo.",
    "ja": "〜していただきありがとうございます。"
   },
   "nuance": {
    "en": "Polite thanks in business.",
    "ko": "업무에서의 공손한 감사.",
    "es": "Agradecimiento cortés.",
    "ja": "ビジネスの丁寧な感謝。"
   },
   "ex": [
    {
     "h": "感谢您的支持。",
     "p": "Gǎnxiè nín de zhīchí.",
     "t": {
      "en": "Thank you for your support.",
      "ko": "성원해 주셔서 감사합니다.",
      "es": "Gracias por su apoyo.",
      "ja": "ご支援ありがとうございます。"
     }
    },
    {
     "h": "感谢您的耐心等待。",
     "p": "Gǎnxiè nín de nàixīn děngdài.",
     "t": {
      "en": "Thank you for your patience.",
      "ko": "기다려 주셔서 감사합니다.",
      "es": "Gracias por su paciencia.",
      "ja": "お待ちいただきありがとうございます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-113",
   "level": "daily",
   "formula": "非常抱歉 + [Sentence]",
   "pinyin": "fēicháng bàoqiàn + [Sentence]",
   "slot": {
    "en": "I'm very sorry + sentence.",
    "ko": "정말 죄송합니다, ~",
    "es": "Lo siento mucho + frase.",
    "ja": "大変申し訳ありません、〜"
   },
   "nuance": {
    "en": "正式道歉 before explaining.",
    "ko": "설명 전에 하는 정식 사과.",
    "es": "Disculpa formal antes de explicar.",
    "ja": "説明前の正式なお詫び。"
   },
   "ex": [
    {
     "h": "非常抱歉，给您带来不便。",
     "p": "Fēicháng bàoqiàn, gěi nín dàilái búbiàn.",
     "t": {
      "en": "We're very sorry for the inconvenience.",
      "ko": "정말 죄송합니다, 불편을 드렸어요.",
      "es": "Lo siento mucho por las molestias.",
      "ja": "大変申し訳ありません、ご不便をおかけしました。"
     }
    },
    {
     "h": "非常抱歉，我迟到了。",
     "p": "Fēicháng bàoqiàn, wǒ chídào le.",
     "t": {
      "en": "I'm very sorry I'm late.",
      "ko": "정말 죄송합니다, 늦었어요.",
      "es": "Lo siento mucho por llegar tarde.",
      "ja": "申し訳ありません、遅れました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-114",
   "level": "daily",
   "formula": "给您添麻烦了",
   "pinyin": "gěi nín tiān máfan le",
   "slot": {
    "en": "Sorry for the trouble I've caused you.",
    "ko": "번거롭게 해 드려 죄송합니다.",
    "es": "Perdone las molestias.",
    "ja": "ご迷惑をおかけしました。"
   },
   "nuance": {
    "en": "Warm apology for causing trouble.",
    "ko": "폐 끼쳐 죄송하다는 따뜻한 사과.",
    "es": "Disculpa cálida por causar molestias.",
    "ja": "ご迷惑をかけた時の温かいお詫び。"
   },
   "ex": [
    {
     "h": "给您添麻烦了，真不好意思。",
     "p": "Gěi nín tiān máfan le, zhēn bù hǎoyìsi.",
     "t": {
      "en": "Sorry for all the trouble.",
      "ko": "번거롭게 해 드려 정말 죄송해요.",
      "es": "Perdone todas las molestias.",
      "ja": "ご迷惑をおかけして、本当にすみません。"
     }
    },
    {
     "h": "一路麻烦您了，谢谢。",
     "p": "Yílù máfan nín le, xièxie.",
     "t": {
      "en": "Thanks for all your help along the way.",
      "ko": "가는 길 내내 신세 졌습니다, 감사합니다.",
      "es": "Gracias por toda la ayuda.",
      "ja": "道中いろいろありがとうございました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-115",
   "level": "daily",
   "formula": "我这边 + [Sentence]",
   "pinyin": "wǒ zhèbiān + [Sentence]",
   "slot": {
    "en": "On my side / as for me, …",
    "ko": "저희 쪽은~·제 쪽은~",
    "es": "Por mi parte, …",
    "ja": "こちらは〜"
   },
   "nuance": {
    "en": "Business softener: 我这边已经确认好了.",
    "ko": "업무에서 부드럽게: 我这边已经确认好了.",
    "es": "Suavizador profesional: 我这边已经确认好了.",
    "ja": "仕事でやわらかく：我这边已经确认好了。"
   },
   "ex": [
    {
     "h": "我这边已经确认好了。",
     "p": "Wǒ zhèbiān yǐjīng quèrèn hǎo le.",
     "t": {
      "en": "I've confirmed it on my side.",
      "ko": "제 쪽은 확인 완료했어요.",
      "es": "Por mi parte ya está confirmado.",
      "ja": "こちらは確認済みです。"
     }
    },
    {
     "h": "我这边没问题。",
     "p": "Wǒ zhèbiān méi wèntí.",
     "t": {
      "en": "No problem on my end.",
      "ko": "제 쪽은 문제없어요.",
      "es": "Por mi parte no hay problema.",
      "ja": "こちらは問題ありません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-116",
   "level": "daily",
   "formula": "我们这边 + [Verb]",
   "pinyin": "wǒmen zhèbiān + [Verb]",
   "slot": {
    "en": "Our side (we) + verb.",
    "ko": "저희 쪽은 ~",
    "es": "Por nuestra parte + verbo.",
    "ja": "こちら（私たち）は〜"
   },
   "nuance": {
    "en": "我们这边 = our team / company.",
    "ko": "我们这边 = 우리 팀·회사.",
    "es": "我们这边 = nuestro equipo.",
    "ja": "我们这边 = 私たちのチーム。"
   },
   "ex": [
    {
     "h": "我们这边会尽快处理。",
     "p": "Wǒmen zhèbiān huì jǐnkuài chǔlǐ.",
     "t": {
      "en": "Our team will handle it as soon as possible.",
      "ko": "저희 쪽에서 빨리 처리하겠습니다.",
      "es": "Por nuestra parte lo resolveremos pronto.",
      "ja": "こちらで早急に対応します。"
     }
    },
    {
     "h": "我们这边再确认一下。",
     "p": "Wǒmen zhèbiān zài quèrèn yíxià.",
     "t": {
      "en": "Let us double-check on our side.",
      "ko": "저희 쪽에서 다시 확인해 볼게요.",
      "es": "Lo volvemos a revisar por nuestra parte.",
      "ja": "こちらでもう一度確認します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-117",
   "level": "daily",
   "formula": "按照 + [Noun] + [Verb]",
   "pinyin": "ànzhào + [Noun] + [Verb]",
   "slot": {
    "en": "According to + noun + verb.",
    "ko": "~에 따라 ~하다.",
    "es": "Según + sustantivo + verbo.",
    "ja": "〜に従って〜する。"
   },
   "nuance": {
    "en": "按照 = according to a plan or rule.",
    "ko": "按照 = 계획·규정에 따라.",
    "es": "按照 = según un plan o norma.",
    "ja": "按照＝計画や規則に従って。"
   },
   "ex": [
    {
     "h": "按照计划进行。",
     "p": "Ànzhào jìhuà jìnxíng.",
     "t": {
      "en": "We'll proceed according to the plan.",
      "ko": "계획대로 진행해요.",
      "es": "Seguimos según el plan.",
      "ja": "計画通りに進めます。"
     }
    },
    {
     "h": "按照合同执行。",
     "p": "Ànzhào hétong zhíxíng.",
     "t": {
      "en": "Execute according to the contract.",
      "ko": "계약대로 이행해요.",
      "es": "Ejecutar según el contrato.",
      "ja": "契約に従って実行します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-118",
   "level": "daily",
   "formula": "关于 + [Noun]，我们 + [Sentence]",
   "pinyin": "guānyú + [Noun], wǒmen + [Sentence]",
   "slot": {
    "en": "Regarding + noun, we + sentence.",
    "ko": "~에 대해 우리는 ~",
    "es": "En cuanto a …, nosotros …",
    "ja": "〜について、私たちは〜"
   },
   "nuance": {
    "en": "Polite business opener for a topic.",
    "ko": "업무에서 주제를 여는 공손한 틀.",
    "es": "Apertura cortés de un tema.",
    "ja": "仕事で話題を出す丁寧な型。"
   },
   "ex": [
    {
     "h": "关于价格，我们再商量一下。",
     "p": "Guānyú jiàgé, wǒmen zài shāngliang yíxià.",
     "t": {
      "en": "Regarding the price, let's discuss it again.",
      "ko": "가격에 대해 다시 상의해요.",
      "es": "Sobre el precio, lo hablamos otra vez.",
      "ja": "価格について、もう一度話し合いましょう。"
     }
    },
    {
     "h": "关于这个问题，我们会认真处理。",
     "p": "Guānyú zhège wèntí, wǒmen huì rènzhēn chǔlǐ.",
     "t": {
      "en": "We'll deal with this issue seriously.",
      "ko": "이 문제는 진지하게 처리하겠습니다.",
      "es": "Este asunto lo trataremos en serio.",
      "ja": "この問題は真剣に対応します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-119",
   "level": "daily",
   "formula": "在这之前 + [Sentence]",
   "pinyin": "zài zhè zhīqián + [Sentence]",
   "slot": {
    "en": "Before that + sentence.",
    "ko": "그 전에 ~",
    "es": "Antes de eso, …",
    "ja": "その前に〜"
   },
   "nuance": {
    "en": "在这之前 = before that happens.",
    "ko": "在这之前 = 그 전에.",
    "es": "在这之前 = antes de eso.",
    "ja": "在这之前＝その前に。"
   },
   "ex": [
    {
     "h": "在这之前，请先填表。",
     "p": "Zài zhè zhīqián, qǐng xiān tián biǎo.",
     "t": {
      "en": "Before that, please fill in the form first.",
      "ko": "그 전에 먼저 표를 작성해 주세요.",
      "es": "Antes de eso, rellene el formulario.",
      "ja": "その前に用紙に記入してください。"
     }
    },
    {
     "h": "在这之前，我们需要确认一下。",
     "p": "Zài zhè zhīqián, wǒmen xūyào quèrèn yíxià.",
     "t": {
      "en": "Before that, we need to confirm something.",
      "ko": "그 전에 확인이 필요해요.",
      "es": "Antes de eso necesitamos confirmar.",
      "ja": "その前に確認が必要です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-120",
   "level": "daily",
   "formula": "到时候 + [Verb]",
   "pinyin": "dàoshíhou + [Verb]",
   "slot": {
    "en": "When the time comes, + verb.",
    "ko": "그때 ~하다",
    "es": "Cuando llegue el momento, …",
    "ja": "その時になったら〜"
   },
   "nuance": {
    "en": "到时候 = when that time comes.",
    "ko": "到时候 = 그때가 되면.",
    "es": "到时候 = cuando llegue el momento.",
    "ja": "到时候＝その時になったら。"
   },
   "ex": [
    {
     "h": "到时候联系你。",
     "p": "Dàoshíhou liánxì nǐ.",
     "t": {
      "en": "I'll contact you then.",
      "ko": "그때 연락할게요.",
      "es": "Te contacto entonces.",
      "ja": "その時連絡します。"
     }
    },
    {
     "h": "到时候叫我。",
     "p": "Dàoshíhou jiào wǒ.",
     "t": {
      "en": "Call me when it's time.",
      "ko": "그때 불러 줘.",
      "es": "Avísame cuando sea la hora.",
      "ja": "その時呼んで。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-121",
   "level": "daily",
   "formula": "如果 + [Noun] + 可以的话",
   "pinyin": "rúguǒ + [Noun] + kěyǐ de huà",
   "slot": {
    "en": "If + noun + is okay / possible.",
    "ko": "~ 괜찮으면",
    "es": "Si … le viene bien",
    "ja": "〜でよければ"
   },
   "nuance": {
    "en": "Very polite: 如果明天可以的话.",
    "ko": "아주 공손: 如果明天可以的话.",
    "es": "Muy cortés: 如果明天可以的话.",
    "ja": "とても丁寧：如果明天可以的话。"
   },
   "ex": [
    {
     "h": "如果明天可以的话，我们就定下来。",
     "p": "Rúguǒ míngtiān kěyǐ de huà, wǒmen jiù dìng xiàlái.",
     "t": {
      "en": "If tomorrow works, let's lock it in.",
      "ko": "내일 괜찮으면 그날로 정해요.",
      "es": "Si mañana le viene bien, lo fijamos.",
      "ja": "明日でよければ、その日に決めましょう。"
     }
    },
    {
     "h": "如果可以的话，请帮我留一份。",
     "p": "Rúguǒ kěyǐ de huà, qǐng bāng wǒ liú yí fèn.",
     "t": {
      "en": "If possible, please save me a copy.",
      "ko": "가능하면 제 몫 하나 남겨 주세요.",
      "es": "Si es posible, guárdeme una copia.",
      "ja": "できれば一部取っておいてください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-122",
   "level": "daily",
   "formula": "您看 + [Sentence] + 怎么样？",
   "pinyin": "nín kàn + [Sentence] + zěnmeyàng?",
   "slot": {
    "en": "What do you think of + sentence?",
    "ko": "~ 어떠세요?",
    "es": "¿Qué le parece si …?",
    "ja": "〜はいかがですか？"
   },
   "nuance": {
    "en": "您看 adds respect when suggesting.",
    "ko": "제안할 때 您看으로 공손하게.",
    "es": "您看 da respeto al sugerir.",
    "ja": "提案の時に您看で敬意を表す。"
   },
   "ex": [
    {
     "h": "您看这样安排怎么样？",
     "p": "Nín kàn zhèyàng ānpái zěnmeyàng?",
     "t": {
      "en": "How does this arrangement sound to you?",
      "ko": "이렇게 준비하는 게 어떠세요?",
      "es": "¿Qué le parece esta organización?",
      "ja": "このように手配してはいかがですか？"
     }
    },
    {
     "h": "您看周五可以吗？",
     "p": "Nín kàn zhōuwǔ kěyǐ ma?",
     "t": {
      "en": "Would Friday work for you?",
      "ko": "금요일 괜찮으세요?",
      "es": "¿Le va bien el viernes?",
      "ja": "金曜日でいかがですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-123",
   "level": "daily",
   "formula": "您觉得 + [Sentence] + 怎么样？",
   "pinyin": "nín juéde + [Sentence] + zěnmeyàng?",
   "slot": {
    "en": "What do you think of + sentence?",
    "ko": "~ 어떠세요?",
    "es": "¿Qué le parece …?",
    "ja": "〜をどう思われますか？"
   },
   "nuance": {
    "en": "您觉得 asks for an opinion respectfully.",
    "ko": "의견을 공손히 묻습니다.",
    "es": "Pide opinión con respeto.",
    "ja": "意見を丁寧に聞く。"
   },
   "ex": [
    {
     "h": "您觉得这个价格怎么样？",
     "p": "Nín juéde zhège jiàgé zěnmeyàng?",
     "t": {
      "en": "What do you think of this price?",
      "ko": "이 가격 어떠세요?",
      "es": "¿Qué le parece este precio?",
      "ja": "この価格をどう思われますか？"
     }
    },
    {
     "h": "您觉得这个方案怎么样？",
     "p": "Nín juéde zhège fāng'àn zěnmeyàng?",
     "t": {
      "en": "What do you think of this plan?",
      "ko": "이 방안 어떠세요?",
      "es": "¿Qué le parece este plan?",
      "ja": "この案をどう思われますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-124",
   "level": "daily",
   "formula": "我想请教一下 + [Noun]",
   "pinyin": "wǒ xiǎng qǐngjiào yíxià + [Noun]",
   "slot": {
    "en": "May I ask for advice about + noun?",
    "ko": "~ 좀 여쭤보고 싶어요.",
    "es": "Quisiera consultarle sobre …",
    "ja": "〜を伺いたいのですが。"
   },
   "nuance": {
    "en": "请教 = ask someone for advice (humble).",
    "ko": "请教 = 겸손하게 여쭙다.",
    "es": "请教 = pedir consejo con humildad.",
    "ja": "请教＝へりくだって教えを請う。"
   },
   "ex": [
    {
     "h": "我想请教一下这个问题。",
     "p": "Wǒ xiǎng qǐngjiào yíxià zhège wèntí.",
     "t": {
      "en": "I'd like to ask your advice on this question.",
      "ko": "이 문제 좀 여쭤보고 싶어요.",
      "es": "Quisiera consultarle esta cuestión.",
      "ja": "この問題について伺いたいのですが。"
     }
    },
    {
     "h": "我想请教一下您的意见。",
     "p": "Wǒ xiǎng qǐngjiào yíxià nín de yìjiàn.",
     "t": {
      "en": "I'd like to hear your opinion.",
      "ko": "의견을 좀 여쭙고 싶어요.",
      "es": "Quisiera saber su opinión.",
      "ja": "ご意見を伺いたいのですが。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-125",
   "level": "daily",
   "formula": "请问您贵姓？",
   "pinyin": "qǐngwèn nín guìxìng?",
   "slot": {
    "en": "May I ask your surname?",
    "ko": "성함이 어떻게 되세요?",
    "es": "¿Cómo se llama usted?",
    "ja": "お名前は何とおっしゃいますか？"
   },
   "nuance": {
    "en": "Very polite way to ask a name.",
    "ko": "성함을 아주 공손히 묻기.",
    "es": "Forma muy cortés de preguntar el nombre.",
    "ja": "とても丁寧な名前の聞き方。"
   },
   "ex": [
    {
     "h": "请问您贵姓？",
     "p": "Qǐngwèn nín guìxìng?",
     "t": {
      "en": "May I ask your surname?",
      "ko": "성함이 어떻게 되세요?",
      "es": "¿Me dice su apellido?",
      "ja": "お名前（名字）は何とおっしゃいますか？"
     }
    },
    {
     "h": "我姓王。",
     "p": "Wǒ xìng Wáng.",
     "t": {
      "en": "My surname is Wang.",
      "ko": "왕이라고 합니다.",
      "es": "Mi apellido es Wang.",
      "ja": "王と申します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-126",
   "level": "daily",
   "formula": "我姓 + [Surname]",
   "pinyin": "wǒ xìng + [Surname]",
   "slot": {
    "en": "My surname is + surname.",
    "ko": "저는 ~씨입니다.",
    "es": "Mi apellido es …",
    "ja": "名字は〜です。"
   },
   "nuance": {
    "en": "姓 = surname; given name is separate.",
    "ko": "姓 = 성; 名은 따로.",
    "es": "姓 = apellido; el nombre es aparte.",
    "ja": "姓＝名字、名前は別。"
   },
   "ex": [
    {
     "h": "我姓李。",
     "p": "Wǒ xìng Lǐ.",
     "t": {
      "en": "My surname is Li.",
      "ko": "이(리)라고 합니다.",
      "es": "Mi apellido es Li.",
      "ja": "李と申します。"
     }
    },
    {
     "h": "我姓金，叫金明。",
     "p": "Wǒ xìng Jīn, jiào Jīn Míng.",
     "t": {
      "en": "My surname is Jin, given name Jin Ming.",
      "ko": "성은 김, 이름은 김밍입니다.",
      "es": "Mi apellido es Jin, me llamo Jin Ming.",
      "ja": "名字は金、名前は金明です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-127",
   "level": "daily",
   "formula": "怎么称呼您？",
   "pinyin": "zěnme chēnghu nín?",
   "slot": {
    "en": "How should I address you?",
    "ko": "뭐라고 불러 드릴까요?",
    "es": "¿Cómo prefiere que le llame?",
    "ja": "何とお呼びすればいいですか？"
   },
   "nuance": {
    "en": "称呼 = how to address someone.",
    "ko": "称呼 = 호칭.",
    "es": "称呼 = manera de llamar.",
    "ja": "称呼＝呼び方。"
   },
   "ex": [
    {
     "h": "怎么称呼您？",
     "p": "Zěnme chēnghu nín?",
     "t": {
      "en": "How should I address you?",
      "ko": "어떻게 불러 드릴까요?",
      "es": "¿Cómo le llamo?",
      "ja": "何とお呼びすればいいですか？"
     }
    },
    {
     "h": "叫我小王就行。",
     "p": "Jiào wǒ Xiǎo Wáng jiù xíng.",
     "t": {
      "en": "Just call me Xiao Wang.",
      "ko": "그냥 샤오왕이라고 불러 주세요.",
      "es": "Llámame Xiao Wang.",
      "ja": "小王でいいです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-128",
   "level": "daily",
   "formula": "我是 + [Company] + 的 + [Name]",
   "pinyin": "wǒ shì + [Company] + de + [Name]",
   "slot": {
    "en": "I'm + name + from + company.",
    "ko": "~회사 ~입니다.",
    "es": "Soy … de …",
    "ja": "〜社の〜です。"
   },
   "nuance": {
    "en": "Introduce yourself on the phone or at a meeting.",
    "ko": "전화·회의에서 자기소개.",
    "es": "Presentación por teléfono o reunión.",
    "ja": "電話や会議での自己紹介。"
   },
   "ex": [
    {
     "h": "我是星河科技的小李。",
     "p": "Wǒ shì Xīnghé Kējì de Xiǎo Lǐ.",
     "t": {
      "en": "This is Xiao Li from Xinghe Tech.",
      "ko": "싱허테크의 샤오리입니다.",
      "es": "Soy Xiao Li de Xinghe Tech.",
      "ja": "星河テクノロジーの小李です。"
     }
    },
    {
     "h": "我是市场部的小王。",
     "p": "Wǒ shì shìchǎng bù de Xiǎo Wáng.",
     "t": {
      "en": "This is Xiao Wang from the marketing department.",
      "ko": "마케팅부의 샤오왕입니다.",
      "es": "Soy Xiao Wang de marketing.",
      "ja": "マーケティング部の小王です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-129",
   "level": "daily",
   "formula": "这是我的名片",
   "pinyin": "zhè shì wǒ de míngpiàn",
   "slot": {
    "en": "This is my business card.",
    "ko": "제 명함입니다.",
    "es": "Esta es mi tarjeta de visita.",
    "ja": "私の名刺です。"
   },
   "nuance": {
    "en": "Standard when meeting clients.",
    "ko": "고객을 만날 때 표준.",
    "es": "Estándar con clientes.",
    "ja": "顧客に会う時の定番。"
   },
   "ex": [
    {
     "h": "这是我的名片，请多关照。",
     "p": "Zhè shì wǒ de míngpiàn, qǐng duō guānzhào.",
     "t": {
      "en": "Here's my business card — nice to meet you.",
      "ko": "제 명함입니다, 잘 부탁드립니다.",
      "es": "Esta es mi tarjeta, encantado.",
      "ja": "私の名刺です、よろしくお願いします。"
     }
    },
    {
     "h": "谢谢，这是我的名片。",
     "p": "Xièxie, zhè shì wǒ de míngpiàn.",
     "t": {
      "en": "Thanks, here's mine.",
      "ko": "감사합니다, 제 명함입니다.",
      "es": "Gracias, esta es la mía.",
      "ja": "ありがとうございます、私の名刺です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-130",
   "level": "daily",
   "formula": "我代表 + [Company]",
   "pinyin": "wǒ dàibiǎo + [Company]",
   "slot": {
    "en": "On behalf of + company, I …",
    "ko": "~를 대표해서",
    "es": "En nombre de …",
    "ja": "〜を代表して"
   },
   "nuance": {
    "en": "代表 = represent.",
    "ko": "代表 = 대표하다.",
    "es": "代表 = representar.",
    "ja": "代表＝代表する。"
   },
   "ex": [
    {
     "h": "我代表公司欢迎您。",
     "p": "Wǒ dàibiǎo gōngsī huānyíng nín.",
     "t": {
      "en": "On behalf of the company, welcome.",
      "ko": "회사를 대표해 환영합니다.",
      "es": "En nombre de la empresa, bienvenido.",
      "ja": "会社を代表して歓迎します。"
     }
    },
    {
     "h": "我代表团队感谢您。",
     "p": "Wǒ dàibiǎo tuánduì gǎnxiè nín.",
     "t": {
      "en": "On behalf of the team, thank you.",
      "ko": "팀을 대표해 감사드립니다.",
      "es": "En nombre del equipo, gracias.",
      "ja": "チームを代表してお礼申し上げます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-131",
   "level": "daily",
   "formula": "非常感谢您的支持",
   "pinyin": "fēicháng gǎnxiè nín de zhīchí",
   "slot": {
    "en": "Thank you very much for your support.",
    "ko": "성원해 주셔서 대단히 감사합니다.",
    "es": "Muchas gracias por su apoyo.",
    "ja": "ご支援に心より感謝いたします。"
   },
   "nuance": {
    "en": "Closing line in business.",
    "ko": "업무 마무리 문구.",
    "es": "Frase de cierre profesional.",
    "ja": "ビジネスの締めの一文。"
   },
   "ex": [
    {
     "h": "非常感谢您的支持，期待长期合作。",
     "p": "Fēicháng gǎnxiè nín de zhīchí, qīdài chángqī hézuò.",
     "t": {
      "en": "Thank you for your support; we look forward to a long partnership.",
      "ko": "성원 감사합니다. 장기 협력을 기대합니다.",
      "es": "Gracias por su apoyo; esperamos una larga colaboración.",
      "ja": "ご支援ありがとうございます、長期的な協力を楽しみにしています。"
     }
    },
    {
     "h": "非常感谢您的支持与理解。",
     "p": "Fēicháng gǎnxiè nín de zhīchí yǔ lǐjiě.",
     "t": {
      "en": "Thank you for your support and understanding.",
      "ko": "성원과 이해에 감사드립니다.",
      "es": "Gracias por su apoyo y comprensión.",
      "ja": "ご支援とご理解に感謝いたします。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-132",
   "level": "daily",
   "formula": "期待 + [Noun]",
   "pinyin": "qīdài + [Noun]",
   "slot": {
    "en": "Look forward to + noun.",
    "ko": "~를 기대합니다.",
    "es": "Espero con ganas …",
    "ja": "〜を楽しみにしています。"
   },
   "nuance": {
    "en": "期待您的回复 = looking forward to your reply.",
    "ko": "期待您的回复 = 답변 기대합니다.",
    "es": "期待您的回复 = espero su respuesta.",
    "ja": "期待您的回复＝ご返信お待ちしています。"
   },
   "ex": [
    {
     "h": "期待您的回复。",
     "p": "Qīdài nín de huífù.",
     "t": {
      "en": "Looking forward to your reply.",
      "ko": "답변 기다리겠습니다.",
      "es": "Espero su respuesta.",
      "ja": "ご返信をお待ちしております。"
     }
    },
    {
     "h": "期待与您合作。",
     "p": "Qīdài yǔ nín hézuò.",
     "t": {
      "en": "Looking forward to working with you.",
      "ko": "함께 일하게 되길 기대합니다.",
      "es": "Espero colaborar con usted.",
      "ja": "ご一緒に仕事ができるのを楽しみにしています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-133",
   "level": "daily",
   "formula": "希望 + [Sentence]",
   "pinyin": "xīwàng + [Sentence]",
   "slot": {
    "en": "Hope + sentence.",
    "ko": "~하길 바랍니다.",
    "es": "Espero que + frase.",
    "ja": "〜ことを願っています。"
   },
   "nuance": {
    "en": "希望 takes a full clause: 希望您满意.",
    "ko": "希望은 문장을 받아요: 希望您满意.",
    "es": "希望 admite una oración: 希望您满意.",
    "ja": "希望は文を受けます：希望您满意。"
   },
   "ex": [
    {
     "h": "希望您满意。",
     "p": "Xīwàng nín mǎnyì.",
     "t": {
      "en": "I hope you're satisfied.",
      "ko": "만족하시길 바랍니다.",
      "es": "Espero que quede satisfecho.",
      "ja": "ご満足いただければ幸いです。"
     }
    },
    {
     "h": "希望我们的合作顺利。",
     "p": "Xīwàng wǒmen de hézuò shùnlì.",
     "t": {
      "en": "I hope our cooperation goes smoothly.",
      "ko": "협력이 순조롭길 바랍니다.",
      "es": "Espero que nuestra colaboración vaya bien.",
      "ja": "協力が順調に進むことを願っています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-134",
   "level": "daily",
   "formula": "打扰一下",
   "pinyin": "dǎrǎo yíxià",
   "slot": {
    "en": "Pardon me for a moment.",
    "ko": "잠깐 실례할게요.",
    "es": "Permiso un momento.",
    "ja": "ちょっと失礼します。"
   },
   "nuance": {
    "en": "Short, neutral interruption.",
    "ko": "짧고 중립적인 끼어들기.",
    "es": "Interrupción breve y neutra.",
    "ja": "短く中立的な声かけ。"
   },
   "ex": [
    {
     "h": "打扰一下，这里有人吗？",
     "p": "Dǎrǎo yíxià, zhèlǐ yǒu rén ma?",
     "t": {
      "en": "Excuse me, is this seat taken?",
      "ko": "실례합니다, 여기 자리 있어요?",
      "es": "Disculpe, ¿está ocupado?",
      "ja": "失礼、ここは空いていますか？"
     }
    },
    {
     "h": "打扰一下，请借过。",
     "p": "Dǎrǎo yíxià, qǐng jièguò.",
     "t": {
      "en": "Excuse me, may I get past?",
      "ko": "실례합니다, 지나갈게요.",
      "es": "Disculpe, ¿me deja pasar?",
      "ja": "すみません、通してください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-135",
   "level": "daily",
   "formula": "可以占用您几分钟吗？",
   "pinyin": "kěyǐ zhànyòng nín jǐ fēnzhōng ma?",
   "slot": {
    "en": "Could I have a few minutes of your time?",
    "ko": "몇 분 시간 좀 써도 될까요?",
    "es": "¿Me daría unos minutos?",
    "ja": "数分お時間をいただけますか？"
   },
   "nuance": {
    "en": "Very polite request for someone's time.",
    "ko": "상대 시간을 아주 공손히 부탁.",
    "es": "Petición muy cortés del tiempo ajeno.",
    "ja": "相手の時間をとても丁寧に願う。"
   },
   "ex": [
    {
     "h": "可以占用您几分钟吗？",
     "p": "Kěyǐ zhànyòng nín jǐ fēnzhōng ma?",
     "t": {
      "en": "Do you have a few minutes?",
      "ko": "잠깐 시간 좀 내주실 수 있나요?",
      "es": "¿Tiene un par de minutos?",
      "ja": "少しお時間いただけますか？"
     }
    },
    {
     "h": "当然，请说。",
     "p": "Dāngrán, qǐng shuō.",
     "t": {
      "en": "Of course, go ahead.",
      "ko": "물론이죠, 말씀하세요.",
      "es": "Por supuesto, dígame.",
      "ja": "もちろんです、どうぞ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-136",
   "level": "daily",
   "formula": "您现在方便吗？",
   "pinyin": "nín xiànzài fāngbiàn ma?",
   "slot": {
    "en": "Is now a good time for you?",
    "ko": "지금 통화·대화 괜찮으세요?",
    "es": "¿Ahora le viene bien?",
    "ja": "今お時間よろしいですか？"
   },
   "nuance": {
    "en": "Check before calling or asking.",
    "ko": "전화·부탁 전에 확인해요.",
    "es": "Antes de llamar o pedir algo.",
    "ja": "電話やお願いの前に確認。"
   },
   "ex": [
    {
     "h": "您现在方便吗？",
     "p": "Nín xiànzài fāngbiàn ma?",
     "t": {
      "en": "Is now a good time?",
      "ko": "지금 괜찮으세요?",
      "es": "¿Ahora le viene bien?",
      "ja": "今よろしいですか？"
     }
    },
    {
     "h": "不太方便，我晚点回您。",
     "p": "Bú tài fāngbiàn, wǒ wǎndiǎn huí nín.",
     "t": {
      "en": "Not a great time — I'll get back to you later.",
      "ko": "좀 불편해요, 나중에 연락드릴게요.",
      "es": "No es buen momento, le respondo luego.",
      "ja": "今は少し都合が悪いです、後ほど連絡します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-137",
   "level": "daily",
   "formula": "我先失陪一下",
   "pinyin": "wǒ xiān shīpéi yíxià",
   "slot": {
    "en": "Please excuse me for a moment.",
    "ko": "잠깐 자리를 비울게요.",
    "es": "Con permiso, me ausento un momento.",
    "ja": "ちょっと失礼します。"
   },
   "nuance": {
    "en": "Excuse before leaving a meeting or meal.",
    "ko": "회의·식사 자리를 잠깐 비울 때.",
    "es": "Excusa para dejar una reunión o comida.",
    "ja": "会議や食事の席を少し外す時。"
   },
   "ex": [
    {
     "h": "我先失陪一下。",
     "p": "Wǒ xiān shīpéi yíxià.",
     "t": {
      "en": "Please excuse me for a moment.",
      "ko": "먼저 자리를 비울게요.",
      "es": "Con permiso un momento.",
      "ja": "先に失礼します。"
     }
    },
    {
     "h": "您请便。",
     "p": "Nín qǐng biàn.",
     "t": {
      "en": "Go ahead, please.",
      "ko": "편하게 하세요.",
      "es": "Como guste.",
      "ja": "ご自由にどうぞ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-138",
   "level": "daily",
   "formula": "不好意思，我接个电话",
   "pinyin": "bù hǎoyìsi, wǒ jiē ge diànhuà",
   "slot": {
    "en": "Sorry, I need to take this call.",
    "ko": "죄송해요, 전화 좀 받을게요.",
    "es": "Disculpe, tengo que contestar.",
    "ja": "すみません、電話に出ます。"
   },
   "nuance": {
    "en": "Excuse yourself politely in a meeting.",
    "ko": "회의 중 공손히 자리 비울 때.",
    "es": "Excusa cortés en una reunión.",
    "ja": "会議中に丁寧に抜ける時。"
   },
   "ex": [
    {
     "h": "不好意思，我接个电话。",
     "p": "Bù hǎoyìsi, wǒ jiē ge diànhuà.",
     "t": {
      "en": "Sorry, let me take this call.",
      "ko": "죄송해요, 전화 좀 받을게요.",
      "es": "Disculpe, voy a contestar.",
      "ja": "すみません、電話に出ます。"
     }
    },
    {
     "h": "没关系，您忙。",
     "p": "Méi guānxi, nín máng.",
     "t": {
      "en": "No problem, go ahead.",
      "ko": "괜찮아요, 보세요.",
      "es": "No hay problema, atienda.",
      "ja": "大丈夫です、どうぞ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-139",
   "level": "daily",
   "formula": "我们开始吧",
   "pinyin": "wǒmen kāishǐ ba",
   "slot": {
    "en": "Let's begin.",
    "ko": "시작하죠.",
    "es": "Empecemos.",
    "ja": "始めましょう。"
   },
   "nuance": {
    "en": "Opening a meeting or event.",
    "ko": "회의·행사를 시작할 때.",
    "es": "Para abrir una reunión o evento.",
    "ja": "会議やイベントを始める時。"
   },
   "ex": [
    {
     "h": "时间到了，我们开始吧。",
     "p": "Shíjiān dào le, wǒmen kāishǐ ba.",
     "t": {
      "en": "It's time — let's begin.",
      "ko": "시간 됐어요, 시작하죠.",
      "es": "Es la hora, empecemos.",
      "ja": "時間です、始めましょう。"
     }
    },
    {
     "h": "人齐了，我们开始吧。",
     "p": "Rén qí le, wǒmen kāishǐ ba.",
     "t": {
      "en": "Everyone's here — let's start.",
      "ko": "다 모였으니 시작하죠.",
      "es": "Ya estamos todos, empecemos.",
      "ja": "全員そろったので始めましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-140",
   "level": "daily",
   "formula": "接下来 + [Sentence]",
   "pinyin": "jiēxiàlái + [Sentence]",
   "slot": {
    "en": "Next, …",
    "ko": "다음으로 ~",
    "es": "A continuación, …",
    "ja": "次に〜"
   },
   "nuance": {
    "en": "Signals the next topic.",
    "ko": "다음 순서를 알려요.",
    "es": "Señala el siguiente punto.",
    "ja": "次の話題へ移る合図。"
   },
   "ex": [
    {
     "h": "接下来我们看第二页。",
     "p": "Jiēxiàlái wǒmen kàn dì-èr yè.",
     "t": {
      "en": "Next, let's look at page two.",
      "ko": "다음으로 두 번째 쪽을 봅니다.",
      "es": "A continuación, la página dos.",
      "ja": "次に2ページ目を見ます。"
     }
    },
    {
     "h": "接下来介绍一下我们的产品。",
     "p": "Jiēxiàlái jièshào yíxià wǒmen de chǎnpǐn.",
     "t": {
      "en": "Next, let me introduce our product.",
      "ko": "다음으로 저희 제품을 소개합니다.",
      "es": "A continuación, les presento nuestro producto.",
      "ja": "次に私たちの製品をご紹介します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-141",
   "level": "daily",
   "formula": "关于这个问题 + [Sentence]",
   "pinyin": "guānyú zhège wèntí + [Sentence]",
   "slot": {
    "en": "On this question, …",
    "ko": "이 문제에 대해 ~",
    "es": "Sobre esta cuestión, …",
    "ja": "この問題については〜"
   },
   "nuance": {
    "en": "Topic opener in discussion.",
    "ko": "토론에서 화제를 열 때.",
    "es": "Apertura de tema en una discusión.",
    "ja": "議論で話題を出す時。"
   },
   "ex": [
    {
     "h": "关于这个问题，我说明一下。",
     "p": "Guānyú zhège wèntí, wǒ shuōmíng yíxià.",
     "t": {
      "en": "Let me explain this issue.",
      "ko": "이 문제에 대해 설명드릴게요.",
      "es": "Sobre esta cuestión, les explico.",
      "ja": "この問題について説明します。"
     }
    },
    {
     "h": "关于这个问题，我们还需要讨论。",
     "p": "Guānyú zhège wèntí, wǒmen hái xūyào tǎolùn.",
     "t": {
      "en": "We still need to discuss this issue.",
      "ko": "이 문제는 더 논의가 필요해요.",
      "es": "Sobre esto aún tenemos que hablar.",
      "ja": "この問題はまだ話し合いが必要です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-142",
   "level": "daily",
   "formula": "您的意思是 + [Sentence] + 吗？",
   "pinyin": "nín de yìsi shì + [Sentence] + ma?",
   "slot": {
    "en": "Do you mean + sentence?",
    "ko": "~라는 말씀이세요?",
    "es": "¿Quiere decir que …?",
    "ja": "〜という意味ですか？"
   },
   "nuance": {
    "en": "Check understanding politely.",
    "ko": "이해를 공손히 확인.",
    "es": "Confirma la comprensión con cortesía.",
    "ja": "理解を丁寧に確認。"
   },
   "ex": [
    {
     "h": "您的意思是要改时间吗？",
     "p": "Nín de yìsi shì yào gǎi shíjiān ma?",
     "t": {
      "en": "Do you mean we need to change the time?",
      "ko": "시간을 바꾸자는 말씀이세요?",
      "es": "¿Quiere decir que hay que cambiar la hora?",
      "ja": "時間を変えるという意味ですか？"
     }
    },
    {
     "h": "您的意思是价格还可以谈吗？",
     "p": "Nín de yìsi shì jiàgé hái kěyǐ tán ma?",
     "t": {
      "en": "Do you mean the price is still negotiable?",
      "ko": "가격을 더 조정할 수 있다는 말씀이세요?",
      "es": "¿Quiere decir que el precio se puede negociar?",
      "ja": "価格はまだ相談できるという意味ですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-143",
   "level": "daily",
   "formula": "我理解您的意思",
   "pinyin": "wǒ lǐjiě nín de yìsi",
   "slot": {
    "en": "I understand what you mean.",
    "ko": "무슨 말씀인지 이해했어요.",
    "es": "Entiendo lo que quiere decir.",
    "ja": "おっしゃる意味は理解しました。"
   },
   "nuance": {
    "en": "Shows you're listening before replying.",
    "ko": "답하기 전에 듣고 있음을 보여요.",
    "es": "Muestra escucha antes de responder.",
    "ja": "返答の前に聞いていることを示す。"
   },
   "ex": [
    {
     "h": "我理解您的意思，不过我们也有难处。",
     "p": "Wǒ lǐjiě nín de yìsi, búguò wǒmen yě yǒu nánchù.",
     "t": {
      "en": "I understand, but we have our own difficulties.",
      "ko": "무슨 말씀인지 알지만 저희도 어려움이 있어요.",
      "es": "Lo entiendo, pero nosotros también tenemos dificultades.",
      "ja": "おっしゃる意味は分かりますが、こちらも事情があります。"
     }
    },
    {
     "h": "我理解您的意思，谢谢您的说明。",
     "p": "Wǒ lǐjiě nín de yìsi, xièxie nín de shuōmíng.",
     "t": {
      "en": "I understand — thanks for explaining.",
      "ko": "이해했어요, 설명 감사합니다.",
      "es": "Lo entiendo, gracias por explicarlo.",
      "ja": "理解しました、ご説明ありがとうございます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-144",
   "level": "daily",
   "formula": "我再确认一下",
   "pinyin": "wǒ zài quèrèn yíxià",
   "slot": {
    "en": "Let me confirm once more.",
    "ko": "다시 한번 확인해 볼게요.",
    "es": "Lo vuelvo a confirmar.",
    "ja": "もう一度確認します。"
   },
   "nuance": {
    "en": "Buys time and prevents mistakes.",
    "ko": "시간을 벌고 실수를 막아요.",
    "es": "Gana tiempo y evita errores.",
    "ja": "時間を稼ぎ、ミスを防ぐ。"
   },
   "ex": [
    {
     "h": "我再确认一下，明天几点开始？",
     "p": "Wǒ zài quèrèn yíxià, míngtiān jǐ diǎn kāishǐ?",
     "t": {
      "en": "Let me confirm: what time does it start tomorrow?",
      "ko": "다시 확인할게요, 내일 몇 시에 시작해요?",
      "es": "Confirmo: ¿a qué hora empieza mañana?",
      "ja": "確認します、明日は何時から始まりますか？"
     }
    },
    {
     "h": "我再确认一下再回复您。",
     "p": "Wǒ zài quèrèn yíxià zài huífù nín.",
     "t": {
      "en": "I'll check and get back to you.",
      "ko": "확인하고 다시 답변드릴게요.",
      "es": "Lo compruebo y le respondo.",
      "ja": "確認してからご返信します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-145",
   "level": "daily",
   "formula": "我这边没有问题",
   "pinyin": "wǒ zhèbiān méi yǒu wèntí",
   "slot": {
    "en": "No problem on my side.",
    "ko": "제 쪽은 문제없어요.",
    "es": "Por mi parte, sin problema.",
    "ja": "こちらは問題ありません。"
   },
   "nuance": {
    "en": "Agreeing to terms in business.",
    "ko": "업무에서 조건에 동의.",
    "es": "Aceptar condiciones en negocios.",
    "ja": "ビジネスで条件に同意。"
   },
   "ex": [
    {
     "h": "合同内容我这边没有问题。",
     "p": "Hétong nèiróng wǒ zhèbiān méi yǒu wèntí.",
     "t": {
      "en": "I have no problem with the contract terms.",
      "ko": "계약 내용은 제 쪽 문제없어요.",
      "es": "Por mi parte no hay problema con el contrato.",
      "ja": "契約内容はこちらに問題ありません。"
     }
    },
    {
     "h": "这个方案我这边没有问题。",
     "p": "Zhège fāng'àn wǒ zhèbiān méi yǒu wèntí.",
     "t": {
      "en": "I'm fine with this plan.",
      "ko": "이 방안은 제 쪽 문제없어요.",
      "es": "Con este plan estoy de acuerdo.",
      "ja": "この案はこちらで問題ありません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-146",
   "level": "daily",
   "formula": "那就这么定了",
   "pinyin": "nà jiù zhème dìng le",
   "slot": {
    "en": "Then let's settle on this.",
    "ko": "그럼 이걸로 정하죠.",
    "es": "Entonces, decidido.",
    "ja": "ではそう決めましょう。"
   },
   "nuance": {
    "en": "Confident close after agreeing.",
    "ko": "합의 후 단호한 마무리.",
    "es": "Cierre tras un acuerdo.",
    "ja": "合意後の力強い締め。"
   },
   "ex": [
    {
     "h": "那就这么定了，周五见。",
     "p": "Nà jiù zhème dìng le, zhōuwǔ jiàn.",
     "t": {
      "en": "Then it's settled — see you Friday.",
      "ko": "그럼 이걸로 정하고 금요일에 봐요.",
      "es": "Decidido, nos vemos el viernes.",
      "ja": "ではそう決めましょう、金曜日に会いましょう。"
     }
    },
    {
     "h": "好，那就这么定了。",
     "p": "Hǎo, nà jiù zhème dìng le.",
     "t": {
      "en": "Great, then it's settled.",
      "ko": "좋아요, 그럼 이걸로 정해요.",
      "es": "Bien, entonces decidido.",
      "ja": "よし、ではそう決めましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-147",
   "level": "daily",
   "formula": "祝我们合作愉快",
   "pinyin": "zhù wǒmen hézuò yúkuài",
   "slot": {
    "en": "Wishing us a pleasant cooperation.",
    "ko": "우리 협력 즐겁게 잘해요.",
    "es": "Que nuestra colaboración sea agradable.",
    "ja": "協力が楽しく進みますように。"
   },
   "nuance": {
    "en": "Toast or email closer.",
    "ko": "건배·메일 마무리.",
    "es": "Brindis o cierre de correo.",
    "ja": "乾杯やメールの締め。"
   },
   "ex": [
    {
     "h": "干杯，祝我们合作愉快！",
     "p": "Gānbēi, zhù wǒmen hézuò yúkuài!",
     "t": {
      "en": "Cheers — to a great partnership!",
      "ko": "건배, 즐거운 협력이 되길!",
      "es": "¡Salud por una gran colaboración!",
      "ja": "乾杯、素晴らしい協力を！"
     }
    },
    {
     "h": "合作愉快，期待下次见面。",
     "p": "Hézuò yúkuài, qīdài xià cì jiànmiàn.",
     "t": {
      "en": "A pleasure working with you — see you next time.",
      "ko": "협력 즐거웠어요, 다음에 또 만나요.",
      "es": "Un placer trabajar con usted; hasta la próxima.",
      "ja": "協力できて楽しかったです、またお会いしましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-148",
   "level": "daily",
   "formula": "有什么需要 + [Verb] + 的吗？",
   "pinyin": "yǒu shénme xūyào + [Verb] + de ma?",
   "slot": {
    "en": "Is there anything you need to + verb?",
    "ko": "~할 게 필요하신가요?",
    "es": "¿Hay algo que necesite + verbo?",
    "ja": "〜する必要があるものはありますか？"
   },
   "nuance": {
    "en": "Service-style offer to help.",
    "ko": "서비스처럼 돕는 표현.",
    "es": "Oferta de ayuda estilo servicio.",
    "ja": "サービス風の申し出。"
   },
   "ex": [
    {
     "h": "有什么需要帮忙的吗？",
     "p": "Yǒu shénme xūyào bāngmáng de ma?",
     "t": {
      "en": "Is there anything I can help with?",
      "ko": "도와드릴 게 있을까요?",
      "es": "¿Hay algo en que pueda ayudar?",
      "ja": "何かお手伝いできることはありますか？"
     }
    },
    {
     "h": "有什么需要买的吗？",
     "p": "Yǒu shénme xūyào mǎi de ma?",
     "t": {
      "en": "Is there anything you need to buy?",
      "ko": "살 게 필요한 거 있어요?",
      "es": "¿Hay algo que necesite comprar?",
      "ja": "何か買うものはありますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-149",
   "level": "daily",
   "formula": "有需要的话随时 + [Verb]",
   "pinyin": "yǒu xūyào de huà suíshí + [Verb]",
   "slot": {
    "en": "If you need it, just + verb + anytime.",
    "ko": "필요하면 언제든 ~하세요.",
    "es": "Si necesita algo, + verbo + cuando quiera.",
    "ja": "必要ならいつでも〜してください。"
   },
   "nuance": {
    "en": "随时 = at any time, any time you like.",
    "ko": "随时 = 언제든.",
    "es": "随时 = en cualquier momento.",
    "ja": "随时＝いつでも。"
   },
   "ex": [
    {
     "h": "有需要的话随时告诉我。",
     "p": "Yǒu xūyào de huà suíshí gàosu wǒ.",
     "t": {
      "en": "Tell me anytime if you need anything.",
      "ko": "필요하면 언제든 말해 줘요.",
      "es": "Dime cuando quieras si necesitas algo.",
      "ja": "必要ならいつでも言ってください。"
     }
    },
    {
     "h": "有需要的话随时联系我。",
     "p": "Yǒu xūyào de huà suíshí liánxì wǒ.",
     "t": {
      "en": "Contact me anytime if you need anything.",
      "ko": "필요하면 언제든 연락해요.",
      "es": "Contáctame cuando quieras si necesitas algo.",
      "ja": "必要ならいつでも連絡してください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-150",
   "level": "daily",
   "formula": "随时联系我",
   "pinyin": "suíshí liánxì wǒ",
   "slot": {
    "en": "Contact me anytime.",
    "ko": "언제든 연락하세요.",
    "es": "Contácteme cuando quiera.",
    "ja": "いつでもご連絡ください。"
   },
   "nuance": {
    "en": "Warm, open invitation to reach out.",
    "ko": "따뜻하고 개방적인 초대.",
    "es": "Invitación cálida y abierta.",
    "ja": "温かく開かれた誘い。"
   },
   "ex": [
    {
     "h": "有事随时联系我。",
     "p": "Yǒu shì suíshí liánxì wǒ.",
     "t": {
      "en": "If anything comes up, just contact me.",
      "ko": "일 있으면 언제든 연락하세요.",
      "es": "Si surge algo, contácteme.",
      "ja": "何かあればいつでも連絡してください。"
     }
    },
    {
     "h": "好的，随时联系。",
     "p": "Hǎo de, suíshí liánxì.",
     "t": {
      "en": "Okay, let's keep in touch anytime.",
      "ko": "네, 언제든 연락해요.",
      "es": "Vale, nos mantenemos en contacto.",
      "ja": "はい、いつでも連絡します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-151",
   "level": "daily",
   "formula": "我尽快 + [Verb]",
   "pinyin": "wǒ jǐnkuài + [Verb]",
   "slot": {
    "en": "I'll + verb + as soon as possible.",
    "ko": "최대한 빨리 ~할게요.",
    "es": "Lo + verbo + cuanto antes.",
    "ja": "できるだけ早く〜します。"
   },
   "nuance": {
    "en": "尽快 = as soon as possible.",
    "ko": "尽快 = 최대한 빨리.",
    "es": "尽快 = cuanto antes.",
    "ja": "尽快＝できるだけ早く。"
   },
   "ex": [
    {
     "h": "我尽快回复您。",
     "p": "Wǒ jǐnkuài huífù nín.",
     "t": {
      "en": "I'll reply as soon as possible.",
      "ko": "빨리 답변드릴게요.",
      "es": "Le respondo cuanto antes.",
      "ja": "できるだけ早くお返事します。"
     }
    },
    {
     "h": "我尽快给您发过去。",
     "p": "Wǒ jǐnkuài gěi nín fā guòqù.",
     "t": {
      "en": "I'll send it over to you as soon as I can.",
      "ko": "빨리 보내 드릴게요.",
      "es": "Se lo envío cuanto antes.",
      "ja": "できるだけ早く送ります。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-152",
   "level": "daily",
   "formula": "我们会尽快处理",
   "pinyin": "wǒmen huì jǐnkuài chǔlǐ",
   "slot": {
    "en": "We'll handle it as soon as possible.",
    "ko": "최대한 빨리 처리하겠습니다.",
    "es": "Lo resolveremos cuanto antes.",
    "ja": "早急に対応いたします。"
   },
   "nuance": {
    "en": "Service reply that calms a customer.",
    "ko": "고객을 안심시키는 답변.",
    "es": "Respuesta que tranquiliza al cliente.",
    "ja": "顧客を安心させる返答。"
   },
   "ex": [
    {
     "h": "我们会尽快处理。",
     "p": "Wǒmen huì jǐnkuài chǔlǐ.",
     "t": {
      "en": "We'll take care of it as soon as possible.",
      "ko": "최대한 빨리 처리하겠습니다.",
      "es": "Lo resolveremos lo antes posible.",
      "ja": "早急に対応いたします。"
     }
    },
    {
     "h": "好的，麻烦你们了。",
     "p": "Hǎo de, máfan nǐmen le.",
     "t": {
      "en": "Okay, thanks for your help.",
      "ko": "네, 수고 부탁드려요.",
      "es": "Vale, gracias por su ayuda.",
      "ja": "はい、お願いします。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-153",
   "level": "daily",
   "formula": "已经安排好了",
   "pinyin": "yǐjīng ānpái hǎo le",
   "slot": {
    "en": "It's already been arranged.",
    "ko": "이미 준비됐어요.",
    "es": "Ya está organizado.",
    "ja": "もう手配済みです。"
   },
   "nuance": {
    "en": "已经 = already; 好了 = done.",
    "ko": "已经 = 이미; 好了 = 완료.",
    "es": "已经 = ya; 好了 = hecho.",
    "ja": "已经＝既に、好了＝完了。"
   },
   "ex": [
    {
     "h": "已经安排好了，请放心。",
     "p": "Yǐjīng ānpái hǎo le, qǐng fàngxīn.",
     "t": {
      "en": "It's all arranged — rest assured.",
      "ko": "이미 준비됐으니 안심하세요.",
      "es": "Ya está todo organizado, tranquilícese.",
      "ja": "もう手配済みです、ご安心ください。"
     }
    },
    {
     "h": "酒店已经安排好了。",
     "p": "Jiǔdiàn yǐjīng ānpái hǎo le.",
     "t": {
      "en": "The hotel is already arranged.",
      "ko": "호텔은 이미 예약해 뒀어요.",
      "es": "El hotel ya está organizado.",
      "ja": "ホテルはもう手配済みです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-154",
   "level": "daily",
   "formula": "我发您 + [Noun]",
   "pinyin": "wǒ fā nín + [Noun]",
   "slot": {
    "en": "I'll send you + noun.",
    "ko": "~ 보내 드릴게요.",
    "es": "Le envío …",
    "ja": "〜をお送りします。"
   },
   "nuance": {
    "en": "Very polite 您 in service.",
    "ko": "서비스에서 您을 쓴 공손함.",
    "es": "您 muy cortés en servicio.",
    "ja": "サービスで您を使う丁寧さ。"
   },
   "ex": [
    {
     "h": "我发您地址。",
     "p": "Wǒ fā nín dìzhǐ.",
     "t": {
      "en": "I'll send you the address.",
      "ko": "주소 보내 드릴게요.",
      "es": "Le envío la dirección.",
      "ja": "住所をお送りします。"
     }
    },
    {
     "h": "我发您一份菜单。",
     "p": "Wǒ fā nín yí fèn càidān.",
     "t": {
      "en": "I'll send you a menu.",
      "ko": "메뉴 하나 보내 드릴게요.",
      "es": "Le envío un menú.",
      "ja": "メニューを一部お送りします。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-155",
   "level": "daily",
   "formula": "等一下，我查一下",
   "pinyin": "děng yíxià, wǒ chá yíxià",
   "slot": {
    "en": "Wait a moment — let me check.",
    "ko": "잠깐만요, 제가 확인해 볼게요.",
    "es": "Un momento, déjeme comprobar.",
    "ja": "少々お待ちください、確認します。"
   },
   "nuance": {
    "en": "查 = check / look up.",
    "ko": "查 = 확인하다·찾아보다.",
    "es": "查 = comprobar, buscar.",
    "ja": "查＝確認する、調べる。"
   },
   "ex": [
    {
     "h": "等一下，我查一下。",
     "p": "Děng yíxià, wǒ chá yíxià.",
     "t": {
      "en": "Hang on, let me check.",
      "ko": "잠깐만요, 확인해 볼게요.",
      "es": "Espere, lo compruebo.",
      "ja": "ちょっと待って、調べます。"
     }
    },
    {
     "h": "好的，不着急。",
     "p": "Hǎo de, bù zháojí.",
     "t": {
      "en": "Sure, no rush.",
      "ko": "네, 천천히 하세요.",
      "es": "Vale, sin prisa.",
      "ja": "はい、急ぎません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-156",
   "level": "daily",
   "formula": "让我想想",
   "pinyin": "ràng wǒ xiǎngxiang",
   "slot": {
    "en": "Let me think.",
    "ko": "생각 좀 해 볼게요.",
    "es": "Déjeme pensar.",
    "ja": "少し考えさせてください。"
   },
   "nuance": {
    "en": "Softens a pause before deciding.",
    "ko": "결정 전에 잠깐 생각할 때.",
    "es": "Suaviza una pausa antes de decidir.",
    "ja": "決める前の間をやわらげる。"
   },
   "ex": [
    {
     "h": "让我想想……大概三千块。",
     "p": "Ràng wǒ xiǎngxiang… dàgài sānqiān kuài.",
     "t": {
      "en": "Let me think… about three thousand yuan.",
      "ko": "생각 좀 해 볼게요… 대략 3천 위안요.",
      "es": "Déjeme pensar… unos tres mil yuanes.",
      "ja": "考えてみます…だいたい3千元です。"
     }
    },
    {
     "h": "让我想想再回复你。",
     "p": "Ràng wǒ xiǎngxiang zài huífù nǐ.",
     "t": {
      "en": "Let me think and get back to you.",
      "ko": "생각해 보고 다시 답할게.",
      "es": "Déjeme pensarlo y le respondo.",
      "ja": "考えてから返事します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-157",
   "level": "daily",
   "formula": "我考虑一下",
   "pinyin": "wǒ kǎolǜ yíxià",
   "slot": {
    "en": "Let me consider it.",
    "ko": "좀 고려해 볼게요.",
    "es": "Déjeme considerarlo.",
    "ja": "検討させてください。"
   },
   "nuance": {
    "en": "Polite delay for a decision.",
    "ko": "결정을 공손히 늦출 때.",
    "es": "Aplazar la decisión con cortesía.",
    "ja": "決定を丁寧に保留する。"
   },
   "ex": [
    {
     "h": "价格我再考虑一下。",
     "p": "Jiàgé wǒ zài kǎolǜ yíxià.",
     "t": {
      "en": "Let me think about the price.",
      "ko": "가격은 좀 더 고려해 볼게요.",
      "es": "El precio, déjeme pensarlo.",
      "ja": "価格はもう少し検討させてください。"
     }
    },
    {
     "h": "我考虑一下，明天答复您。",
     "p": "Wǒ kǎolǜ yíxià, míngtiān dáfù nín.",
     "t": {
      "en": "I'll consider it and answer you tomorrow.",
      "ko": "고려해 보고 내일 답변드릴게요.",
      "es": "Lo pienso y le respondo mañana.",
      "ja": "検討して明日お返事します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-158",
   "level": "daily",
   "formula": "我们再商量一下",
   "pinyin": "wǒmen zài shāngliang yíxià",
   "slot": {
    "en": "Let's discuss it again (among us).",
    "ko": "우리 다시 상의해 볼게요.",
    "es": "Lo volvemos a hablar entre nosotros.",
    "ja": "もう一度相談させてください。"
   },
   "nuance": {
    "en": "商量 = discuss and decide together.",
    "ko": "商量 = 함께 의논해 정하다.",
    "es": "商量 = discutir y decidir juntos.",
    "ja": "商量＝一緒に相談して決める。"
   },
   "ex": [
    {
     "h": "这件事我们再商量一下。",
     "p": "Zhè jiàn shì wǒmen zài shāngliang yíxià.",
     "t": {
      "en": "We'll discuss this again.",
      "ko": "이 일은 다시 상의해 볼게요.",
      "es": "Lo volvemos a hablar.",
      "ja": "この件はもう一度相談します。"
     }
    },
    {
     "h": "好的，你们商量好告诉我。",
     "p": "Hǎo de, nǐmen shāngliang hǎo gàosu wǒ.",
     "t": {
      "en": "Okay, tell me once you've decided.",
      "ko": "네, 상의하고 알려 주세요.",
      "es": "Vale, avísenme cuando lo decidan.",
      "ja": "はい、相談して教えてください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-159",
   "level": "daily",
   "formula": "原则上 + [Sentence]",
   "pinyin": "yuánzé shàng + [Sentence]",
   "slot": {
    "en": "In principle, …",
    "ko": "원칙적으로 ~",
    "es": "En principio, …",
    "ja": "原則として〜"
   },
   "nuance": {
    "en": "Weaker yes: \"in principle\".",
    "ko": "원칙적으로는 가능하다는 여지.",
    "es": "Un sí más débil: «en principio».",
    "ja": "「原則として」という弱い肯定。"
   },
   "ex": [
    {
     "h": "原则上可以。",
     "p": "Yuánzé shàng kěyǐ.",
     "t": {
      "en": "In principle, yes.",
      "ko": "원칙적으로 가능해요.",
      "es": "En principio sí.",
      "ja": "原則として可能です。"
     }
    },
    {
     "h": "原则上我们同意。",
     "p": "Yuánzé shàng wǒmen tóngyì.",
     "t": {
      "en": "In principle, we agree.",
      "ko": "원칙적으로는 동의해요.",
      "es": "En principio estamos de acuerdo.",
      "ja": "原則として同意します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-160",
   "level": "daily",
   "formula": "一般来说 + [Sentence]",
   "pinyin": "yībān lái shuō + [Sentence]",
   "slot": {
    "en": "Generally speaking, …",
    "ko": "일반적으로 ~",
    "es": "En general, …",
    "ja": "一般的に〜"
   },
   "nuance": {
    "en": "一般来说 = generally speaking.",
    "ko": "一般来说 = 일반적으로.",
    "es": "一般来说 = en general.",
    "ja": "一般来说＝一般的に。"
   },
   "ex": [
    {
     "h": "一般来说，周末人很多。",
     "p": "Yībān lái shuō, zhōumò rén hěn duō.",
     "t": {
      "en": "Generally, weekends are crowded.",
      "ko": "일반적으로 주말엔 사람이 많아요.",
      "es": "En general, los fines de semana hay mucha gente.",
      "ja": "一般的に、週末は人が多いです。"
     }
    },
    {
     "h": "一般来说，三天能到。",
     "p": "Yībān lái shuō, sān tiān néng dào.",
     "t": {
      "en": "Generally it arrives in three days.",
      "ko": "보통 3일이면 도착해요.",
      "es": "Normalmente llega en tres días.",
      "ja": "一般的に3日で届きます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-161",
   "level": "daily",
   "formula": "按照规定 + [Sentence]",
   "pinyin": "ànzhào guīdìng + [Sentence]",
   "slot": {
    "en": "According to the rules, …",
    "ko": "규정에 따라 ~",
    "es": "Según la norma, …",
    "ja": "規定により〜"
   },
   "nuance": {
    "en": "规定 = rules / regulations.",
    "ko": "规定 = 규정.",
    "es": "规定 = norma.",
    "ja": "规定＝規定。"
   },
   "ex": [
    {
     "h": "按照规定，需要身份证。",
     "p": "Ànzhào guīdìng, xūyào shēnfènzhèng.",
     "t": {
      "en": "By rule, we need your ID.",
      "ko": "규정상 신분증이 필요해요.",
      "es": "Según la norma, hace falta el carné.",
      "ja": "規定により身分証が必要です。"
     }
    },
    {
     "h": "按照规定，不能退换。",
     "p": "Ànzhào guīdìng, bù néng tuìhuàn.",
     "t": {
      "en": "By rule, no returns.",
      "ko": "규정상 반품·환불은 안 돼요.",
      "es": "Según la norma, no se puede devolver.",
      "ja": "規定により返品できません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-162",
   "level": "daily",
   "formula": "对 + [Noun] + 来说",
   "pinyin": "duì + [Noun] + lái shuō",
   "slot": {
    "en": "For / as far as + noun + is concerned.",
    "ko": "~에게는·~의 경우",
    "es": "Para + sustantivo",
    "ja": "〜にとっては"
   },
   "nuance": {
    "en": "For [person], … — topic marker.",
    "ko": "주제 표지: ~에겐.",
    "es": "Marcador de tema: para …",
    "ja": "〜にとって。"
   },
   "ex": [
    {
     "h": "对我来说，价格很重要。",
     "p": "Duì wǒ lái shuō, jiàgé hěn zhòngyào.",
     "t": {
      "en": "For me, price is important.",
      "ko": "저에게는 가격이 중요해요.",
      "es": "Para mí, el precio es importante.",
      "ja": "私にとって価格は大事です。"
     }
    },
    {
     "h": "对游客来说，这里有点贵。",
     "p": "Duì yóukè lái shuō, zhèlǐ yǒudiǎn guì.",
     "t": {
      "en": "For tourists, this place is a bit pricey.",
      "ko": "관광객에게는 여기가 좀 비싸요.",
      "es": "Para los turistas, esto es algo caro.",
      "ja": "観光客には少し高いです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-163",
   "level": "daily",
   "formula": "从 + [Noun] + 来看",
   "pinyin": "cóng + [Noun] + lái kàn",
   "slot": {
    "en": "Judging from + noun.",
    "ko": "~로 볼 때",
    "es": "Visto desde …",
    "ja": "〜から見ると"
   },
   "nuance": {
    "en": "从…来看 = from the point of view of.",
    "ko": "从…来看 = ~의 관점에서.",
    "es": "Visto desde …",
    "ja": "〜から見ると。"
   },
   "ex": [
    {
     "h": "从价格来看，这个更合适。",
     "p": "Cóng jiàgé lái kàn, zhège gèng héshì.",
     "t": {
      "en": "Judging by price, this one fits better.",
      "ko": "가격으로 보면 이게 더 맞아요.",
      "es": "Visto por el precio, este conviene más.",
      "ja": "価格から見ると、こちらの方が合っています。"
     }
    },
    {
     "h": "从质量来看，还是这个好。",
     "p": "Cóng zhìliàng lái kàn, háishì zhège hǎo.",
     "t": {
      "en": "In terms of quality, this one is better.",
      "ko": "품질로 보면 역시 이게 좋아요.",
      "es": "Por calidad, este es mejor.",
      "ja": "品質から見ると、やはりこれがいいです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-164",
   "level": "daily",
   "formula": "以 + [Noun] + 为主",
   "pinyin": "yǐ + [Noun] + wéi zhǔ",
   "slot": {
    "en": "Mainly + noun.",
    "ko": "~를 위주로",
    "es": "Principalmente …",
    "ja": "〜を中心に"
   },
   "nuance": {
    "en": "以…为主 = mainly / centred on.",
    "ko": "以…为主 = ~을 중심으로.",
    "es": "以…为主 = principalmente.",
    "ja": "以…为主＝〜を中心に。"
   },
   "ex": [
    {
     "h": "我们以线上销售为主。",
     "p": "Wǒmen yǐ xiànshàng xiāoshòu wéi zhǔ.",
     "t": {
      "en": "We focus mainly on online sales.",
      "ko": "저희는 온라인 판매 위주예요.",
      "es": "Nos centramos en las ventas en línea.",
      "ja": "私たちはオンライン販売が中心です。"
     }
    },
    {
     "h": "早餐以中式为主。",
     "p": "Zǎocān yǐ Zhōngshì wéi zhǔ.",
     "t": {
      "en": "Breakfast is mainly Chinese-style.",
      "ko": "아침은 중식 위주예요.",
      "es": "El desayuno es sobre todo de estilo chino.",
      "ja": "朝食は中華中心です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-165",
   "level": "daily",
   "formula": "跟 + [Person] + 确认一下",
   "pinyin": "gēn + [Person] + quèrèn yíxià",
   "slot": {
    "en": "Check with + person.",
    "ko": "~와 확인해 보세요.",
    "es": "Confírmelo con …",
    "ja": "〜に確認してください。"
   },
   "nuance": {
    "en": "跟…确认 = verify with someone.",
    "ko": "跟…确认 = ~에게 확인하다.",
    "es": "跟…确认 = confirmar con alguien.",
    "ja": "跟…确认＝その人に確認する。"
   },
   "ex": [
    {
     "h": "我跟经理确认一下。",
     "p": "Wǒ gēn jīnglǐ quèrèn yíxià.",
     "t": {
      "en": "Let me confirm with the manager.",
      "ko": "매니저와 확인해 볼게요.",
      "es": "Lo confirmo con el gerente.",
      "ja": "マネージャーに確認します。"
     }
    },
    {
     "h": "请跟老板确认一下。",
     "p": "Qǐng gēn lǎobǎn quèrèn yíxià.",
     "t": {
      "en": "Please check with the boss.",
      "ko": "사장님과 확인해 주세요.",
      "es": "Confírmelo con el jefe.",
      "ja": "社長に確認してください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-166",
   "level": "daily",
   "formula": "由 + [Person] + 负责",
   "pinyin": "yóu + [Person] + fùzé",
   "slot": {
    "en": "… will be in charge (by person).",
    "ko": "~가 담당합니다.",
    "es": "Lo lleva + persona.",
    "ja": "〜が担当します。"
   },
   "nuance": {
    "en": "由 marks who is responsible in formal speech.",
    "ko": "由는 격식에서 담당자를 표시.",
    "es": "由 señala al responsable en tono formal.",
    "ja": "由は改まった表現で担当者を示す。"
   },
   "ex": [
    {
     "h": "这个项目由小王负责。",
     "p": "Zhège xiàngmù yóu Xiǎo Wáng fùzé.",
     "t": {
      "en": "Xiao Wang is in charge of this project.",
      "ko": "이 프로젝트는 샤오왕이 담당해요.",
      "es": "Xiao Wang se encarga de este proyecto.",
      "ja": "このプロジェクトは小王が担当します。"
     }
    },
    {
     "h": "接待由我负责。",
     "p": "Jiēdài yóu wǒ fùzé.",
     "t": {
      "en": "I'll handle the reception.",
      "ko": "접대는 제가 담당해요.",
      "es": "La recepción la llevo yo.",
      "ja": "応対は私が担当します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-167",
   "level": "daily",
   "formula": "交给 + [Person] + 处理",
   "pinyin": "jiāogěi + [Person] + chǔlǐ",
   "slot": {
    "en": "Hand it over to + person + to handle.",
    "ko": "~에게 맡겨 처리하다.",
    "es": "Pasar a … para que lo gestione.",
    "ja": "〜に任せて処理する。"
   },
   "nuance": {
    "en": "Hand off responsibility.",
    "ko": "책임을 넘길 때.",
    "es": "Transferir la responsabilidad.",
    "ja": "責任を渡す時。"
   },
   "ex": [
    {
     "h": "这件事交给小李处理吧。",
     "p": "Zhè jiàn shì jiāogěi Xiǎo Lǐ chǔlǐ ba.",
     "t": {
      "en": "Let's hand this to Xiao Li.",
      "ko": "이 일은 샤오리에게 맡기죠.",
      "es": "Dejemos que Xiao Li lo gestione.",
      "ja": "この件は小李に任せましょう。"
     }
    },
    {
     "h": "这个问题交给技术部处理。",
     "p": "Zhège wèntí jiāogěi jìshù bù chǔlǐ.",
     "t": {
      "en": "This issue goes to the tech team.",
      "ko": "이 문제는 기술부가 처리해요.",
      "es": "Este problema pasa al equipo técnico.",
      "ja": "この問題は技術部に任せます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-168",
   "level": "daily",
   "formula": "麻烦转告 + [Person]",
   "pinyin": "máfan zhuǎngào + [Person]",
   "slot": {
    "en": "Please pass the message on to + person.",
    "ko": "~에게 전해 주세요.",
    "es": "Por favor, dígale a …",
    "ja": "〜に伝えてもらえますか。"
   },
   "nuance": {
    "en": "转告 = pass a message along.",
    "ko": "转告 = 전언하다.",
    "es": "转告 = transmitir un mensaje.",
    "ja": "转告＝伝言する。"
   },
   "ex": [
    {
     "h": "麻烦转告经理，我晚点到。",
     "p": "Máfan zhuǎngào jīnglǐ, wǒ wǎndiǎn dào.",
     "t": {
      "en": "Please tell the manager I'll be a bit late.",
      "ko": "매니저에게 늦는다고 전해 주세요.",
      "es": "Dígale al gerente que llego un poco tarde.",
      "ja": "マネージャーに少し遅れるとお伝えください。"
     }
    },
    {
     "h": "麻烦转告他给我回个电话。",
     "p": "Máfan zhuǎngào tā gěi wǒ huí ge diànhuà.",
     "t": {
      "en": "Please tell him to call me back.",
      "ko": "그에게 전화 좀 달라고 전해 주세요.",
      "es": "Dígale que me devuelva la llamada.",
      "ja": "折り返し電話するようお伝えください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-169",
   "level": "daily",
   "formula": "请帮我转接 + [Noun]",
   "pinyin": "qǐng bāng wǒ zhuǎnjiē + [Noun]",
   "slot": {
    "en": "Please transfer me to + noun.",
    "ko": "~로 돌려 주세요.",
    "es": "Páseme con …, por favor.",
    "ja": "〜におつなぎください。"
   },
   "nuance": {
    "en": "Phone transfer: 转接总机, 经理.",
    "ko": "전화: 转接总机, 经理.",
    "es": "Teléfono: 转接总机, 经理.",
    "ja": "電話：转接总机・经理。"
   },
   "ex": [
    {
     "h": "请帮我转接经理。",
     "p": "Qǐng bāng wǒ zhuǎnjiē jīnglǐ.",
     "t": {
      "en": "Please put me through to the manager.",
      "ko": "매니저로 돌려 주세요.",
      "es": "Páseme con el gerente, por favor.",
      "ja": "マネージャーにおつなぎください。"
     }
    },
    {
     "h": "请帮我转接前台。",
     "p": "Qǐng bāng wǒ zhuǎnjiē qiántái.",
     "t": {
      "en": "Please transfer me to the front desk.",
      "ko": "프런트로 돌려 주세요.",
      "es": "Páseme con recepción, por favor.",
      "ja": "フロントにおつなぎください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-170",
   "level": "daily",
   "formula": "我想找 + [Person]",
   "pinyin": "wǒ xiǎng zhǎo + [Person]",
   "slot": {
    "en": "I'd like to speak to + person.",
    "ko": "~를 찾습니다·~분 계세요?",
    "es": "Quisiera hablar con …",
    "ja": "〜を探しています・お願いします。"
   },
   "nuance": {
    "en": "Phone opener: 我想找王经理.",
    "ko": "전화: 我想找王经理.",
    "es": "Teléfono: 我想找王经理.",
    "ja": "電話：我想找王经理。"
   },
   "ex": [
    {
     "h": "我想找王经理。",
     "p": "Wǒ xiǎng zhǎo Wáng jīnglǐ.",
     "t": {
      "en": "I'd like to speak to Manager Wang.",
      "ko": "왕 매니저님 찾습니다.",
      "es": "Quisiera hablar con el gerente Wang.",
      "ja": "王マネージャーをお願いします。"
     }
    },
    {
     "h": "请稍等，我帮您转接。",
     "p": "Qǐng shāo děng, wǒ bāng nín zhuǎnjiē.",
     "t": {
      "en": "One moment, I'll transfer you.",
      "ko": "잠시만요, 돌려 드릴게요.",
      "es": "Un momento, le transfiero.",
      "ja": "少々お待ちください、おつなぎします。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-171",
   "level": "daily",
   "formula": "您是哪位？",
   "pinyin": "nín shì nǎ wèi?",
   "slot": {
    "en": "May I ask who's calling?",
    "ko": "누구세요? (공손)",
    "es": "¿De parte de quién?",
    "ja": "どちら様ですか？"
   },
   "nuance": {
    "en": "Polite on the phone.",
    "ko": "전화에서 공손하게.",
    "es": "Cortés al teléfono.",
    "ja": "電話で丁寧に。"
   },
   "ex": [
    {
     "h": "您好，请问您是哪位？",
     "p": "Nín hǎo, qǐngwèn nín shì nǎ wèi?",
     "t": {
      "en": "Hello, may I ask who's calling?",
      "ko": "여보세요, 누구세요?",
      "es": "Hola, ¿con quién hablo?",
      "ja": "もしもし、どちら様ですか？"
     }
    },
    {
     "h": "我是小李，找王经理。",
     "p": "Wǒ shì Xiǎo Lǐ, zhǎo Wáng jīnglǐ.",
     "t": {
      "en": "This is Xiao Li, I'm looking for Manager Wang.",
      "ko": "샤오리입니다, 왕 매니저님 계세요?",
      "es": "Soy Xiao Li, busco al gerente Wang.",
      "ja": "小李です、王マネージャーをお願いします。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-172",
   "level": "daily",
   "formula": "我是 + [Name]，请问 + [Sentence]",
   "pinyin": "wǒ shì + [Name], qǐngwèn + [Sentence]",
   "slot": {
    "en": "This is + name; may I ask + sentence.",
    "ko": "~입니다, 실례지만 ~",
    "es": "Soy …; ¿me permite preguntar…?",
    "ja": "〜です、すみません、〜"
   },
   "nuance": {
    "en": "Phone self-introduction + question.",
    "ko": "전화 자기소개 + 질문.",
    "es": "Presentación telefónica + pregunta.",
    "ja": "電話の自己紹介＋質問。"
   },
   "ex": [
    {
     "h": "我是小李，请问您几点下班？",
     "p": "Wǒ shì Xiǎo Lǐ, qǐngwèn nín jǐ diǎn xiàbān?",
     "t": {
      "en": "This is Xiao Li — what time do you close?",
      "ko": "샤오리입니다, 몇 시에 퇴근하세요?",
      "es": "Soy Xiao Li, ¿a qué hora cierran?",
      "ja": "小李です、何時に閉まりますか？"
     }
    },
    {
     "h": "我是小王，请问王经理在吗？",
     "p": "Wǒ shì Xiǎo Wáng, qǐngwèn Wáng jīnglǐ zài ma?",
     "t": {
      "en": "This is Xiao Wang — is Manager Wang there?",
      "ko": "샤오왕입니다, 왕 매니저님 계신가요?",
      "es": "Soy Xiao Wang, ¿está el gerente Wang?",
      "ja": "小王です、王マネージャーはいらっしゃいますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-173",
   "level": "daily",
   "formula": "现在不方便接电话",
   "pinyin": "xiànzài bú fāngbiàn jiē diànhuà",
   "slot": {
    "en": "It's not a good time to take the call.",
    "ko": "지금 통화하기 어려워요.",
    "es": "Ahora no puedo atender el teléfono.",
    "ja": "今は電話に出られません。"
   },
   "nuance": {
    "en": "Polite excuse on the phone.",
    "ko": "전화에서 공손한 변명.",
    "es": "Excusa cortés al teléfono.",
    "ja": "電話での丁寧な言い訳。"
   },
   "ex": [
    {
     "h": "现在不方便接电话，我晚点回你。",
     "p": "Xiànzài bú fāngbiàn jiē diànhuà, wǒ wǎndiǎn huí nǐ.",
     "t": {
      "en": "Can't talk now — I'll call you back later.",
      "ko": "지금 통화가 어려워서 나중에 다시 걸게요.",
      "es": "Ahora no puedo hablar, te llamo luego.",
      "ja": "今は出られないので、後でかけ直します。"
     }
    },
    {
     "h": "我在开会，现在不方便接电话。",
     "p": "Wǒ zài kāihuì, xiànzài bú fāngbiàn jiē diànhuà.",
     "t": {
      "en": "I'm in a meeting and can't talk right now.",
      "ko": "회의 중이라 지금 통화가 어려워요.",
      "es": "Estoy en una reunión y no puedo hablar.",
      "ja": "会議中なので今は出られません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-174",
   "level": "daily",
   "formula": "我晚点 + [Verb] + 您",
   "pinyin": "wǒ wǎndiǎn + [Verb] + 您",
   "slot": {
    "en": "I'll + verb + you later.",
    "ko": "나중에 ~드릴게요.",
    "es": "Le + verbo + más tarde.",
    "ja": "後ほど〜いたします。"
   },
   "nuance": {
    "en": "晚点 = later; 您 makes it polite.",
    "ko": "晚点 = 나중에; 您은 공손.",
    "es": "晚点 = más tarde; 您 es cortés.",
    "ja": "晚点＝後で、您は丁寧。"
   },
   "ex": [
    {
     "h": "我晚点回您电话。",
     "p": "Wǒ wǎndiǎn huí nín diànhuà.",
     "t": {
      "en": "I'll call you back later.",
      "ko": "나중에 다시 전화드릴게요.",
      "es": "Le devuelvo la llamada más tarde.",
      "ja": "後ほどお電話いたします。"
     }
    },
    {
     "h": "我晚点发您地址。",
     "p": "Wǒ wǎndiǎn fā nín dìzhǐ.",
     "t": {
      "en": "I'll send you the address later.",
      "ko": "나중에 주소 보내 드릴게요.",
      "es": "Le mando la dirección más tarde.",
      "ja": "後ほど住所をお送りします。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-175",
   "level": "daily",
   "formula": "您打错了",
   "pinyin": "nín dǎ cuò le",
   "slot": {
    "en": "You dialed the wrong number.",
    "ko": "전화 잘못 거셨어요.",
    "es": "Se ha equivocado de número.",
    "ja": "おかけ間違いです。"
   },
   "nuance": {
    "en": "错 = wrong in 打错了.",
    "ko": "错 = 틀리다, 打错了 = 잘못 걸다.",
    "es": "错 = equivocado: 打错了.",
    "ja": "错＝間違い：打错了。"
   },
   "ex": [
    {
     "h": "不好意思，您打错了。",
     "p": "Bù hǎoyìsi, nín dǎ cuò le.",
     "t": {
      "en": "Sorry, wrong number.",
      "ko": "죄송하지만 전화 잘못 거셨어요.",
      "es": "Lo siento, se equivocó de número.",
      "ja": "すみません、おかけ間違いです。"
     }
    },
    {
     "h": "抱歉，我打错了。",
     "p": "Bàoqiàn, wǒ dǎ cuò le.",
     "t": {
      "en": "Sorry, I dialed wrong.",
      "ko": "죄송해요, 잘못 걸었어요.",
      "es": "Perdón, me equivoqué.",
      "ja": "すみません、間違えました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-176",
   "level": "daily",
   "formula": "信号不好",
   "pinyin": "xìnhào bù hǎo",
   "slot": {
    "en": "The signal is bad.",
    "ko": "신호가 안 좋아요.",
    "es": "La señal va mal.",
    "ja": "電波が悪いです。"
   },
   "nuance": {
    "en": "Signal / reception problem.",
    "ko": "신호·전파 문제.",
    "es": "Problema de señal.",
    "ja": "電波の調子が悪い。"
   },
   "ex": [
    {
     "h": "信号不好，我听不清。",
     "p": "Xìnhào bù hǎo, wǒ tīng bu qīng.",
     "t": {
      "en": "The signal is bad — I can't hear you clearly.",
      "ko": "신호가 안 좋아서 잘 안 들려요.",
      "es": "La señal va mal, no le oigo bien.",
      "ja": "電波が悪くてよく聞こえません。"
     }
    },
    {
     "h": "我这边信号不好，等一下。",
     "p": "Wǒ zhèbiān xìnhào bù hǎo, děng yíxià.",
     "t": {
      "en": "My signal is bad here — hang on.",
      "ko": "제 쪽 신호가 안 좋아요, 잠깐만요.",
      "es": "Aquí tengo mala señal, espere.",
      "ja": "こちらの電波が悪いです、ちょっと待って。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-177",
   "level": "daily",
   "formula": "请 + [Verb] + 一遍",
   "pinyin": "qǐng + [Verb] + yí biàn",
   "slot": {
    "en": "Please + verb + once more.",
    "ko": "다시 한번 ~해 주세요.",
    "es": "Por favor, + verbo + otra vez.",
    "ja": "もう一度〜してください。"
   },
   "nuance": {
    "en": "一遍 = once more; common on the phone.",
    "ko": "一遍 = 한 번 더; 전화에서 흔해요.",
    "es": "一遍 = otra vez; común al teléfono.",
    "ja": "一遍＝もう一度。電話でよく使う。"
   },
   "ex": [
    {
     "h": "请再说一遍。",
     "p": "Qǐng zài shuō yí biàn.",
     "t": {
      "en": "Please say that again.",
      "ko": "다시 한번 말씀해 주세요.",
      "es": "Repítalo, por favor.",
      "ja": "もう一度言ってください。"
     }
    },
    {
     "h": "请再念一遍。",
     "p": "Qǐng zài niàn yí biàn.",
     "t": {
      "en": "Please read it again.",
      "ko": "다시 한번 읽어 주세요.",
      "es": "Léalo otra vez, por favor.",
      "ja": "もう一度読んでください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-178",
   "level": "daily",
   "formula": "我们换个时间再聊",
   "pinyin": "wǒmen huàn ge shíjiān zài liáo",
   "slot": {
    "en": "Let's talk at another time.",
    "ko": "다른 시간에 다시 이야기해요.",
    "es": "Hablemos en otro momento.",
    "ja": "別の時間にまた話しましょう。"
   },
   "nuance": {
    "en": "换 = change; polite way to reschedule.",
    "ko": "换 = 바꾸다; 일정을 바꿀 때 공손.",
    "es": "换 = cambiar; cortés para reprogramar.",
    "ja": "换＝変える。予定変更で丁寧。"
   },
   "ex": [
    {
     "h": "现在不太方便，我们换个时间再聊。",
     "p": "Xiànzài bú tài fāngbiàn, wǒmen huàn ge shíjiān zài liáo.",
     "t": {
      "en": "Now's not great — let's talk another time.",
      "ko": "지금은 좀 어려우니 다른 시간에 얘기해요.",
      "es": "Ahora no es buen momento, hablemos otro día.",
      "ja": "今は難しいので、別の時に話しましょう。"
     }
    },
    {
     "h": "好的，我们换个时间再聊。",
     "p": "Hǎo de, wǒmen huàn ge shíjiān zài liáo.",
     "t": {
      "en": "Okay, let's talk another time.",
      "ko": "네, 다른 시간에 다시 얘기해요.",
      "es": "Vale, hablamos en otro momento.",
      "ja": "はい、また別の時に話しましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-179",
   "level": "daily",
   "formula": "会议 + 改到 + [Time]",
   "pinyin": "huìyì + gǎi dào + [Time]",
   "slot": {
    "en": "The meeting is moved to + time.",
    "ko": "회의를 ~로 옮기다.",
    "es": "La reunión se cambia a …",
    "ja": "会議は〜に変更。"
   },
   "nuance": {
    "en": "改到 = change to a new time.",
    "ko": "改到 = ~로 변경.",
    "es": "改到 = cambiar a.",
    "ja": "改到＝〜に変更。"
   },
   "ex": [
    {
     "h": "会议改到下午三点。",
     "p": "Huìyì gǎi dào xiàwǔ sān diǎn.",
     "t": {
      "en": "The meeting is moved to 3 p.m.",
      "ko": "회의를 오후 3시로 바꿨어요.",
      "es": "La reunión pasa a las tres de la tarde.",
      "ja": "会議は午後3時に変更です。"
     }
    },
    {
     "h": "会议改到明天上午。",
     "p": "Huìyì gǎi dào míngtiān shàngwǔ.",
     "t": {
      "en": "The meeting is moved to tomorrow morning.",
      "ko": "회의를 내일 오전으로 옮겼어요.",
      "es": "La reunión pasa a mañana por la mañana.",
      "ja": "会議は明日の午前に変更です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-180",
   "level": "daily",
   "formula": "时间 + 定在 + [Time]",
   "pinyin": "shíjiān + dìng zài + [Time]",
   "slot": {
    "en": "Set the time at + time.",
    "ko": "시간을 ~로 정하다.",
    "es": "Fijar la hora a las …",
    "ja": "時間は〜に設定。"
   },
   "nuance": {
    "en": "定在 = fix at a time or place.",
    "ko": "定在 = ~로 정하다.",
    "es": "定在 = fijar en.",
    "ja": "定在＝〜に設定する。"
   },
   "ex": [
    {
     "h": "时间定在周三下午两点。",
     "p": "Shíjiān dìng zài zhōusān xiàwǔ liǎng diǎn.",
     "t": {
      "en": "Time is set for Wednesday at 2 p.m.",
      "ko": "시간은 수요일 오후 2시로 정해요.",
      "es": "La hora queda fijada el miércoles a las dos.",
      "ja": "時間は水曜午後2時に決めます。"
     }
    },
    {
     "h": "时间定在这个周五。",
     "p": "Shíjiān dìng zài zhège zhōuwǔ.",
     "t": {
      "en": "Time is set for this Friday.",
      "ko": "시간은 이번 금요일로 정해요.",
      "es": "La hora queda fijada para este viernes.",
      "ja": "時間は今週の金曜です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-181",
   "level": "daily",
   "formula": "地点 + 定在 + [Place]",
   "pinyin": "dìdiǎn + dìng zài + [Place]",
   "slot": {
    "en": "Set the venue at + place.",
    "ko": "장소를 ~로 정하다.",
    "es": "El lugar se fija en …",
    "ja": "場所は〜に設定。"
   },
   "nuance": {
    "en": "地点 = location / venue.",
    "ko": "地点 = 장소.",
    "es": "地点 = lugar.",
    "ja": "地点＝場所。"
   },
   "ex": [
    {
     "h": "地点定在公司会议室。",
     "p": "Dìdiǎn dìng zài gōngsī huìyìshì.",
     "t": {
      "en": "Venue: the company meeting room.",
      "ko": "장소는 회사 회의실이에요.",
      "es": "Lugar: la sala de reuniones.",
      "ja": "場所は会社の会議室です。"
     }
    },
    {
     "h": "地点定在酒店大堂。",
     "p": "Dìdiǎn dìng zài jiǔdiàn dàtáng.",
     "t": {
      "en": "Venue: the hotel lobby.",
      "ko": "장소는 호텔 로비예요.",
      "es": "Lugar: el vestíbulo del hotel.",
      "ja": "場所はホテルのロビーです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-182",
   "level": "daily",
   "formula": "确认一下 + [Noun] + 的时间",
   "pinyin": "quèrèn yíxià + [Noun] + de shíjiān",
   "slot": {
    "en": "Let's confirm the time for + noun.",
    "ko": "~ 시간 좀 확인할게요.",
    "es": "Confirmemos la hora de …",
    "ja": "〜の時間を確認します。"
   },
   "nuance": {
    "en": "Noun = 会议, 面试, 预约.",
    "ko": "会议·面试·预约.",
    "es": "Sustantivo = 会议, 面试, 预约.",
    "ja": "名詞＝会议・面试・预约。"
   },
   "ex": [
    {
     "h": "确认一下会议的时间。",
     "p": "Quèrèn yíxià huìyì de shíjiān.",
     "t": {
      "en": "Let's confirm the meeting time.",
      "ko": "회의 시간을 확인해 볼게요.",
      "es": "Confirmemos la hora de la reunión.",
      "ja": "会議の時間を確認します。"
     }
    },
    {
     "h": "确认一下预约的时间。",
     "p": "Quèrèn yíxià yùyuē de shíjiān.",
     "t": {
      "en": "Let's confirm the appointment time.",
      "ko": "예약 시간을 확인해 볼게요.",
      "es": "Confirmemos la hora de la cita.",
      "ja": "予約の時間を確認します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-183",
   "level": "daily",
   "formula": "我 + [Time] + 有空",
   "pinyin": "wǒ + [Time] + yǒu kòng",
   "slot": {
    "en": "I have time + time.",
    "ko": "~에 시간 있어요.",
    "es": "Tengo tiempo + tiempo.",
    "ja": "〜は空いています。"
   },
   "nuance": {
    "en": "有空 = have time off.",
    "ko": "有空 = 시간이 있다.",
    "es": "有空 = tengo tiempo libre.",
    "ja": "有空＝時間がある。"
   },
   "ex": [
    {
     "h": "我明天下午有空。",
     "p": "Wǒ míngtiān xiàwǔ yǒu kòng.",
     "t": {
      "en": "I'm available tomorrow afternoon.",
      "ko": "내일 오후에 시간 있어요.",
      "es": "Tengo tiempo mañana por la tarde.",
      "ja": "明日の午後は空いています。"
     }
    },
    {
     "h": "我周三有空。",
     "p": "Wǒ zhōusān yǒu kòng.",
     "t": {
      "en": "I'm available on Wednesday.",
      "ko": "수요일에 시간 있어요.",
      "es": "Tengo tiempo el miércoles.",
      "ja": "水曜は空いています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-184",
   "level": "daily",
   "formula": "我 + [Time] + 没空",
   "pinyin": "wǒ + [Time] + méi kòng",
   "slot": {
    "en": "I'm busy + time.",
    "ko": "~에 시간 없어요.",
    "es": "No tengo tiempo + tiempo.",
    "ja": "〜は空いていません。"
   },
   "nuance": {
    "en": "没空 = have no time.",
    "ko": "没空 = 시간이 없다.",
    "es": "没空 = no tengo tiempo.",
    "ja": "没空＝時間がない。"
   },
   "ex": [
    {
     "h": "我周末没空。",
     "p": "Wǒ zhōumò méi kòng.",
     "t": {
      "en": "I'm busy this weekend.",
      "ko": "주말엔 시간 없어요.",
      "es": "Este fin de semana no tengo tiempo.",
      "ja": "週末は空いていません。"
     }
    },
    {
     "h": "我今天没空。",
     "p": "Wǒ jīntiān méi kòng.",
     "t": {
      "en": "I'm busy today.",
      "ko": "오늘은 시간 없어요.",
      "es": "Hoy no tengo tiempo.",
      "ja": "今日は時間がありません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-185",
   "level": "daily",
   "formula": "您什么时候方便？",
   "pinyin": "nín shénme shíhou fāngbiàn?",
   "slot": {
    "en": "When is convenient for you?",
    "ko": "언제 편하세요?",
    "es": "¿Cuándo le viene bien?",
    "ja": "いつがご都合よろしいですか？"
   },
   "nuance": {
    "en": "Lets the other person pick.",
    "ko": "상대가 시간을 고르게 해요.",
    "es": "Deja que el otro elija.",
    "ja": "相手に時間を選んでもらう。"
   },
   "ex": [
    {
     "h": "您什么时候方便？",
     "p": "Nín shénme shíhou fāngbiàn?",
     "t": {
      "en": "When would suit you?",
      "ko": "언제가 편하세요?",
      "es": "¿Cuándo le viene bien?",
      "ja": "いつご都合がよろしいですか？"
     }
    },
    {
     "h": "我都可以，您定吧。",
     "p": "Wǒ dōu kěyǐ, nín dìng ba.",
     "t": {
      "en": "I'm fine anytime — you choose.",
      "ko": "저는 다 괜찮아요, 정해 주세요.",
      "es": "Me va bien cualquier momento, usted elige.",
      "ja": "いつでも大丈夫です、お決めください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-186",
   "level": "daily",
   "formula": "下周三可以吗？",
   "pinyin": "xià zhōusān kěyǐ ma?",
   "slot": {
    "en": "Would next Wednesday work?",
    "ko": "다음 주 수요일 괜찮으세요?",
    "es": "¿Le va bien el miércoles que viene?",
    "ja": "来週の水曜でよろしいですか？"
   },
   "nuance": {
    "en": "Proposing a specific date politely.",
    "ko": "특정 날짜를 공손히 제안.",
    "es": "Proponer una fecha con cortesía.",
    "ja": "特定の日を丁寧に提案。"
   },
   "ex": [
    {
     "h": "下周三可以吗？",
     "p": "Xià zhōusān kěyǐ ma?",
     "t": {
      "en": "Does next Wednesday work?",
      "ko": "다음 주 수요일 괜찮으세요?",
      "es": "¿Le va bien el próximo miércoles?",
      "ja": "来週の水曜日でいかがですか？"
     }
    },
    {
     "h": "可以，下周三见。",
     "p": "Kěyǐ, xià zhōusān jiàn.",
     "t": {
      "en": "Sure, see you next Wednesday.",
      "ko": "네, 다음 주 수요일에 봐요.",
      "es": "Vale, nos vemos el miércoles.",
      "ja": "はい、来週の水曜に会いましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-187",
   "level": "daily",
   "formula": "我可能会 + [Verb] + 晚一点",
   "pinyin": "wǒ kěnéng huì + [Verb] + wǎn yìdiǎn",
   "slot": {
    "en": "I might + verb + a bit late.",
    "ko": "~이 조금 늦을 수 있어요.",
    "es": "Puede que + verbo + un poco tarde.",
    "ja": "少し遅れて〜するかもしれません。"
   },
   "nuance": {
    "en": "晚一点 = a little later.",
    "ko": "晚一点 = 조금 늦게.",
    "es": "晚一点 = un poco más tarde.",
    "ja": "晚一点＝少し遅く。"
   },
   "ex": [
    {
     "h": "我可能会到得晚一点。",
     "p": "Wǒ kěnéng huì dào de wǎn yìdiǎn.",
     "t": {
      "en": "I might arrive a bit late.",
      "ko": "조금 늦게 도착할 수도 있어요.",
      "es": "Puede que llegue un poco tarde.",
      "ja": "少し遅れて着くかもしれません。"
     }
    },
    {
     "h": "我可能会回复得晚一点。",
     "p": "Wǒ kěnéng huì huífù de wǎn yìdiǎn.",
     "t": {
      "en": "I might reply a bit late.",
      "ko": "답이 조금 늦을 수 있어요.",
      "es": "Puede que responda un poco tarde.",
      "ja": "返信が少し遅れるかもしれません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-188",
   "level": "daily",
   "formula": "不好意思，我要 + [Verb] + 一下",
   "pinyin": "bù hǎoyìsi, wǒ yào + [Verb] + yíxià",
   "slot": {
    "en": "Sorry, I need to + verb + for a moment.",
    "ko": "죄송해요, 잠깐 ~해야 해요.",
    "es": "Disculpe, tengo que + verbo + un momento.",
    "ja": "すみません、ちょっと〜します。"
   },
   "nuance": {
    "en": "Polite announcement of a brief action.",
    "ko": "잠깐 할 일을 공손히 알려요.",
    "es": "Anuncia una acción breve con cortesía.",
    "ja": "短い行動を丁寧に知らせる。"
   },
   "ex": [
    {
     "h": "不好意思，我要接一下电话。",
     "p": "Bù hǎoyìsi, wǒ yào jiē yíxià diànhuà.",
     "t": {
      "en": "Sorry, I need to take a call.",
      "ko": "죄송해요, 전화 좀 받을게요.",
      "es": "Disculpe, tengo que atender una llamada.",
      "ja": "すみません、電話に出ます。"
     }
    },
    {
     "h": "不好意思，我要离开一下。",
     "p": "Bù hǎoyìsi, wǒ yào líkāi yíxià.",
     "t": {
      "en": "Sorry, I have to step out for a moment.",
      "ko": "죄송해요, 잠깐 자리를 비울게요.",
      "es": "Disculpe, tengo que salir un momento.",
      "ja": "すみません、ちょっと席を外します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-189",
   "level": "daily",
   "formula": "感谢您的理解",
   "pinyin": "gǎnxiè nín de lǐjiě",
   "slot": {
    "en": "Thank you for your understanding.",
    "ko": "이해해 주셔서 감사합니다.",
    "es": "Gracias por su comprensión.",
    "ja": "ご理解ありがとうございます。"
   },
   "nuance": {
    "en": "Closing after an apology or delay.",
    "ko": "사과·지연 후 마무리.",
    "es": "Cierre tras una disculpa o retraso.",
    "ja": "お詫びや遅延の後の締め。"
   },
   "ex": [
    {
     "h": "给您带来不便，感谢您的理解。",
     "p": "Gěi nín dàilái búbiàn, gǎnxiè nín de lǐjiě.",
     "t": {
      "en": "Sorry for the inconvenience — thank you for understanding.",
      "ko": "불편을 드려 죄송합니다, 이해해 주셔서 감사합니다.",
      "es": "Perdone las molestias y gracias por su comprensión.",
      "ja": "ご不便をおかけしますが、ご理解ありがとうございます。"
     }
    },
    {
     "h": "感谢您的理解和支持。",
     "p": "Gǎnxiè nín de lǐjiě hé zhīchí.",
     "t": {
      "en": "Thank you for your understanding and support.",
      "ko": "이해와 성원에 감사드립니다.",
      "es": "Gracias por su comprensión y apoyo.",
      "ja": "ご理解とご支援に感謝します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-190",
   "level": "daily",
   "formula": "辛苦了",
   "pinyin": "xīnkǔ le",
   "slot": {
    "en": "Thanks for your hard work.",
    "ko": "수고했어요.",
    "es": "Buen trabajo / Gracias por el esfuerzo.",
    "ja": "お疲れさまです。"
   },
   "nuance": {
    "en": "Said to peers after work.",
    "ko": "동료에게 일 끝난 뒤.",
    "es": "Se dice a compañeros tras el trabajo.",
    "ja": "仕事の後で同僚に。"
   },
   "ex": [
    {
     "h": "辛苦了，早点休息。",
     "p": "Xīnkǔ le, zǎodiǎn xiūxi.",
     "t": {
      "en": "Good work — get some rest.",
      "ko": "수고했어요, 일찍 쉬세요.",
      "es": "Buen trabajo, descansa pronto.",
      "ja": "お疲れさま、早く休んでください。"
     }
    },
    {
     "h": "大家辛苦了！",
     "p": "Dàjiā xīnkǔ le!",
     "t": {
      "en": "Great work, everyone!",
      "ko": "다들 수고 많으셨어요!",
      "es": "¡Buen trabajo a todos!",
      "ja": "みなさんお疲れさまでした！"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-191",
   "level": "daily",
   "formula": "辛苦您了",
   "pinyin": "xīnkǔ nín le",
   "slot": {
    "en": "Thank you for your hard work (polite).",
    "ko": "수고 많으셨습니다.",
    "es": "Gracias por su esfuerzo (usted).",
    "ja": "お疲れさまでした。"
   },
   "nuance": {
    "en": "Politer 您 version for seniors or clients.",
    "ko": "윗사람·고객에게 쓰는 您 버전.",
    "es": "Versión con 您 para mayores o clientes.",
    "ja": "目上や顧客への您バージョン。"
   },
   "ex": [
    {
     "h": "这次辛苦您了。",
     "p": "Zhè cì xīnkǔ nín le.",
     "t": {
      "en": "Thank you for your hard work on this.",
      "ko": "이번에 수고 많으셨습니다.",
      "es": "Gracias por su esfuerzo en esto.",
      "ja": "今回はお疲れさまでした。"
     }
    },
    {
     "h": "一路辛苦您了。",
     "p": "Yílù xīnkǔ nín le.",
     "t": {
      "en": "Thank you for your efforts all the way.",
      "ko": "가는 길 수고 많으셨습니다.",
      "es": "Gracias por su esfuerzo en todo el camino.",
      "ja": "道中お疲れさまでした。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-192",
   "level": "daily",
   "formula": "拜托 + [Person] + 了",
   "pinyin": "bàituō + [Person] + le",
   "slot": {
    "en": "I'm counting on you, + person.",
    "ko": "~ 부탁드려요.",
    "es": "Cuento con usted, …",
    "ja": "〜さん、お願いします。"
   },
   "nuance": {
    "en": "拜托 = count on / ask a favour.",
    "ko": "拜托 = 부탁하다.",
    "es": "拜托 = contar con alguien.",
    "ja": "拜托＝頼む。"
   },
   "ex": [
    {
     "h": "这次就拜托你了。",
     "p": "Zhè cì jiù bàituō nǐ le.",
     "t": {
      "en": "I'm counting on you this time.",
      "ko": "이번 일 부탁해.",
      "es": "Esta vez cuento contigo.",
      "ja": "今回は頼んだよ。"
     }
    },
    {
     "h": "拜托王先生了。",
     "p": "Bàituō Wáng xiānsheng le.",
     "t": {
      "en": "I'll leave it to you, Mr. Wang.",
      "ko": "왕 선생님 부탁드립니다.",
      "es": "Se lo dejo a usted, Sr. Wang.",
      "ja": "王さん、お願いします。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-193",
   "level": "daily",
   "formula": "您太客气了",
   "pinyin": "nín tài kèqi le",
   "slot": {
    "en": "You're too kind.",
    "ko": "너무 겸손하시네요·별말씀을요.",
    "es": "Es usted muy amable.",
    "ja": "ご丁寧にありがとうございます。"
   },
   "nuance": {
    "en": "Response to a generous offer or gift.",
    "ko": "호의·선물에 대한 감사 응답.",
    "es": "Respuesta a un gesto generoso.",
    "ja": "親切な申し出や贈り物への返答。"
   },
   "ex": [
    {
     "h": "哎呀，您太客气了！",
     "p": "Āiyā, nín tài kèqi le!",
     "t": {
      "en": "Oh, you're too kind!",
      "ko": "아이고, 너무 그러지 마세요!",
      "es": "¡Oh, es usted muy amable!",
      "ja": "いやあ、ご丁寧に！"
     }
    },
    {
     "h": "一点小意思，不成敬意。",
     "p": "Yìdiǎn xiǎoyìsi, bù chéng jìngyì.",
     "t": {
      "en": "Just a small token, hardly worthy.",
      "ko": "작은 성의예요, 별거 아니에요.",
      "es": "Es solo un detalle, no es nada.",
      "ja": "ささやかな物ですが、お礼まで。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-194",
   "level": "daily",
   "formula": "哪里哪里",
   "pinyin": "nǎlǐ nǎlǐ",
   "slot": {
    "en": "Not at all / You flatter me.",
    "ko": "천만에요·별말씀을요.",
    "es": "Nada, no exagere.",
    "ja": "いえいえ、とんでもないです。"
   },
   "nuance": {
    "en": "Traditional humble reply to praise.",
    "ko": "칭찬에 겸손하게 답하는 전통 표현.",
    "es": "Respuesta humilde tradicional al elogio.",
    "ja": "褒め言葉への伝統的な謙遜の返し。"
   },
   "ex": [
    {
     "h": "您做得太好了！——哪里哪里。",
     "p": "Nín zuò de tài hǎo le! — Nǎlǐ nǎlǐ.",
     "t": {
      "en": "You did so well! — Not at all.",
      "ko": "너무 잘하셨어요! — 별말씀을요.",
      "es": "¡Lo hizo muy bien! — Nada, no exagere.",
      "ja": "お上手ですね！——いえいえ。"
     }
    },
    {
     "h": "哪里哪里，还差得远呢。",
     "p": "Nǎlǐ nǎlǐ, hái chà de yuǎn ne.",
     "t": {
      "en": "Not at all — I still have far to go.",
      "ko": "별말씀을요, 아직 멀었어요.",
      "es": "Nada, todavía me falta mucho.",
      "ja": "いえいえ、まだまだです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-195",
   "level": "daily",
   "formula": "应该的",
   "pinyin": "yīnggāi de",
   "slot": {
    "en": "It's my duty / It's only right.",
    "ko": "당연한 거예요.",
    "es": "Es mi deber.",
    "ja": "当然のことです。"
   },
   "nuance": {
    "en": "Modest reply to thanks.",
    "ko": "감사에 대한 겸손한 답.",
    "es": "Respuesta modesta al agradecimiento.",
    "ja": "感謝への謙虚な返し。"
   },
   "ex": [
    {
     "h": "谢谢您帮忙！——应该的。",
     "p": "Xièxie nín bāngmáng! — Yīnggāi de.",
     "t": {
      "en": "Thanks for your help! — Only doing my job.",
      "ko": "도와주셔서 감사합니다! — 당연한 거죠.",
      "es": "¡Gracias por su ayuda! — Es mi deber.",
      "ja": "手伝っていただきありがとう！——当然のことです。"
     }
    },
    {
     "h": "这是我应该做的。",
     "p": "Zhè shì wǒ yīnggāi zuò de.",
     "t": {
      "en": "This is what I ought to do.",
      "ko": "제가 해야 할 일이에요.",
      "es": "Es lo que debo hacer.",
      "ja": "当然のことをしたまでです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-196",
   "level": "daily",
   "formula": "我建议 + [Sentence]",
   "pinyin": "wǒ jiànyì + [Sentence]",
   "slot": {
    "en": "I suggest + sentence.",
    "ko": "~를 제안합니다.",
    "es": "Sugiero que + frase.",
    "ja": "〜することを提案します。"
   },
   "nuance": {
    "en": "建议 = suggest; business-formal.",
    "ko": "建议 = 제안하다; 업무 격식.",
    "es": "建议 = sugerir; formal.",
    "ja": "建议＝提案する。改まった表現。"
   },
   "ex": [
    {
     "h": "我建议先确认一下预算。",
     "p": "Wǒ jiànyì xiān quèrèn yíxià yùsuàn.",
     "t": {
      "en": "I suggest confirming the budget first.",
      "ko": "예산을 먼저 확인하는 걸 제안해요.",
      "es": "Sugiero confirmar primero el presupuesto.",
      "ja": "まず予算を確認することを提案します。"
     }
    },
    {
     "h": "我建议选第二个方案。",
     "p": "Wǒ jiànyì xuǎn dì-èr ge fāng'àn.",
     "t": {
      "en": "I suggest choosing the second plan.",
      "ko": "두 번째 방안을 고르는 게 좋겠어요.",
      "es": "Sugiero elegir el segundo plan.",
      "ja": "2つ目の案を選ぶことを提案します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-197",
   "level": "daily",
   "formula": "要不要考虑 + [Verb]？",
   "pinyin": "yào bú yào kǎolǜ + [Verb]?",
   "slot": {
    "en": "Would you consider + verb?",
    "ko": "~를 고려해 볼래요?",
    "es": "¿Consideraría + verbo?",
    "ja": "〜を検討してみませんか？"
   },
   "nuance": {
    "en": "Gentle suggestion without pressure.",
    "ko": "압박 없는 부드러운 제안.",
    "es": "Sugerencia suave sin presión.",
    "ja": "圧力のないやわらかい提案。"
   },
   "ex": [
    {
     "h": "要不要考虑换一家？",
     "p": "Yào bú yào kǎolǜ huàn yì jiā?",
     "t": {
      "en": "Would you consider trying another shop?",
      "ko": "다른 집으로 바꿔 보는 건 어때요?",
      "es": "¿Consideraría cambiar de lugar?",
      "ja": "別の店に変えてみませんか？"
     }
    },
    {
     "h": "要不要考虑一下这个方案？",
     "p": "Yào bú yào kǎolǜ yíxià zhège fāng'àn?",
     "t": {
      "en": "Would you consider this plan?",
      "ko": "이 방안도 고려해 보실래요?",
      "es": "¿Consideraría este plan?",
      "ja": "この案を検討してみませんか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-198",
   "level": "daily",
   "formula": "这样 + [Verb] + 比较好",
   "pinyin": "zhèyàng + [Verb] + bǐjiào hǎo",
   "slot": {
    "en": "It's better to + verb + this way.",
    "ko": "이렇게 ~하는 게 좋아요.",
    "es": "Es mejor + verbo + así.",
    "ja": "こう〜した方がいいです。"
   },
   "nuance": {
    "en": "比较好 = comparatively better — soft advice.",
    "ko": "比较好 = 비교적 좋다: 부드러운 조언.",
    "es": "比较好 = mejor, consejo suave.",
    "ja": "比较好＝比較的よい。やわらかい助言。"
   },
   "ex": [
    {
     "h": "这样安排比较好。",
     "p": "Zhèyàng ānpái bǐjiào hǎo.",
     "t": {
      "en": "It's better to arrange it this way.",
      "ko": "이렇게 준비하는 게 좋아요.",
      "es": "Es mejor organizarlo así.",
      "ja": "こう手配した方がいいです。"
     }
    },
    {
     "h": "这样写比较好。",
     "p": "Zhèyàng xiě bǐjiào hǎo.",
     "t": {
      "en": "It's better to write it this way.",
      "ko": "이렇게 쓰는 게 좋아요.",
      "es": "こう書いた方がいいです。",
      "ja": "Es mejor escribirlo así."
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-199",
   "level": "daily",
   "formula": "如果是我，我会 + [Verb]",
   "pinyin": "rúguǒ shì wǒ, wǒ huì + [Verb]",
   "slot": {
    "en": "If it were me, I would + verb.",
    "ko": "제라면 ~할 거예요.",
    "es": "Si fuera yo, + verbo.",
    "ja": "私だったら〜します。"
   },
   "nuance": {
    "en": "Soft way to give personal advice.",
    "ko": "개인 조언을 부드럽게.",
    "es": "Consejo personal suave.",
    "ja": "個人的な助言をやわらかく。"
   },
   "ex": [
    {
     "h": "如果是我，我会先问一下。",
     "p": "Rúguǒ shì wǒ, wǒ huì xiān wèn yíxià.",
     "t": {
      "en": "If it were me, I'd ask first.",
      "ko": "제라면 먼저 물어볼 거예요.",
      "es": "Si fuera yo, preguntaría primero.",
      "ja": "私だったら先に聞きます。"
     }
    },
    {
     "h": "如果是我，我会再等一下。",
     "p": "Rúguǒ shì wǒ, wǒ huì zài děng yíxià.",
     "t": {
      "en": "If it were me, I'd wait a bit longer.",
      "ko": "제라면 조금 더 기다릴 거예요.",
      "es": "Si fuera yo, esperaría un poco más.",
      "ja": "私だったらもう少し待ちます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-200",
   "level": "daily",
   "formula": "打扰您了，谢谢",
   "pinyin": "dǎrǎo nín le, xièxie",
   "slot": {
    "en": "Sorry to trouble you — thank you.",
    "ko": "번거롭게 해서 죄송해요, 감사합니다.",
    "es": "Perdone la molestia, gracias.",
    "ja": "お手数おかけしました、ありがとうございます。"
   },
   "nuance": {
    "en": "Warm closing after asking a favour.",
    "ko": "부탁 후 따뜻한 마무리.",
    "es": "Cierre cálido tras pedir un favor.",
    "ja": "お願いの後の温かい締め。"
   },
   "ex": [
    {
     "h": "打扰您了，谢谢。",
     "p": "Dǎrǎo nín le, xièxie.",
     "t": {
      "en": "Sorry to trouble you, thank you.",
      "ko": "번거롭게 해서 죄송해요, 감사합니다.",
      "es": "Perdone la molestia, gracias.",
      "ja": "お手数おかけしました、ありがとうございます。"
     }
    },
    {
     "h": "不客气，有问题再联系。",
     "p": "Bú kèqi, yǒu wèntí zài liánxì.",
     "t": {
      "en": "You're welcome — reach out if anything comes up.",
      "ko": "천만에요, 문제 있으면 연락하세요.",
      "es": "De nada, contacte si surge algo.",
      "ja": "どういたしまして、何かあればまた連絡してください。"
     }
    }
   ],
   "tier": "pro"
  }
 ]
});
