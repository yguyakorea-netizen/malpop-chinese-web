/* MalPop Chinese — Core Patterns Pack 3 (+120 formulas · +40 per level → 300 total).
   Beginner: quantifiers, time frames, every/any words, soft negatives, connectors.
   Travel / Daily: finding places, taxis, tickets, hotel fixes and polite requests.
   Polite / Natural: concession, emphasis, hedges and spoken connectors.
   Modular: window.MALPOP_ZH_PATTERNS_PACKS is an array — append more packs with the same item shape.
   Item fields: id, level(beginner|travel|daily), formula (Hanzi + [Slots]), pinyin (tone-marked),
   slot{en,ko,es,ja}, nuance{en,ko,es,ja}, ex[2]{h,p,t{en,ko,es,ja}}, tier(sample|pro).
   100% original; no textbook text. */
window.MALPOP_ZH_PATTERNS_PACKS = window.MALPOP_ZH_PATTERNS_PACKS || [];
window.MALPOP_ZH_PATTERNS_PACKS.push({
 "packId": "pack3-120",
 "version": 1,
 "counts": {
  "added": 120,
  "sample": 18,
  "pro": 102
 },
 "items": [
  {
   "id": "pt-b-61",
   "level": "beginner",
   "formula": "这 / 那 + 量词 + [Noun]",
   "pinyin": "zhè / nà + liàngcí + [Noun]",
   "slot": {
    "en": "Demonstrative + measure word + noun: 这本书, 那件衣服.",
    "ko": "지시어+양사+명사: 这本书(이 책), 那件衣服(저 옷).",
    "es": "Demostrativo + clasificador + sustantivo: 这本书, 那件衣服.",
    "ja": "指示語＋量詞＋名詞：这本书（この本）、那件衣服（あの服）。"
   },
   "nuance": {
    "en": "Pick the right measure word: 本 for books, 件 for clothes, 个 for most things.",
    "ko": "양사를 알맞게: 책은 本, 옷은 件, 대부분은 个.",
    "es": "Elige bien el clasificador: 本 para libros, 件 para ropa, 个 para casi todo.",
    "ja": "量詞を正しく：本は本、服は件、ほとんどは个。"
   },
   "ex": [
    {
     "h": "这本书很好看。",
     "p": "Zhè běn shū hěn hǎokàn.",
     "t": {
      "en": "This book is really good.",
      "ko": "이 책 정말 재미있어요.",
      "es": "Este libro está muy bien.",
      "ja": "この本、とてもいいです。"
     }
    },
    {
     "h": "那件衣服多少钱？",
     "p": "Nà jiàn yīfu duōshao qián?",
     "t": {
      "en": "How much is that piece of clothing?",
      "ko": "저 옷 얼마예요?",
      "es": "¿Cuánto cuesta esa prenda?",
      "ja": "あの服いくらですか？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-62",
   "level": "beginner",
   "formula": "一 + 量词 + 一 + 量词",
   "pinyin": "yī + liàngcí + yī + liàngcí",
   "slot": {
    "en": "Repeat a measure word to mean \"one by one\".",
    "ko": "양사를 반복해 \"하나씩\"을 표현.",
    "es": "Repite el clasificador para decir «uno por uno».",
    "ja": "量詞を繰り返して「一つずつ」。"
   },
   "nuance": {
    "en": "Sounds patient and orderly — often said to children or a group.",
    "ko": "차분하고 순서 있는 느낌 — 아이들이나 여러 사람에게 자주 씀.",
    "es": "Suena paciente y ordenado: se dice a niños o a un grupo.",
    "ja": "落ち着いて順番に、という響き。子どもや集団に。"
   },
   "ex": [
    {
     "h": "一个一个来，别着急。",
     "p": "Yí ge yí ge lái, bié zháojí.",
     "t": {
      "en": "One at a time, don't rush.",
      "ko": "하나씩 해, 서두르지 마.",
      "es": "Uno por uno, sin prisa.",
      "ja": "一人ずつ、焦らないで。"
     }
    },
    {
     "h": "一件一件看清楚。",
     "p": "Yí jiàn yí jiàn kàn qīngchu.",
     "t": {
      "en": "Look at each one carefully.",
      "ko": "한 벌씩 잘 봐.",
      "es": "Mira cada prenda con calma.",
      "ja": "一つずつよく見て。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-63",
   "level": "beginner",
   "formula": "[Subject] + 不是 + [Noun]",
   "pinyin": "[Subject] + bú shì + [Noun]",
   "slot": {
    "en": "Subject + 不是 + noun: say what something is not.",
    "ko": "주어+不是+명사: 아닌 것을 말해요.",
    "es": "Sujeto + 不是 + sustantivo: di lo que no es.",
    "ja": "主語＋不是＋名詞：〜ではない。"
   },
   "nuance": {
    "en": "Plain negation of 是. For \"not A but B\", see 不是…，是….",
    "ko": "是의 보통 부정. \"A가 아니라 B\"는 不是…，是… 문형.",
    "es": "Negación normal de 是. Para «no A sino B», usa 不是…，是….",
    "ja": "是の普通の否定。「AでなくB」は 不是…，是…。"
   },
   "ex": [
    {
     "h": "我不是老师。",
     "p": "Wǒ bú shì lǎoshī.",
     "t": {
      "en": "I'm not a teacher.",
      "ko": "저는 선생님이 아니에요.",
      "es": "No soy profesor.",
      "ja": "私は先生ではありません。"
     }
    },
    {
     "h": "这不是我的手机。",
     "p": "Zhè bú shì wǒ de shǒujī.",
     "t": {
      "en": "This isn't my phone.",
      "ko": "이건 제 휴대폰이 아니에요.",
      "es": "Este no es mi móvil.",
      "ja": "これは私のスマホではありません。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-64",
   "level": "beginner",
   "formula": "[Subject] + 不 + 在 + [Place]",
   "pinyin": "[Subject] + bú zài + [Place]",
   "slot": {
    "en": "Subject + 不在 + place: someone or something isn't there.",
    "ko": "주어+不在+장소: 그곳에 없어요.",
    "es": "Sujeto + 不在 + lugar: no está ahí.",
    "ja": "主語＋不在＋場所：そこにいない／ない。"
   },
   "nuance": {
    "en": "Very common when looking for a person: 他不在 — he's not in.",
    "ko": "사람을 찾을 때 흔한 말: 他不在 = 그 사람 없어요.",
    "es": "Muy común al buscar a alguien: 他不在, no está.",
    "ja": "人を探すときの定番：他不在（いません）。"
   },
   "ex": [
    {
     "h": "他不在学校。",
     "p": "Tā bú zài xuéxiào.",
     "t": {
      "en": "He's not at school.",
      "ko": "그는 학교에 없어요.",
      "es": "No está en la escuela.",
      "ja": "彼は学校にいません。"
     }
    },
    {
     "h": "老师不在办公室。",
     "p": "Lǎoshī bú zài bàngōngshì.",
     "t": {
      "en": "The teacher isn't in the office.",
      "ko": "선생님은 사무실에 안 계세요.",
      "es": "El profesor no está en la oficina.",
      "ja": "先生はオフィスにいません。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-65",
   "level": "beginner",
   "formula": "不是…，是…",
   "pinyin": "bú shì…, shì…",
   "slot": {
    "en": "Not A, but B — corrects a misunderstanding.",
    "ko": "A가 아니라 B — 오해를 바로잡아요.",
    "es": "No es A, sino B: corrige un malentendido.",
    "ja": "AではなくB——誤解を正す言い方。"
   },
   "nuance": {
    "en": "Stress 不是 at the start and 是 before the true item.",
    "ko": "不是에 힘을 주고, 맞는 것 앞에 是.",
    "es": "Acentúa 不是 al inicio y 是 antes de lo correcto.",
    "ja": "最初の不是と、正しい方の前の是を強く。"
   },
   "ex": [
    {
     "h": "不是茶，是咖啡。",
     "p": "Bú shì chá, shì kāfēi.",
     "t": {
      "en": "Not tea — coffee.",
      "ko": "차가 아니라 커피예요.",
      "es": "No es té, es café.",
      "ja": "お茶ではなくコーヒーです。"
     }
    },
    {
     "h": "不是明天，是后天。",
     "p": "Bú shì míngtiān, shì hòutiān.",
     "t": {
      "en": "Not tomorrow — the day after.",
      "ko": "내일이 아니라 모레예요.",
      "es": "No es mañana, es pasado mañana.",
      "ja": "明日ではなく明後日です。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-66",
   "level": "beginner",
   "formula": "谁 + 的 + [Noun]",
   "pinyin": "shéi + de + [Noun]",
   "slot": {
    "en": "Whose + noun: 谁的书.",
    "ko": "누구의+명사: 谁的书.",
    "es": "¿De quién + sustantivo?",
    "ja": "誰の＋名詞。"
   },
   "nuance": {
    "en": "Ask with rising intonation; the noun can be dropped if it's clear.",
    "ko": "끝을 올려 묻고, 명사는 문맥상 생략 가능.",
    "es": "Entonación ascendente; el sustantivo puede omitirse si se entiende.",
    "ja": "語尾を上げて。名詞は文脈で省略可。"
   },
   "ex": [
    {
     "h": "这是谁的书？",
     "p": "Zhè shì shéi de shū?",
     "t": {
      "en": "Whose book is this?",
      "ko": "이거 누구 책이에요?",
      "es": "¿De quién es este libro?",
      "ja": "これは誰の本ですか？"
     }
    },
    {
     "h": "那是谁的包？",
     "p": "Nà shì shéi de bāo?",
     "t": {
      "en": "Whose bag is that?",
      "ko": "저건 누구 가방이에요?",
      "es": "¿De quién es ese bolso?",
      "ja": "あれは誰のかばんですか？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-67",
   "level": "beginner",
   "formula": "今天 + 星期几？",
   "pinyin": "Jīntiān + xīngqī jǐ?",
   "slot": {
    "en": "Asking the day of the week.",
    "ko": "오늘이 무슨 요일인지 묻기.",
    "es": "Preguntar el día de la semana.",
    "ja": "今日は何曜日かを聞く。"
   },
   "nuance": {
    "en": "Answer with 星期一 to 星期日/星期天.",
    "ko": "星期一~星期日(天)로 답해요.",
    "es": "Se responde con 星期一…星期日/星期天.",
    "ja": "答えは星期一〜星期日（天）。"
   },
   "ex": [
    {
     "h": "今天星期几？",
     "p": "Jīntiān xīngqī jǐ?",
     "t": {
      "en": "What day is today?",
      "ko": "오늘 무슨 요일이에요?",
      "es": "¿Qué día es hoy?",
      "ja": "今日は何曜日？"
     }
    },
    {
     "h": "明天星期五。",
     "p": "Míngtiān xīngqīwǔ.",
     "t": {
      "en": "Tomorrow is Friday.",
      "ko": "내일은 금요일이에요.",
      "es": "Mañana es viernes.",
      "ja": "明日は金曜日です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-68",
   "level": "beginner",
   "formula": "几月几号？",
   "pinyin": "jǐ yuè jǐ hào?",
   "slot": {
    "en": "Asking the date: month + day.",
    "ko": "날짜 묻기: 몇 월 며칠.",
    "es": "Preguntar la fecha.",
    "ja": "日付を聞く：何月何日。"
   },
   "nuance": {
    "en": "Dates go from big to small: month first, then day.",
    "ko": "날짜는 월 → 일 순서.",
    "es": "La fecha va de mayor a menor: mes y luego día.",
    "ja": "日付は月→日の順。"
   },
   "ex": [
    {
     "h": "今天几月几号？",
     "p": "Jīntiān jǐ yuè jǐ hào?",
     "t": {
      "en": "What's the date today?",
      "ko": "오늘 몇 월 며칠이에요?",
      "es": "¿A qué fecha estamos hoy?",
      "ja": "今日は何月何日？"
     }
    },
    {
     "h": "十月四号。",
     "p": "Shí yuè sì hào.",
     "t": {
      "en": "October 4th.",
      "ko": "10월 4일.",
      "es": "4 de octubre.",
      "ja": "10月4日です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-69",
   "level": "beginner",
   "formula": "[Number] + 多 + 量词 + [Noun]",
   "pinyin": "[Number] + duō + liàngcí + [Noun]",
   "slot": {
    "en": "More than: 二十多个人 = 20-some people.",
    "ko": "\"~여\": 二十多个人 = 스무 명이 넘게.",
    "es": "Más de: 二十多个人 = veintitantas personas.",
    "ja": "〜余り：二十多个人＝20人余り。"
   },
   "nuance": {
    "en": "The 多 goes right after the round number, before the measure word.",
    "ko": "多는 딱 떨어지는 숫자 바로 뒤, 양사 앞에 와요.",
    "es": "El 多 va tras el número redondo y antes del clasificador.",
    "ja": "多はきりのいい数字の直後、量詞の前に置く。"
   },
   "ex": [
    {
     "h": "来了二十多个人。",
     "p": "Lái le èrshí duō ge rén.",
     "t": {
      "en": "More than twenty people came.",
      "ko": "스무 명 넘게 왔어요.",
      "es": "Vinieron más de veinte personas.",
      "ja": "20人余り来ました。"
     }
    },
    {
     "h": "我买了三斤多苹果。",
     "p": "Wǒ mǎi le sān jīn duō píngguǒ.",
     "t": {
      "en": "I bought over three jin of apples.",
      "ko": "사과를 세 근 넘게 샀어요.",
      "es": "Compré más de tres jin de manzanas.",
      "ja": "りんごを3斤余り買いました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-70",
   "level": "beginner",
   "formula": "[Time] + 的 + [Noun]",
   "pinyin": "[Time] + de + [Noun]",
   "slot": {
    "en": "Time + 的 + noun: the noun of that time (昨天的票).",
    "ko": "시간+的+명사: 그때의 것(昨天的票 = 어제 표).",
    "es": "Tiempo + 的 + sustantivo: el de ese momento.",
    "ja": "時間＋的＋名詞：その時のもの。"
   },
   "nuance": {
    "en": "Don't confuse with 了: 昨天的票 is \"yesterday's ticket\".",
    "ko": "了와 헷갈리지 마세요: 昨天的票는 '어제 표'.",
    "es": "No lo confundas con 了: 昨天的票 es «el billete de ayer».",
    "ja": "了と混同しないで：昨天的票は「昨日の切符」。"
   },
   "ex": [
    {
     "h": "昨天的票还有吗？",
     "p": "Zuótiān de piào hái yǒu ma?",
     "t": {
      "en": "Are there any of yesterday's tickets left?",
      "ko": "어제 표 아직 있어요?",
      "es": "¿Quedan billetes de ayer?",
      "ja": "昨日の切符はまだありますか？"
     }
    },
    {
     "h": "明天的会议改到下午了。",
     "p": "Míngtiān de huìyì gǎi dào xiàwǔ le.",
     "t": {
      "en": "Tomorrow's meeting moved to the afternoon.",
      "ko": "내일 회의가 오후로 바뀌었어요.",
      "es": "La reunión de mañana pasó a la tarde.",
      "ja": "明日の会議は午後に変更です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-71",
   "level": "beginner",
   "formula": "[Time] + 左右",
   "pinyin": "[Time] + zuǒyòu",
   "slot": {
    "en": "Around a time: 十点左右.",
    "ko": "시간 앞뒤: 十点左右 = 열 시쯤.",
    "es": "Alrededor de una hora.",
    "ja": "〜頃：十点左右。"
   },
   "nuance": {
    "en": "For approximate times; 大概 is a synonym.",
    "ko": "대략적인 시각에 쓰고, 大概도 같은 뜻.",
    "es": "Para horas aproximadas; 大概 es sinónimo.",
    "ja": "おおよその時刻に。大概も同じ意味。"
   },
   "ex": [
    {
     "h": "我们十点左右到。",
     "p": "Wǒmen shí diǎn zuǒyòu dào.",
     "t": {
      "en": "We'll arrive around ten.",
      "ko": "열 시쯤 도착해요.",
      "es": "Llegamos sobre las diez.",
      "ja": "10時ごろ着きます。"
     }
    },
    {
     "h": "三点左右人最多。",
     "p": "Sān diǎn zuǒyòu rén zuì duō.",
     "t": {
      "en": "It's busiest around three.",
      "ko": "세 시쯤 사람이 가장 많아요.",
      "es": "Hay más gente sobre las tres.",
      "ja": "3時ごろがいちばん混みます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-72",
   "level": "beginner",
   "formula": "从 + [Time] + 开始",
   "pinyin": "cóng + [Time] + kāishǐ",
   "slot": {
    "en": "Starting from a time.",
    "ko": "시간부터 시작.",
    "es": "A partir de un tiempo.",
    "ja": "その時から始める。"
   },
   "nuance": {
    "en": "Very common for schedules, sales and classes.",
    "ko": "일정·세일·수업 시작에 흔한 표현.",
    "es": "Muy común para horarios, rebajas y clases.",
    "ja": "予定・セール・授業の開始に頻出。"
   },
   "ex": [
    {
     "h": "从明天开始。",
     "p": "Cóng míngtiān kāishǐ.",
     "t": {
      "en": "Starting tomorrow.",
      "ko": "내일부터 시작이에요.",
      "es": "Desde mañana.",
      "ja": "明日からです。"
     }
    },
    {
     "h": "商店从九点开始营业。",
     "p": "Shāngdiàn cóng jiǔ diǎn kāishǐ yíngyè.",
     "t": {
      "en": "The shop opens from nine.",
      "ko": "가게는 9시부터 영업해요.",
      "es": "La tienda abre desde las nueve.",
      "ja": "お店は9時から営業です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-73",
   "level": "beginner",
   "formula": "[Time] + 以后 / 以前",
   "pinyin": "[Time] + yǐhòu / yǐqián",
   "slot": {
    "en": "After / before a time: 三点以后.",
    "ko": "시간 이후/이전: 三点以后 = 3시 이후.",
    "es": "Después / antes de una hora.",
    "ja": "その時間より後／前。"
   },
   "nuance": {
    "en": "Time goes BEFORE 以后/以前 (unlike English \"after three\").",
    "ko": "시간은 以后/以前 앞에 와요(영어와 어순이 달라요).",
    "es": "La hora va ANTES de 以后/以前.",
    "ja": "時刻は以后／以前の前に置く。"
   },
   "ex": [
    {
     "h": "三点以后我有空。",
     "p": "Sān diǎn yǐhòu wǒ yǒu kòng.",
     "t": {
      "en": "I'm available after three.",
      "ko": "세 시 이후에 시간 있어요.",
      "es": "Estoy libre después de las tres.",
      "ja": "3時以降なら空いています。"
     }
    },
    {
     "h": "十点以前必须到。",
     "p": "Shí diǎn yǐqián bìxū dào.",
     "t": {
      "en": "You must arrive before ten.",
      "ko": "열 시 전에 꼭 도착해야 해요.",
      "es": "Hay que llegar antes de las diez.",
      "ja": "10時前に必ず着いてください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-74",
   "level": "beginner",
   "formula": "在 + [Place] + [Verb]",
   "pinyin": "zài + [Place] + [Verb]",
   "slot": {
    "en": "Where an action happens: 在饭店吃饭.",
    "ko": "행동이 일어나는 장소: 在饭店吃饭.",
    "es": "Dónde ocurre la acción.",
    "ja": "動作をする場所。"
   },
   "nuance": {
    "en": "Place goes before the verb; 在…里 is optional with places.",
    "ko": "장소는 동사 앞, 在…里는 있어도 없어도 돼요.",
    "es": "El lugar va antes del verbo; 在…里 es opcional.",
    "ja": "場所は動詞の前。在…里はなくても通じる。"
   },
   "ex": [
    {
     "h": "我们在饭店吃饭。",
     "p": "Wǒmen zài fàndiàn chīfàn.",
     "t": {
      "en": "We're eating at a restaurant.",
      "ko": "우리는 식당에서 밥을 먹어요.",
      "es": "Comemos en un restaurante.",
      "ja": "私たちはレストランで食事をします。"
     }
    },
    {
     "h": "他在图书馆学习。",
     "p": "Tā zài túshūguǎn xuéxí.",
     "t": {
      "en": "He studies at the library.",
      "ko": "그는 도서관에서 공부해요.",
      "es": "Él estudia en la biblioteca.",
      "ja": "彼は図書館で勉強します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-75",
   "level": "beginner",
   "formula": "和 + [Person] + 一起 + [Verb]",
   "pinyin": "hé + [Person] + yìqǐ + [Verb]",
   "slot": {
    "en": "Do something together with someone.",
    "ko": "누구와 함께 ~하다.",
    "es": "Hacer algo junto con alguien.",
    "ja": "〜と一緒に…する。"
   },
   "nuance": {
    "en": "跟 can replace 和; the pair goes before the verb.",
    "ko": "和 대신 跟을 써도 되고, 함께는 동사 앞에.",
    "es": "跟 puede sustituir a 和; va antes del verbo.",
    "ja": "和は跟に置き換え可。動詞の前に置く。"
   },
   "ex": [
    {
     "h": "我和朋友一起吃饭。",
     "p": "Wǒ hé péngyou yìqǐ chīfàn.",
     "t": {
      "en": "I eat with a friend.",
      "ko": "저는 친구와 같이 밥을 먹어요.",
      "es": "Como con un amigo.",
      "ja": "友達と一緒にご飯を食べます。"
     }
    },
    {
     "h": "和同事一起加班。",
     "p": "Hé tóngshì yìqǐ jiābān.",
     "t": {
      "en": "Work overtime together with colleagues.",
      "ko": "동료와 함께 야근해요.",
      "es": "Hacer horas extra con los compañeros.",
      "ja": "同僚と一緒に残業します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-76",
   "level": "beginner",
   "formula": "请 + [Person] + [Verb]",
   "pinyin": "qǐng + [Person] + [Verb]",
   "slot": {
    "en": "Ask a person to do something: 请老师看一下.",
    "ko": "사람에게 ~해 달라고 청하기.",
    "es": "Pedir a alguien que haga algo.",
    "ja": "人に〜してもらう。"
   },
   "nuance": {
    "en": "More polite than 叫; the person comes right after 请.",
    "ko": "叫보다 공손하고, 请 뒤에 사람이 바로 와요.",
    "es": "Más cortés que 叫; la persona va tras 请.",
    "ja": "叫より丁寧。请の直後に人を置く。"
   },
   "ex": [
    {
     "h": "请老师看一下。",
     "p": "Qǐng lǎoshī kàn yíxià.",
     "t": {
      "en": "Please have the teacher take a look.",
      "ko": "선생님께 한번 봐 달라고 하세요.",
      "es": "Pide al profesor que le eche un vistazo.",
      "ja": "先生に見てもらってください。"
     }
    },
    {
     "h": "请服务员帮个忙。",
     "p": "Qǐng fúwùyuán bāng ge máng.",
     "t": {
      "en": "Ask the attendant for a hand.",
      "ko": "종업원에게 좀 도와 달라고 하세요.",
      "es": "Pide ayuda al camarero.",
      "ja": "店員さんに手伝ってもらってください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-77",
   "level": "beginner",
   "formula": "叫 + [Person] + [Verb]",
   "pinyin": "jiào + [Person] + [Verb]",
   "slot": {
    "en": "Tell someone to do something (casual).",
    "ko": "누구에게 ~하라고 시키기(구어).",
    "es": "Decirle a alguien que haga algo.",
    "ja": "人に〜させる（口語）。"
   },
   "nuance": {
    "en": "Casual and direct; for older people or at work use 请.",
    "ko": "가볍고 직접적이라 윗사람·직장에선 请을 써요.",
    "es": "Directo y casual; con mayores o en el trabajo usa 请.",
    "ja": "軽くて直接的。目上や職場では请を。"
   },
   "ex": [
    {
     "h": "叫他来一下。",
     "p": "Jiào tā lái yíxià.",
     "t": {
      "en": "Tell him to come here a moment.",
      "ko": "그를 잠깐 오라고 해.",
      "es": "Dile que venga un momento.",
      "ja": "彼にちょっと来るように言って。"
     }
    },
    {
     "h": "叫我起床。",
     "p": "Jiào wǒ qǐchuáng.",
     "t": {
      "en": "Wake me up.",
      "ko": "나 좀 깨워 줘.",
      "es": "Despiértame.",
      "ja": "起こしてね。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-78",
   "level": "beginner",
   "formula": "什么 + 都 / 也 + [Verb]",
   "pinyin": "shénme + dōu / yě + [Verb]",
   "slot": {
    "en": "Anything / everything: 什么都吃.",
    "ko": "무엇이든: 什么都吃.",
    "es": "Cualquier cosa / todo.",
    "ja": "何でも。"
   },
   "nuance": {
    "en": "With 都 or 也 before the verb; 什么 already moves to the front.",
    "ko": "都·也를 동사 앞에 쓰고, 什么는 문장 앞으로.",
    "es": "Con 都 o 也 antes del verbo; 什么 va al inicio.",
    "ja": "動詞の前に都か也。什么は前に出る。"
   },
   "ex": [
    {
     "h": "他什么都吃。",
     "p": "Tā shénme dōu chī.",
     "t": {
      "en": "He eats anything.",
      "ko": "그는 뭐든지 다 먹어요.",
      "es": "Él come de todo.",
      "ja": "彼は何でも食べます。"
     }
    },
    {
     "h": "我什么都不知道。",
     "p": "Wǒ shénme dōu bù zhīdào.",
     "t": {
      "en": "I know nothing.",
      "ko": "저는 아무것도 몰라요.",
      "es": "No sé nada.",
      "ja": "私は何も知りません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-79",
   "level": "beginner",
   "formula": "谁 + 都 / 也 + [Verb]",
   "pinyin": "shéi + dōu / yě + [Verb]",
   "slot": {
    "en": "Everyone / anyone: 谁都知道.",
    "ko": "누구나: 谁都知道.",
    "es": "Todos / cualquiera.",
    "ja": "誰でも。"
   },
   "nuance": {
    "en": "Covers \"whoever\" too: 谁都可以 = anyone can.",
    "ko": "\"누구든\"도 포함: 谁都可以 = 누구나 가능.",
    "es": "También cubre «cualquiera»: 谁都可以.",
    "ja": "「誰でも」を含む：谁都可以。"
   },
   "ex": [
    {
     "h": "谁都知道这件事。",
     "p": "Shéi dōu zhīdào zhè jiàn shì.",
     "t": {
      "en": "Everyone knows about this.",
      "ko": "누구나 이 일을 알아요.",
      "es": "Todo el mundo sabe esto.",
      "ja": "誰もがこのことを知っています。"
     }
    },
    {
     "h": "谁都可以参加。",
     "p": "Shéi dōu kěyǐ cānjiā.",
     "t": {
      "en": "Anyone can join.",
      "ko": "누구나 참가할 수 있어요.",
      "es": "Cualquiera puede participar.",
      "ja": "誰でも参加できます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-80",
   "level": "beginner",
   "formula": "哪儿 + 都 / 也 + [Verb]",
   "pinyin": "nǎr + dōu / yě + [Verb]",
   "slot": {
    "en": "Everywhere / anywhere.",
    "ko": "어디든.",
    "es": "A todas partes / a cualquier lugar.",
    "ja": "どこでも。"
   },
   "nuance": {
    "en": "With 不 it becomes \"nowhere\": 哪儿也不去.",
    "ko": "不와 쓰면 \"아무 데도\": 哪儿也不去.",
    "es": "Con 不 significa «a ningún lado»: 哪儿也不去.",
    "ja": "不と組み合わせると「どこにも」：哪儿也不去。"
   },
   "ex": [
    {
     "h": "我哪儿都想去。",
     "p": "Wǒ nǎr dōu xiǎng qù.",
     "t": {
      "en": "I want to go everywhere.",
      "ko": "저는 어디든 가고 싶어요.",
      "es": "Quiero ir a todas partes.",
      "ja": "どこにでも行きたいです。"
     }
    },
    {
     "h": "周末哪儿也不去。",
     "p": "Zhōumò nǎr yě bú qù.",
     "t": {
      "en": "I'm not going anywhere this weekend.",
      "ko": "주말엔 아무 데도 안 가요.",
      "es": "Este fin de semana no voy a ningún lado.",
      "ja": "週末はどこにも行きません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-81",
   "level": "beginner",
   "formula": "一点儿 + [Noun]",
   "pinyin": "yìdiǎnr + [Noun]",
   "slot": {
    "en": "A little bit of + noun.",
    "ko": "조금의 + 명사.",
    "es": "Un poco de + sustantivo.",
    "ja": "少しの＋名詞。"
   },
   "nuance": {
    "en": "一点儿 goes before the noun; 一点 can also follow an adjective.",
    "ko": "一点儿은 명사 앞에, 一点은 형용사 뒤에도 와요.",
    "es": "一点儿 va antes del sustantivo; 一点 puede ir tras un adjetivo.",
    "ja": "一点儿は名詞の前。一点は形容詞の後にも。"
   },
   "ex": [
    {
     "h": "买一点儿水果。",
     "p": "Mǎi yìdiǎnr shuǐguǒ.",
     "t": {
      "en": "Buy a little fruit.",
      "ko": "과일 조금 사요.",
      "es": "Compra un poco de fruta.",
      "ja": "果物を少し買って。"
     }
    },
    {
     "h": "加一点儿糖。",
     "p": "Jiā yìdiǎnr táng.",
     "t": {
      "en": "Add a little sugar.",
      "ko": "설탕을 조금 넣어요.",
      "es": "Añade un poco de azúcar.",
      "ja": "砂糖を少し入れて。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-82",
   "level": "beginner",
   "formula": "再 + [Verb]",
   "pinyin": "zài + [Verb]",
   "slot": {
    "en": "Do it again / once more.",
    "ko": "다시 ~하다.",
    "es": "Hacerlo otra vez.",
    "ja": "もう一度〜する。"
   },
   "nuance": {
    "en": "再 is for the future (\"again\"); 又 is for what already happened.",
    "ko": "再는 앞으로 한 번 더, 又는 이미 일어난 일.",
    "es": "再 es «otra vez» hacia el futuro; 又 es lo que ya pasó.",
    "ja": "再はこれからもう一度、又はすでに起きたこと。"
   },
   "ex": [
    {
     "h": "再说一遍。",
     "p": "Zài shuō yí biàn.",
     "t": {
      "en": "Say it again.",
      "ko": "다시 한번 말해 주세요.",
      "es": "Dilo otra vez.",
      "ja": "もう一度言ってください。"
     }
    },
    {
     "h": "再等五分钟。",
     "p": "Zài děng wǔ fēnzhōng.",
     "t": {
      "en": "Wait five more minutes.",
      "ko": "5분만 더 기다려요.",
      "es": "Espera cinco minutos más.",
      "ja": "あと5分待って。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-83",
   "level": "beginner",
   "formula": "又 + [Verb] + 了",
   "pinyin": "yòu + [Verb] + le",
   "slot": {
    "en": "Something happened again.",
    "ko": "또 ~했다.",
    "es": "Otra vez pasó algo.",
    "ja": "また〜した。"
   },
   "nuance": {
    "en": "For repeated events with 了; contrasts with 再.",
    "ko": "이미 일어난 반복에는 又…了, 再와 대비.",
    "es": "Para lo ya ocurrido con 了; contrasta con 再.",
    "ja": "すでに起きた繰り返しは又…了。再と対比。"
   },
   "ex": [
    {
     "h": "又下雨了。",
     "p": "Yòu xiàyǔ le.",
     "t": {
      "en": "It's raining again.",
      "ko": "또 비가 와요.",
      "es": "Está lloviendo otra vez.",
      "ja": "また雨が降ってきた。"
     }
    },
    {
     "h": "你又迟到了。",
     "p": "Nǐ yòu chídào le.",
     "t": {
      "en": "You're late again.",
      "ko": "너 또 지각했어.",
      "es": "Llegas tarde otra vez.",
      "ja": "また遅刻だね。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-84",
   "level": "beginner",
   "formula": "还要 + [Noun]",
   "pinyin": "hái yào + [Noun]",
   "slot": {
    "en": "And also want + noun: 还要一杯水.",
    "ko": "그리고 ~도 더 원하다.",
    "es": "Quiero además + sustantivo.",
    "ja": "さらに〜も欲しい。"
   },
   "nuance": {
    "en": "Great at a restaurant or shop to ask for one more.",
    "ko": "식당·가게에서 하나 더 요청할 때 좋아요.",
    "es": "Genial en un restaurante o tienda para pedir uno más.",
    "ja": "飲食店やお店で追加を頼むときに便利。"
   },
   "ex": [
    {
     "h": "我还要一杯水。",
     "p": "Wǒ hái yào yì bēi shuǐ.",
     "t": {
      "en": "I'd like another glass of water.",
      "ko": "물 한 잔 더 주세요.",
      "es": "Quiero otro vaso de agua.",
      "ja": "水をもう一杯ください。"
     }
    },
    {
     "h": "还要别的吗？",
     "p": "Hái yào bié de ma?",
     "t": {
      "en": "Anything else?",
      "ko": "더 필요한 거 있어요?",
      "es": "¿Algo más?",
      "ja": "ほかに何か要りますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-85",
   "level": "beginner",
   "formula": "不用 + [Verb]",
   "pinyin": "bú yòng + [Verb]",
   "slot": {
    "en": "No need to + verb.",
    "ko": "~할 필요 없어요.",
    "es": "No hace falta + verbo.",
    "ja": "〜する必要はない。"
   },
   "nuance": {
    "en": "Softer than 不要; 不用谢 is the standard reply to thanks.",
    "ko": "不要보다 부드럽고, 不用谢는 감사에 대한 기본 답.",
    "es": "Más suave que 不要; 不用谢 es la respuesta estándar a «gracias».",
    "ja": "不要よりやわらかい。不用谢はお礼への定番。"
   },
   "ex": [
    {
     "h": "不用谢。",
     "p": "Bú yòng xiè.",
     "t": {
      "en": "No need to thank me.",
      "ko": "고맙다는 말 안 하셔도 돼요.",
      "es": "No hay de qué.",
      "ja": "どういたしまして。"
     }
    },
    {
     "h": "不用找了。",
     "p": "Bú yòng zhǎo le.",
     "t": {
      "en": "Keep the change.",
      "ko": "거스름돈은 됐어요.",
      "es": "Quédese el cambio.",
      "ja": "おつりは結構です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-86",
   "level": "beginner",
   "formula": "别 + [Verb]",
   "pinyin": "bié + [Verb]",
   "slot": {
    "en": "Don't + verb.",
    "ko": "~하지 마세요.",
    "es": "No + verbo.",
    "ja": "〜しないで。"
   },
   "nuance": {
    "en": "Short and caring: advice between friends, elders or family.",
    "ko": "짧고 다정한 충고 — 친구·가족·윗사람이 자주 씀.",
    "es": "Breve y cercano: consejo entre amigos o familia.",
    "ja": "短くて思いやりある忠告。友人や家族に。"
   },
   "ex": [
    {
     "h": "别客气。",
     "p": "Bié kèqi.",
     "t": {
      "en": "Don't be so formal.",
      "ko": "사양하지 마세요.",
      "es": "No seas tan formal.",
      "ja": "遠慮しないで。"
     }
    },
    {
     "h": "别担心。",
     "p": "Bié dānxīn.",
     "t": {
      "en": "Don't worry.",
      "ko": "걱정하지 마세요.",
      "es": "No te preocupes.",
      "ja": "心配しないで。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-87",
   "level": "beginner",
   "formula": "多 + [Verb] / 少 + [Verb]",
   "pinyin": "duō / shǎo + [Verb]",
   "slot": {
    "en": "Do more / do less of an action.",
    "ko": "더 ~하다 / 덜 ~하다.",
    "es": "Hacer más / menos una acción.",
    "ja": "多く〜する／控えめに〜する。"
   },
   "nuance": {
    "en": "Put 多 or 少 directly before the verb: 多喝水, 少吃辣.",
    "ko": "多·少를 동사 바로 앞에: 多喝水, 少吃辣.",
    "es": "Pon 多 o 少 justo antes del verbo.",
    "ja": "動詞の直前に多か少。"
   },
   "ex": [
    {
     "h": "多喝水。",
     "p": "Duō hē shuǐ.",
     "t": {
      "en": "Drink more water.",
      "ko": "물 많이 마셔요.",
      "es": "Bebe más agua.",
      "ja": "水をたくさん飲んで。"
     }
    },
    {
     "h": "少吃辣。",
     "p": "Shǎo chī là.",
     "t": {
      "en": "Eat less spicy food.",
      "ko": "매운 음식 적게 먹어요.",
      "es": "Come menos picante.",
      "ja": "辛い物は控えめに。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-88",
   "level": "beginner",
   "formula": "快 + [Verb] + 吧",
   "pinyin": "kuài + [Verb] + ba",
   "slot": {
    "en": "Hurry up and + verb.",
    "ko": "어서 ~해요.",
    "es": "Date prisa y + verbo.",
    "ja": "早く〜しよう。"
   },
   "nuance": {
    "en": "Friendly urging; 快…吧 sounds like family or close friends.",
    "ko": "다정한 재촉 — 가족·친한 친구에게 어울려요.",
    "es": "Anima con cariño: suena a familia o amigos cercanos.",
    "ja": "親しみのある促し。家族や親しい友人に。"
   },
   "ex": [
    {
     "h": "快走吧。",
     "p": "Kuài zǒu ba.",
     "t": {
      "en": "Let's go!",
      "ko": "어서 가요.",
      "es": "¡Vamos ya!",
      "ja": "早く行こう。"
     }
    },
    {
     "h": "快吃吧，要凉了。",
     "p": "Kuài chī ba, yào liáng le.",
     "t": {
      "en": "Eat up, it's getting cold.",
      "ko": "어서 먹어, 식겠어.",
      "es": "Come ya, se va a enfriar.",
      "ja": "早く食べて、冷めちゃう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-89",
   "level": "beginner",
   "formula": "[Adj] + 极了",
   "pinyin": "[Adj] + jí le",
   "slot": {
    "en": "Extremely + adjective.",
    "ko": "매우 ~하다.",
    "es": "Extremadamente + adjetivo.",
    "ja": "この上なく〜。"
   },
   "nuance": {
    "en": "Stronger than 很; 极了 goes right after the adjective.",
    "ko": "很보다 강하고 형용사 바로 뒤에 와요.",
    "es": "Más fuerte que 很; 极了 va tras el adjetivo.",
    "ja": "很より強く、形容詞の直後に置く。"
   },
   "ex": [
    {
     "h": "好吃极了。",
     "p": "Hǎochī jí le.",
     "t": {
      "en": "It's extremely delicious.",
      "ko": "정말 맛있어요.",
      "es": "Está buenísimo.",
      "ja": "最高においしい。"
     }
    },
    {
     "h": "今天热极了。",
     "p": "Jīntiān rè jí le.",
     "t": {
      "en": "It's extremely hot today.",
      "ko": "오늘 엄청 덥네요.",
      "es": "Hoy hace muchísimo calor.",
      "ja": "今日はめちゃくちゃ暑い。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-90",
   "level": "beginner",
   "formula": "[Adj] + 死了",
   "pinyin": "[Adj] + sǐ le",
   "slot": {
    "en": "Super + adjective (spoken, casual).",
    "ko": "엄청 ~하다(구어).",
    "es": "Súper + adjetivo (coloquial).",
    "ja": "超〜（口語）。"
   },
   "nuance": {
    "en": "Only with close friends — it's dramatic and slangy.",
    "ko": "친한 친구끼리만 — 과장된 구어.",
    "es": "Solo con amigos cercanos: es exagerado y coloquial.",
    "ja": "親しい友達だけに。大げさな口語。"
   },
   "ex": [
    {
     "h": "累死了。",
     "p": "Lèi sǐ le.",
     "t": {
      "en": "I'm dead tired.",
      "ko": "너무 피곤해 죽겠어.",
      "es": "Estoy muerto de cansancio.",
      "ja": "疲れ死にそう。"
     }
    },
    {
     "h": "饿死了，快吃吧。",
     "p": "È sǐ le, kuài chī ba.",
     "t": {
      "en": "I'm starving — let's eat.",
      "ko": "배고파 죽겠어, 어서 먹자.",
      "es": "Me muero de hambre, comamos.",
      "ja": "お腹ぺこぺこ、早く食べよう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-91",
   "level": "beginner",
   "formula": "真的 + [Adj / Verb]",
   "pinyin": "zhēn de + [Adj / Verb]",
   "slot": {
    "en": "Really + adjective or verb.",
    "ko": "정말 ~하다.",
    "es": "De verdad + adjetivo o verbo.",
    "ja": "本当に〜。"
   },
   "nuance": {
    "en": "Emphasizes the speaker's sincere feeling.",
    "ko": "말하는 사람의 진심을 강조해요.",
    "es": "Enfatiza el sentimiento sincero del hablante.",
    "ja": "話し手の本気を強調する。"
   },
   "ex": [
    {
     "h": "真的好吃。",
     "p": "Zhēn de hǎochī.",
     "t": {
      "en": "It's really delicious.",
      "ko": "정말 맛있어요.",
      "es": "De verdad está rico.",
      "ja": "本当においしい。"
     }
    },
    {
     "h": "我真的不知道。",
     "p": "Wǒ zhēn de bù zhīdào.",
     "t": {
      "en": "I really don't know.",
      "ko": "저 정말 몰라요.",
      "es": "De verdad no lo sé.",
      "ja": "本当に知りません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-92",
   "level": "beginner",
   "formula": "一定 + [Verb]",
   "pinyin": "yídìng + [Verb]",
   "slot": {
    "en": "Be sure to + verb.",
    "ko": "꼭 ~하다.",
    "es": "Asegúrate de + verbo.",
    "ja": "必ず〜する。"
   },
   "nuance": {
    "en": "Shows a firm promise or strong wish.",
    "ko": "단단한 약속·강한 소원을 담아요.",
    "es": "Expresa una promesa firme o un deseo fuerte.",
    "ja": "固い約束や強い願いを表す。"
   },
   "ex": [
    {
     "h": "一定要来。",
     "p": "Yídìng yào lái.",
     "t": {
      "en": "Be sure to come.",
      "ko": "꼭 와야 해요.",
      "es": "Tienes que venir.",
      "ja": "必ず来てください。"
     }
    },
    {
     "h": "一定按时吃药。",
     "p": "Yídìng ànshí chī yào.",
     "t": {
      "en": "Be sure to take the medicine on time.",
      "ko": "약을 꼭 제때 드세요.",
      "es": "Toma la medicina a tiempo sin falta.",
      "ja": "薬を必ず時間通りに飲んで。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-93",
   "level": "beginner",
   "formula": "可能 + [Sentence]",
   "pinyin": "kěnéng + [Sentence]",
   "slot": {
    "en": "Maybe / possibly + sentence.",
    "ko": "아마 ~일지도.",
    "es": "Quizá / puede que.",
    "ja": "たぶん〜。"
   },
   "nuance": {
    "en": "Softer than 一定: it leaves room for doubt.",
    "ko": "一定보다 부드럽고 여지를 남겨요.",
    "es": "Más suave que 一定: deja margen de duda.",
    "ja": "一定よりやわらかく、余地を残す。"
   },
   "ex": [
    {
     "h": "他可能不来了。",
     "p": "Tā kěnéng bù lái le.",
     "t": {
      "en": "He might not come.",
      "ko": "그는 아마 안 올지도 몰라요.",
      "es": "Puede que no venga.",
      "ja": "彼は来ないかもしれません。"
     }
    },
    {
     "h": "可能要下雨。",
     "p": "Kěnéng yào xiàyǔ.",
     "t": {
      "en": "It might rain.",
      "ko": "비가 올지도 몰라요.",
      "es": "Puede que llueva.",
      "ja": "雨が降るかもしれません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-94",
   "level": "beginner",
   "formula": "大概 + [Number / Time]",
   "pinyin": "dàgài + [Number / Time]",
   "slot": {
    "en": "Approximately.",
    "ko": "대략 ~.",
    "es": "Aproximadamente.",
    "ja": "だいたい〜。"
   },
   "nuance": {
    "en": "Use for guesses; 左右 is the matching suffix for times.",
    "ko": "짐작에 쓰고, 시각에는 左右를 붙여도 돼요.",
    "es": "Para estimaciones; 左右 se añade tras la hora.",
    "ja": "見当に使う。時刻には左右も付けられる。"
   },
   "ex": [
    {
     "h": "大概三点。",
     "p": "Dàgài sān diǎn.",
     "t": {
      "en": "Around three.",
      "ko": "대략 세 시쯤이요.",
      "es": "Sobre las tres.",
      "ja": "だいたい3時です。"
     }
    },
    {
     "h": "大概要一个小时。",
     "p": "Dàgài yào yí ge xiǎoshí.",
     "t": {
      "en": "It takes about an hour.",
      "ko": "대략 한 시간 걸려요.",
      "es": "Tarda más o menos una hora.",
      "ja": "だいたい1時間かかります。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-95",
   "level": "beginner",
   "formula": "所以 + [Result]",
   "pinyin": "suǒyǐ + [Result]",
   "slot": {
    "en": "So / therefore + result.",
    "ko": "그래서 ~.",
    "es": "Así que + resultado.",
    "ja": "だから〜。"
   },
   "nuance": {
    "en": "Works alone or paired with 因为 in the first clause.",
    "ko": "단독으로도 쓰고 因为와 짝지어도 돼요.",
    "es": "Va solo o en pareja con 因为 en la primera parte.",
    "ja": "単独でも、因为とペアでも使える。"
   },
   "ex": [
    {
     "h": "下雨了，所以我不去了。",
     "p": "Xiàyǔ le, suǒyǐ wǒ bú qù le.",
     "t": {
      "en": "It's raining, so I'm not going.",
      "ko": "비가 와서 안 갈게요.",
      "es": "Está lloviendo, así que no voy.",
      "ja": "雨だから行きません。"
     }
    },
    {
     "h": "太贵了，所以我没买。",
     "p": "Tài guì le, suǒyǐ wǒ méi mǎi.",
     "t": {
      "en": "Too expensive, so I didn't buy it.",
      "ko": "너무 비싸서 안 샀어요.",
      "es": "Era caro, así que no lo compré.",
      "ja": "高すぎたので買いませんでした。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-96",
   "level": "beginner",
   "formula": "但是 + [Sentence]",
   "pinyin": "dànshì + [Sentence]",
   "slot": {
    "en": "But + sentence.",
    "ko": "하지만 ~.",
    "es": "Pero + frase.",
    "ja": "でも〜。"
   },
   "nuance": {
    "en": "Polite turn: 但是 is for speech and writing, 可是 is more spoken.",
    "ko": "공손한 전환: 但是는 말·글 모두, 可是는 더 구어적.",
    "es": "Giro cortés: 但是 sirve para hablar y escribir; 可是 es más oral.",
    "ja": "丁寧な转折。但是は話し言葉・書き言葉、可是はより口語。"
   },
   "ex": [
    {
     "h": "很好吃，但是有点贵。",
     "p": "Hěn hǎochī, dànshì yǒudiǎn guì.",
     "t": {
      "en": "Tasty, but a bit expensive.",
      "ko": "맛있지만 좀 비싸요.",
      "es": "Rico, pero algo caro.",
      "ja": "おいしいけど少し高い。"
     }
    },
    {
     "h": "我想去，但是没时间。",
     "p": "Wǒ xiǎng qù, dànshì méi shíjiān.",
     "t": {
      "en": "I want to go, but I have no time.",
      "ko": "가고 싶지만 시간이 없어요.",
      "es": "Quiero ir, pero no tengo tiempo.",
      "ja": "行きたいけど時間がない。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-97",
   "level": "beginner",
   "formula": "而且 + [Sentence]",
   "pinyin": "érqiě + [Sentence]",
   "slot": {
    "en": "Moreover / and also.",
    "ko": "게다가 ~.",
    "es": "Además + frase.",
    "ja": "しかも〜。"
   },
   "nuance": {
    "en": "Adds a second, stronger reason without stopping the sentence.",
    "ko": "문장을 끊지 않고 더 강한 이유를 덧붙여요.",
    "es": "Añade una segunda razón, más fuerte, sin cortar la frase.",
    "ja": "文を切らずに、より強い理由を重ねる。"
   },
   "ex": [
    {
     "h": "便宜，而且很好吃。",
     "p": "Piányi, érqiě hěn hǎochī.",
     "t": {
      "en": "Cheap, and delicious too.",
      "ko": "싸고 게다가 맛있어요.",
      "es": "Barato y además muy rico.",
      "ja": "安くて、しかもおいしい。"
     }
    },
    {
     "h": "我会说中文，而且也会写。",
     "p": "Wǒ huì shuō Zhōngwén, érqiě yě huì xiě.",
     "t": {
      "en": "I can speak Chinese, and write it too.",
      "ko": "중국어를 말할 줄 알고 게다가 쓰기도 해요.",
      "es": "Sé hablar chino y también escribirlo.",
      "ja": "中国語が話せて、書くこともできます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-98",
   "level": "beginner",
   "formula": "或者 + [Option]",
   "pinyin": "huòzhě + [Option]",
   "slot": {
    "en": "Or + option (in statements).",
    "ko": "또는 ~(평서문).",
    "es": "O + opción (en afirmaciones).",
    "ja": "または〜（平叙文）。"
   },
   "nuance": {
    "en": "Use 或者 in statements and 还是 in questions.",
    "ko": "평서문엔 或者, 의문문엔 还是.",
    "es": "En afirmações usa 或者; en preguntas, 还是.",
    "ja": "平叙文は或者、疑問文は还是。"
   },
   "ex": [
    {
     "h": "茶或者咖啡都行。",
     "p": "Chá huòzhě kāfēi dōu xíng.",
     "t": {
      "en": "Tea or coffee both work.",
      "ko": "차든 커피든 다 좋아요.",
      "es": "Té o café, cualquiera.",
      "ja": "お茶でもコーヒーでも大丈夫。"
     }
    },
    {
     "h": "明天或者后天去。",
     "p": "Míngtiān huòzhě hòutiān qù.",
     "t": {
      "en": "Go tomorrow or the day after.",
      "ko": "내일이나 모레 갈게요.",
      "es": "Ir mañana o pasado.",
      "ja": "明日か明後日に行きます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-99",
   "level": "beginner",
   "formula": "还是 + [Option]？",
   "pinyin": "háishi + [Option]?",
   "slot": {
    "en": "Or — inside a question.",
    "ko": "아니면 ~? (의문문).",
    "es": "¿O + opción? (en preguntas).",
    "ja": "それとも〜？（疑問文）。"
   },
   "nuance": {
    "en": "Always in a question: 你喝茶还是咖啡？",
    "ko": "항상 의문문에: 你喝茶还是咖啡?",
    "es": "Siempre en pregunta.",
    "ja": "必ず疑問文で使う。"
   },
   "ex": [
    {
     "h": "你喝茶还是咖啡？",
     "p": "Nǐ hē chá háishi kāfēi?",
     "t": {
      "en": "Do you want tea or coffee?",
      "ko": "차 드세요, 커피 드세요?",
      "es": "¿Té o café?",
      "ja": "お茶とコーヒー、どちらにしますか？"
     }
    },
    {
     "h": "今天去还是明天去？",
     "p": "Jīntiān qù háishi míngtiān qù?",
     "t": {
      "en": "Are we going today or tomorrow?",
      "ko": "오늘 가요, 내일 가요?",
      "es": "¿Vamos hoy o mañana?",
      "ja": "今日行くか明日行くか、どっち？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-100",
   "level": "beginner",
   "formula": "[Noun] + 不太 + [Adj]",
   "pinyin": "[Noun] + bú tài + [Adj]",
   "slot": {
    "en": "Not very + adjective (softens 不).",
    "ko": "\"그렇게 ~하지 않다\" (부정을 부드럽게).",
    "es": "No muy + adjetivo (suaviza 不).",
    "ja": "あまり〜ない（やわらかい否定）。"
   },
   "nuance": {
    "en": "Polite way to say something isn't great without being harsh.",
    "ko": "직설적이지 않게 부족함을 말하는 공손한 표현.",
    "es": "Forma cortés de decir que algo no es muy bueno.",
    "ja": "きつく言わずに「あまり良くない」と伝える。"
   },
   "ex": [
    {
     "h": "这个不太贵。",
     "p": "Zhège bú tài guì.",
     "t": {
      "en": "This isn't very expensive.",
      "ko": "이거 그렇게 비싸지 않아요.",
      "es": "Esto no es muy caro.",
      "ja": "これはあまり高くない。"
     }
    },
    {
     "h": "我中文不太流利。",
     "p": "Wǒ Zhōngwén bú tài liúlì.",
     "t": {
      "en": "My Chinese isn't very fluent.",
      "ko": "제 중국어가 그렇게 유창하지 않아요.",
      "es": "Mi chino no es muy fluido.",
      "ja": "私の中国語はあまり流暢ではありません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-61",
   "level": "travel",
   "formula": "这附近有 + [Place] + 吗？",
   "pinyin": "zhè fùjìn yǒu + [Place] + ma?",
   "slot": {
    "en": "Is there a + place + around here?",
    "ko": "이 근처에 +[장소]+ 있어요?",
    "es": "¿Hay un + lugar + por aquí cerca?",
    "ja": "この近くに＋場所＋はありますか？"
   },
   "nuance": {
    "en": "The quickest way to find a station, ATM or toilet near you.",
    "ko": "주변에서 역·ATM·화장실을 찾을 때 가장 빠른 표현.",
    "es": "La forma más rápida de encontrar una estación, cajero o baño cerca.",
    "ja": "近くの駅・ATM・トイレを探す一番早い言い方。"
   },
   "ex": [
    {
     "h": "这附近有地铁站吗？",
     "p": "Zhè fùjìn yǒu dìtiězhàn ma?",
     "t": {
      "en": "Is there a subway station around here?",
      "ko": "이 근처에 지하철역 있어요?",
      "es": "¿Hay una estación de metro por aquí?",
      "ja": "この近くに地下鉄の駅はありますか？"
     }
    },
    {
     "h": "这附近有超市吗？",
     "p": "Zhè fùjìn yǒu chāoshì ma?",
     "t": {
      "en": "Is there a supermarket around here?",
      "ko": "이 근처에 슈퍼마켓 있어요?",
      "es": "¿Hay un supermercado por aquí?",
      "ja": "この近くにスーパーはありますか？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-62",
   "level": "travel",
   "formula": "附近有没有 + [Noun]？",
   "pinyin": "fùjìn yǒu méiyǒu + [Noun]?",
   "slot": {
    "en": "Is there any + noun + nearby?",
    "ko": "근처에 +[명사]+ 있어요?",
    "es": "¿Hay algún + sustantivo + cerca?",
    "ja": "近くに＋名詞＋はありますか？"
   },
   "nuance": {
    "en": "有没有 is the spoken, friendly way to ask \"is there\".",
    "ko": "有没有는 \"있어요?\"의 구어적이고 친근한 표현.",
    "es": "有没有 es la forma hablada y amistosa de preguntar «¿hay?».",
    "ja": "有没有は「ありますか」の話し言葉。"
   },
   "ex": [
    {
     "h": "附近有没有药店？",
     "p": "Fùjìn yǒu méiyǒu yàodiàn?",
     "t": {
      "en": "Is there a pharmacy nearby?",
      "ko": "근처에 약국 있어요?",
      "es": "¿Hay una farmacia cerca?",
      "ja": "近くに薬局はありますか？"
     }
    },
    {
     "h": "附近有没有卖水果的？",
     "p": "Fùjìn yǒu méiyǒu mài shuǐguǒ de?",
     "t": {
      "en": "Is there anyone selling fruit nearby?",
      "ko": "근처에 과일 파는 곳 있어요?",
      "es": "¿Hay alguien que venda fruta cerca?",
      "ja": "近くに果物を売っているところはありますか？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-63",
   "level": "travel",
   "formula": "怎么去 + [Place] + 最快？",
   "pinyin": "zěnme qù + [Place] + zuì kuài?",
   "slot": {
    "en": "What's the fastest way to + place?",
    "ko": "+[장소]+에 가는 가장 빠른 길은?",
    "es": "¿Cuál es la forma más rápida de ir a + lugar?",
    "ja": "＋場所＋へ行く一番早い方法は？"
   },
   "nuance": {
    "en": "Compare taxi, metro and bus before you decide.",
    "ko": "택시·지하철·버스 중에서 비교해 고르세요.",
    "es": "Compara taxi, metro y autobús antes de decidir.",
    "ja": "タクシー・地下鉄・バスを比べて決める。"
   },
   "ex": [
    {
     "h": "怎么去机场最快？",
     "p": "Zěnme qù jīchǎng zuì kuài?",
     "t": {
      "en": "What's the fastest way to the airport?",
      "ko": "공항에 어떻게 가는 게 가장 빨라요?",
      "es": "¿Cuál es la forma más rápida de ir al aeropuerto?",
      "ja": "空港へはどう行くのが一番早いですか？"
     }
    },
    {
     "h": "怎么去火车站最快？",
     "p": "Zěnme qù huǒchēzhàn zuì kuài?",
     "t": {
      "en": "What's the fastest way to the train station?",
      "ko": "기차역에 어떻게 가는 게 가장 빨라요?",
      "es": "¿Cuál es la forma más rápida de ir a la estación de tren?",
      "ja": "駅へはどう行くのが一番早いですか？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-64",
   "level": "travel",
   "formula": "到 + [Place] + 坐几路车？",
   "pinyin": "dào + [Place] + zuò jǐ lù chē?",
   "slot": {
    "en": "Which bus number goes to + place?",
    "ko": "+[장소]+에 몇 번 버스 타요?",
    "es": "¿Qué autobús va a + lugar?",
    "ja": "＋場所＋へは何番のバスですか？"
   },
   "nuance": {
    "en": "路车 is the everyday word for a bus route number.",
    "ko": "路车는 버스 노선 번호를 말하는 일상어예요.",
    "es": "路车 es la palabra cotidiana para la línea de autobús.",
    "ja": "路车はバスの系統番号のこと。"
   },
   "ex": [
    {
     "h": "到火车站坐几路车？",
     "p": "Dào huǒchēzhàn zuò jǐ lù chē?",
     "t": {
      "en": "Which bus goes to the train station?",
      "ko": "기차역에 몇 번 버스 타요?",
      "es": "¿Qué autobús va a la estación de tren?",
      "ja": "駅へは何番のバスですか？"
     }
    },
    {
     "h": "到博物馆坐几路车？",
     "p": "Dào bówùguǎn zuò jǐ lù chē?",
     "t": {
      "en": "Which bus goes to the museum?",
      "ko": "박물관에 몇 번 버스 타요?",
      "es": "¿Qué autobús va al museo?",
      "ja": "博物館へは何番のバスですか？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-65",
   "level": "travel",
   "formula": "这是去 + [Place] + 的车吗？",
   "pinyin": "zhè shì qù + [Place] + de chē ma?",
   "slot": {
    "en": "Is this the right bus/train for + place?",
    "ko": "이거 +[장소]+ 가는 차예요?",
    "es": "¿Es este el autobús/tren que va a + lugar?",
    "ja": "これは＋場所＋へ行く車ですか？"
   },
   "nuance": {
    "en": "Ask before boarding — easy to board the wrong direction.",
    "ko": "타기 전에 꼭 물어보세요 — 반대 방향 타기 쉬워요.",
    "es": "Pregunta antes de subir: es fácil equivocarse de dirección.",
    "ja": "乗る前に確認。逆方向に乗りやすい。"
   },
   "ex": [
    {
     "h": "这是去机场的车吗？",
     "p": "Zhè shì qù jīchǎng de chē ma?",
     "t": {
      "en": "Is this the bus/train to the airport?",
      "ko": "이거 공항 가는 차예요?",
      "es": "¿Es este el autobús al aeropuerto?",
      "ja": "これは空港へ行く車ですか？"
     }
    },
    {
     "h": "这是去市中心的吗？",
     "p": "Zhè shì qù shìzhōngxīn de ma?",
     "t": {
      "en": "Does this go to the city center?",
      "ko": "이거 시내 가는 거예요?",
      "es": "¿Esto va al centro?",
      "ja": "これは市内へ行きますか？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-66",
   "level": "travel",
   "formula": "要坐几站？",
   "pinyin": "yào zuò jǐ zhàn?",
   "slot": {
    "en": "How many stops is it?",
    "ko": "몇 정거장 타요?",
    "es": "¿Cuántas paradas son?",
    "ja": "何駅乗りますか？"
   },
   "nuance": {
    "en": "Answer with a number + 站: 三站.",
    "ko": "数字+站으로 답해요: 三站.",
    "es": "Se responde con número + 站: 三站.",
    "ja": "数字＋站で答える：三站。"
   },
   "ex": [
    {
     "h": "要坐几站？",
     "p": "Yào zuò jǐ zhàn?",
     "t": {
      "en": "How many stops is it?",
      "ko": "몇 정거장 타요?",
      "es": "¿Cuántas paradas son?",
      "ja": "何駅乗りますか？"
     }
    },
    {
     "h": "到那儿要坐五站。",
     "p": "Dào nàr yào zuò wǔ zhàn.",
     "t": {
      "en": "It's five stops to get there.",
      "ko": "거기까지 다섯 정거장이에요.",
      "es": "Son cinco paradas hasta allí.",
      "ja": "そこまで5駅です。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-67",
   "level": "travel",
   "formula": "请停在 + [Place]",
   "pinyin": "qǐng tíng zài + [Place]",
   "slot": {
    "en": "Please stop at + place.",
    "ko": "+[장소]+에 세워 주세요.",
    "es": "Pare en + lugar, por favor.",
    "ja": "＋場所＋で止めてください。"
   },
   "nuance": {
    "en": "For taxis: 请停在这里 or 请停在路口.",
    "ko": "택시에선 请停在这里, 请停在路口처럼.",
    "es": "Para taxis: 请停在这里 o 请停在路口.",
    "ja": "タクシーなら请停在这里、请停在路口など。"
   },
   "ex": [
    {
     "h": "请停在这里。",
     "p": "Qǐng tíng zài zhèlǐ.",
     "t": {
      "en": "Please stop here.",
      "ko": "여기서 세워 주세요.",
      "es": "Pare aquí, por favor.",
      "ja": "ここで止めてください。"
     }
    },
    {
     "h": "请停在路口。",
     "p": "Qǐng tíng zài lùkǒu.",
     "t": {
      "en": "Please stop at the intersection.",
      "ko": "교차로에서 세워 주세요.",
      "es": "Pare en el cruce, por favor.",
      "ja": "交差点で止めてください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-68",
   "level": "travel",
   "formula": "请带我去 + [Place]",
   "pinyin": "qǐng dài wǒ qù + [Place]",
   "slot": {
    "en": "Please take me to + place.",
    "ko": "+[장소]+로 데려다 주세요.",
    "es": "Lléveme a + lugar, por favor.",
    "ja": "＋場所＋へ連れて行ってください。"
   },
   "nuance": {
    "en": "Shows the address on your phone, then say this to the driver.",
    "ko": "휴대폰에 주소를 보여 주고 기사에게 이렇게 말해요.",
    "es": "Muestra la dirección en el móvil y dile esto al conductor.",
    "ja": "スマホで住所を見せて、運転手にこう言う。"
   },
   "ex": [
    {
     "h": "请带我去这家酒店。",
     "p": "Qǐng dài wǒ qù zhè jiā jiǔdiàn.",
     "t": {
      "en": "Please take me to this hotel.",
      "ko": "이 호텔로 데려다 주세요.",
      "es": "Lléveme a este hotel, por favor.",
      "ja": "このホテルへ連れて行ってください。"
     }
    },
    {
     "h": "请带我去这个地址。",
     "p": "Qǐng dài wǒ qù zhège dìzhǐ.",
     "t": {
      "en": "Please take me to this address.",
      "ko": "이 주소로 데려다 주세요.",
      "es": "Lléveme a esta dirección, por favor.",
      "ja": "この住所へ連れて行ってください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-69",
   "level": "travel",
   "formula": "请帮我叫 + [Noun]",
   "pinyin": "qǐng bāng wǒ jiào + [Noun]",
   "slot": {
    "en": "Please call + noun + for me.",
    "ko": "+[명사]+ 좀 불러 주세요.",
    "es": "Llámeme + sustantivo, por favor.",
    "ja": "＋名詞＋を呼んでください。"
   },
   "nuance": {
    "en": "At a hotel front desk: 请帮我叫辆出租车.",
    "ko": "호텔 프런트에서: 请帮我叫辆出租车.",
    "es": "En la recepción del hotel: 请帮我叫辆出租车.",
    "ja": "ホテルのフロントで：请帮我叫辆出租车。"
   },
   "ex": [
    {
     "h": "请帮我叫辆出租车。",
     "p": "Qǐng bāng wǒ jiào liàng chūzūchē.",
     "t": {
      "en": "Please call me a taxi.",
      "ko": "택시 한 대 불러 주세요.",
      "es": "Llámeme un taxi, por favor.",
      "ja": "タクシーを呼んでください。"
     }
    },
    {
     "h": "请帮我叫个医生。",
     "p": "Qǐng bāng wǒ jiào ge yīshēng.",
     "t": {
      "en": "Please call a doctor for me.",
      "ko": "의사 좀 불러 주세요.",
      "es": "Llámeme a un médico, por favor.",
      "ja": "医者を呼んでください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-70",
   "level": "travel",
   "formula": "我要 + [Adj] + 的座位",
   "pinyin": "wǒ yào + [Adj] + de zuòwèi",
   "slot": {
    "en": "I'd like a + adjective + seat.",
    "ko": "+[형용사]+ 자리로 주세요.",
    "es": "Quiero un asiento + adjetivo.",
    "ja": "＋形容詞＋の席をお願いします。"
   },
   "nuance": {
    "en": "靠窗 is window, 靠过道 is aisle.",
    "ko": "靠窗은 창가, 靠过道는 통로 쪽.",
    "es": "靠窗 es ventana; 靠过道, pasillo.",
    "ja": "靠窗は窓側、靠过道は通路側。"
   },
   "ex": [
    {
     "h": "我要靠窗的座位。",
     "p": "Wǒ yào kào chuāng de zuòwèi.",
     "t": {
      "en": "I'd like a window seat.",
      "ko": "창가 자리로 주세요.",
      "es": "Quiero un asiento de ventana.",
      "ja": "窓側の席をお願いします。"
     }
    },
    {
     "h": "我要靠过道的座位。",
     "p": "Wǒ yào kào guòdào de zuòwèi.",
     "t": {
      "en": "I'd like an aisle seat.",
      "ko": "통로 쪽 자리로 주세요.",
      "es": "Quiero un asiento de pasillo.",
      "ja": "通路側の席をお願いします。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-71",
   "level": "travel",
   "formula": "这班车几点开？",
   "pinyin": "zhè bān chē jǐ diǎn kāi?",
   "slot": {
    "en": "What time does this bus/train leave?",
    "ko": "이 차 몇 시에 출발해요?",
    "es": "¿A qué hora sale este tren/autobús?",
    "ja": "この便は何時に出ますか？"
   },
   "nuance": {
    "en": "班车 counts scheduled buses, trains and flights.",
    "ko": "班车는 정기 버스·기차·항공편을 세는 말.",
    "es": "班车 cuenta autobuses, trenes y vuelos programados.",
    "ja": "班车は定期のバス・列車・便を数える。"
   },
   "ex": [
    {
     "h": "这班车几点开？",
     "p": "Zhè bān chē jǐ diǎn kāi?",
     "t": {
      "en": "What time does this bus leave?",
      "ko": "이 차 몇 시에 출발해요?",
      "es": "¿A qué hora sale este autobús?",
      "ja": "この便は何時に出ますか？"
     }
    },
    {
     "h": "下一班高铁几点开？",
     "p": "Xià yì bān gāotiě jǐ diǎn kāi?",
     "t": {
      "en": "What time is the next high-speed train?",
      "ko": "다음 고속철 몇 시에 출발해요?",
      "es": "¿A qué hora sale el próximo tren de alta velocidad?",
      "ja": "次の高速鉄道は何時に出ますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-72",
   "level": "travel",
   "formula": "在哪儿取票？",
   "pinyin": "zài nǎr qǔ piào?",
   "slot": {
    "en": "Where do I pick up the ticket?",
    "ko": "어디서 표를 찾아요?",
    "es": "¿Dónde recojo el billete?",
    "ja": "どこで切符を受け取りますか？"
   },
   "nuance": {
    "en": "取票 is the ticket-machine or counter pickup step.",
    "ko": "取票는 발권기·창구에서 표를 받는 단계예요.",
    "es": "取票 es el paso de recoger el billete en máquina o taquilla.",
    "ja": "取票は券売機や窓口で受け取る手順。"
   },
   "ex": [
    {
     "h": "在哪儿取票？",
     "p": "Zài nǎr qǔ piào?",
     "t": {
      "en": "Where do I pick up the ticket?",
      "ko": "어디서 표를 찾아요?",
      "es": "¿Dónde recojo el billete?",
      "ja": "どこで切符を受け取りますか？"
     }
    },
    {
     "h": "高铁票在哪儿取？",
     "p": "Gāotiěpiào zài nǎr qǔ?",
     "t": {
      "en": "Where do I pick up the high-speed ticket?",
      "ko": "고속철 표는 어디서 받아요?",
      "es": "¿Dónde recojo el billete de alta velocidad?",
      "ja": "高速鉄道の切符はどこで受け取りますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-73",
   "level": "travel",
   "formula": "怎么退票？",
   "pinyin": "zěnme tuì piào?",
   "slot": {
    "en": "How do I get a refund for my ticket?",
    "ko": "표 환불은 어떻게 해요?",
    "es": "¿Cómo devuelvo el billete?",
    "ja": "切符の払い戻しはどうしますか？"
   },
   "nuance": {
    "en": "Add 手续费 to ask about the refund fee.",
    "ko": "手续费를 붙이면 수수료를 묻는 말.",
    "es": "Añade 手续费 para preguntar por la comisión.",
    "ja": "手续费を付けると手数料を尋ねる言い方。"
   },
   "ex": [
    {
     "h": "怎么退票？",
     "p": "Zěnme tuì piào?",
     "t": {
      "en": "How do I get a ticket refund?",
      "ko": "표 환불은 어떻게 해요?",
      "es": "¿Cómo devuelvo el billete?",
      "ja": "切符の払い戻しはどうしますか？"
     }
    },
    {
     "h": "退票要手续费吗？",
     "p": "Tuì piào yào shǒuxùfèi ma?",
     "t": {
      "en": "Is there a fee to refund the ticket?",
      "ko": "환불 수수료가 있어요?",
      "es": "¿Hay comisión por devolver el billete?",
      "ja": "払い戻しに手数料はかかりますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-74",
   "level": "travel",
   "formula": "飞机 / 火车 + 晚点了吗？",
   "pinyin": "fēijī / huǒchē + wǎndiǎn le ma?",
   "slot": {
    "en": "Is the plane/train delayed?",
    "ko": "비행기/기차 연착했어요?",
    "es": "¿El avión/tren lleva retraso?",
    "ja": "飛行機／電車は遅れていますか？"
   },
   "nuance": {
    "en": "晚点 is for scheduled transport being delayed.",
    "ko": "晚点는 정기 교통편이 지연되는 것.",
    "es": "晚点 es el retraso de un transporte programado.",
    "ja": "晚点は定期便の遅れ。"
   },
   "ex": [
    {
     "h": "飞机晚点了吗？",
     "p": "Fēijī wǎndiǎn le ma?",
     "t": {
      "en": "Is the plane delayed?",
      "ko": "비행기 연착했어요?",
      "es": "¿El avión lleva retraso?",
      "ja": "飛行機は遅れていますか？"
     }
    },
    {
     "h": "火车晚点了一个小时。",
     "p": "Huǒchē wǎndiǎn le yí ge xiǎoshí.",
     "t": {
      "en": "The train was delayed by an hour.",
      "ko": "기차가 한 시간 연착했어요.",
      "es": "El tren se retrasó una hora.",
      "ja": "電車が1時間遅れました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-75",
   "level": "travel",
   "formula": "我要一间 + [Room type]",
   "pinyin": "wǒ yào yì jiān + [Room type]",
   "slot": {
    "en": "I'd like one + room type.",
    "ko": "+[객실 종류]+ 한 개 주세요.",
    "es": "Quiero una habitación + tipo.",
    "ja": "＋部屋タイプ＋を一部屋お願いします。"
   },
   "nuance": {
    "en": "双人房 is a double; 单人间 is a single; 大床房 has one big bed.",
    "ko": "双人房=더블, 单人间=싱글, 大床房=큰 침대 1개.",
    "es": "双人房 es doble; 单人间, individual; 大床房, una cama grande.",
    "ja": "双人房はダブル、单人间はシングル、大床房は大きなベッド1台。"
   },
   "ex": [
    {
     "h": "我要一间双人房。",
     "p": "Wǒ yào yì jiān shuāngrénfáng.",
     "t": {
      "en": "I'd like a double room.",
      "ko": "더블룸 한 개 주세요.",
      "es": "Quiero una habitación doble.",
      "ja": "ダブルの部屋をお願いします。"
     }
    },
    {
     "h": "我要一间单人间。",
     "p": "Wǒ yào yì jiān dānrénjiān.",
     "t": {
      "en": "I'd like a single room.",
      "ko": "싱글룸 한 개 주세요.",
      "es": "Quiero una habitación individual.",
      "ja": "シングルの部屋をお願いします。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-76",
   "level": "travel",
   "formula": "有空房间吗？",
   "pinyin": "yǒu kòng fángjiān ma?",
   "slot": {
    "en": "Do you have any rooms available?",
    "ko": "빈 방 있어요?",
    "es": "¿Tienen habitaciones disponibles?",
    "ja": "空いている部屋はありますか？"
   },
   "nuance": {
    "en": "Walk-in question at the front desk; 空房 is the short form.",
    "ko": "프런트에서 바로 묻는 말; 짧게 有空房吗도 돼요.",
    "es": "Pregunta directa en recepción; 空房 es la forma corta.",
    "ja": "フロントでそのまま使える。短縮形は有空房吗。"
   },
   "ex": [
    {
     "h": "有空房间吗？",
     "p": "Yǒu kòng fángjiān ma?",
     "t": {
      "en": "Do you have any rooms available?",
      "ko": "빈 방 있어요?",
      "es": "¿Tienen habitaciones disponibles?",
      "ja": "空いている部屋はありますか？"
     }
    },
    {
     "h": "今晚有空房间吗？",
     "p": "Jīnwǎn yǒu kòng fángjiān ma?",
     "t": {
      "en": "Do you have a room for tonight?",
      "ko": "오늘 밤 빈 방 있어요?",
      "es": "¿Tienen habitación para esta noche?",
      "ja": "今夜空いている部屋はありますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-77",
   "level": "travel",
   "formula": "可以延迟退房吗？",
   "pinyin": "kěyǐ yánchí tuìfáng ma?",
   "slot": {
    "en": "Can I have a late checkout?",
    "ko": "늦게 체크아웃해도 돼요?",
    "es": "¿Puedo hacer el check-out más tarde?",
    "ja": "チェックアウトを延長できますか？"
   },
   "nuance": {
    "en": "延迟 = delay; 提前退房 is the opposite (early checkout).",
    "ko": "延迟는 늦추기, 반대는 提前退房(조기 체크아웃).",
    "es": "延迟 es retrasar; lo opuesto es 提前退房 (salir antes).",
    "ja": "延迟は遅らせる。反対は提前退房（早めにチェックアウト）。"
   },
   "ex": [
    {
     "h": "可以延迟退房吗？",
     "p": "Kěyǐ yánchí tuìfáng ma?",
     "t": {
      "en": "Can I have a late checkout?",
      "ko": "늦게 체크아웃해도 돼요?",
      "es": "¿Puedo hacer el check-out más tarde?",
      "ja": "チェックアウトを延長できますか？"
     }
    },
    {
     "h": "可以延迟到两点吗？",
     "p": "Kěyǐ yánchí dào liǎng diǎn ma?",
     "t": {
      "en": "Can I delay it until two?",
      "ko": "두 시까지 늦춰도 돼요?",
      "es": "¿Puedo retrasarlo hasta las dos?",
      "ja": "2時まで延長できますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-78",
   "level": "travel",
   "formula": "可以换一间 + [Noun] + 吗？",
   "pinyin": "kěyǐ huàn yì jiān + [Noun] + ma?",
   "slot": {
    "en": "Can I change to another + noun?",
    "ko": "다른 +[명사]+로 바꿔도 돼요?",
    "es": "¿Puedo cambiar a otro + sustantivo?",
    "ja": "別の＋名詞＋に替えてもらえますか？"
   },
   "nuance": {
    "en": "换 is swap; add the reason (太吵, 没有热水) to be clear.",
    "ko": "换은 교체; 太吵·没有热水처럼 이유를 덧붙이면 좋아요.",
    "es": "换 es cambiar; añade el motivo (太吵, 没有热水).",
    "ja": "换は交換。太吵や没有热水など理由を添える。"
   },
   "ex": [
    {
     "h": "可以换一间房吗？",
     "p": "Kěyǐ huàn yì jiān fáng ma?",
     "t": {
      "en": "Can I change to another room?",
      "ko": "다른 방으로 바꿔도 돼요?",
      "es": "¿Puedo cambiar a otra habitación?",
      "ja": "別の部屋に替えてもらえますか？"
     }
    },
    {
     "h": "可以换一间安静的吗？",
     "p": "Kěyǐ huàn yì jiān ānjìng de ma?",
     "t": {
      "en": "Can I change to a quieter one?",
      "ko": "조용한 방으로 바꿔도 돼요?",
      "es": "¿Puedo cambiar a una más tranquila?",
      "ja": "静かな部屋に替えてもらえますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-79",
   "level": "travel",
   "formula": "[Place] + 没有 + [Noun]",
   "pinyin": "[Place] + méiyǒu + [Noun]",
   "slot": {
    "en": "There's no + noun + in the + place.",
    "ko": "+[장소]+에 +[명사]+가 없어요.",
    "es": "No hay + sustantivo + en el + lugar.",
    "ja": "＋場所＋に＋名詞＋がありません。"
   },
   "nuance": {
    "en": "A polite way to report a room problem to the front desk.",
    "ko": "객실 문제를 프런트에 정중히 알리는 말.",
    "es": "Forma cortés de avisar de un problema de la habitación.",
    "ja": "部屋の不具合をフロントに丁寧に伝える言い方。"
   },
   "ex": [
    {
     "h": "房间没有热水。",
     "p": "Fángjiān méiyǒu rèshuǐ.",
     "t": {
      "en": "There's no hot water in the room.",
      "ko": "방에 뜨거운 물이 없어요.",
      "es": "No hay agua caliente en la habitación.",
      "ja": "部屋にお湯がありません。"
     }
    },
    {
     "h": "房间没有毛巾。",
     "p": "Fángjiān méiyǒu máojīn.",
     "t": {
      "en": "There are no towels in the room.",
      "ko": "방에 수건이 없어요.",
      "es": "No hay toallas en la habitación.",
      "ja": "部屋にタオルがありません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-80",
   "level": "travel",
   "formula": "请给我 + [Number] + 份 + [Noun]",
   "pinyin": "qǐng gěi wǒ + [Number] + fèn + [Noun]",
   "slot": {
    "en": "Please give me + number + portions of + noun.",
    "ko": "+[명사]+ [숫자]인분 주세요.",
    "es": "Póngame + número + raciones de + sustantivo.",
    "ja": "＋名詞＋を＋数字＋人前ください。"
   },
   "nuance": {
    "en": "份 counts set meals, menus and copies.",
    "ko": "份는 정식·메뉴·사본을 세는 단위.",
    "es": "份 cuenta menús, comidas y copias.",
    "ja": "份はメニュー・定食・コピーを数える。"
   },
   "ex": [
    {
     "h": "请给我两份菜单。",
     "p": "Qǐng gěi wǒ liǎng fèn càidān.",
     "t": {
      "en": "Please give us two menus.",
      "ko": "메뉴판 두 개 주세요.",
      "es": "Pónganos dos menús.",
      "ja": "メニューを二枚ください。"
     }
    },
    {
     "h": "请给我三份饺子。",
     "p": "Qǐng gěi wǒ sān fèn jiǎozi.",
     "t": {
      "en": "Please give me three portions of dumplings.",
      "ko": "만두 세 인분 주세요.",
      "es": "Póngame tres raciones de empanadillas.",
      "ja": "餃子を三人前ください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-81",
   "level": "travel",
   "formula": "有没有不辣 / 少辣的？",
   "pinyin": "yǒu méiyǒu bú là / shǎo là de?",
   "slot": {
    "en": "Do you have anything non-spicy / mildly spicy?",
    "ko": "안 매운 거 / 덜 매운 거 있어요?",
    "es": "¿Tienen algo no picante / poco picante?",
    "ja": "辛くないもの／辛さ控えめのものはありますか？"
   },
   "nuance": {
    "en": "Essential in Sichuan and Hunan restaurants.",
    "ko": "쓰촨·후난 식당에서 꼭 필요한 말.",
    "es": "Imprescindible en restaurantes de Sichuan y Hunan.",
    "ja": "四川・湖南料理店では必須。"
   },
   "ex": [
    {
     "h": "有没有不辣的？",
     "p": "Yǒu méiyǒu bú là de?",
     "t": {
      "en": "Do you have anything non-spicy?",
      "ko": "안 매운 거 있어요?",
      "es": "¿Tienen algo no picante?",
      "ja": "辛くないものはありますか？"
     }
    },
    {
     "h": "有没有少辣的？",
     "p": "Yǒu méiyǒu shǎo là de?",
     "t": {
      "en": "Do you have anything mildly spicy?",
      "ko": "덜 매운 거 있어요?",
      "es": "¿Tienen algo poco picante?",
      "ja": "辛さ控えめのものはありますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-82",
   "level": "travel",
   "formula": "可以少放点 + [Noun] 吗？",
   "pinyin": "kěyǐ shǎo fàng diǎn + [Noun] + ma?",
   "slot": {
    "en": "Could you use a little less + ingredient?",
    "ko": "+[명사]+ 조금 적게 넣어 주실 수 있어요?",
    "es": "¿Podría poner un poco menos de + ingrediente?",
    "ja": "＋名詞＋を少し減らしてもらえますか？"
   },
   "nuance": {
    "en": "少放 for less, 多放 for more, 不要 for none.",
    "ko": "적게는 少放, 많이는 多放, 빼기는 不要.",
    "es": "少放 para menos, 多放 para más, 不要 para nada.",
    "ja": "少放は少なめ、多放は多め、不要は抜き。"
   },
   "ex": [
    {
     "h": "可以少放点盐吗？",
     "p": "Kěyǐ shǎo fàng diǎn yán ma?",
     "t": {
      "en": "Could you use a little less salt?",
      "ko": "소금 조금 적게 넣어 주실 수 있어요?",
      "es": "¿Podría poner un poco menos de sal?",
      "ja": "塩を少し減らしてもらえますか？"
     }
    },
    {
     "h": "可以少放点辣椒吗？",
     "p": "Kěyǐ shǎo fàng diǎn làjiāo ma?",
     "t": {
      "en": "Could you use a little less chili?",
      "ko": "고추 조금 적게 넣어 주실 수 있어요?",
      "es": "¿Podría poner un poco menos de chile?",
      "ja": "唐辛子を少し減らしてもらえますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-83",
   "level": "travel",
   "formula": "在这儿吃 / 打包带走",
   "pinyin": "zài zhèr chī / dǎbāo dàizǒu",
   "slot": {
    "en": "Eat here / take away.",
    "ko": "여기서 먹을게요 / 포장해 주세요.",
    "es": "Comer aquí / para llevar.",
    "ja": "店内で食べます／持ち帰りで。"
   },
   "nuance": {
    "en": "The server often asks 在这儿吃还是带走？",
    "ko": "점원이 在这儿吃还是带走?라고 자주 물어요.",
    "es": "El camarero suele preguntar 在这儿吃还是带走？",
    "ja": "店員が在这儿吃还是带走？と聞く。"
   },
   "ex": [
    {
     "h": "在这儿吃。",
     "p": "Zài zhèr chī.",
     "t": {
      "en": "Eat here.",
      "ko": "여기서 먹을게요.",
      "es": "Para comer aquí.",
      "ja": "店内で食べます。"
     }
    },
    {
     "h": "打包带走，谢谢。",
     "p": "Dǎbāo dàizǒu, xièxie.",
     "t": {
      "en": "Take away, please.",
      "ko": "포장해 주세요.",
      "es": "Para llevar, por favor.",
      "ja": "持ち帰りでお願いします。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-84",
   "level": "travel",
   "formula": "可以扫码吗？",
   "pinyin": "kěyǐ sǎo mǎ ma?",
   "slot": {
    "en": "Can I pay by scanning a QR code?",
    "ko": "QR 코드로 결제돼요?",
    "es": "¿Se puede pagar escaneando el QR?",
    "ja": "QRコードで払えますか？"
   },
   "nuance": {
    "en": "扫码 is the standard way to pay, order and add friends in China.",
    "ko": "扫码는 중국에서 결제·주문·친구 추가의 기본 방식.",
    "es": "扫码 es la forma estándar de pagar, pedir y añadir amigos en China.",
    "ja": "扫码は中国での支払い・注文・友達追加の基本。"
   },
   "ex": [
    {
     "h": "可以扫码吗？",
     "p": "Kěyǐ sǎo mǎ ma?",
     "t": {
      "en": "Can I pay by QR code?",
      "ko": "QR 코드로 결제돼요?",
      "es": "¿Se puede pagar con QR?",
      "ja": "QRコードで払えますか？"
     }
    },
    {
     "h": "可以扫码点菜吗？",
     "p": "Kěyǐ sǎo mǎ diǎncài ma?",
     "t": {
      "en": "Can I order by scanning the QR code?",
      "ko": "QR 코드로 주문돼요?",
      "es": "¿Se puede pedir escaneando el QR?",
      "ja": "QRコードで注文できますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-85",
   "level": "travel",
   "formula": "微信还是支付宝？",
   "pinyin": "Wēixìn háishi Zhīfùbǎo?",
   "slot": {
    "en": "WeChat or Alipay?",
    "ko": "위챗이에요, 알리페이예요?",
    "es": "¿WeChat o Alipay?",
    "ja": "WeChatかアリペイ、どちらですか？"
   },
   "nuance": {
    "en": "Shops often ask this before showing you the QR code.",
    "ko": "가게에서 QR 코드를 보여 주기 전에 자주 물어요.",
    "es": "Las tiendas suelen preguntarlo antes de mostrar el QR.",
    "ja": "お店がQRコードを出す前に聞く定番。"
   },
   "ex": [
    {
     "h": "微信还是支付宝？",
     "p": "Wēixìn háishi Zhīfùbǎo?",
     "t": {
      "en": "WeChat or Alipay?",
      "ko": "위챗이에요, 알리페이예요?",
      "es": "¿WeChat o Alipay?",
      "ja": "WeChatかアリペイ、どちらですか？"
     }
    },
    {
     "h": "我微信付。",
     "p": "Wǒ Wēixìn fù.",
     "t": {
      "en": "I'll pay by WeChat.",
      "ko": "위챗으로 낼게요.",
      "es": "Pago con WeChat.",
      "ja": "WeChatで払います。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-86",
   "level": "travel",
   "formula": "可以借 + [Noun] + 吗？",
   "pinyin": "kěyǐ jiè + [Noun] + ma?",
   "slot": {
    "en": "May I borrow + noun?",
    "ko": "+[명사]+ 좀 빌려도 될까요?",
    "es": "¿Me presta + sustantivo?",
    "ja": "＋名詞＋を借りられますか？"
   },
   "nuance": {
    "en": "借 means both borrowing and lending, so context decides.",
    "ko": "借은 빌리기·빌려주기 모두돼서 문맥으로 구분해요.",
    "es": "借 sirve para prestar y pedir prestado; lo decide el contexto.",
    "ja": "借は借りる・貸すの両方。文脈で判断。"
   },
   "ex": [
    {
     "h": "可以借个充电宝吗？",
     "p": "Kěyǐ jiè ge chōngdiànbǎo ma?",
     "t": {
      "en": "Could I borrow a power bank?",
      "ko": "보조배터리 좀 빌려도 될까요?",
      "es": "¿Me presta un cargador portátil?",
      "ja": "モバイルバッテリーを借りられますか？"
     }
    },
    {
     "h": "可以借把伞吗？",
     "p": "Kěyǐ jiè bǎ sǎn ma?",
     "t": {
      "en": "Could I borrow an umbrella?",
      "ko": "우산 좀 빌려도 될까요?",
      "es": "¿Me presta un paraguas?",
      "ja": "傘を借りられますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-87",
   "level": "travel",
   "formula": "有 + [Size] + 的吗？",
   "pinyin": "yǒu + [Size] + de ma?",
   "slot": {
    "en": "Do you have it in + size?",
    "ko": "+[사이즈]+ 있어요?",
    "es": "¿Lo tienen en + talla?",
    "ja": "＋サイズ＋のはありますか？"
   },
   "nuance": {
    "en": "Size words go right after 有: 有大的吗？",
    "ko": "사이즈 표현이 有 바로 뒤에 와요: 有大的吗?",
    "es": "La talla va justo tras 有: 有大的吗？",
    "ja": "サイズは有の直後：有大的吗？"
   },
   "ex": [
    {
     "h": "有大一号的吗？",
     "p": "Yǒu dà yí hào de ma?",
     "t": {
      "en": "Do you have it one size bigger?",
      "ko": "한 사이즈 큰 거 있어요?",
      "es": "¿Lo tiene una talla más grande?",
      "ja": "ワンサイズ大きいのはありますか？"
     }
    },
    {
     "h": "有小号的吗？",
     "p": "Yǒu xiǎo hào de ma?",
     "t": {
      "en": "Do you have it in a small size?",
      "ko": "작은 사이즈 있어요?",
      "es": "¿Lo tiene en talla pequeña?",
      "ja": "小さいサイズはありますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-88",
   "level": "travel",
   "formula": "这件太小 / 太大，有 + [Adj] + 一点的吗？",
   "pinyin": "zhè jiàn tài xiǎo / tài dà, yǒu + [Adj] + yìdiǎn de ma?",
   "slot": {
    "en": "This is too small/big — do you have a + adj + one?",
    "ko": "이거 너무 작아요/커요. 좀 더 +[형용사]+ 거 있어요?",
    "es": "Esto es demasiado pequeño/grande. ¿Tiene uno más + adjetivo?",
    "ja": "これは小さすぎ／大きすぎ。もう少し＋形容詞＋のはありますか？"
   },
   "nuance": {
    "en": "The pair of sentences is the natural way to ask for another size.",
    "ko": "두 문장을 이어 말하는 게 가장 자연스러워요.",
    "es": "La pareja de frases es la forma natural de pedir otra talla.",
    "ja": "2文つなげて言うのが自然。"
   },
   "ex": [
    {
     "h": "这件太小，有大一点的吗？",
     "p": "Zhè jiàn tài xiǎo, yǒu dà yìdiǎn de ma?",
     "t": {
      "en": "This is too small — do you have a bigger one?",
      "ko": "이거 너무 작아요, 큰 거 있어요?",
      "es": "Esto es pequeño, ¿tiene uno más grande?",
      "ja": "これは小さすぎ、大きいのはありますか？"
     }
    },
    {
     "h": "这件太大，有小一点的吗？",
     "p": "Zhè jiàn tài dà, yǒu xiǎo yìdiǎn de ma?",
     "t": {
      "en": "This is too big — do you have a smaller one?",
      "ko": "이거 너무 커요, 작은 거 있어요?",
      "es": "Esto es grande, ¿tiene uno más pequeño?",
      "ja": "これは大きすぎ、小さいのはありますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-89",
   "level": "travel",
   "formula": "买 + [Number] + 个能便宜吗？",
   "pinyin": "mǎi + [Number] + ge néng piányi ma?",
   "slot": {
    "en": "If I buy + number, can you lower the price?",
    "ko": "+[숫자]+개 사면 깎아 주실 수 있어요?",
    "es": "Si compro + número, ¿me rebaja?",
    "ja": "＋数字＋個買うと安くなりますか？"
   },
   "nuance": {
    "en": "Market-stall bargaining; friendlier than demanding.",
    "ko": "시장 흥정 표현으로, 요구하기보다 부드러워요.",
    "es": "Regateo de mercado, más amable que exigir.",
    "ja": "市場の値切り。要求するよりやわらかい。"
   },
   "ex": [
    {
     "h": "买两个能便宜吗？",
     "p": "Mǎi liǎng ge néng piányi ma?",
     "t": {
      "en": "If I buy two, can you make it cheaper?",
      "ko": "두 개 사면 깎아 주실 수 있어요?",
      "es": "Si compro dos, ¿me rebaja?",
      "ja": "2個買うと安くなりますか？"
     }
    },
    {
     "h": "买五个能便宜吗？",
     "p": "Mǎi wǔ ge néng piányi ma?",
     "t": {
      "en": "If I buy five, can you lower the price?",
      "ko": "다섯 개 사면 깎아 주실 수 있어요?",
      "es": "Si compro cinco, ¿me rebaja?",
      "ja": "5個買うと安くなりますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-90",
   "level": "travel",
   "formula": "可以帮我 + [Verb] + 吗？",
   "pinyin": "kěyǐ bāng wǒ + [Verb] + ma?",
   "slot": {
    "en": "Could you + verb + for me?",
    "ko": "저 좀 +[동사]+ 주실 수 있어요?",
    "es": "¿Podría + verbo + por mí?",
    "ja": "＋動詞＋してもらえますか？"
   },
   "nuance": {
    "en": "Lifesaver phrase for photos, taxis and small favors.",
    "ko": "사진·택시·작은 부탁에 만능인 문형.",
    "es": "Frase salvavidas para fotos, taxis y pequeños favores.",
    "ja": "写真・タクシー・小さなお願いに万能。"
   },
   "ex": [
    {
     "h": "可以帮我拍张照吗？",
     "p": "Kěyǐ bāng wǒ pāi zhāng zhào ma?",
     "t": {
      "en": "Could you take a photo for me?",
      "ko": "사진 한 장 찍어 주실 수 있어요?",
      "es": "¿Podría hacerme una foto?",
      "ja": "写真を一枚撮ってもらえますか？"
     }
    },
    {
     "h": "可以帮我订个房间吗？",
     "p": "Kěyǐ bāng wǒ dìng ge fángjiān ma?",
     "t": {
      "en": "Could you book a room for me?",
      "ko": "방 좀 예약해 주실 수 있어요?",
      "es": "¿Podría reservarme una habitación?",
      "ja": "部屋を予約してもらえますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-91",
   "level": "travel",
   "formula": "麻烦您 + [Verb]",
   "pinyin": "máfan nín + [Verb]",
   "slot": {
    "en": "Could you please + verb (polite 您)?",
    "ko": "번거롭지만 +[동사]+ 주세요.",
    "es": "¿Me haría el favor de + verbo?",
    "ja": "恐れ入りますが＋動詞＋ください。"
   },
   "nuance": {
    "en": "您 makes it respectful — good with elders, staff and officials.",
    "ko": "您은 존칭이라 윗사람·직원·공공기관에 좋아요.",
    "es": "您 lo hace respetuoso: ideal con mayores, personal y funcionarios.",
    "ja": "您で丁寧に。目上・店員・役所に。"
   },
   "ex": [
    {
     "h": "麻烦您再说一遍。",
     "p": "Máfan nín zài shuō yí biàn.",
     "t": {
      "en": "Could you please say that again?",
      "ko": "번거롭지만 다시 한번 말씀해 주세요.",
      "es": "¿Me lo puede repetir, por favor?",
      "ja": "もう一度言っていただけますか？"
     }
    },
    {
     "h": "麻烦您快点。",
     "p": "Máfan nín kuài diǎn.",
     "t": {
      "en": "Could you please hurry a little?",
      "ko": "번거롭지만 좀 서둘러 주세요.",
      "es": "¿Podría darse prisa, por favor?",
      "ja": "少し急いでいただけますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-92",
   "level": "travel",
   "formula": "请稍等",
   "pinyin": "qǐng shāo děng",
   "slot": {
    "en": "Please wait a moment.",
    "ko": "잠시만 기다려 주세요.",
    "es": "Espere un momento, por favor.",
    "ja": "少々お待ちください。"
   },
   "nuance": {
    "en": "Said by staff or by you while checking your phone.",
    "ko": "직원이 말하거나, 휴대폰을 확인할 때 내가 말해요.",
    "es": "Lo dice el personal o tú mientras miras el móvil.",
    "ja": "店員が言うほか、スマホを確認するとき自分でも使う。"
   },
   "ex": [
    {
     "h": "请稍等，我查一下。",
     "p": "Qǐng shāo děng, wǒ chá yíxià.",
     "t": {
      "en": "Please wait a moment — let me check.",
      "ko": "잠시만 기다려 주세요, 확인해 볼게요.",
      "es": "Espere un momento, voy a mirar.",
      "ja": "少々お待ちください、確認します。"
     }
    },
    {
     "h": "请稍等，我问问。",
     "p": "Qǐng shāo děng, wǒ wènwen.",
     "t": {
      "en": "Please wait — let me ask.",
      "ko": "잠시만요, 물어볼게요.",
      "es": "Espere, voy a preguntar.",
      "ja": "ちょっと待って、聞いてみます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-93",
   "level": "travel",
   "formula": "我坐过站了",
   "pinyin": "wǒ zuò guò zhàn le",
   "slot": {
    "en": "I missed my stop.",
    "ko": "정거장을 지나쳤어요.",
    "es": "Me pasé de parada.",
    "ja": "降りる駅を乗り過ごしました。"
   },
   "nuance": {
    "en": "坐过 is \"rode past\"; 坐过站 is the full phrase.",
    "ko": "坐过는 \"지나쳐 타다\", 坐过站이 완전한 표현.",
    "es": "坐过 es «pasarse montado»; 坐过站 es la frase hecha.",
    "ja": "坐过は「乗り過ごす」。坐过站が決まった言い方。"
   },
   "ex": [
    {
     "h": "不好意思，我坐过站了。",
     "p": "Bù hǎoyìsi, wǒ zuò guò zhàn le.",
     "t": {
      "en": "Sorry, I missed my stop.",
      "ko": "죄송해요, 정거장을 지나쳤어요.",
      "es": "Lo siento, me pasé de parada.",
      "ja": "すみません、乗り過ごしました。"
     }
    },
    {
     "h": "我坐过站了，怎么办？",
     "p": "Wǒ zuò guò zhàn le, zěnme bàn?",
     "t": {
      "en": "I missed my stop — what should I do?",
      "ko": "지나쳤는데 어떡하죠?",
      "es": "Me pasé de parada, ¿qué hago?",
      "ja": "乗り過ごしました、どうすれば？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-94",
   "level": "travel",
   "formula": "下车要 + [Verb] + 吗？",
   "pinyin": "xià chē yào + [Verb] + ma?",
   "slot": {
    "en": "Do I need to + verb + when getting off?",
    "ko": "내릴 때 +[동사]+ 해야 해요?",
    "es": "¿Tengo que + verbo + al bajar?",
    "ja": "降りるとき＋動詞＋が必要ですか？"
   },
   "nuance": {
    "en": "Ask about tap-out, tickets or paying the driver.",
    "ko": "하차 태그·표·기사님께 지불 여부를 묻는 말.",
    "es": "Pregunta por validar la salida, billete o pagar al conductor.",
    "ja": "降車時のタッチ・切符・運賃支払いを聞く。"
   },
   "ex": [
    {
     "h": "下车要刷卡吗？",
     "p": "Xià chē yào shuākǎ ma?",
     "t": {
      "en": "Do I need to tap a card when getting off?",
      "ko": "내릴 때 카드 찍어야 해요?",
      "es": "¿Hay que pasar la tarjeta al bajar?",
      "ja": "降りるときカードをタッチしますか？"
     }
    },
    {
     "h": "下车要付钱吗？",
     "p": "Xià chē yào fù qián ma?",
     "t": {
      "en": "Do I need to pay when getting off?",
      "ko": "내릴 때 돈 내야 해요?",
      "es": "¿Hay que pagar al bajar?",
      "ja": "降りるときお金を払いますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-95",
   "level": "travel",
   "formula": "我住 + [Place]",
   "pinyin": "wǒ zhù + [Place]",
   "slot": {
    "en": "I'm staying at + place.",
    "ko": "+[장소]+에 묵어요.",
    "es": "Me alojo en + lugar.",
    "ja": "＋場所＋に泊まっています。"
   },
   "nuance": {
    "en": "For a hotel, add 在 and the name: 我住在…酒店.",
    "ko": "호텔이면 在를 넣어 我住在…酒店처럼.",
    "es": "Para hotel, añade 在 y el nombre: 我住在…酒店.",
    "ja": "ホテルなら在を入れて我住在…酒店。"
   },
   "ex": [
    {
     "h": "我住在附近。",
     "p": "Wǒ zhù zài fùjìn.",
     "t": {
      "en": "I'm staying nearby.",
      "ko": "근처에 묶고 있어요.",
      "es": "Me alojo cerca.",
      "ja": "近くに泊まっています。"
     }
    },
    {
     "h": "我住在这家酒店。",
     "p": "Wǒ zhù zài zhè jiā jiǔdiàn.",
     "t": {
      "en": "I'm staying at this hotel.",
      "ko": "이 호텔에 묵고 있어요.",
      "es": "Me alojo en este hotel.",
      "ja": "このホテルに泊まっています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-96",
   "level": "travel",
   "formula": "我想打车去 + [Place]",
   "pinyin": "wǒ xiǎng dǎchē qù + [Place]",
   "slot": {
    "en": "I'd like to take a taxi to + place.",
    "ko": "+[장소]+까지 택시 타고 가고 싶어요.",
    "es": "Quiero ir en taxi a + lugar.",
    "ja": "＋場所＋へタクシーで行きたいです。"
   },
   "nuance": {
    "en": "打车 is the everyday verb for taking a taxi.",
    "ko": "打车는 택시 타는 일상 동사예요.",
    "es": "打车 es el verbo cotidiano para coger un taxi.",
    "ja": "打车はタクシーに乗る日常語。"
   },
   "ex": [
    {
     "h": "我想打车去机场。",
     "p": "Wǒ xiǎng dǎchē qù jīchǎng.",
     "t": {
      "en": "I'd like to take a taxi to the airport.",
      "ko": "공항까지 택시 타고 가고 싶어요.",
      "es": "Quiero ir en taxi al aeropuerto.",
      "ja": "空港へタクシーで行きたいです。"
     }
    },
    {
     "h": "我想打车去酒店。",
     "p": "Wǒ xiǎng dǎchē qù jiǔdiàn.",
     "t": {
      "en": "I'd like to take a taxi to the hotel.",
      "ko": "호텔까지 택시 타고 가고 싶어요.",
      "es": "Quiero ir en taxi al hotel.",
      "ja": "ホテルへタクシーで行きたいです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-97",
   "level": "travel",
   "formula": "几点出发？",
   "pinyin": "jǐ diǎn chūfā?",
   "slot": {
    "en": "What time do we leave?",
    "ko": "몇 시에 출발해요?",
    "es": "¿A qué hora salimos?",
    "ja": "何時に出発しますか？"
   },
   "nuance": {
    "en": "For group trips, tours and the next day's plan.",
    "ko": "단체 여행·투어·다음 날 일정에 쓰는 말.",
    "es": "Para viajes en grupo, tours y el plan del día siguiente.",
    "ja": "団体旅行・ツアー・翌日の予定に。"
   },
   "ex": [
    {
     "h": "明天几点出发？",
     "p": "Míngtiān jǐ diǎn chūfā?",
     "t": {
      "en": "What time do we leave tomorrow?",
      "ko": "내일 몇 시에 출발해요?",
      "es": "¿A qué hora salimos mañana?",
      "ja": "明日は何時に出発しますか？"
     }
    },
    {
     "h": "早上八点出发。",
     "p": "Zǎoshang bā diǎn chūfā.",
     "t": {
      "en": "We leave at 8 a.m.",
      "ko": "아침 8시에 출발해요.",
      "es": "Salimos a las ocho de la mañana.",
      "ja": "朝8時に出発します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-98",
   "level": "travel",
   "formula": "车上能 + [Verb] + 吗？",
   "pinyin": "chēshàng néng + [Verb] + ma?",
   "slot": {
    "en": "Can I + verb + on the vehicle?",
    "ko": "차 안에서 +[동사]+ 돼요?",
    "es": "¿Se puede + verbo + en el vehículo?",
    "ja": "車内で＋動詞＋できますか？"
   },
   "nuance": {
    "en": "车上 covers buses, trains and planes.",
    "ko": "车上은 버스·기차·비행기 안 모두.",
    "es": "车上 sirve para autobuses, trenes y aviones.",
    "ja": "车上はバス・電車・飛行機の中すべて。"
   },
   "ex": [
    {
     "h": "车上能刷卡吗？",
     "p": "Chēshàng néng shuākǎ ma?",
     "t": {
      "en": "Can I pay by card on the bus?",
      "ko": "차 안에서 카드 돼요?",
      "es": "¿Se puede pagar con tarjeta en el autobús?",
      "ja": "車内でカードは使えますか？"
     }
    },
    {
     "h": "车上能吃东西吗？",
     "p": "Chēshàng néng chī dōngxi ma?",
     "t": {
      "en": "Can I eat on the vehicle?",
      "ko": "차 안에서 뭐 먹어도 돼요?",
      "es": "¿Se puede comer en el vehículo?",
      "ja": "車内で食べてもいいですか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-99",
   "level": "travel",
   "formula": "我要投诉",
   "pinyin": "wǒ yào tóusù",
   "slot": {
    "en": "I want to file a complaint.",
    "ko": "민원을 넣겠습니다.",
    "es": "Quiero presentar una queja.",
    "ja": "クレームを申し出ます。"
   },
   "nuance": {
    "en": "Strong but polite; say the problem right after.",
    "ko": "강하지만 정중하며, 바로 뒤에 문제를 말해요.",
    "es": "Firme pero cortés; di el problema justo después.",
    "ja": "強めだが丁寧。すぐ後に問題を言う。"
   },
   "ex": [
    {
     "h": "我要投诉，房间太吵了。",
     "p": "Wǒ yào tóusù, fángjiān tài chǎo le.",
     "t": {
      "en": "I want to complain — the room is too noisy.",
      "ko": "민원 넣겠습니다, 방이 너무 시끄러워요.",
      "es": "Quiero reclamar: la habitación es demasiado ruidosa.",
      "ja": "クレームです、部屋がうるさすぎます。"
     }
    },
    {
     "h": "我要投诉，这个不能用。",
     "p": "Wǒ yào tóusù, zhège bù néng yòng.",
     "t": {
      "en": "I want to complain — this doesn't work.",
      "ko": "민원 넣겠습니다, 이거 못 써요.",
      "es": "Quiero reclamar: esto no funciona.",
      "ja": "クレームです、これが使えません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-100",
   "level": "travel",
   "formula": "可以给我 + [Noun] + 吗？",
   "pinyin": "kěyǐ gěi wǒ + [Noun] + ma?",
   "slot": {
    "en": "Could you give me + noun?",
    "ko": "+[명사]+ 주실 수 있어요?",
    "es": "¿Me da + sustantivo?",
    "ja": "＋名詞＋をいただけますか？"
   },
   "nuance": {
    "en": "A gentle request for a receipt, bag or chopsticks.",
    "ko": "영수증·봉투·젓가락을 부탁할 때 부드러운 말.",
    "es": "Petición amable de recibo, bolsa o palillos.",
    "ja": "レシート・袋・箸を頼むときのやわらかい言い方。"
   },
   "ex": [
    {
     "h": "可以给我一张收据吗？",
     "p": "Kěyǐ gěi wǒ yì zhāng shōujù ma?",
     "t": {
      "en": "Could you give me a receipt?",
      "ko": "영수증 한 장 주실 수 있어요?",
      "es": "¿Me da un recibo?",
      "ja": "レシートを一枚いただけますか？"
     }
    },
    {
     "h": "可以给我一双筷子吗？",
     "p": "Kěyǐ gěi wǒ yì shuāng kuàizi ma?",
     "t": {
      "en": "Could you give me a pair of chopsticks?",
      "ko": "젓가락 한 켤레 주실 수 있어요?",
      "es": "¿Me da unos palillos?",
      "ja": "お箸を一膳いただけますか？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-61",
   "level": "daily",
   "formula": "不但 + [A]，而且 + [B]",
   "pinyin": "búdàn + [A], érqiě + [B]",
   "slot": {
    "en": "Not only A, but also B.",
    "ko": "A뿐만 아니라 B까지.",
    "es": "No solo A, sino también B.",
    "ja": "AだけでなくBも。"
   },
   "nuance": {
    "en": "Stronger than plain 而且: it doubles the praise or reason.",
    "ko": "보통 而且보다 강하게 칭찬·이유를 두 배로.",
    "es": "Más fuerte que 而且: duplica el elogio o la razón.",
    "ja": "ふつうの而且より強い。称賛や理由を重ねる。"
   },
   "ex": [
    {
     "h": "不但好吃，而且便宜。",
     "p": "Búdàn hǎochī, érqiě piányi.",
     "t": {
      "en": "Not only tasty, but cheap too.",
      "ko": "맛있을 뿐만 아니라 싸요.",
      "es": "No solo está rico, sino que es barato.",
      "ja": "おいしいだけでなく安い。"
     }
    },
    {
     "h": "不但会说中文，而且写得很漂亮。",
     "p": "Búdàn huì shuō Zhōngwén, érqiě xiě de hěn piàoliang.",
     "t": {
      "en": "Not only can he speak Chinese, he writes it beautifully too.",
      "ko": "중국어를 말할 뿐만 아니라 글씨도 예쁘게 써요.",
      "es": "No solo habla chino, sino que lo escribe precioso.",
      "ja": "中国語を話せるだけでなく、書くのも美しい。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-62",
   "level": "daily",
   "formula": "既 + [A] + 又 + [B]",
   "pinyin": "jì + [A] + yòu + [B]",
   "slot": {
    "en": "Both A and B (of one thing).",
    "ko": "A이면서 동시에 B.",
    "es": "Tanto A como B (de una misma cosa).",
    "ja": "AでありBでもある。"
   },
   "nuance": {
    "en": "For two qualities of the same item: 既便宜又好吃.",
    "ko": "같은 대상의 두 성질: 既便宜又好吃.",
    "es": "Dos cualidades del mismo objeto: 既便宜又好吃.",
    "ja": "同じ物の二つの性質：既便宜又好吃。"
   },
   "ex": [
    {
     "h": "既便宜又好吃。",
     "p": "Jì piányi yòu hǎochī.",
     "t": {
      "en": "Both cheap and tasty.",
      "ko": "싸면서 맛있어요.",
      "es": "Barato y rico a la vez.",
      "ja": "安くておいしい。"
     }
    },
    {
     "h": "既方便又安静。",
     "p": "Jì fāngbiàn yòu ānjìng.",
     "t": {
      "en": "Both convenient and quiet.",
      "ko": "편리하면서 조용해요.",
      "es": "Cómodo y tranquilo.",
      "ja": "便利で静か。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-63",
   "level": "daily",
   "formula": "可 + [Adj] + 了",
   "pinyin": "kě + [Adj] + le",
   "slot": {
    "en": "Really + adjective (spoken).",
    "ko": "정말 ~하다(구어).",
    "es": "Muy + adjetivo (coloquial).",
    "ja": "とても〜だよ（口語）。"
   },
   "nuance": {
    "en": "Warm and chatty; often in 可…了 for praise.",
    "ko": "따뜻하고 수다스러운 구어, 칭찬으로 자주 씀.",
    "es": "Cálido y conversacional; frecuente en elogios.",
    "ja": "温かい話し言葉。ほめるときにもよく使う。"
   },
   "ex": [
    {
     "h": "可好吃了。",
     "p": "Kě hǎochī le.",
     "t": {
      "en": "It's really delicious.",
      "ko": "정말 맛있어요.",
      "es": "Está buenísimo.",
      "ja": "とてもおいしいよ。"
     }
    },
    {
     "h": "今天可热了。",
     "p": "Jīntiān kě rè le.",
     "t": {
      "en": "It's really hot today.",
      "ko": "오늘 정말 덥네요.",
      "es": "Hoy hace muchísimo calor.",
      "ja": "今日は本当に暑い。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-64",
   "level": "daily",
   "formula": "再…不过了",
   "pinyin": "zài…búguò le",
   "slot": {
    "en": "Couldn't be more + adjective.",
    "ko": "더할 나위 없이 ~하다.",
    "es": "No podría ser más + adjetivo.",
    "ja": "これ以上ないほど〜。"
   },
   "nuance": {
    "en": "Fixed praise pattern: 再好不过了.",
    "ko": "고정 칭찬 문형: 再好不过了.",
    "es": "Patrón fijo de elogio: 再好不过了.",
    "ja": "決まった称賛パターン：再好不过了。"
   },
   "ex": [
    {
     "h": "再好不过了。",
     "p": "Zài hǎo búguò le.",
     "t": {
      "en": "Couldn't be better.",
      "ko": "더할 나위 없이 좋아요.",
      "es": "No podría ser mejor.",
      "ja": "これ以上ないほどいい。"
     }
    },
    {
     "h": "这样安排再好不过了。",
     "p": "Zhèyàng ānpái zài hǎo búguò le.",
     "t": {
      "en": "This arrangement couldn't be better.",
      "ko": "이렇게 준비하면 더할 나위 없지요.",
      "es": "Así organizado, no podría ser mejor.",
      "ja": "こう段取りできれば最高です。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-65",
   "level": "daily",
   "formula": "再 + [Verb] + 就…",
   "pinyin": "zài + [Verb] + jiù…",
   "slot": {
    "en": "If you + verb + again, then…",
    "ko": "또 +[동사]+하면 곧 ~해요.",
    "es": "Si vuelves a + verbo, entonces…",
    "ja": "これ以上＋動詞＋すると…。"
   },
   "nuance": {
    "en": "Warns about the next step: 再不走就晚了.",
    "ko": "다음 결과를 경고: 再不走就晚了.",
    "es": "Advierte del siguiente paso: 再不走就晚了.",
    "ja": "次の結果への警告：再不走就晚了。"
   },
   "ex": [
    {
     "h": "再不走就晚了。",
     "p": "Zài bù zǒu jiù wǎn le.",
     "t": {
      "en": "If we don't go now, we'll be late.",
      "ko": "지금 안 가면 늦어요.",
      "es": "Si no nos vamos ya, llegaremos tarde.",
      "ja": "もう行かないと遅れる。"
     }
    },
    {
     "h": "再等就来不及了。",
     "p": "Zài děng jiù láibují le.",
     "t": {
      "en": "If we wait any longer, we won't make it.",
      "ko": "더 기다리면 늦어요.",
      "es": "Si esperamos más, no llegaremos.",
      "ja": "これ以上待つと間に合わない。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-66",
   "level": "daily",
   "formula": "一 + [Number] + 都 + 没",
   "pinyin": "yī + [Number] + dōu + méi",
   "slot": {
    "en": "None at all — not even one.",
    "ko": "하나도 없어요(전혀).",
    "es": "Ninguno en absoluto — ni uno.",
    "ja": "一つも〜ない。"
   },
   "nuance": {
    "en": "一 goes before the noun/measure word, 都 before 没.",
    "ko": "一은 명사·양사 앞, 都는 没 앞.",
    "es": "一 va antes del sustantivo y 都 antes de 没.",
    "ja": "一は名詞・量詞の前、都は没の前。"
   },
   "ex": [
    {
     "h": "一个都没有。",
     "p": "Yí ge dōu méi yǒu.",
     "t": {
      "en": "There's none at all.",
      "ko": "하나도 없어요.",
      "es": "No hay ninguno.",
      "ja": "一つもない。"
     }
    },
    {
     "h": "一口都没吃。",
     "p": "Yì kǒu dōu méi chī.",
     "t": {
      "en": "Didn't eat a single bite.",
      "ko": "한 입도 안 먹었어요.",
      "es": "No comí ni un bocado.",
      "ja": "一口も食べていない。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-67",
   "level": "daily",
   "formula": "听说 + [Sentence]",
   "pinyin": "tīngshuō + [Sentence]",
   "slot": {
    "en": "I heard that + sentence.",
    "ko": "듣기로는 ~라고 해요.",
    "es": "Dicen que + frase.",
    "ja": "〜だそうです（伝聞）。"
   },
   "nuance": {
    "en": "Hearsay — you're repeating something, not confirming it.",
    "ko": "전해 들은 말이라 확인은 아니에요.",
    "es": "Es lo que has oído, no una confirmación.",
    "ja": "人から聞いた話で、確認ではない。"
   },
   "ex": [
    {
     "h": "听说这家店很好吃。",
     "p": "Tīngshuō zhè jiā diàn hěn hǎochī.",
     "t": {
      "en": "I heard this restaurant is delicious.",
      "ko": "이 가게 맛있다고 들었어요.",
      "es": "Dicen que este restaurante está buenísimo.",
      "ja": "このお店はおいしいそうです。"
     }
    },
    {
     "h": "听说他辞职了。",
     "p": "Tīngshuō tā cízhí le.",
     "t": {
      "en": "I heard he quit his job.",
      "ko": "그가 그만뒀다고 들었어요.",
      "es": "Dicen que dejó el trabajo.",
      "ja": "彼は仕事を辞めたそうです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-68",
   "level": "daily",
   "formula": "看来 + [Sentence]",
   "pinyin": "kànlái + [Sentence]",
   "slot": {
    "en": "It looks like / judging by…",
    "ko": "보아하니 ~인 것 같아요.",
    "es": "Por lo visto + frase.",
    "ja": "見たところ〜のようだ。"
   },
   "nuance": {
    "en": "Your conclusion from what you see now.",
    "ko": "지금 보이는 걸로 내리는 결론.",
    "es": "Conclusión de lo que ves ahora.",
    "ja": "今見えているものからの結論。"
   },
   "ex": [
    {
     "h": "看来要下雨了。",
     "p": "Kànlái yào xiàyǔ le.",
     "t": {
      "en": "Looks like it's going to rain.",
      "ko": "비가 올 모양이에요.",
      "es": "Parece que va a llover.",
      "ja": "雨が降りそうだ。"
     }
    },
    {
     "h": "看来他不来了。",
     "p": "Kànlái tā bù lái le.",
     "t": {
      "en": "It seems he isn't coming.",
      "ko": "그는 안 올 것 같아요.",
      "es": "Parece que no viene.",
      "ja": "彼は来ないようだ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-69",
   "level": "daily",
   "formula": "怪不得 + [Sentence]",
   "pinyin": "guàibude + [Sentence]",
   "slot": {
    "en": "No wonder + sentence.",
    "ko": "어쩐지 ~더라고요.",
    "es": "Con razón + frase.",
    "ja": "どうりで〜。"
   },
   "nuance": {
    "en": "Now the earlier fact makes sense: 怪不得你迟到.",
    "ko": "앞의 사실이 이제 이해돼요: 怪不得你迟到.",
    "es": "La causa encaja: 怪不得你迟到.",
    "ja": "前のことの理由が分かる：怪不得你迟到。"
   },
   "ex": [
    {
     "h": "怪不得你迟到了。",
     "p": "Guàibude nǐ chídào le.",
     "t": {
      "en": "No wonder you're late.",
      "ko": "어쩐지 늦더라.",
      "es": "Con razón llegas tarde.",
      "ja": "どうりで遅刻するわけだ。"
     }
    },
    {
     "h": "怪不得这么便宜。",
     "p": "Guàibude zhème piányi.",
     "t": {
      "en": "No wonder it's so cheap.",
      "ko": "어쩐지 이렇게 싸더라.",
      "es": "Con razón es tan barato.",
      "ja": "どうりでこんなに安い。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-70",
   "level": "daily",
   "formula": "反正 + [Sentence]",
   "pinyin": "fǎnzhèng + [Sentence]",
   "slot": {
    "en": "Anyway / regardless + sentence.",
    "ko": "어차피 ~.",
    "es": "De todos modos + frase.",
    "ja": "どうせ〜。"
   },
   "nuance": {
    "en": "Dismisses the reason and states the result firmly.",
    "ko": "이유는 접고 결과만 단단히 말해요.",
    "es": "Descarta el motivo y afirma el resultado.",
    "ja": "理由は置いて結果をはっきり言う。"
   },
   "ex": [
    {
     "h": "反正我不去。",
     "p": "Fǎnzhèng wǒ bú qù.",
     "t": {
      "en": "I'm not going anyway.",
      "ko": "어차피 난 안 가요.",
      "es": "De todos modos no voy.",
      "ja": "どうせ行きません。"
     }
    },
    {
     "h": "反正明天再说吧。",
     "p": "Fǎnzhèng míngtiān zài shuō ba.",
     "t": {
      "en": "Anyway, let's talk about it tomorrow.",
      "ko": "어차피 내일 얘기하자.",
      "es": "De todos modos, hablamos mañana.",
      "ja": "どうせ明日話しましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-71",
   "level": "daily",
   "formula": "总之 + [Sentence]",
   "pinyin": "zǒngzhī + [Sentence]",
   "slot": {
    "en": "In short / all in all.",
    "ko": "결론적으로 ~.",
    "es": "En resumen + frase.",
    "ja": "要するに〜。"
   },
   "nuance": {
    "en": "Wraps up a long talk in one sentence.",
    "ko": "긴 이야기를 한 문장으로 정리해요.",
    "es": "Resume una charla larga en una frase.",
    "ja": "長い話を一文でまとめる。"
   },
   "ex": [
    {
     "h": "总之，谢谢你。",
     "p": "Zǒngzhī, xièxie nǐ.",
     "t": {
      "en": "All in all, thank you.",
      "ko": "결론적으로 고마워요.",
      "es": "En resumen, gracias.",
      "ja": "要するに、ありがとう。"
     }
    },
    {
     "h": "总之，先吃饭再说。",
     "p": "Zǒngzhī, xiān chīfàn zài shuō.",
     "t": {
      "en": "Anyway, let's eat first.",
      "ko": "결론적으로, 일단 밥 먹고 얘기해요.",
      "es": "En resumen, comamos primero.",
      "ja": "とにかく、まずご飯を食べよう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-72",
   "level": "daily",
   "formula": "比如 + [Example]",
   "pinyin": "bǐrú + [Example]",
   "slot": {
    "en": "For example + example.",
    "ko": "예를 들어 ~.",
    "es": "Por ejemplo + ejemplo.",
    "ja": "たとえば〜。"
   },
   "nuance": {
    "en": "Introduces one example from many; 比如说 is the spoken form.",
    "ko": "여러 예 중 하나를 들며, 구어에선 比如说.",
    "es": "Trae un ejemplo entre varios; 比如说 es la forma oral.",
    "ja": "多くの例から一つ挙げる。口語は比如说。"
   },
   "ex": [
    {
     "h": "比如这个就很好。",
     "p": "Bǐrú zhège jiù hěn hǎo.",
     "t": {
      "en": "For example, this one is great.",
      "ko": "예를 들어 이게 아주 좋아요.",
      "es": "Por ejemplo, este está muy bien.",
      "ja": "たとえばこれはとてもいい。"
     }
    },
    {
     "h": "比如咖啡、茶都可以。",
     "p": "Bǐrú kāfēi, chá dōu kěyǐ.",
     "t": {
      "en": "For example, coffee or tea both work.",
      "ko": "예를 들어 커피, 차 다 괜찮아요.",
      "es": "Por ejemplo, café o té sirven.",
      "ja": "たとえばコーヒーでもお茶でもいい。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-73",
   "level": "daily",
   "formula": "差不多 + [Sentence]",
   "pinyin": "chàbuduō + [Sentence]",
   "slot": {
    "en": "Almost / more or less.",
    "ko": "거의 ~.",
    "es": "Casi / más o menos.",
    "ja": "だいたい〜。"
   },
   "nuance": {
    "en": "Can also mean \"so-so\" when answering how something is.",
    "ko": "\"그저 그렇다\"는 뜻으로도 쓰여요.",
    "es": "También significa «así así» al opinar.",
    "ja": "「まあまあ」の意味でも使う。"
   },
   "ex": [
    {
     "h": "差不多到了。",
     "p": "Chàbuduō dào le.",
     "t": {
      "en": "We're almost there.",
      "ko": "거의 다 왔어요.",
      "es": "Casi llegamos.",
      "ja": "もうすぐ着く。"
     }
    },
    {
     "h": "味道差不多。",
     "p": "Wèidào chàbuduō.",
     "t": {
      "en": "The taste is about the same.",
      "ko": "맛은 비슷해요.",
      "es": "El sabor es más o menos igual.",
      "ja": "味はだいたい同じ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-74",
   "level": "daily",
   "formula": "差一点 + [Verb]",
   "pinyin": "chà yìdiǎn + [Verb]",
   "slot": {
    "en": "Almost + verb (but didn't).",
    "ko": "하마터면 +[동사]+할 뻔.",
    "es": "Por poco + verbo.",
    "ja": "もう少しで＋動詞＋するところだった。"
   },
   "nuance": {
    "en": "Usually about something bad that almost happened.",
    "ko": "보통 일어날 뻔한 나쁜 일에 써요.",
    "es": "Suele ser algo malo que casi ocurre.",
    "ja": "たいてい起きかけた悪いことに使う。"
   },
   "ex": [
    {
     "h": "差一点迟到。",
     "p": "Chà yìdiǎn chídào.",
     "t": {
      "en": "I almost was late.",
      "ko": "하마터면 지각할 뻔했어요.",
      "es": "Por poco llego tarde.",
      "ja": "もう少しで遅刻するところだった。"
     }
    },
    {
     "h": "差一点摔倒。",
     "p": "Chà yìdiǎn shuāidǎo.",
     "t": {
      "en": "I almost fell.",
      "ko": "하마터면 넘어질 뻔했어요.",
      "es": "Por poco me caigo.",
      "ja": "もう少しで転ぶところだった。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-75",
   "level": "daily",
   "formula": "非 + [Verb] + 不可",
   "pinyin": "fēi + [Verb] + bùkě",
   "slot": {
    "en": "Must + verb, no way around it.",
    "ko": "반드시 +[동사]+해야 해요.",
    "es": "Hay que + verbo, sin remedio.",
    "ja": "どうしても＋動詞＋しなければならない。"
   },
   "nuance": {
    "en": "Strong determination, often a little dramatic.",
    "ko": "강한 결심, 살짝 과장된 느낌.",
    "es": "Determinación fuerte, algo dramática.",
    "ja": "強い決意で、少し大げさ。"
   },
   "ex": [
    {
     "h": "非去不可。",
     "p": "Fēi qù bùkě.",
     "t": {
      "en": "I absolutely have to go.",
      "ko": "꼭 가야 해요.",
      "es": "Tengo que ir sí o sí.",
      "ja": "どうしても行かなくては。"
     }
    },
    {
     "h": "非做完不可。",
     "p": "Fēi zuòwán bùkě.",
     "t": {
      "en": "It must be finished, no matter what.",
      "ko": "꼭 끝내야 해요.",
      "es": "Hay que terminarlo sí o sí.",
      "ja": "何としても終わらせなければ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-76",
   "level": "daily",
   "formula": "只好 + [Verb]",
   "pinyin": "zhǐhǎo + [Verb]",
   "slot": {
    "en": "Have no choice but to + verb.",
    "ko": "어쩔 수 없이 +[동사]+하다.",
    "es": "No queda más remedio que + verbo.",
    "ja": "仕方なく＋動詞＋する。"
   },
   "nuance": {
    "en": "Shows you didn't want to, but had to.",
    "ko": "하고 싶진 않지만 어쩔 수 없다는 뉘앙스.",
    "es": "Deja ver que no querías, pero tuviste que hacerlo.",
    "ja": "本当はしたくないが、仕方なく、のニュアンス。"
   },
   "ex": [
    {
     "h": "只好打车了。",
     "p": "Zhǐhǎo dǎchē le.",
     "t": {
      "en": "We'll just have to take a taxi.",
      "ko": "어쩔 수 없이 택시 타야겠어요.",
      "es": "No queda más remedio que coger un taxi.",
      "ja": "仕方なくタクシーにするしかない。"
     }
    },
    {
     "h": "只好等明天了。",
     "p": "Zhǐhǎo děng míngtiān le.",
     "t": {
      "en": "We'll just have to wait until tomorrow.",
      "ko": "어쩔 수 없이 내일 기다려야죠.",
      "es": "No queda más remedio que esperar a mañana.",
      "ja": "仕方なく明日を待つしかない。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-77",
   "level": "daily",
   "formula": "不得不 + [Verb]",
   "pinyin": "bùdébù + [Verb]",
   "slot": {
    "en": "Cannot but / be forced to + verb.",
    "ko": "하지 않을 수 없이 +[동사]+하다.",
    "es": "No poder evitar + verbo.",
    "ja": "〜せざるを得ない。"
   },
   "nuance": {
    "en": "More formal than 只好; often about work or circumstances.",
    "ko": "只好보다 격식 있고 업무·상황에 자주 씀.",
    "es": "Más formal que 只好; frecuente en trabajo y circunstancias.",
    "ja": "只好より改まった言い方。仕事や事情に。"
   },
   "ex": [
    {
     "h": "我不得不去。",
     "p": "Wǒ bùdébù qù.",
     "t": {
      "en": "I have no choice but to go.",
      "ko": "저는 갈 수밖에 없어요.",
      "es": "No tengo más remedio que ir.",
      "ja": "行かざるを得ません。"
     }
    },
    {
     "h": "不得不加班。",
     "p": "Bùdébù jiābān.",
     "t": {
      "en": "Have to work overtime.",
      "ko": "야근할 수밖에 없어요.",
      "es": "No queda otra que hacer horas extra.",
      "ja": "残業せざるを得ない。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-78",
   "level": "daily",
   "formula": "忍不住 + [Verb]",
   "pinyin": "rěnbuzhù + [Verb]",
   "slot": {
    "en": "Can't help but + verb.",
    "ko": "참지 못하고 +[동사]+하다.",
    "es": "No poder contener + verbo.",
    "ja": "思わず＋動詞＋してしまう。"
   },
   "nuance": {
    "en": "An emotion breaks through and makes you act.",
    "ko": "감정이 솟아서 저절로 행동하게 돼요.",
    "es": "La emoción te hace actuar sin querer.",
    "ja": "感情があふれて思わずしてしまう。"
   },
   "ex": [
    {
     "h": "忍不住笑了。",
     "p": "Rěnbuzhù xiào le.",
     "t": {
      "en": "Couldn't help laughing.",
      "ko": "참지 못하고 웃었어요.",
      "es": "No pude evitar reírme.",
      "ja": "思わず笑ってしまった。"
     }
    },
    {
     "h": "忍不住哭了。",
     "p": "Rěnbuzhù kū le.",
     "t": {
      "en": "Couldn't hold back the tears.",
      "ko": "참지 못하고 울었어요.",
      "es": "No pude contener el llanto.",
      "ja": "思わず泣いてしまった。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-79",
   "level": "daily",
   "formula": "幸亏 + [Sentence]",
   "pinyin": "xìngkuī + [Sentence]",
   "slot": {
    "en": "Luckily / thank goodness.",
    "ko": "다행히 ~.",
    "es": "Por suerte + frase.",
    "ja": "幸い〜。"
   },
   "nuance": {
    "en": "Thanks to a lucky thing, a bad result was avoided.",
    "ko": "다행스러운 덕분에 나쁜 결과를 피했어요.",
    "es": "Una suerte evitó un mal resultado.",
    "ja": "幸運のおかげで悪い結果を避けられた。"
   },
   "ex": [
    {
     "h": "幸亏带伞了。",
     "p": "Xìngkuī dài sǎn le.",
     "t": {
      "en": "Luckily I brought an umbrella.",
      "ko": "우산 챙긴 게 다행이에요.",
      "es": "Por suerte traje paraguas.",
      "ja": "傘を持ってきて幸いだった。"
     }
    },
    {
     "h": "幸亏你提醒我。",
     "p": "Xìngkuī nǐ tíxǐng wǒ.",
     "t": {
      "en": "Good thing you reminded me.",
      "ko": "네가 알려 줘서 다행이야.",
      "es": "Gracias por recordármelo.",
      "ja": "教えてくれて助かった。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-80",
   "level": "daily",
   "formula": "多亏 + [Person]",
   "pinyin": "duōkuī + [Person]",
   "slot": {
    "en": "Thanks to + person.",
    "ko": "+[사람]+ 덕분에.",
    "es": "Gracias a + persona.",
    "ja": "＋人＋のおかげで。"
   },
   "nuance": {
    "en": "Gratitude for someone's help that made things work.",
    "ko": "누군가의 도움 덕분에 일이 잘됐음을 고마워해요.",
    "es": "Agradece a alguien cuya ayuda lo hizo posible.",
    "ja": "誰かの助けでうまくいったことに感謝。"
   },
   "ex": [
    {
     "h": "多亏你帮忙。",
     "p": "Duōkuī nǐ bāngmáng.",
     "t": {
      "en": "Thanks to your help.",
      "ko": "네가 도와준 덕분이야.",
      "es": "Gracias a tu ayuda.",
      "ja": "手伝ってくれたおかげです。"
     }
    },
    {
     "h": "多亏大家支持。",
     "p": "Duōkuī dàjiā zhīchí.",
     "t": {
      "en": "Thanks to everyone's support.",
      "ko": "여러분 지원 덕분이에요.",
      "es": "Gracias al apoyo de todos.",
      "ja": "皆さんの支えのおかげです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-81",
   "level": "daily",
   "formula": "顺便 + [Verb]",
   "pinyin": "shùnbiàn + [Verb]",
   "slot": {
    "en": "While you're at it / by the way + verb.",
    "ko": "가는 김에 +[동사]+하다.",
    "es": "De paso + verbo.",
    "ja": "ついでに＋動詞＋する。"
   },
   "nuance": {
    "en": "Add a small task to a trip you're already making.",
    "ko": "이미 하는 일에 작은 일을 덧붙여요.",
    "es": "Añade una tarea pequeña a un viaje que ya haces.",
    "ja": "すでにする移動に小さな用事を足す。"
   },
   "ex": [
    {
     "h": "顺便买点水果。",
     "p": "Shùnbiàn mǎi diǎn shuǐguǒ.",
     "t": {
      "en": "Pick up some fruit while you're out.",
      "ko": "가는 김에 과일 좀 사 와요.",
      "es": "De paso compra fruta.",
      "ja": "ついでに果物を買ってきて。"
     }
    },
    {
     "h": "顺便问一下。",
     "p": "Shùnbiàn wèn yíxià.",
     "t": {
      "en": "By the way, let me ask.",
      "ko": "겸사겸사 물어볼게요.",
      "es": "Por cierto, déjame preguntar.",
      "ja": "ついでに一つ聞きますね。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-82",
   "level": "daily",
   "formula": "特意 + [Verb]",
   "pinyin": "tèyì + [Verb]",
   "slot": {
    "en": "Specially / on purpose + verb.",
    "ko": "일부러 +[동사]+하다.",
    "es": "Especialmente / a propósito + verbo.",
    "ja": "わざわざ＋動詞＋する。"
   },
   "nuance": {
    "en": "You made an extra effort just for this.",
    "ko": "오직 이 일을 위해 특별히 애써요.",
    "es": "Hiciste un esfuerzo extra solo para esto.",
    "ja": "このためだけにわざわざ努力した。"
   },
   "ex": [
    {
     "h": "特意来看你。",
     "p": "Tèyì lái kàn nǐ.",
     "t": {
      "en": "I came specially to see you.",
      "ko": "너 보러 일부러 왔어.",
      "es": "Vine a propósito a verte.",
      "ja": "わざわざ会いに来ました。"
     }
    },
    {
     "h": "特意给你买的。",
     "p": "Tèyì gěi nǐ mǎi de.",
     "t": {
      "en": "I bought this specially for you.",
      "ko": "너 주려고 일부러 산 거야.",
      "es": "Lo compré a propósito para ti.",
      "ja": "わざわざあなたに買ったの。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-83",
   "level": "daily",
   "formula": "居然 + [Sentence]",
   "pinyin": "jūrán + [Sentence]",
   "slot": {
    "en": "Unexpectedly / surprisingly.",
    "ko": "설마 ~라니(의외).",
    "es": "Inesperadamente + frase.",
    "ja": "まさか〜とは。"
   },
   "nuance": {
    "en": "Strong surprise, often about something you didn't expect at all.",
    "ko": "전혀 예상 못 한 일에 쓰는 강한 놀람.",
    "es": "Sorpresa fuerte por algo nada esperado.",
    "ja": "全く予想外のことに使う強い驚き。"
   },
   "ex": [
    {
     "h": "居然下雨了。",
     "p": "Jūrán xiàyǔ le.",
     "t": {
      "en": "It actually rained.",
      "ko": "설마 비가 오다니.",
      "es": "¡Encima llovió!",
      "ja": "まさか雨が降るとは。"
     }
    },
    {
     "h": "他居然不知道。",
     "p": "Tā jūrán bù zhīdào.",
     "t": {
      "en": "He actually didn't know.",
      "ko": "그가 설마 몰랐다니.",
      "es": "¿Encima no lo sabía?",
      "ja": "彼がまさか知らないとは。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-84",
   "level": "daily",
   "formula": "到底 + [Question]",
   "pinyin": "dàodǐ + [Question]",
   "slot": {
    "en": "On earth / after all + question.",
    "ko": "도대체 +[의문].",
    "es": "¿Qué demonios…?",
    "ja": "いったい＋疑問。"
   },
   "nuance": {
    "en": "Shows impatience when you want the real answer.",
    "ko": "답답할 때 진짜 답을 요구해요.",
    "es": "Muestra impaciencia y pide la respuesta real.",
    "ja": "答えをせかすときのいらだち。"
   },
   "ex": [
    {
     "h": "你到底去不去？",
     "p": "Nǐ dàodǐ qù bu qù?",
     "t": {
      "en": "Are you going or not, really?",
      "ko": "너 도대체 가는 거야, 마는 거야?",
      "es": "¿Al final vas o no?",
      "ja": "いったい行くの、行かないの？"
     }
    },
    {
     "h": "到底怎么回事？",
     "p": "Dàodǐ zěnme huí shì?",
     "t": {
      "en": "What on earth is going on?",
      "ko": "도대체 어떻게 된 거예요?",
      "es": "¿Qué está pasando exactamente?",
      "ja": "いったいどうしたこと？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-85",
   "level": "daily",
   "formula": "难道 + [Question]",
   "pinyin": "nándào + [Question]",
   "slot": {
    "en": "Could it really be…? (rhetorical)",
    "ko": "설마 ~은 아니겠죠?",
    "es": "¿Acaso…? (retórico)",
    "ja": "まさか〜ではないでしょうね？"
   },
   "nuance": {
    "en": "A rhetorical question that expects \"no\".",
    "ko": "\"아니겠죠\"라는 답을 전제한 반문.",
    "es": "Pregunta retórica que espera un «no».",
    "ja": "「いや」を前提にした反語。"
   },
   "ex": [
    {
     "h": "难道你不去吗？",
     "p": "Nándào nǐ bú qù ma?",
     "t": {
      "en": "Could it be that you're not going?",
      "ko": "설마 안 가는 거 아니죠?",
      "es": "¿Acaso no vas a ir?",
      "ja": "まさか行かないんじゃないでしょうね？"
     }
    },
    {
     "h": "难道你不知道？",
     "p": "Nándào nǐ bù zhīdào?",
     "t": {
      "en": "Don't you know?",
      "ko": "설마 모르는 건 아니죠?",
      "es": "¿Acaso no lo sabes?",
      "ja": "まさか知らないんじゃないでしょうね？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-86",
   "level": "daily",
   "formula": "干脆 + [Suggestion]",
   "pinyin": "gāncuì + [Suggestion]",
   "slot": {
    "en": "Just / why not simply + suggestion.",
    "ko": "그냥 ~하는 게 어때요?",
    "es": "Mejor + sugerencia, sin rodeos.",
    "ja": "いっそ＋提案。"
   },
   "nuance": {
    "en": "Cuts to the simplest option.",
    "ko": "가장 단순한 선택을 바로 제안해요.",
    "es": "Va directo a la opción más simple.",
    "ja": "一番単純な案をずばり言う。"
   },
   "ex": [
    {
     "h": "干脆打车吧。",
     "p": "Gāncuì dǎchē ba.",
     "t": {
      "en": "Let's just take a taxi.",
      "ko": "그냥 택시 타요.",
      "es": "Vamos directos en taxi.",
      "ja": "いっそタクシーにしよう。"
     }
    },
    {
     "h": "干脆明天去吧。",
     "p": "Gāncuì míngtiān qù ba.",
     "t": {
      "en": "Why not just go tomorrow?",
      "ko": "그냥 내일 가요.",
      "es": "Mejor vayamos mañana.",
      "ja": "いっそ明日行こう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-87",
   "level": "daily",
   "formula": "与其 + [A]，不如 + [B]",
   "pinyin": "yǔqí + [A], bùrú + [B]",
   "slot": {
    "en": "Rather than A, better B.",
    "ko": "A하기보다는 차라리 B.",
    "es": "Más que A, mejor B.",
    "ja": "AするよりむしろB。"
   },
   "nuance": {
    "en": "Weighs two options and recommends the second.",
    "ko": "두 선택을 비교해 두 번째를 추천해요.",
    "es": "Compara dos opciones y recomienda la segunda.",
    "ja": "二つの案を比べて後者を勧める。"
   },
   "ex": [
    {
     "h": "与其打车，不如坐地铁。",
     "p": "Yǔqí dǎchē, bùrú zuò dìtiě.",
     "t": {
      "en": "Rather than a taxi, better take the subway.",
      "ko": "택시 타기보다 지하철이 나아요.",
      "es": "Más que taxi, mejor metro.",
      "ja": "タクシーより地下鉄のほうがいい。"
     }
    },
    {
     "h": "与其等，不如先去看看。",
     "p": "Yǔqí děng, bùrú xiān qù kànkan.",
     "t": {
      "en": "Rather than wait, let's go take a look first.",
      "ko": "기다리기보다 먼저 가 보는 게 나아요.",
      "es": "Antes que esperar, mejor ir a ver.",
      "ja": "待つより先に行ってみよう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-88",
   "level": "daily",
   "formula": "宁可 + [A]，也不 + [B]",
   "pinyin": "nìngkě + [A], yě bú + [B]",
   "slot": {
    "en": "Would rather A than B.",
    "ko": "차라리 A할지언정 B는 안 해요.",
    "es": "Prefiero A antes que B.",
    "ja": "むしろAしてもBはしない。"
   },
   "nuance": {
    "en": "A firm preference; the second choice is firmly rejected.",
    "ko": "두 번째를 단호히 거부하는 표현.",
    "es": "Rechaza con firmeza la segunda opción.",
    "ja": "二つ目をきっぱり拒否する。"
   },
   "ex": [
    {
     "h": "宁可走路也不坐车。",
     "p": "Nìngkě zǒulù yě bú zuò chē.",
     "t": {
      "en": "I'd rather walk than ride.",
      "ko": "걸어갈지언정 차는 안 타요.",
      "es": "Prefiero caminar antes que ir en coche.",
      "ja": "歩いてでも車には乗らない。"
     }
    },
    {
     "h": "宁可少赚也不骗人。",
     "p": "Nìngkě shǎo zhuàn yě bú piàn rén.",
     "t": {
      "en": "Rather earn less than cheat people.",
      "ko": "덜 벌어도 사람을 속이진 않아요.",
      "es": "Prefiero ganar menos antes que engañar.",
      "ja": "もうけが減っても人をだまさない。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-89",
   "level": "daily",
   "formula": "哪怕 + [Condition]，也 + [Result]",
   "pinyin": "nǎpà + [Condition], yě + [Result]",
   "slot": {
    "en": "Even if + condition, still + result.",
    "ko": "설령 ~라도 ~해요.",
    "es": "Aunque + condición, igual + resultado.",
    "ja": "たとえ〜でも…する。"
   },
   "nuance": {
    "en": "Concessive \"even if\", close to 即使.",
    "ko": "양보의 \"설령 ~라도\", 即使와 비슷해요.",
    "es": "«Aunque», concesivo, cercano a 即使.",
    "ja": "譲歩の「たとえ〜でも」。即使に近い。"
   },
   "ex": [
    {
     "h": "哪怕下雨也去。",
     "p": "Nǎpà xiàyǔ yě qù.",
     "t": {
      "en": "Even if it rains, I'll go.",
      "ko": "비가 와도 갈게요.",
      "es": "Aunque llueva, iré.",
      "ja": "たとえ雨でも行きます。"
     }
    },
    {
     "h": "哪怕再累也要做完。",
     "p": "Nǎpà zài lèi yě yào zuòwán.",
     "t": {
      "en": "Even if I'm exhausted, I'll finish it.",
      "ko": "아무리 피곤해도 끝낼 거예요.",
      "es": "Aunque esté agotado, lo terminaré.",
      "ja": "どんなに疲れても終わらせます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-90",
   "level": "daily",
   "formula": "即使 + [Condition]，也 + [Result]",
   "pinyin": "jíshǐ + [Condition], yě + [Result]",
   "slot": {
    "en": "Even if + condition, still + result.",
    "ko": "비록 ~라도 ~해요.",
    "es": "Incluso si + condición, + resultado.",
    "ja": "たとえ〜だとしても…。"
   },
   "nuance": {
    "en": "Slightly more formal than 哪怕.",
    "ko": "哪怕보다 살짝 격식 있어요.",
    "es": "Un poco más formal que 哪怕.",
    "ja": "哪怕より少し改まった言い方。"
   },
   "ex": [
    {
     "h": "即使忙也要吃饭。",
     "p": "Jíshǐ máng yě yào chīfàn.",
     "t": {
      "en": "Even if you're busy, you still need to eat.",
      "ko": "아무리 바빠도 밥은 먹어야 해요.",
      "es": "Aunque estés ocupado, hay que comer.",
      "ja": "どんなに忙しくてもご飯は食べる。"
     }
    },
    {
     "h": "即使错了也没关系。",
     "p": "Jíshǐ cuò le yě méi guānxi.",
     "t": {
      "en": "Even if it's wrong, it's okay.",
      "ko": "틀려도 괜찮아요.",
      "es": "Aunque esté mal, no pasa nada.",
      "ja": "たとえ間違っても大丈夫。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-91",
   "level": "daily",
   "formula": "只有 + [Condition]，才 + [Result]",
   "pinyin": "zhǐyǒu + [Condition], cái + [Result]",
   "slot": {
    "en": "Only if + condition, then + result.",
    "ko": "오직 ~해야만 ~해요.",
    "es": "Solo si + condición, entonces + resultado.",
    "ja": "〜してはじめて…する。"
   },
   "nuance": {
    "en": "Necessary condition: no other way works.",
    "ko": "필수 조건: 다른 방법은 안 돼요.",
    "es": "Condición necesaria: no hay otra forma.",
    "ja": "必要条件：それ以外はだめ。"
   },
   "ex": [
    {
     "h": "只有周末才有空。",
     "p": "Zhǐyǒu zhōumò cái yǒu kòng.",
     "t": {
      "en": "I'm only available on weekends.",
      "ko": "주말에만 시간이 있어요.",
      "es": "Solo tengo tiempo los fines de semana.",
      "ja": "週末しか空いていません。"
     }
    },
    {
     "h": "只有努力才能成功。",
     "p": "Zhǐyǒu nǔlì cái néng chénggōng.",
     "t": {
      "en": "Only through effort can you succeed.",
      "ko": "노력해야만 성공할 수 있어요.",
      "es": "Solo con esfuerzo se puede tener éxito.",
      "ja": "努力してこそ成功できる。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-92",
   "level": "daily",
   "formula": "并不是 + [Noun / Sentence]",
   "pinyin": "bìng bú shì + [Noun]",
   "slot": {
    "en": "Is not (in fact) + noun.",
    "ko": "결코 ~이 아닙니다.",
    "es": "No es (en realidad) + sustantivo.",
    "ja": "決して〜ではない。"
   },
   "nuance": {
    "en": "politely rejects an assumption: 并不是这样.",
    "ko": "가정을 정중히 부정: 并不是这样.",
    "es": "Rechaza cortésmente una suposición: 并不是这样.",
    "ja": "相手の思い込みをやんわり否定：并不是这样。"
   },
   "ex": [
    {
     "h": "这并不是问题。",
     "p": "Zhè bìng bú shì wèntí.",
     "t": {
      "en": "This isn't really a problem.",
      "ko": "이건 결코 문제가 아니에요.",
      "es": "Esto no es realmente un problema.",
      "ja": "これは決して問題ではありません。"
     }
    },
    {
     "h": "并不是这样。",
     "p": "Bìng bú shì zhèyàng.",
     "t": {
      "en": "It's not like that.",
      "ko": "그런 게 아니에요.",
      "es": "No es así.",
      "ja": "そういうわけではありません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-93",
   "level": "daily",
   "formula": "并没有 + [Verb]",
   "pinyin": "bìng méiyǒu + [Verb]",
   "slot": {
    "en": "Did not (in fact) + verb.",
    "ko": "결코 ~하지 않았습니다.",
    "es": "No + verbo (en realidad).",
    "ja": "別に〜したわけではない。"
   },
   "nuance": {
    "en": "Clarifies a misunderstanding about the past.",
    "ko": "과거에 대한 오해를 바로잡아요.",
    "es": "Aclara un malentendido del pasado.",
    "ja": "過去の誤解を解く。"
   },
   "ex": [
    {
     "h": "我并没有生气。",
     "p": "Wǒ bìng méiyǒu shēngqì.",
     "t": {
      "en": "I'm not angry at all.",
      "ko": "저 화난 거 아니에요.",
      "es": "No estoy enfadado en absoluto.",
      "ja": "怒っていませんよ。"
     }
    },
    {
     "h": "并没有下雨。",
     "p": "Bìng méiyǒu xiàyǔ.",
     "t": {
      "en": "It didn't actually rain.",
      "ko": "비 안 왔어요.",
      "es": "No llovió.",
      "ja": "雨は降っていません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-94",
   "level": "daily",
   "formula": "只是 + [Sentence] + 而已",
   "pinyin": "zhǐshì + [Sentence] + éryǐ",
   "slot": {
    "en": "Just / merely + sentence.",
    "ko": "그저 ~일 뿐이에요.",
    "es": "Solo / simplemente + frase.",
    "ja": "ただ〜だけ。"
   },
   "nuance": {
    "en": "Downplays what you said or did: 只是说说而已.",
    "ko": "한 말·행동을 가볍게 낮춰요: 只是说说而已.",
    "es": "Restar importancia: 只是说说而已.",
    "ja": "言ったことを軽くする：只是说说而已。"
   },
   "ex": [
    {
     "h": "只是说说而已。",
     "p": "Zhǐshì shuōshuo éryǐ.",
     "t": {
      "en": "I was just saying.",
      "ko": "그냥 말해 본 것뿐이에요.",
      "es": "Solo lo estaba diciendo.",
      "ja": "ただ言ってみただけ。"
     }
    },
    {
     "h": "只是开个玩笑而已。",
     "p": "Zhǐshì kāi ge wánxiào éryǐ.",
     "t": {
      "en": "It was just a joke.",
      "ko": "그냥 농담이었어요.",
      "es": "Solo era una broma.",
      "ja": "ただの冗談です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-95",
   "level": "daily",
   "formula": "算了，[Sentence]",
   "pinyin": "suàn le, [Sentence]",
   "slot": {
    "en": "Never mind / forget it + sentence.",
    "ko": "됐어요, ~.",
    "es": "Déjalo, + frase.",
    "ja": "もういい、〜。"
   },
   "nuance": {
    "en": "Gives up on a point without hard feelings.",
    "ko": "기분 상하지 않게 한 가지를 그냥 넘겨요.",
    "es": "Suelta el asunto sin rencor.",
    "ja": "気を悪くせずに話を流す。"
   },
   "ex": [
    {
     "h": "算了，下次吧。",
     "p": "Suàn le, xiàcì ba.",
     "t": {
      "en": "Never mind — next time.",
      "ko": "됐어요, 다음에 해요.",
      "es": "Déjalo, otro día.",
      "ja": "もういい、また今度。"
     }
    },
    {
     "h": "算了，我自己来。",
     "p": "Suàn le, wǒ zìjǐ lái.",
     "t": {
      "en": "Forget it, I'll do it myself.",
      "ko": "됐어요, 제가 할게요.",
      "es": "Déjalo, lo hago yo.",
      "ja": "もういい、自分でやる。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-96",
   "level": "daily",
   "formula": "老实说 + [Sentence]",
   "pinyin": "lǎoshí shuō, [Sentence]",
   "slot": {
    "en": "Honestly speaking + sentence.",
    "ko": "솔직히 말하면 ~.",
    "es": "Siendo honesto + frase.",
    "ja": "正直に言うと〜。"
   },
   "nuance": {
    "en": "Opens an honest opinion, often a gentle criticism.",
    "ko": "솔직한 의견을 열고, 부드러운 지적에 자주 씀.",
    "es": "Abre una opinión sincera, a veces crítica suave.",
    "ja": "率直な意見を切り出す。やわらかい指摘に。"
   },
   "ex": [
    {
     "h": "老实说，我不太喜欢。",
     "p": "Lǎoshí shuō, wǒ bú tài xǐhuān.",
     "t": {
      "en": "Honestly, I don't really like it.",
      "ko": "솔직히 그렇게 좋아하진 않아요.",
      "es": "Siendo honesto, no me gusta mucho.",
      "ja": "正直に言うと、あまり好きじゃない。"
     }
    },
    {
     "h": "老实说，有点贵。",
     "p": "Lǎoshí shuō, yǒudiǎn guì.",
     "t": {
      "en": "Honestly, it's a bit expensive.",
      "ko": "솔직히 좀 비싸요.",
      "es": "Siendo honesto, es algo caro.",
      "ja": "正直に言うと、少し高い。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-97",
   "level": "daily",
   "formula": "不瞒你说 + [Sentence]",
   "pinyin": "bù mán nǐ shuō, [Sentence]",
   "slot": {
    "en": "To be frank with you + sentence.",
    "ko": "너한테 숨기지 않고 말하면 ~.",
    "es": "Para ser franco contigo + frase.",
    "ja": "あなたに隠さず言うと〜。"
   },
   "nuance": {
    "en": "Shares a secret or confession with a friend.",
    "ko": "친구에게 비밀이나 고백을 털어놓아요.",
    "es": "Comparte un secreto o confesión con un amigo.",
    "ja": "友达に秘密や打ち明け話をする。"
   },
   "ex": [
    {
     "h": "不瞒你说，我忘了。",
     "p": "Bù mán nǐ shuō, wǒ wàng le.",
     "t": {
      "en": "To be frank, I forgot.",
      "ko": "솔직히 말하면 나 잊어버렸어.",
      "es": "Para ser franco, se me olvidó.",
      "ja": "隠さず言うと、忘れたんだ。"
     }
    },
    {
     "h": "不瞒你说，我有点紧张。",
     "p": "Bù mán nǐ shuō, wǒ yǒudiǎn jǐnzhāng.",
     "t": {
      "en": "Honestly, I'm a bit nervous.",
      "ko": "솔직히 좀 긴장돼.",
      "es": "Para ser franco, estoy algo nervioso.",
      "ja": "正直、少し緊張してる。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-98",
   "level": "daily",
   "formula": "说到做到",
   "pinyin": "shuō dào zuò dào",
   "slot": {
    "en": "Do exactly what you said.",
    "ko": "말한 대로 꼭 해내다.",
    "es": "Hacer exactamente lo que se dice.",
    "ja": "言ったことは必ず実行する。"
   },
   "nuance": {
    "en": "A promise of reliability: 放心，我说到做到.",
    "ko": "믿어도 된다는 약속: 放心，我说到做到.",
    "es": "Promesa de fiabilidad: 放心，我说到做到.",
    "ja": "信頼の約束：放心，我说到做到。"
   },
   "ex": [
    {
     "h": "放心，我说到做到。",
     "p": "Fàngxīn, wǒ shuō dào zuò dào.",
     "t": {
      "en": "Don't worry — I'll do what I said.",
      "ko": "걱정 마, 난 말한 대로 해.",
      "es": "Tranquilo, haré lo que dije.",
      "ja": "安心して、言ったことは守ります。"
     }
    },
    {
     "h": "他向来说到做到。",
     "p": "Tā xiànglái shuō dào zuò dào.",
     "t": {
      "en": "He always does what he says.",
      "ko": "그는 늘 말한 대로 해요.",
      "es": "Él siempre cumple su palabra.",
      "ja": "彼はいつも言ったことを守る。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-99",
   "level": "daily",
   "formula": "一言为定",
   "pinyin": "[Sentence]，一言为定",
   "slot": {
    "en": "It's a deal — promise.",
    "ko": "한마디로 약속이에요.",
    "es": "Trato hecho — prometido.",
    "ja": "一言で約束——それで決まり。"
   },
   "nuance": {
    "en": "Seals an agreement; often with 明天见.",
    "ko": "약속을 굳히고, 明天见처럼 이어 붙여요.",
    "es": "Cierra un trato; suele ir con 明天见.",
    "ja": "約束を固める。明天见などと続ける。"
   },
   "ex": [
    {
     "h": "一言为定，明天见！",
     "p": "Yì yán wéi dìng, míngtiān jiàn!",
     "t": {
      "en": "It's a deal — see you tomorrow!",
      "ko": "약속이에요, 내일 봐요!",
      "es": "Trato hecho, ¡hasta mañana!",
      "ja": "約束ね、また明日！"
     }
    },
    {
     "h": "一言为定，不许反悔。",
     "p": "Yì yán wéi dìng, bù xǔ fǎnhuǐ.",
     "t": {
      "en": "It's a deal — no backing out.",
      "ko": "약속이에요, 변심 금지.",
      "es": "Trato hecho, no te eches atrás.",
      "ja": "約束よ、裏切らないで。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-100",
   "level": "daily",
   "formula": "包在我身上",
   "pinyin": "bāo zài wǒ shēnshang",
   "slot": {
    "en": "Leave it to me.",
    "ko": "제게 맡기세요.",
    "es": "Déjamelo a mí.",
    "ja": "私に任せて。"
   },
   "nuance": {
    "en": "Confident and friendly — like \"I've got this\".",
    "ko": "자신감 있고 친근하게 \"내가 해결할게\".",
    "es": "Seguro y amistoso: «yo me encargo».",
    "ja": "自信と親しみ。「私が何とかする」。"
   },
   "ex": [
    {
     "h": "没问题，包在我身上。",
     "p": "Méi wèntí, bāo zài wǒ shēnshang.",
     "t": {
      "en": "No problem — leave it to me.",
      "ko": "문제없어요, 제게 맡기세요.",
      "es": "Sin problema, déjamelo a mí.",
      "ja": "問題ない、私に任せて。"
     }
    },
    {
     "h": "这事包在我身上。",
     "p": "Zhè shì bāo zài wǒ shēnshang.",
     "t": {
      "en": "I'll take care of this.",
      "ko": "이 일은 제게 맡기세요.",
      "es": "De esto me encargo yo.",
      "ja": "この件は私に任せて。"
     }
    }
   ],
   "tier": "pro"
  }
 ]
});
