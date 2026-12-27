/* MalPop Chinese — 🌡️ Vibe Slider · Politeness Levels (50 everyday trios = 10 categories × 5).
   Each set has 3 social temperatures: casual (口语 · friends) → polite (礼貌 · travel standard) → formal (正式 · business).
   SAMPLE: the first situation in every category (10) · PRO: the other 40.
   Modular: window.MALPOP_ZH_VIBE_PACKS is an array — append packs with the same item shape to scale to 100.
   Fields: id, cat, scene{en,ko,es,ja}, levels[{zh, pinyin, t{en,ko,es,ja}, note{en,ko,es,ja}} ×3], tier(sample|pro).
   100% original; no textbook text. */
window.MALPOP_ZH_VIBE = {
 "version": 1,
 "packId": "vibe-50",
 "counts": {
  "total": 50,
  "sample": 10,
  "pro": 40
 },
 "sampleRule": "the first situation in every category is SAMPLE",
 "levels": [
  "casual",
  "polite",
  "formal"
 ],
 "categories": [
  {
   "id": "greeting",
   "icon": "👋",
   "tint": "sand",
   "name": {
    "en": "Greetings",
    "ko": "인사",
    "es": "Saludos",
    "ja": "あいさつ"
   }
  },
  {
   "id": "cafe",
   "icon": "☕",
   "tint": "coral",
   "name": {
    "en": "Cafe & Dining",
    "ko": "카페·식사",
    "es": "Cafetería y restaurante",
    "ja": "カフェ・食事"
   }
  },
  {
   "id": "shopping",
   "icon": "🛍️",
   "tint": "pink",
   "name": {
    "en": "Shopping",
    "ko": "쇼핑",
    "es": "Compras",
    "ja": "買い物"
   }
  },
  {
   "id": "request",
   "icon": "🙏",
   "tint": "sky",
   "name": {
    "en": "Requests",
    "ko": "부탁",
    "es": "Peticiones",
    "ja": "お願い"
   }
  },
  {
   "id": "refusal",
   "icon": "💦",
   "tint": "violet",
   "name": {
    "en": "Apology & Refusal",
    "ko": "사과·거절",
    "es": "Disculpa y negativa",
    "ja": "お詫び・断り"
   }
  },
  {
   "id": "friends",
   "icon": "💕",
   "tint": "pink",
   "name": {
    "en": "Friends & Dating",
    "ko": "친구·연애",
    "es": "Amistad y citas",
    "ja": "友達・デート"
   }
  },
  {
   "id": "work",
   "icon": "💼",
   "tint": "sky",
   "name": {
    "en": "Work & Business",
    "ko": "직장·비즈니스",
    "es": "Trabajo y negocios",
    "ja": "仕事・ビジネス"
   }
  },
  {
   "id": "phone",
   "icon": "📱",
   "tint": "mint",
   "name": {
    "en": "Phone & Messages",
    "ko": "전화·메시지",
    "es": "Teléfono y mensajes",
    "ja": "電話・メッセージ"
   }
  },
  {
   "id": "travel",
   "icon": "🚉",
   "tint": "sand",
   "name": {
    "en": "Travel & Taxi",
    "ko": "여행·택시",
    "es": "Viajes y taxi",
    "ja": "旅行・タクシー"
   }
  },
  {
   "id": "praise",
   "icon": "🌟",
   "tint": "gold",
   "name": {
    "en": "Thanks & Compliments",
    "ko": "감사·칭찬",
    "es": "Gracias y cumplidos",
    "ja": "お礼・ほめる"
   }
  }
 ],
 "items": [
  {
   "id": "vb-001",
   "cat": "greeting",
   "scene": {
    "en": "Running into a close friend you haven't seen in a while",
    "ko": "오랜만에 만난 친구를 만났을 때",
    "es": "Encontrarte con un amigo cercano después de mucho tiempo",
    "ja": "久しぶりに親しい友人に会ったとき"
   },
   "levels": [
    {
     "zh": "好久不见！最近怎么样？",
     "pinyin": "Hǎojiǔ bújiàn! Zuìjìn zěnmeyàng?",
     "t": {
      "en": "Long time no see! How've you been?",
      "ko": "오랜만이야! 요즘 어때?",
      "es": "¡Cuánto tiempo sin verte! ¿Cómo te va?",
      "ja": "久しぶり！最近どう？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "好久不见，您最近好吗？",
     "pinyin": "Hǎojiǔ bújiàn, nín zuìjìn hǎo ma?",
     "t": {
      "en": "Long time no see — how have you been?",
      "ko": "오랜만이에요, 요즘 잘 지내셨어요?",
      "es": "Cuánto tiempo, ¿cómo ha estado?",
      "ja": "お久しぶりです、お元気でしたか？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "久疏问候，您近来一切可好？",
     "pinyin": "Jiǔ shū wènhòu, nín jìnlái yíqiè kě hǎo?",
     "t": {
      "en": "You must excuse my long silence — I hope all is well with you.",
      "ko": "오랫동안 연락 못 드렸습니다. 그간 별고 없으셨습니까?",
      "es": "Disculpe mi larga ausencia; espero que todo vaya bien.",
      "ja": "ご無沙汰しております。お変わりありませんか。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-002",
   "cat": "greeting",
   "scene": {
    "en": "Greeting a neighbor in the morning",
    "ko": "아침에 이웃에게 인사",
    "es": "Saludar a un vecino por la mañana",
    "ja": "朝、隣人に挨拶する"
   },
   "levels": [
    {
     "zh": "早啊！出门了？",
     "pinyin": "Zǎo a! Chūmén le?",
     "t": {
      "en": "Morning! Heading out?",
      "ko": "좋은 아침! 나가?",
      "es": "¡Buenos días! ¿Sales?",
      "ja": "おはよう！出かけるの？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "早上好！今天天气不错。",
     "pinyin": "Zǎoshang hǎo! Jīntiān tiānqì búcuò.",
     "t": {
      "en": "Good morning! Nice weather today.",
      "ko": "좋은 아침이에요! 오늘 날씨 좋네요.",
      "es": "¡Buenos días! Hoy hace buen tiempo.",
      "ja": "おはようございます！いい天気ですね。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "早上好，您今天也早啊。",
     "pinyin": "Zǎoshang hǎo, nín jīntiān yě zǎo a.",
     "t": {
      "en": "Good morning — you're up early today as well.",
      "ko": "안녕하세요, 오늘도 일찍이시네요.",
      "es": "Buenos días, hoy también se ha levantado temprano.",
      "ja": "おはようございます、今日もお早いですね。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-003",
   "cat": "greeting",
   "scene": {
    "en": "Saying goodbye at the end of the day",
    "ko": "하루 일과를 마치고 헤어질 때",
    "es": "Despedirse al final del día",
    "ja": "一日の終わりに別れを言う"
   },
   "levels": [
    {
     "zh": "我先走了，明天见！",
     "pinyin": "Wǒ xiān zǒu le, míngtiān jiàn!",
     "t": {
      "en": "I'm heading off — see you tomorrow!",
      "ko": "나 먼저 갈게, 내일 봐!",
      "es": "Me voy ya, ¡hasta mañana!",
      "ja": "先に帰るね、また明日！"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "我先走了，明天见。",
     "pinyin": "Wǒ xiān zǒu le, míngtiān jiàn.",
     "t": {
      "en": "I'll be heading off now. See you tomorrow.",
      "ko": "먼저 들어갈게요. 내일 봬요.",
      "es": "Me retiro ya. Hasta mañana.",
      "ja": "お先に失礼します。また明日。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "今天辛苦了，我先告辞了。",
     "pinyin": "Jīntiān xīnkǔ le, wǒ xiān gàocí le.",
     "t": {
      "en": "Thank you for your hard work today. I'll take my leave now.",
      "ko": "오늘 수고 많으셨습니다. 먼저 실례하겠습니다.",
      "es": "Gracias por su trabajo de hoy. Me retiro.",
      "ja": "本日はお疲れさまでした。お先に失礼いたします。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-004",
   "cat": "greeting",
   "scene": {
    "en": "Introducing yourself to a new classmate",
    "ko": "새 반 친구에게 자기소개",
    "es": "Presentarte a un nuevo compañero de clase",
    "ja": "新しいクラスメイトに自己紹介する"
   },
   "levels": [
    {
     "zh": "我叫小李，你呢？",
     "pinyin": "Wǒ jiào Xiǎo Lǐ, nǐ ne?",
     "t": {
      "en": "I'm Xiao Li — you?",
      "ko": "난 샤오리야, 넌?",
      "es": "Me llamo Xiao Li, ¿y tú?",
      "ja": "小李です。あなたは？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "你好，我叫小李，很高兴认识你。",
     "pinyin": "Nǐ hǎo, wǒ jiào Xiǎo Lǐ, hěn gāoxìng rènshi nǐ.",
     "t": {
      "en": "Hi, I'm Xiao Li. Nice to meet you.",
      "ko": "안녕하세요, 샤오리라고 해요. 만나서 반가워요.",
      "es": "Hola, soy Xiao Li. Encantado de conocerte.",
      "ja": "こんにちは、小李と申します。お会いできてうれしいです。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "您好，我是小李，请多关照。",
     "pinyin": "Nín hǎo, wǒ shì Xiǎo Lǐ, qǐng duō guānzhào.",
     "t": {
      "en": "Hello, I'm Xiao Li. I look forward to working with you.",
      "ko": "안녕하세요, 샤오리입니다. 잘 부탁드립니다.",
      "es": "Hola, soy Xiao Li. Espero que trabajemos bien juntos.",
      "ja": "はじめまして、小李です。どうぞよろしくお願いいたします。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-005",
   "cat": "greeting",
   "scene": {
    "en": "Answering the phone from an unknown number",
    "ko": "모르는 번호로 걸려온 전화",
    "es": "Responder a una llamada de un número desconocido",
    "ja": "知らない番号からの電話に出る"
   },
   "levels": [
    {
     "zh": "喂，谁啊？",
     "pinyin": "Wéi, shéi a?",
     "t": {
      "en": "Hello, who's this?",
      "ko": "여보세요, 누구세요?",
      "es": "¿Dígame? ¿Quién es?",
      "ja": "もしもし、誰？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "喂，您好，请问是哪位？",
     "pinyin": "Wéi, nín hǎo, qǐngwèn shì nǎ wèi?",
     "t": {
      "en": "Hello, may I ask who's calling?",
      "ko": "여보세요, 안녕하세요. 어느 분이세요?",
      "es": "¿Dígame? ¿Con quién hablo?",
      "ja": "もしもし、どちら様ですか？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "您好，这里是李家，请问您找哪位？",
     "pinyin": "Nín hǎo, zhèlǐ shì Lǐ jiā, qǐngwèn nín zhǎo nǎ wèi?",
     "t": {
      "en": "Hello, this is the Li residence. May I ask whom you wish to speak to?",
      "ko": "안녕하세요, 리 씨 댁입니다. 누구를 찾으세요?",
      "es": "Buenas, le habla la casa de los Li. ¿A quién busca?",
      "ja": "はい、李家でございます。どなたをお探しでしょうか。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-006",
   "cat": "cafe",
   "scene": {
    "en": "Ordering a coffee at the counter",
    "ko": "카운터에서 커피 주문",
    "es": "Pedir un café en el mostrador",
    "ja": "カウンターでコーヒーを注文する"
   },
   "levels": [
    {
     "zh": "来杯冰美式。",
     "pinyin": "Lái bēi bīngměishì.",
     "t": {
      "en": "One iced Americano.",
      "ko": "아이스 아메리카노 한 잔.",
      "es": "Un americano con hielo.",
      "ja": "アイスアメリカーノ一つ。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "你好，我要一杯冰美式，谢谢。",
     "pinyin": "Nǐ hǎo, wǒ yào yì bēi bīngměishì, xièxie.",
     "t": {
      "en": "Hello, I'd like an iced Americano, please.",
      "ko": "안녕하세요, 아이스 아메리카노 한 잔 주세요.",
      "es": "Hola, quiero un americano con hielo, por favor.",
      "ja": "すみません、アイスアメリカーノを一杯ください。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "您好，麻烦给我一杯冰美式，谢谢。",
     "pinyin": "Nín hǎo, máfan gěi wǒ yì bēi bīngměishì, xièxie.",
     "t": {
      "en": "Good day, could I trouble you for an iced Americano? Thank you.",
      "ko": "안녕하세요, 번거롭지만 아이스 아메리카노 한 잔 부탁드립니다.",
      "es": "Buenos días, ¿me podría poner un americano con hielo? Gracias.",
      "ja": "こんにちは、恐れ入りますがアイスアメリカーノを一杯お願いします。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-007",
   "cat": "cafe",
   "scene": {
    "en": "Asking for the Wi-Fi password",
    "ko": "와이파이 비밀번호 묻기",
    "es": "Preguntar la contraseña del wifi",
    "ja": "Wi-Fiのパスワードを尋ねる"
   },
   "levels": [
    {
     "zh": "你家Wi-Fi密码多少？",
     "pinyin": "Nǐ jiā Wi-Fi mìmǎ duōshao?",
     "t": {
      "en": "What's your Wi-Fi password?",
      "ko": "너네 집 와이파이 비번 뭐야?",
      "es": "¿Cuál es la contraseña de tu wifi?",
      "ja": "Wi-Fiのパスワード何？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "请问Wi-Fi密码是多少？",
     "pinyin": "Qǐngwèn Wi-Fi mìmǎ shì duōshao?",
     "t": {
      "en": "Excuse me, what's the Wi-Fi password?",
      "ko": "와이파이 비밀번호가 뭐예요?",
      "es": "Disculpe, ¿cuál es la contraseña del wifi?",
      "ja": "すみません、Wi-Fiのパスワードは何ですか？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "不好意思，方便告知一下Wi-Fi密码吗？",
     "pinyin": "Bù hǎoyìsi, fāngbiàn gàozhī yíxià Wi-Fi mìmǎ ma?",
     "t": {
      "en": "Pardon me, would you mind sharing the Wi-Fi password?",
      "ko": "죄송하지만 와이파이 비밀번호를 알려 주실 수 있으신가요?",
      "es": "Perdone, ¿tendría la amabilidad de indicarme la contraseña del wifi?",
      "ja": "恐れ入りますが、Wi-Fiのパスワードを教えていただけますか？"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-008",
   "cat": "cafe",
   "scene": {
    "en": "Asking for the bill at a restaurant",
    "ko": "식당에서 계산하기",
    "es": "Pagar la cuenta en un restaurante",
    "ja": "レストランで会計する"
   },
   "levels": [
    {
     "zh": "我买单吧。",
     "pinyin": "Wǒ mǎidān ba.",
     "t": {
      "en": "I'll get it.",
      "ko": "내가 계산할게.",
      "es": "Invito yo.",
      "ja": "私が払うよ。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "服务员，买单，谢谢。",
     "pinyin": "Fúwùyuán, mǎidān, xièxie.",
     "t": {
      "en": "Excuse me, the bill, please.",
      "ko": "종업원, 계산서 주세요.",
      "es": "Camarero, la cuenta, por favor.",
      "ja": "すみません、お会計お願いします。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "您好，麻烦结一下账，谢谢。",
     "pinyin": "Nín hǎo, máfan jié yíxià zhàng, xièxie.",
     "t": {
      "en": "Good evening, could we have the bill, please?",
      "ko": "안녕하세요, 계산 좀 부탁드립니다.",
      "es": "Buenas noches, ¿nos trae la cuenta, por favor?",
      "ja": "こんばんは、お会計をお願いいたします。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-009",
   "cat": "cafe",
   "scene": {
    "en": "Asking whether a seat is available",
    "ko": "자리가 비었는지 묻기",
    "es": "Preguntar si hay sitio libre",
    "ja": "席が空いているか尋ねる"
   },
   "levels": [
    {
     "zh": "这儿有人吗？",
     "pinyin": "Zhèr yǒu rén ma?",
     "t": {
      "en": "Anyone sitting here?",
      "ko": "여기 자리 있어요?",
      "es": "¿Está libre esta mesa?",
      "ja": "ここ空いてる？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "请问这里有人吗？",
     "pinyin": "Qǐngwèn zhèlǐ yǒu rén ma?",
     "t": {
      "en": "Excuse me, is this seat taken?",
      "ko": "여기 자리 있나요?",
      "es": "Disculpe, ¿está ocupado este sitio?",
      "ja": "すみません、この席は空いていますか？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "您好，请问这张桌子有人预订吗？",
     "pinyin": "Nín hǎo, qǐngwèn zhè zhāng zhuōzi yǒu rén yùdìng ma?",
     "t": {
      "en": "Good evening, may I ask if this table is reserved?",
      "ko": "안녕하세요, 이 테이블 예약된 곳인가요?",
      "es": "Buenas noches, ¿esta mesa está reservada?",
      "ja": "こんばんは、このテーブルは予約されていますか？"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-010",
   "cat": "cafe",
   "scene": {
    "en": "Splitting the bill with friends",
    "ko": "친구와 더치페이",
    "es": "Dividir la cuenta con amigos",
    "ja": "友達と割り勘にする"
   },
   "levels": [
    {
     "zh": "咱们AA吧。",
     "pinyin": "Zánmen AA ba.",
     "t": {
      "en": "Let's split it.",
      "ko": "우리 더치페이하자.",
      "es": "Vamos a medias.",
      "ja": "割り勘にしよう。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "我们还是各付各的吧。",
     "pinyin": "Wǒmen háishi gè fù gè de ba.",
     "t": {
      "en": "Let's each pay our own, shall we?",
      "ko": "우리 각자 내는 게 좋겠어요.",
      "es": "Mejor pagamos cada uno lo suyo.",
      "ja": "それぞれ払うことにしましょう。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "这顿我们分开结账，可以吗？",
     "pinyin": "Zhè dùn wǒmen fēnkāi jiézhàng, kěyǐ ma?",
     "t": {
      "en": "Could we settle this meal separately?",
      "ko": "이번 식사는 각자 계산해도 될까요?",
      "es": "¿Podríamos pagar esta comida por separado?",
      "ja": "このお食事は別々にお会計してもよろしいでしょうか。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-011",
   "cat": "shopping",
   "scene": {
    "en": "Asking the price at a market stall",
    "ko": "시장에서 가격 묻기",
    "es": "Preguntar el precio en un puesto del mercado",
    "ja": "市場の屋台で値段を聞く"
   },
   "levels": [
    {
     "zh": "这个怎么卖？",
     "pinyin": "Zhège zěnme mài?",
     "t": {
      "en": "How much is this?",
      "ko": "이거 얼마야?",
      "es": "¿Cuánto cuesta esto?",
      "ja": "これいくら？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "请问这个怎么卖？",
     "pinyin": "Qǐngwèn zhège zěnme mài?",
     "t": {
      "en": "Excuse me, how much is this?",
      "ko": "이거 얼마예요?",
      "es": "Disculpe, ¿cuánto cuesta esto?",
      "ja": "すみません、これはいくらですか？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "您好，请问这个怎么卖？",
     "pinyin": "Nín hǎo, qǐngwèn zhège zěnme mài?",
     "t": {
      "en": "Good morning, could you tell me the price of this?",
      "ko": "안녕하세요, 이 물건 가격이 어떻게 되나요?",
      "es": "Buenos días, ¿me podría decir el precio de esto?",
      "ja": "こんにちは、こちらはおいくらでしょうか？"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-012",
   "cat": "shopping",
   "scene": {
    "en": "Asking for a discount",
    "ko": "깎아 달라고 요청하기",
    "es": "Pedir un descuento",
    "ja": "値引きを頼む"
   },
   "levels": [
    {
     "zh": "便宜点吧！",
     "pinyin": "Piányi diǎn ba!",
     "t": {
      "en": "Come on, make it cheaper!",
      "ko": "좀 깎아 줘!",
      "es": "¡Hazme un precio!",
      "ja": "安くしてよ！"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "可以便宜一点吗？",
     "pinyin": "Kěyǐ piányi yìdiǎn ma?",
     "t": {
      "en": "Could you make it a little cheaper?",
      "ko": "조금 깎아 주실 수 있어요?",
      "es": "¿Me lo podría dejar un poco más barato?",
      "ja": "もう少し安くしていただけますか？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "请问还有优惠空间吗？",
     "pinyin": "Qǐngwèn hái yǒu yōuhuì kōngjiān ma?",
     "t": {
      "en": "May I ask if there's any room for a discount?",
      "ko": "혹시 할인 여지가 있을까요?",
      "es": "¿Habría algún margen de descuento?",
      "ja": "割引の余地はございますか？"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-013",
   "cat": "shopping",
   "scene": {
    "en": "Asking to try on clothes",
    "ko": "옷 입어 보기",
    "es": "Pedir probarse ropa",
    "ja": "服を試着する"
   },
   "levels": [
    {
     "zh": "我能试试吗？",
     "pinyin": "Wǒ néng shìshi ma?",
     "t": {
      "en": "Can I try it on?",
      "ko": "입어 봐도 돼?",
      "es": "¿Puedo probármelo?",
      "ja": "試着していい？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "可以试穿一下吗？",
     "pinyin": "Kěyǐ shìchuān yíxià ma?",
     "t": {
      "en": "May I try it on?",
      "ko": "한번 입어 봐도 될까요?",
      "es": "¿Podría probármelo?",
      "ja": "試着してもよろしいですか？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "不好意思，这件可以先试穿吗？",
     "pinyin": "Bù hǎoyìsi, zhè jiàn kěyǐ xiān shìchuān ma?",
     "t": {
      "en": "Excuse me, may I try this piece on first?",
      "ko": "죄송하지만 이 옷 먼저 입어 봐도 될까요?",
      "es": "Disculpe, ¿podría probarme esta prenda primero?",
      "ja": "恐れ入りますが、こちらを試着してもよろしいでしょうか？"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-014",
   "cat": "shopping",
   "scene": {
    "en": "Returning an item and asking for a refund",
    "ko": "물건 반품과 환불 요청",
    "es": "Devolver un artículo y pedir reembolso",
    "ja": "返品して返金を頼む"
   },
   "levels": [
    {
     "zh": "这个能退吗？",
     "pinyin": "Zhège néng tuì ma?",
     "t": {
      "en": "Can I return this?",
      "ko": "이거 반품 돼?",
      "es": "¿Se puede devolver esto?",
      "ja": "これ返品できる？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "我想退一下这个，可以吗？",
     "pinyin": "Wǒ xiǎng tuì yíxià zhège, kěyǐ ma?",
     "t": {
      "en": "I'd like to return this, is that okay?",
      "ko": "이거 반품하고 싶은데 괜찮아요?",
      "es": "Quisiera devolver esto, ¿se puede?",
      "ja": "これを返品したいのですが、よろしいですか？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "您好，这件商品想办理退货，麻烦您了。",
     "pinyin": "Nín hǎo, zhè jiàn shāngpǐn xiǎng bànlǐ tuìhuò, máfan nín le.",
     "t": {
      "en": "Good day, I would like to return this item — sorry for the trouble.",
      "ko": "안녕하세요, 이 상품을 반품하고 싶습니다. 번거롭게 해 드려 죄송합니다.",
      "es": "Buenos días, desearía tramitar la devolución de este artículo. Disculpe las molestias.",
      "ja": "こんにちは、こちらの商品を返品したいのですが、お手数をおかけします。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-015",
   "cat": "shopping",
   "scene": {
    "en": "Asking for a receipt after paying",
    "ko": "결제 후 영수증 요청",
    "es": "Pedir el recibo tras pagar",
    "ja": "支払い後にレシートをもらう"
   },
   "levels": [
    {
     "zh": "给张收据呗。",
     "pinyin": "Gěi zhāng shōujù bei.",
     "t": {
      "en": "Can I get a receipt?",
      "ko": "영수증 좀 줘.",
      "es": "¿Me das el recibo?",
      "ja": "レシートちょうだい。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "麻烦给我一张收据，谢谢。",
     "pinyin": "Máfan gěi wǒ yì zhāng shōujù, xièxie.",
     "t": {
      "en": "Could I have a receipt, please?",
      "ko": "영수증 한 장 주세요.",
      "es": "¿Me da un recibo, por favor?",
      "ja": "レシートを一枚お願いします。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "您好，请问可以开具发票吗？",
     "pinyin": "Nín hǎo, qǐngwèn kěyǐ kāijù fāpiào ma?",
     "t": {
      "en": "Hello, could you issue an invoice for me?",
      "ko": "안녕하세요, 인보이스 발급이 가능한가요?",
      "es": "Hola, ¿sería posible emitir una factura?",
      "ja": "こんにちは、領収書を発行していただけますか？"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-016",
   "cat": "request",
   "scene": {
    "en": "Asking a passerby for directions",
    "ko": "지나가는 사람에게 길 묻기",
    "es": "Preguntar a un transeúnte cómo llegar",
    "ja": "通行人に道を尋ねる"
   },
   "levels": [
    {
     "zh": "地铁站往哪走？",
     "pinyin": "Dìtiězhàn wǎng nǎ zǒu?",
     "t": {
      "en": "Which way is the subway?",
      "ko": "지하철역 어느 쪽으로 가?",
      "es": "¿Por dónde se va al metro?",
      "ja": "地下鉄はどっち？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "不好意思，请问地铁站怎么走？",
     "pinyin": "Bù hǎoyìsi, qǐngwèn dìtiězhàn zěnme zǒu?",
     "t": {
      "en": "Excuse me, how do I get to the subway station?",
      "ko": "실례합니다, 지하철역은 어떻게 가요?",
      "es": "Disculpe, ¿cómo se llega a la estación de metro?",
      "ja": "すみません、地下鉄の駅はどう行けばいいですか？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "不好意思打扰一下，请问去地铁站该怎么走？",
     "pinyin": "Bù hǎoyìsi dǎrǎo yíxià, qǐngwèn qù dìtiězhàn gāi zěnme zǒu?",
     "t": {
      "en": "Pardon the interruption — could you direct me to the subway station?",
      "ko": "실례를 무릅쓰고 묻겠습니다. 지하철역으로 어떻게 가야 할까요?",
      "es": "Perdone la molestia, ¿podría indicarme cómo llegar a la estación de metro?",
      "ja": "お忙しいところ恐れ入りますが、地下鉄の駅へはどう行けばよろしいでしょうか？"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-017",
   "cat": "request",
   "scene": {
    "en": "Asking a colleague to help with a task",
    "ko": "동료에게 일 도와 달라고 부탁",
    "es": "Pedir ayuda a un colega con una tarea",
    "ja": "同僚に仕事の手伝いを頼む"
   },
   "levels": [
    {
     "zh": "帮我弄一下这个呗。",
     "pinyin": "Bāng wǒ nòng yíxià zhège bei.",
     "t": {
      "en": "Give me a hand with this, will you?",
      "ko": "이것 좀 도와줘.",
      "es": "Échame una mano con esto.",
      "ja": "これちょっと手伝って。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "可以帮我一下吗？",
     "pinyin": "Kěyǐ bāng wǒ yíxià ma?",
     "t": {
      "en": "Could you give me a hand?",
      "ko": "좀 도와주실 수 있어요?",
      "es": "¿Me podrías echar una mano?",
      "ja": "ちょっと手伝っていただけますか？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "不好意思，方便请您帮忙处理一下吗？",
     "pinyin": "Bù hǎoyìsi, fāngbiàn qǐng nín bāngmáng chǔlǐ yíxià ma?",
     "t": {
      "en": "Sorry to trouble you — might you be able to help me handle this?",
      "ko": "죄송합니다만, 잠깐 도와주실 수 있으신가요?",
      "es": "Disculpe, ¿tendría la amabilidad de ayudarme con esto?",
      "ja": "申し訳ありませんが、少しお手伝いいただけますか？"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-018",
   "cat": "request",
   "scene": {
    "en": "Asking someone to take a photo of you",
    "ko": "사진 좀 찍어 달라고 부탁",
    "es": "Pedir a alguien que te haga una foto",
    "ja": "写真を撮ってもらう"
   },
   "levels": [
    {
     "zh": "帮我们拍张照呗。",
     "pinyin": "Bāng wǒmen pāi zhāng zhào bei.",
     "t": {
      "en": "Snap a photo of us?",
      "ko": "우리 사진 좀 찍어 줘.",
      "es": "¿Nos haces una foto?",
      "ja": "写真撮ってくれる？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "可以帮我们拍张照片吗？",
     "pinyin": "Kěyǐ bāng wǒmen pāi zhāng zhàopiàn ma?",
     "t": {
      "en": "Could you take a photo of us?",
      "ko": "우리 사진 한 장 찍어 주실 수 있어요?",
      "es": "¿Podría hacernos una foto?",
      "ja": "写真を撮っていただけますか？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "打扰您一下，可以麻烦帮我们拍张照吗？",
     "pinyin": "Dǎrǎo nín yíxià, kěyǐ máfan bāng wǒmen pāi zhāng zhào ma?",
     "t": {
      "en": "Sorry to trouble you — could I ask you to take a photo of us?",
      "ko": "실례합니다, 우리 사진 한 장 부탁드려도 될까요?",
      "es": "Perdone la molestia, ¿me haría el favor de sacarnos una foto?",
      "ja": "お手数ですが、写真を一枚撮っていただけますか？"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-019",
   "cat": "request",
   "scene": {
    "en": "Asking for a glass of water at a restaurant",
    "ko": "식당에서 물 한 잔 부탁",
    "es": "Pedir un vaso de agua en un restaurante",
    "ja": "レストランで水を頼む"
   },
   "levels": [
    {
     "zh": "给我点水。",
     "pinyin": "Gěi wǒ diǎn shuǐ.",
     "t": {
      "en": "Some water, please.",
      "ko": "물 좀 줘.",
      "es": "Dame agua.",
      "ja": "水ちょうだい。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "可以给我一杯水吗？",
     "pinyin": "Kěyǐ gěi wǒ yì bēi shuǐ ma?",
     "t": {
      "en": "Could I have a glass of water?",
      "ko": "물 한 잔 주실 수 있어요?",
      "es": "¿Me trae un vaso de agua?",
      "ja": "お水を一杯いただけますか？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "您好，麻烦给我们倒杯水，谢谢。",
     "pinyin": "Nín hǎo, máfan gěi wǒmen dào bēi shuǐ, xièxie.",
     "t": {
      "en": "Hello, could you bring us some water, please?",
      "ko": "안녕하세요, 물 한 잔 부탁드립니다.",
      "es": "Hola, ¿nos podría traer agua, por favor?",
      "ja": "こんにちは、お水をいただけますでしょうか。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-020",
   "cat": "request",
   "scene": {
    "en": "Asking someone to speak more slowly",
    "ko": "천천히 말해 달라고 부탁",
    "es": "Pedir que hablen más despacio",
    "ja": "ゆっくり話してと頼む"
   },
   "levels": [
    {
     "zh": "说慢点，我听不懂。",
     "pinyin": "Shuō màn diǎn, wǒ tīng bù dǒng.",
     "t": {
      "en": "Slow down, I don't get it.",
      "ko": "천천히 말해, 못 알아듣겠어.",
      "es": "Habla más despacio, no te entiendo.",
      "ja": "ゆっくり話して、わからない。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "不好意思，可以说慢一点吗？",
     "pinyin": "Bù hǎoyìsi, kěyǐ shuō màn yìdiǎn ma?",
     "t": {
      "en": "Sorry, could you speak a little more slowly?",
      "ko": "죄송하지만 조금 천천히 말해 주실 수 있어요?",
      "es": "Perdón, ¿podría hablar un poco más despacio?",
      "ja": "すみません、もう少しゆっくり話していただけますか？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "抱歉，我的中文不太好，可以请您说慢一点吗？",
     "pinyin": "Bàoqiàn, wǒ de Zhōngwén bú tài hǎo, kěyǐ qǐng nín shuō màn yìdiǎn ma?",
     "t": {
      "en": "Apologies, my Chinese isn't very good — could you please speak more slowly?",
      "ko": "죄송합니다, 제 중국어가 서툴러서요. 조금만 천천히 말씀해 주시겠어요?",
      "es": "Disculpe, mi chino no es muy bueno: ¿podría hablar más despacio, por favor?",
      "ja": "申し訳ありません、中国語があまり得意ではなく。もう少しゆっくりお話しいただけますか？"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-021",
   "cat": "refusal",
   "scene": {
    "en": "Declining a street vendor's offer",
    "ko": "길거리 상인의 권유 거절",
    "es": "Rechazar la oferta de un vendedor callejero",
    "ja": "屋台の客引きを断る"
   },
   "levels": [
    {
     "zh": "不要，谢谢。",
     "pinyin": "Bú yào, xièxie.",
     "t": {
      "en": "No thanks.",
      "ko": "괜찮아요, 고마워요.",
      "es": "No, gracias.",
      "ja": "いりません、ありがとう。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "不用了，谢谢您。",
     "pinyin": "Bú yòng le, xièxie nín.",
     "t": {
      "en": "No need, thank you.",
      "ko": "필요 없어요, 감사합니다.",
      "es": "No hace falta, gracias.",
      "ja": "大丈夫です、ありがとうございます。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "谢谢您的好意，不过我不需要。",
     "pinyin": "Xièxie nín de hǎoyì, búguò wǒ bù xūyào.",
     "t": {
      "en": "Thank you for your kindness, but I don't need it.",
      "ko": "호의는 감사하지만 필요하지 않습니다.",
      "es": "Agradezco su amabilidad, pero no lo necesito.",
      "ja": "お心遣いありがとうございますが、結構です。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-022",
   "cat": "refusal",
   "scene": {
    "en": "Apologizing for being late",
    "ko": "지각해서 사과",
    "es": "Disculparse por llegar tarde",
    "ja": "遅刻を謝る"
   },
   "levels": [
    {
     "zh": "抱歉，来晚了。",
     "pinyin": "Bàoqiàn, lái wǎn le.",
     "t": {
      "en": "Sorry I'm late.",
      "ko": "미안, 늦었어.",
      "es": "Perdón, llego tarde.",
      "ja": "ごめん、遅れた。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "不好意思，我迟到了。",
     "pinyin": "Bù hǎoyìsi, wǒ chídào le.",
     "t": {
      "en": "Sorry, I'm late.",
      "ko": "죄송해요, 늦었어요.",
      "es": "Lo siento, llego tarde.",
      "ja": "すみません、遅れました。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "非常抱歉，让您久等了。",
     "pinyin": "Fēicháng bàoqiàn, ràng nín jiǔděng le.",
     "t": {
      "en": "I sincerely apologize for keeping you waiting.",
      "ko": "대단히 죄송합니다. 오래 기다리게 해서요.",
      "es": "Le pido mil disculpas por haberle hecho esperar.",
      "ja": "大変申し訳ございません。お待たせいたしました。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-023",
   "cat": "refusal",
   "scene": {
    "en": "Turning down an invitation to go out",
    "ko": "나가자는 초대 거절",
    "es": "Rechazar una invitación para salir",
    "ja": "遊びの誘いを断る"
   },
   "levels": [
    {
     "zh": "今天不去了，改天吧。",
     "pinyin": "Jīntiān bú qù le, gǎitiān ba.",
     "t": {
      "en": "Not today — another time.",
      "ko": "오늘은 안 갈게, 다음에.",
      "es": "Hoy no, otro día.",
      "ja": "今日は行かない、また今度ね。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "不好意思，今天有点事，下次吧。",
     "pinyin": "Bù hǎoyìsi, jīntiān yǒudiǎn shì, xiàcì ba.",
     "t": {
      "en": "Sorry, I have something on today — next time.",
      "ko": "미안해요, 오늘 좀 일이 있어서요. 다음에 해요.",
      "es": "Lo siento, hoy tengo algo que hacer. Otro día.",
      "ja": "すみません、今日はちょっと用事があって。また今度お願いします。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "非常感谢您的邀请，可惜今晚已有安排。",
     "pinyin": "Fēicháng gǎnxiè nín de yāoqǐng, kěxī jīnwǎn yǐ yǒu ānpái.",
     "t": {
      "en": "Thank you very much for the invitation, but unfortunately I already have plans tonight.",
      "ko": "초대해 주셔서 정말 감사하지만, 아쉽게도 오늘 저녁에는 선약이 있습니다.",
      "es": "Muchas gracias por la invitación, pero lamentablemente ya tengo planes esta noche.",
      "ja": "お誘いいただき誠にありがとうございますが、あいにく今夜は予定がございます。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-024",
   "cat": "refusal",
   "scene": {
    "en": "Saying no to extra spending",
    "ko": "추가 지출 거절",
    "es": "Negarse a un gasto extra",
    "ja": "追加の出費を断る"
   },
   "levels": [
    {
     "zh": "不买了，太贵。",
     "pinyin": "Bù mǎi le, tài guì.",
     "t": {
      "en": "Not buying it — too expensive.",
      "ko": "안 살래, 너무 비싸.",
      "es": "No lo compro, es caro.",
      "ja": "買わない、高すぎ。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "谢谢，不过这个就不用了。",
     "pinyin": "Xièxie, búguò zhège jiù bú yòng le.",
     "t": {
      "en": "Thanks, but I'll pass on this one.",
      "ko": "감사하지만 이건 괜찮아요.",
      "es": "Gracias, pero esto no lo necesito.",
      "ja": "ありがとうございます、でもこれはやめておきます。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "多谢推荐，目前暂不考虑。",
     "pinyin": "Duōxiè tuījiàn, mùqián zàn bù kǎolǜ.",
     "t": {
      "en": "Thank you for the recommendation, but I won't be considering it for now.",
      "ko": "추천해 주셔서 감사합니다만, 당분간 고려하지 않겠습니다.",
      "es": "Gracias por la recomendación; por ahora no lo consideraré.",
      "ja": "ご提案ありがとうございますが、現時点では見送らせていただきます。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-025",
   "cat": "refusal",
   "scene": {
    "en": "Politely ending a conversation",
    "ko": "대화를 정중히 마무리",
    "es": "Terminar una conversación con cortesía",
    "ja": "会話を丁寧に切り上げる"
   },
   "levels": [
    {
     "zh": "先不聊了，回头说。",
     "pinyin": "Xiān bù liáo le, huítóu shuō.",
     "t": {
      "en": "Gotta go, talk later.",
      "ko": "이만 갈게, 나중에 얘기해.",
      "es": "Lo dejo, hablamos luego.",
      "ja": "もう切るね、また後で。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "不好意思，我先去忙了，回头再聊。",
     "pinyin": "Bù hǎoyìsi, wǒ xiān qù máng le, huítóu zài liáo.",
     "t": {
      "en": "Sorry, I need to get back to something — let's talk later.",
      "ko": "죄송해요, 먼저 볼 일이 있어서요. 나중에 다시 얘기해요.",
      "es": "Lo siento, tengo que ocuparme de algo. Hablamos luego.",
      "ja": "すみません、少し用事があるので。また後で話しましょう。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "抱歉，我这边还有事要处理，改日再向您请教。",
     "pinyin": "Bàoqiàn, wǒ zhèbiān hái yǒu shì yào chǔlǐ, gǎirì zài xiàng nín qǐngjiào.",
     "t": {
      "en": "My apologies, I have matters to attend to — I'll consult you again another day.",
      "ko": "죄송합니다만 처리할 일이 있어서요. 다음에 다시 여쭙겠습니다.",
      "es": "Disculpe, tengo asuntos que atender; le consultaré otro día.",
      "ja": "恐れ入りますが、他に用事がございますので。また改めてご相談させてください。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-026",
   "cat": "friends",
   "scene": {
    "en": "Making a plan to hang out with friends",
    "ko": "친구와 놀기로 약속",
    "es": "Acordar un plan con amigos",
    "ja": "友達との約束"
   },
   "levels": [
    {
     "zh": "晚上一起吃饭？",
     "pinyin": "Wǎnshang yīqǐ chīfàn?",
     "t": {
      "en": "Dinner together tonight?",
      "ko": "저녁에 같이 밥 먹을래?",
      "es": "¿Cenamos juntos esta noche?",
      "ja": "今夜一緒にご飯どう？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "今晚有空吗？一起吃个饭吧。",
     "pinyin": "Jīnwǎn yǒu kòng ma? Yīqǐ chī ge fàn ba.",
     "t": {
      "en": "Do you have time tonight? Let's grab dinner.",
      "ko": "오늘 저녁 시간 있어요? 같이 밥 먹어요.",
      "es": "¿Tienes tiempo esta noche? Vamos a cenar.",
      "ja": "今夜空いてる？一緒にご飯でもどう？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "不知您今晚是否有空，想请您吃顿便饭。",
     "pinyin": "Bùzhī nín jīnwǎn shìfǒu yǒu kòng, xiǎng qǐng nín chī dùn biànfàn.",
     "t": {
      "en": "I wonder if you have time tonight — I'd like to invite you to a simple dinner.",
      "ko": "오늘 저녁 괜찮으신지요. 간단히 식사 대접하고 싶습니다.",
      "es": "¿Tendría disponibilidad esta noche? Me gustaría invitarle a cenar.",
      "ja": "今夜ご都合はいかがでしょうか。ささやかですが、お食事でもご一緒できればと思います。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-027",
   "cat": "friends",
   "scene": {
    "en": "Complimenting a friend's new haircut",
    "ko": "친구의 새 머리 스타일 칭찬",
    "es": "Halagar el nuevo corte de un amigo",
    "ja": "友達の新しい髪型をほめる"
   },
   "levels": [
    {
     "zh": "新发型不错啊！",
     "pinyin": "Xīn fàxíng búcuò a!",
     "t": {
      "en": "Nice new haircut!",
      "ko": "새 헤어스타일 좋은데!",
      "es": "¡Qué buen corte de pelo!",
      "ja": "新しい髪型いいね！"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "你的新发型很适合你。",
     "pinyin": "Nǐ de xīn fàxíng hěn shìhé nǐ.",
     "t": {
      "en": "Your new haircut really suits you.",
      "ko": "새 머리 스타일이 잘 어울려요.",
      "es": "Tu nuevo corte de pelo te queda muy bien.",
      "ja": "新しい髪型、とても似合ってますね。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "这个新发型显得您特别精神。",
     "pinyin": "Zhège xīn fàxíng xiǎnde nín tèbié jīngshen.",
     "t": {
      "en": "This new haircut makes you look especially sharp.",
      "ko": "새 머리 스타일이 아주 산뜻해 보이십니다.",
      "es": "Con este nuevo corte luce especialmente elegante.",
      "ja": "この新しい髪型、とてもお似合いですっきりされますね。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-028",
   "cat": "friends",
   "scene": {
    "en": "Comforting a friend who had a rough day",
    "ko": "힘든 하루를 보낸 친구 위로",
    "es": "Consolar a un amigo que tuvo un mal día",
    "ja": "つらい一日を過ごした友達をなぐさめる"
   },
   "levels": [
    {
     "zh": "别难过，有我呢。",
     "pinyin": "Bié nánguò, yǒu wǒ ne.",
     "t": {
      "en": "Don't be sad — I'm here.",
      "ko": "슬퍼하지 마, 내가 있잖아.",
      "es": "No estés triste, estoy aquí.",
      "ja": "落ち込まないで、私がいるよ。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "别太难过了，会好起来的。",
     "pinyin": "Bié tài nánguò le, huì hǎo qǐlái de.",
     "t": {
      "en": "Don't be too sad — things will get better.",
      "ko": "너무 슬퍼하지 마세요, 다 괜찮아질 거예요.",
      "es": "No te desanimes, todo mejorará.",
      "ja": "あまり落ち込まないで、きっと良くなりますよ。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "遇到这样的事一定很难受，如有需要请随时告诉我。",
     "pinyin": "Yùdào zhèyàng de shì yídìng hěn nánshòu, rú yǒu xūyào qǐng suíshí gàosu wǒ.",
     "t": {
      "en": "It must be painful to go through this; please tell me anytime if you need anything.",
      "ko": "이런 일을 겪으셔서 얼마나 힘드셨을지요. 필요하시면 언제든 말씀해 주세요.",
      "es": "Debe de ser muy duro pasar por esto; avíseme si necesita cualquier cosa.",
      "ja": "このようなことがおありでさぞお辛かったでしょう。何かあればいつでもおっしゃってください。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-029",
   "cat": "friends",
   "scene": {
    "en": "Asking someone out on a date",
    "ko": "데이트 신청",
    "es": "Invitar a alguien a salir",
    "ja": "デートに誘う"
   },
   "levels": [
    {
     "zh": "周末一起看电影？",
     "pinyin": "Zhōumò yīqǐ kàn diànyǐng?",
     "t": {
      "en": "Movie this weekend?",
      "ko": "주말에 같이 영화 볼래?",
      "es": "¿Vemos una película el fin de semana?",
      "ja": "週末一緒に映画どう？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "这个周末有空吗？想请你去看电影。",
     "pinyin": "Zhège zhōumò yǒu kòng ma? Xiǎng qǐng nǐ qù kàn diànyǐng.",
     "t": {
      "en": "Do you have time this weekend? I'd love to take you to a movie.",
      "ko": "이번 주말에 시간 있어요? 영화 보러 가고 싶어요.",
      "es": "¿Tienes planes este fin de semana? Me encantaría invitarte al cine.",
      "ja": "今週末はお時間ありますか？映画にご一緒したいのですが。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "不知您周末是否方便，想邀您一同观赏电影。",
     "pinyin": "Bùzhī nín zhōumò shìfǒu fāngbiàn, xiǎng yāo nín yìtóng guānshǎng diànyǐng.",
     "t": {
      "en": "I was wondering if you might be available this weekend — I'd be honored to invite you to see a film.",
      "ko": "주말에 괜찮으신지요. 함께 영화를 보시면 좋겠습니다.",
      "es": "¿Tendría disponibilidad el fin de semana? Me gustaría invitarle al cine.",
      "ja": "週末ご都合はいかがでしょうか。ご一緒に映画を観られれば幸いです。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-030",
   "cat": "friends",
   "scene": {
    "en": "Congratulating a friend on good news",
    "ko": "친구의 좋은 소식 축하",
    "es": "Felicitar a un amigo por una buena noticia",
    "ja": "友達の良い知らせを祝う"
   },
   "levels": [
    {
     "zh": "太棒了！恭喜啊！",
     "pinyin": "Tài bàng le! Gōngxǐ a!",
     "t": {
      "en": "Awesome! Congrats!",
      "ko": "대박! 축하해!",
      "es": "¡Genial! ¡Enhorabuena!",
      "ja": "すごい！おめでとう！"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "恭喜你！真替你高兴。",
     "pinyin": "Gōngxǐ nǐ! Zhēn tì nǐ gāoxìng.",
     "t": {
      "en": "Congratulations! I'm so happy for you.",
      "ko": "축하해요! 정말 기뻐요.",
      "es": "¡Felicidades! Me alegro mucho por ti.",
      "ja": "おめでとうございます！本当に良かったですね。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "衷心祝贺您，这是您应得的成果。",
     "pinyin": "Zhōngxīn zhùhè nín, zhè shì nín yīngdé de chéngguǒ.",
     "t": {
      "en": "My heartfelt congratulations — this result is well deserved.",
      "ko": "진심으로 축하드립니다. 당연히 받으실 성과입니다.",
      "es": "Mi más sincera enhorabuena: este logro es bien merecido.",
      "ja": "心よりお祝い申し上げます。まさにご努力の賜物ですね。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-031",
   "cat": "work",
   "scene": {
    "en": "Presenting an idea at a meeting",
    "ko": "회의에서 아이디어 발표",
    "es": "Presentar una idea en una reunión",
    "ja": "会議でアイデアを発表する"
   },
   "levels": [
    {
     "zh": "我有个想法，大家听听。",
     "pinyin": "Wǒ yǒu ge xiǎngfǎ, dàjiā tīngting.",
     "t": {
      "en": "I have an idea — hear me out.",
      "ko": "나 생각이 있는데 다들 들어 봐.",
      "es": "Tengo una idea, escuchad.",
      "ja": "アイデアがあるんだけど、聞いて。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "我有个想法，想跟大家讨论一下。",
     "pinyin": "Wǒ yǒu ge xiǎngfǎ, xiǎng gēn dàjiā tǎolùn yíxià.",
     "t": {
      "en": "I have an idea I'd like to discuss with everyone.",
      "ko": "생각이 하나 있는데 다 같이 논의해 보고 싶어요.",
      "es": "Tengo una idea que me gustaría comentar con todos.",
      "ja": "アイデアが一つあるので、皆さんと話し合いたいです。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "关于这个项目，我有一个初步方案，想向各位汇报。",
     "pinyin": "Guānyú zhège xiàngmù, wǒ yǒu yí ge chūbù fāng'àn, xiǎng xiàng gèwèi huìbào.",
     "t": {
      "en": "Regarding this project, I have a preliminary proposal I would like to present to you all.",
      "ko": "이 프로젝트와 관련해 초안을 하나 마련했습니다. 여러분께 보고드리고 싶습니다.",
      "es": "Sobre este proyecto, tengo una propuesta preliminar que quisiera presentarles.",
      "ja": "本プロジェクトにつきまして、素案がございますのでご報告させていただきます。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-032",
   "cat": "work",
   "scene": {
    "en": "Asking a coworker for a favor",
    "ko": "동료에게 부탁하기",
    "es": "Pedir un favor a un compañero",
    "ja": "同僚に頼みごとをする"
   },
   "levels": [
    {
     "zh": "帮我顶一下，谢了。",
     "pinyin": "Bāng wǒ dǐng yíxià, xiè le.",
     "t": {
      "en": "Cover for me, thanks.",
      "ko": "잠깐 좀 대신해 줘, 고마워.",
      "es": "Cúbreme un momento, gracias.",
      "ja": "ちょっと代わって、ありがと。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "能麻烦你帮我一下吗？",
     "pinyin": "Néng máfan nǐ bāng wǒ yíxià ma?",
     "t": {
      "en": "Could I trouble you to help me out?",
      "ko": "번거롭겠지만 좀 도와주실 수 있어요?",
      "es": "¿Te importaría echarme una mano?",
      "ja": "お手数ですが、少し手伝っていただけますか？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "不好意思，有个事情想请您协助一下。",
     "pinyin": "Bù hǎoyìsi, yǒu ge shìqing xiǎng qǐng nín xiézhù yíxià.",
     "t": {
      "en": "Sorry to bother you — there's a matter I'd like your assistance with.",
      "ko": "죄송합니다만, 협조를 부탁드릴 일이 하나 있습니다.",
      "es": "Disculpe, hay un asunto en el que me gustaría contar con su ayuda.",
      "ja": "恐れ入りますが、ご協力いただきたい件がございます。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-033",
   "cat": "work",
   "scene": {
    "en": "Confirming a meeting time by message",
    "ko": "문자로 회의 시간 확인",
    "es": "Confirmar la hora de una reunión por mensaje",
    "ja": "メッセージで会議の時間を確認する"
   },
   "levels": [
    {
     "zh": "明天几点见？",
     "pinyin": "Míngtiān jǐ diǎn jiàn?",
     "t": {
      "en": "What time tomorrow?",
      "ko": "내일 몇 시에 만나?",
      "es": "¿A qué hora mañana?",
      "ja": "明日何時に会う？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "请问明天的会议是几点？",
     "pinyin": "Qǐngwèn míngtiān de huìyì shì jǐ diǎn?",
     "t": {
      "en": "What time is tomorrow's meeting, please?",
      "ko": "내일 회의 몇 시예요?",
      "es": "¿A qué hora es la reunión de mañana?",
      "ja": "明日の会議は何時からでしょうか？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "您好，想跟您确认一下明天会议的具体时间。",
     "pinyin": "Nín hǎo, xiǎng gēn nín quèrèn yíxià míngtiān huìyì de jùtǐ shíjiān.",
     "t": {
      "en": "Hello, I'd like to confirm the exact time of tomorrow's meeting with you.",
      "ko": "안녕하세요, 내일 회의의 정확한 시간을 확인하고 싶습니다.",
      "es": "Hola, quisiera confirmar con usted la hora exacta de la reunión de mañana.",
      "ja": "こんにちは、明日の会議の正確な時間を確認させていただけますでしょうか。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-034",
   "cat": "work",
   "scene": {
    "en": "Leaving early and telling your boss",
    "ko": "사장님께 먼저 퇴근 말씀",
    "es": "Decirle al jefe que te vas antes",
    "ja": "上司に早退を伝える"
   },
   "levels": [
    {
     "zh": "我今天先撤了。",
     "pinyin": "Wǒ jīntiān xiān chè le.",
     "t": {
      "en": "I'm out of here today.",
      "ko": "나 오늘 먼저 간다.",
      "es": "Hoy me largo ya.",
      "ja": "今日は先に帰るね。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "领导，我今天有点事，先走了。",
     "pinyin": "Lǐngdǎo, wǒ jīntiān yǒudiǎn shì, xiān zǒu le.",
     "t": {
      "en": "Boss, I have something today, so I'm heading out first.",
      "ko": "팀장님, 오늘 일이 좀 있어서 먼저 가볼게요.",
      "es": "Jefe, hoy tengo algo, me voy ya.",
      "ja": "課長、今日は用事があるので先に失礼します。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "部长，抱歉，今天家中有事，需提前离开，工作已交接完毕。",
     "pinyin": "Bùzhǎng, bàoqiàn, jīntiān jiā zhōng yǒu shì, xū tíqián líkāi, gōngzuò yǐ jiāojiē wánbì.",
     "t": {
      "en": "Director, my apologies — I have a family matter today and must leave early; the work has been handed over.",
      "ko": "부장님, 죄송합니다. 오늘 집안에 일이 있어 먼저 퇴근해야 합니다. 업무는 인수인계를 마쳤습니다.",
      "es": "Director, disculpe: hoy tengo un asunto familiar y debo marcharme antes; el trabajo ya está entregado.",
      "ja": "部長、申し訳ございません。本日は家の用事で早退いたします。業務は引き継ぎ済みです。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-035",
   "cat": "work",
   "scene": {
    "en": "Asking for a raise",
    "ko": "급여 인상 요청",
    "es": "Pedir un aumento",
    "ja": "昇給を願い出る"
   },
   "levels": [
    {
     "zh": "老板，该涨点工资了吧？",
     "pinyin": "Lǎobǎn, gāi zhǎng diǎn gōngzī le ba?",
     "t": {
      "en": "Boss, time for a raise, right?",
      "ko": "사장님, 월급 좀 올려 주셔야죠?",
      "es": "Jefe, ya va siendo hora de un aumento, ¿no?",
      "ja": "社長、そろそろ給料上げてくれませんか？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "我想跟您谈谈调薪的事。",
     "pinyin": "Wǒ xiǎng gēn nín tántan tiáoxīn de shì.",
     "t": {
      "en": "I'd like to talk with you about a salary adjustment.",
      "ko": "급여 조정에 대해 말씀드리고 싶습니다.",
      "es": "Me gustaría hablar con usted sobre un ajuste salarial.",
      "ja": "給与の改定についてご相談したいことがあります。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "基于近期的业绩，希望能与您商谈一下薪资调整的可能。",
     "pinyin": "Jīyú jìnqī de yèjì, xīwàng néng yǔ nín shāngtán yíxià xīnzī tiáozhěng de kěnéng.",
     "t": {
      "en": "Based on recent results, I would appreciate the chance to discuss a possible salary adjustment with you.",
      "ko": "최근 성과를 바탕으로 급여 조정 가능성에 대해 상담드리고 싶습니다.",
      "es": "En vista de los resultados recientes, me gustaría tratar con usted una posible revisión salarial.",
      "ja": "近期の実績を踏まえ、給与改定の可能性についてご相談させていただければ幸いです。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-036",
   "cat": "phone",
   "scene": {
    "en": "Sending a quick update in a group chat",
    "ko": "단체 채팅방에서 간단히 알리기",
    "es": "Avisar rápido en un chat de grupo",
    "ja": "グループチャットで手短に連絡する"
   },
   "levels": [
    {
     "zh": "我到了，你们呢？",
     "pinyin": "Wǒ dào le, nǐmen ne?",
     "t": {
      "en": "I'm here — you?",
      "ko": "나 도착했어, 너희는?",
      "es": "Ya llegué, ¿y vosotros?",
      "ja": "着いたよ、みんなは？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "我已经到了，你们到了吗？",
     "pinyin": "Wǒ yǐjīng dào le, nǐmen dào le ma?",
     "t": {
      "en": "I've arrived. Have you all made it?",
      "ko": "저는 도착했어요. 다들 오셨어요?",
      "es": "Ya he llegado. ¿Han llegado?",
      "ja": "もう着きました。皆さんは着きましたか？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "各位好，我已到达现场，请知悉。",
     "pinyin": "Gèwèi hǎo, wǒ yǐ dàodá xiànchǎng, qǐng zhīxī.",
     "t": {
      "en": "Hello everyone, I have arrived on site — please take note.",
      "ko": "안녕하세요 여러분, 현장에 도착했습니다. 참고 부탁드립니다.",
      "es": "Buenos días a todos, ya he llegado al lugar; quedo a la espera.",
      "ja": "皆さま、会場に到着いたしましたのでご報告申し上げます。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-037",
   "cat": "phone",
   "scene": {
    "en": "Apologizing for a late reply to a message",
    "ko": "답장이 늦어 사과",
    "es": "Disculparse por responder tarde un mensaje",
    "ja": "返信が遅れたことを謝る"
   },
   "levels": [
    {
     "zh": "刚看到，抱歉啊！",
     "pinyin": "Gāng kàndào, bàoqiàn a!",
     "t": {
      "en": "Just saw this — sorry!",
      "ko": "방금 봤어, 미안!",
      "es": "¡Acabo de verlo, perdón!",
      "ja": "今見た、ごめん！"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "不好意思，刚才在忙，回复晚了。",
     "pinyin": "Bù hǎoyìsi, gāngcái zài máng, huífù wǎn le.",
     "t": {
      "en": "Sorry, I was busy just now — late reply.",
      "ko": "죄송해요, 아까 바빠서 답장이 늦었어요.",
      "es": "Lo siento, estaba ocupado y respondo tarde.",
      "ja": "すみません、さっき忙しくて返信が遅れました。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "抱歉，因会议未能及时回复，请您谅解。",
     "pinyin": "Bàoqiàn, yīn huìyì wèinéng jíshí huífù, qǐng nín liàngjiě.",
     "t": {
      "en": "My apologies for not replying in time due to a meeting — thank you for understanding.",
      "ko": "회의 중이라 제때 답장을 못 드렸습니다. 양해 부탁드립니다.",
      "es": "Disculpe la demora en responder por estar en una reunión; agradezco su comprensión.",
      "ja": "会議中につき返信が遅れましたことをお詫び申し上げます。ご容赦ください。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-038",
   "cat": "phone",
   "scene": {
    "en": "Telling a friend you'll call back later",
    "ko": "나중에 다시 전화하겠다고 말하기",
    "es": "Decir a un amigo que le devolverás la llamada",
    "ja": "後でかけ直すと伝える"
   },
   "levels": [
    {
     "zh": "现在不方便，等会儿打给你。",
     "pinyin": "Xiànzài bù fāngbiàn, děnghuìr dǎ gěi nǐ.",
     "t": {
      "en": "Not a good time — I'll call you back.",
      "ko": "지금 좀 그래, 이따 전화할게.",
      "es": "Ahora no puedo, te llamo luego.",
      "ja": "今ちょっと無理、後でかけ直すね。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "我现在不太方便，稍后给您回电。",
     "pinyin": "Wǒ xiànzài bú tài fāngbiàn, shāohòu gěi nín huídiàn.",
     "t": {
      "en": "I'm not quite able to talk now; I'll call you back shortly.",
      "ko": "지금은 통화하기 어려워요. 이따 다시 전화드릴게요.",
      "es": "Ahora no puedo hablar bien; le devolveré la llamada en un rato.",
      "ja": "今は少し話しづらいので、後ほどこちらからかけ直します。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "抱歉，我正在开会，稍后第一时间与您联系。",
     "pinyin": "Bàoqiàn, wǒ zhèngzài kāihuì, shāohòu dì-yī shíjiān yǔ nín liánxì.",
     "t": {
      "en": "Apologies, I'm in a meeting; I'll contact you as soon as possible afterwards.",
      "ko": "죄송합니다, 지금 회의 중이라요. 끝나는 대로 바로 연락드리겠습니다.",
      "es": "Disculpe, estoy en una reunión; me pondré en contacto con usted en cuanto termine.",
      "ja": "恐れ入りますが、ただいま会議中でございます。終わり次第、すぐにご連絡いたします。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-039",
   "cat": "phone",
   "scene": {
    "en": "Answering a video call from family",
    "ko": "가족의 영상 통화 받기",
    "es": "Responder a una videollamada de la familia",
    "ja": "家族からのビデオ通話に出る"
   },
   "levels": [
    {
     "zh": "喂，怎么了？",
     "pinyin": "Wéi, zěnme le?",
     "t": {
      "en": "Hey, what's up?",
      "ko": "여보세요, 무슨 일이야?",
      "es": "¿Sí? ¿Qué pasa?",
      "ja": "もしもし、どうしたの？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "喂，妈，有事吗？",
     "pinyin": "Wéi, mā, yǒu shì ma?",
     "t": {
      "en": "Hi Mom, is everything okay?",
      "ko": "여보세요, 엄마, 무슨 일이세요?",
      "es": "¿Sí, mamá? ¿Pasa algo?",
      "ja": "もしもし、お母さん、どうしたの？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "您好，我现在方便接听，请问有什么事？",
     "pinyin": "Nín hǎo, wǒ xiànzài fāngbiàn jiētīng, qǐngwèn yǒu shénme shì?",
     "t": {
      "en": "Hello, I'm able to talk now — how may I help you?",
      "ko": "안녕하세요, 지금 통화 가능합니다. 무슨 일이신가요?",
      "es": "Hola, ahora puedo atenderle. ¿En qué puedo ayudarle?",
      "ja": "こんにちは、ただいま通話可能です。どのようなご用件でしょうか？"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-040",
   "cat": "phone",
   "scene": {
    "en": "Leaving a voicemail message",
    "ko": "음성 메시지 남기기",
    "es": "Dejar un mensaje de voz",
    "ja": "ボイスメッセージを残す"
   },
   "levels": [
    {
     "zh": "回来给我回个电话。",
     "pinyin": "Huílái gěi wǒ huí ge diànhuà.",
     "t": {
      "en": "Call me back when you're back.",
      "ko": "돌아오면 전화해.",
      "es": "Llámame cuando vuelvas.",
      "ja": "戻ったら電話して。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "您好，方便的时候请给我回个电话，谢谢。",
     "pinyin": "Nín hǎo, fāngbiàn de shíhou qǐng gěi wǒ huí ge diànhuà, xièxie.",
     "t": {
      "en": "Hello, please call me back when convenient. Thank you.",
      "ko": "안녕하세요, 편하실 때 전화 한 번 주세요. 감사합니다.",
      "es": "Hola, llámeme cuando le venga bien, gracias.",
      "ja": "こんにちは、ご都合の良いときに折り返しお電話ください。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "您好，我是小李，麻烦您看到留言后尽快与我联系。",
     "pinyin": "Nín hǎo, wǒ shì Xiǎo Lǐ, máfan nín kàndào liúyán hòu jǐnkuài yǔ wǒ liánxì.",
     "t": {
      "en": "Hello, this is Xiao Li. Please contact me as soon as you see this message.",
      "ko": "안녕하세요, 샤오리입니다. 메시지를 보신 후 되도록 빨리 연락 부탁드립니다.",
      "es": "Hola, soy Xiao Li. Le agradecería que me contactara cuanto antes tras ver este mensaje.",
      "ja": "こんにちは、小李でございます。メッセージをご覧になりましたら、お早めにご連絡いただけますと幸いです。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-041",
   "cat": "travel",
   "scene": {
    "en": "Hailing a taxi on the street",
    "ko": "길에서 택시 잡기",
    "es": "Parar un taxi en la calle",
    "ja": "道でタクシーを拾う"
   },
   "levels": [
    {
     "zh": "师傅，去机场！",
     "pinyin": "Shīfu, qù jīchǎng!",
     "t": {
      "en": "Driver, airport!",
      "ko": "기사님, 공항이요!",
      "es": "¡Chofer, al aeropuerto!",
      "ja": "運転手さん、空港まで！"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "师傅，麻烦去机场，谢谢。",
     "pinyin": "Shīfu, máfan qù jīchǎng, xièxie.",
     "t": {
      "en": "Could you take me to the airport, please?",
      "ko": "기사님, 공항으로 가 주세요.",
      "es": "¿Me lleva al aeropuerto, por favor?",
      "ja": "すみません、空港までお願いします。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "您好，麻烦送我到机场，赶时间，谢谢。",
     "pinyin": "Nín hǎo, máfan sòng wǒ dào jīchǎng, gǎn shíjiān, xièxie.",
     "t": {
      "en": "Good day, please take me to the airport — I'm in a bit of a rush, thank you.",
      "ko": "안녕하세요, 시간이 촉박해서 공항으로 부탁드립니다.",
      "es": "Buenos días, lléveme al aeropuerto, por favor, voy con algo de prisa.",
      "ja": "こんにちは、時間が押しておりますので空港までお願いします。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-042",
   "cat": "travel",
   "scene": {
    "en": "Asking the taxi driver to stop here",
    "ko": "택시에서 여기서 세워 달라고 하기",
    "es": "Pedir al taxista que pare aquí",
    "ja": "タクシーでここで止めてもらう"
   },
   "levels": [
    {
     "zh": "前面停就行。",
     "pinyin": "Qiánmiàn tíng jiù xíng.",
     "t": {
      "en": "Just stop up ahead.",
      "ko": "앞에서 세워 주면 돼.",
      "es": "Pare más adelante.",
      "ja": "前で止めて。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "麻烦在前面路口停一下。",
     "pinyin": "Máfan zài qiánmiàn lùkǒu tíng yíxià.",
     "t": {
      "en": "Please stop at the intersection ahead.",
      "ko": "앞 교차로에서 세워 주세요.",
      "es": "Pare en el cruce de delante, por favor.",
      "ja": "前の交差点で止めてください。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "不好意思，请在前方路口靠边停车，谢谢。",
     "pinyin": "Bù hǎoyìsi, qǐng zài qiánfāng lùkǒu kào biān tíngchē, xièxie.",
     "t": {
      "en": "Excuse me, please pull over at the intersection ahead. Thank you.",
      "ko": "죄송합니다만, 앞쪽 교차로에서 갓길에 세워 주세요.",
      "es": "Disculpe, deténgase a un lado en el cruce de más adelante, por favor.",
      "ja": "恐れ入りますが、前方の交差点で路肩に停めていただけますか。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-043",
   "cat": "travel",
   "scene": {
    "en": "Checking in at a hotel front desk",
    "ko": "호텔 프런트 체크인",
    "es": "Hacer el check-in en la recepción del hotel",
    "ja": "ホテルのフロントでチェックイン"
   },
   "levels": [
    {
     "zh": "我订了房，姓李。",
     "pinyin": "Wǒ dìng le fáng, xìng Lǐ.",
     "t": {
      "en": "I booked a room — Li.",
      "ko": "방 예약했는데, 리라고 해요.",
      "es": "Reservé una habitación, Li.",
      "ja": "予約した李です。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "你好，我订了房间，名字是李明。",
     "pinyin": "Nǐ hǎo, wǒ dìng le fángjiān, míngzi shì Lǐ Míng.",
     "t": {
      "en": "Hi, I have a reservation under Li Ming.",
      "ko": "안녕하세요, 방을 예약했는데 이름은 리밍입니다.",
      "es": "Hola, tengo una reserva a nombre de Li Ming.",
      "ja": "こんにちは、予約した李明です。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "您好，我事先预订了房间，这是护照和确认信。",
     "pinyin": "Nín hǎo, wǒ shìxiān yùdìng le fángjiān, zhè shì hùzhào hé quèrènxìn.",
     "t": {
      "en": "Good evening, I have a reservation; here are my passport and confirmation letter.",
      "ko": "안녕하세요, 사전에 객실을 예약했습니다. 여권과 확인서입니다.",
      "es": "Buenas noches, tengo una reserva; aquí tiene mi pasaporte y la confirmación.",
      "ja": "こんばんは、事前に予約しております。パスポートと確認書でございます。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-044",
   "cat": "travel",
   "scene": {
    "en": "Asking how to get to a tourist spot",
    "ko": "관광지 가는 길 묻기",
    "es": "Preguntar cómo llegar a un lugar turístico",
    "ja": "観光地への行き方を尋ねる"
   },
   "levels": [
    {
     "zh": "去长城坐什么车？",
     "pinyin": "Qù Chángchéng zuò shénme chē?",
     "t": {
      "en": "What do I take to the Great Wall?",
      "ko": "만리장성에 무슨 차 타고 가?",
      "es": "¿Qué transporte va a la Gran Muralla?",
      "ja": "万里の長城は何で行く？"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "请问去长城要坐什么车？",
     "pinyin": "Qǐngwèn qù Chángchéng yào zuò shénme chē?",
     "t": {
      "en": "Excuse me, what transport should I take to the Great Wall?",
      "ko": "만리장성에 가려면 무슨 차를 타야 해요?",
      "es": "Disculpe, ¿qué transporte debo tomar para la Gran Muralla?",
      "ja": "すみません、万里の長城へは何に乗ればいいですか？"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "您好，请问前往长城乘坐哪种交通工具最为便捷？",
     "pinyin": "Nín hǎo, qǐngwèn qiánwǎng Chángchéng chéngzuò nǎ zhǒng jiāotōng gōngjù zuì wéi biànjié?",
     "t": {
      "en": "Good day, could you advise which transport is the most convenient to the Great Wall?",
      "ko": "안녕하세요, 만리장성까지 어떤 교통수단이 가장 편리한가요?",
      "es": "Buenos días, ¿cuál es el transporte más cómodo para ir a la Gran Muralla?",
      "ja": "こんにちは、万里の長城へはどの交通手段が最も便利でしょうか。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-045",
   "cat": "travel",
   "scene": {
    "en": "Buying a ticket at the station counter",
    "ko": "역 창구에서 표 사기",
    "es": "Comprar un billete en la taquilla",
    "ja": "駅の窓口で切符を買う"
   },
   "levels": [
    {
     "zh": "两张去上海的高铁。",
     "pinyin": "Liǎng zhāng qù Shànghǎi de gāotiě.",
     "t": {
      "en": "Two high-speed tickets to Shanghai.",
      "ko": "상하이 가는 고속철 두 장.",
      "es": "Dos trenes de alta velocidad a Shanghái.",
      "ja": "上海行きの高速鉄道を二枚。"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "你好，我想买两张去上海的高铁票。",
     "pinyin": "Nǐ hǎo, wǒ xiǎng mǎi liǎng zhāng qù Shànghǎi de gāotiěpiào.",
     "t": {
      "en": "Hi, I'd like two high-speed tickets to Shanghai.",
      "ko": "안녕하세요, 상하이 가는 고속철 표 두 장 주세요.",
      "es": "Hola, quiero dos billetes de alta velocidad a Shanghái.",
      "ja": "こんにちは、上海行きの高速鉄道の切符を二枚ください。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "您好，麻烦帮我订两张去上海的商务座车票。",
     "pinyin": "Nín hǎo, máfan bāng wǒ dìng liǎng zhāng qù Shànghǎi de shāngwùzuò chēpiào.",
     "t": {
      "en": "Good day, please book two business-class tickets to Shanghai for me.",
      "ko": "안녕하세요, 상하이 가는 비즈니스석 표 두 장 부탁드립니다.",
      "es": "Buenos días, ¿me reserva dos billetes de clase business a Shanghái?",
      "ja": "こんにちは、上海行きのビジネス席を二枚お願いできますか。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-046",
   "cat": "praise",
   "scene": {
    "en": "Thanking someone for a gift",
    "ko": "선물에 감사 인사",
    "es": "Agradecer un regalo",
    "ja": "プレゼントのお礼を言う"
   },
   "levels": [
    {
     "zh": "谢啦，我很喜欢！",
     "pinyin": "Xiè la, wǒ hěn xǐhuān!",
     "t": {
      "en": "Thanks, I love it!",
      "ko": "고마워, 마음에 들어!",
      "es": "¡Gracias, me encanta!",
      "ja": "ありがと、すごく気に入ったよ！"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "谢谢你，我很喜欢这个礼物。",
     "pinyin": "Xièxie nǐ, wǒ hěn xǐhuān zhège lǐwù.",
     "t": {
      "en": "Thank you, I really love this gift.",
      "ko": "고마워요, 이 선물 정말 마음에 들어요.",
      "es": "Gracias, me encanta este regalo.",
      "ja": "ありがとうございます、このプレゼントとても気に入りました。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "非常感谢您的心意，这份礼物我很珍惜。",
     "pinyin": "Fēicháng gǎnxiè nín de xīnyì, zhè fèn lǐwù wǒ hěn zhēnxī.",
     "t": {
      "en": "Thank you so much for your thoughtful gift — I will treasure it.",
      "ko": "정성에 정말 감사드립니다. 이 선물 소중히 간직하겠습니다.",
      "es": "Le agradezco muchísimo su detalle; atesoraré este regalo.",
      "ja": "お心遣いに心より感謝申し上げます。大切にいたします。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-047",
   "cat": "praise",
   "scene": {
    "en": "Thanking a teacher after class",
    "ko": "수업 후 선생님께 감사",
    "es": "Agradecer al profesor al acabar la clase",
    "ja": "授業後に先生へお礼を言う"
   },
   "levels": [
    {
     "zh": "老师，谢啦！",
     "pinyin": "Lǎoshī, xiè la!",
     "t": {
      "en": "Thanks, teacher!",
      "ko": "선생님, 고마워요!",
      "es": "¡Gracias, profe!",
      "ja": "先生、ありがとう！"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "老师，谢谢您的耐心讲解。",
     "pinyin": "Lǎoshī, xièxie nín de nàixīn jiǎngjiě.",
     "t": {
      "en": "Teacher, thank you for explaining so patiently.",
      "ko": "선생님, 친절히 설명해 주셔서 감사합니다.",
      "es": "Profesor, gracias por su explicación tan paciente.",
      "ja": "先生、丁寧に説明してくださりありがとうございます。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "老师，今天的课让我受益匪浅，由衷感谢您的指导。",
     "pinyin": "Lǎoshī, jīntiān de kè ràng wǒ shòuyìfěiqiǎn, yóuzhōng gǎnxiè nín de zhǐdǎo.",
     "t": {
      "en": "Teacher, today's class benefited me greatly — my sincere thanks for your guidance.",
      "ko": "선생님, 오늘 수업이 정말 유익했습니다. 지도해 주셔서 진심으로 감사드립니다.",
      "es": "Profesor, la clase de hoy me ha aportado mucho; le agradezco de corazón su orientación.",
      "ja": "先生、本日の授業は大変勉強になりました。ご指導に心より感謝申し上げます。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-048",
   "cat": "praise",
   "scene": {
    "en": "Complimenting someone's cooking",
    "ko": "요리 칭찬",
    "es": "Halagar la comida de alguien",
    "ja": "料理をほめる"
   },
   "levels": [
    {
     "zh": "你做的菜真好吃！",
     "pinyin": "Nǐ zuò de cài zhēn hǎochī!",
     "t": {
      "en": "Your cooking is delicious!",
      "ko": "네가 만든 요리 진짜 맛있다!",
      "es": "¡Lo que cocinas está buenísimo!",
      "ja": "料理おいしい！"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "你做的菜太好吃了，厨艺真不错。",
     "pinyin": "Nǐ zuò de cài tài hǎochī le, chúyì zhēn búcuò.",
     "t": {
      "en": "Your dishes are so delicious — you're a great cook.",
      "ko": "요리를 정말 잘하시네요. 너무 맛있어요.",
      "es": "Está todo riquísimo; cocinas de maravilla.",
      "ja": "お料理がとてもおいしいです。お上手ですね。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "这顿饭色香味俱全，您的厨艺实在令人钦佩。",
     "pinyin": "Zhè dùn fàn sè xiāng wèi jù quán, nín de chúyì shízài lìng rén qīnpèi.",
     "t": {
      "en": "This meal is a feast for the senses — your culinary skill is truly admirable.",
      "ko": "이 식사는 색·향·맛이 모두 뛰어나네요. 솜씨가 정말 대단하십니다.",
      "es": "Esta comida reúne color, aroma y sabor; su cocina es verdaderamente admirable.",
      "ja": "このお食事は色・香り・味のすべてが揃っており、お料理の腕前には感服いたします。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-049",
   "cat": "praise",
   "scene": {
    "en": "Praising a colleague's work",
    "ko": "동료의 업무 성과 칭찬",
    "es": "Elogiar el trabajo de un colega",
    "ja": "同僚の仕事ぶりをほめる"
   },
   "levels": [
    {
     "zh": "干得漂亮！",
     "pinyin": "Gàn de piàoliang!",
     "t": {
      "en": "Nice job!",
      "ko": "잘했어!",
      "es": "¡Buen trabajo!",
      "ja": "お見事！"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "做得真棒，辛苦你了。",
     "pinyin": "Zuò de zhēn bàng, xīnkǔ nǐ le.",
     "t": {
      "en": "Great job — thank you for your hard work.",
      "ko": "정말 잘하셨어요, 수고 많으셨어요.",
      "es": "Lo has hecho genial, gracias por tu esfuerzo.",
      "ja": "本当に素晴らしいです、お疲れさまでした。"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "这份报告完成得非常出色，感谢您的大力支持。",
     "pinyin": "Zhè fèn bàogào wánchéng de fēicháng chūsè, gǎnxiè nín de dàlì zhīchí.",
     "t": {
      "en": "This report was completed outstandingly — thank you for your strong support.",
      "ko": "이 보고서를 아주 훌륭하게 마무리하셨습니다. 적극적인 지원에 감사드립니다.",
      "es": "Este informe se ha completado de forma sobresaliente; gracias por su gran apoyo.",
      "ja": "この報告書は大変見事に仕上がっております。手厚いご支援に感謝申し上げます。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-050",
   "cat": "praise",
   "scene": {
    "en": "Wishing someone well before a trip",
    "ko": "여행 전에 인사와 덕담",
    "es": "Desear lo mejor a alguien antes de un viaje",
    "ja": "旅行前の挨拶と励まし"
   },
   "levels": [
    {
     "zh": "一路顺风！玩得开心！",
     "pinyin": "Yílù shùnfēng! Wán de kāixīn!",
     "t": {
      "en": "Safe trip — have fun!",
      "ko": "잘 다녀와! 재밌게 놀아!",
      "es": "¡Buen viaje! ¡Diviértete!",
      "ja": "気をつけて、楽しんでね！"
     },
     "note": {
      "en": "Casual (口语) — use with close friends and peers.",
      "ko": "구어체 — 친한 친구·또래에게.",
      "es": "Informal (口语) — con amigos cercanos y pares.",
      "ja": "口語——親しい友人や同年代に。"
     }
    },
    {
     "zh": "祝你一路顺风，旅途愉快！",
     "pinyin": "Zhù nǐ yílù shùnfēng, lǚtú yúkuài!",
     "t": {
      "en": "Wishing you a smooth trip and a wonderful journey!",
      "ko": "즐거운 여행 되길 바랄게요!",
      "es": "¡Que tengas buen viaje y lo disfrutes!",
      "ja": "どうぞお気をつけて、良い旅を！"
     },
     "note": {
      "en": "Polite (礼貌) — safe for travel, shops and new acquaintances.",
      "ko": "정중 — 여행·가게·처음 만난 사람에게 안전해요.",
      "es": "Cortés (礼貌) — seguro en viajes, tiendas y conocidos.",
      "ja": "丁寧——旅行・お店・初対面に安全。"
     }
    },
    {
     "zh": "谨祝您旅途平安，满载而归。",
     "pinyin": "Jǐn zhù nín lǚtú píng'ān, mǎnzài ér guī.",
     "t": {
      "en": "With best wishes for a safe and fruitful journey.",
      "ko": "부디 평안한 여행 되시길 바랍니다.",
      "es": "Le deseo un viaje seguro y muy provechoso.",
      "ja": "どうぞご無事で、実り多いご旅行となりますようお祈り申し上げます。"
     },
     "note": {
      "en": "Formal (正式) — business, officials and elders.",
      "ko": "격식 — 비즈니스·공공기관·윗사람에게.",
      "es": "Formal (正式) — negocios, funcionarios y mayores.",
      "ja": "フォーマル——ビジネス・役所・目上に。"
     }
    }
   ],
   "tier": "pro"
  }
 ]
};
window.MALPOP_ZH_VIBE_PACKS = window.MALPOP_ZH_VIBE_PACKS || [];
