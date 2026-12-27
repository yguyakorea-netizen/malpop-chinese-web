/* MalPop Chinese — Core Patterns Pack 2 (+60 formulas · +20 per level → 180 total).
   Beginner: word order, age, dates, comparisons, descriptive patterns.
   Travel / Daily: polite openers, directions, ticket counters, requests.
   Polite / Natural: soft requests, honest hedges, logic connectors.
   Modular: window.MALPOP_ZH_PATTERNS_PACKS is an array — append more packs with the same item shape.
   Item fields: id, level(beginner|travel|daily), formula (Hanzi + [Slots]), pinyin (tone-marked),
   slot{en,ko,es,ja}, nuance{en,ko,es,ja}, ex[2]{h,p,t{en,ko,es,ja}}, tier(sample|pro).
   100% original; no textbook text. */
window.MALPOP_ZH_PATTERNS_PACKS = window.MALPOP_ZH_PATTERNS_PACKS || [];
window.MALPOP_ZH_PATTERNS_PACKS.push({
  "packId": "pack2-60",
  "version": 1,
  "counts": {
    "added": 60,
    "sample": 9,
    "pro": 51
  },
  "items": [
    {
      "id": "pt-b-41",
      "level": "beginner",
      "formula": "[Subject] + [Time] + [Verb]",
      "pinyin": "[Subject] + [shíjiān] + [Verb]",
      "slot": {
        "en": "Subject, then WHEN, then the verb: 我明天去北京。",
        "ko": "주어 → 시간 → 동사 순서: 我明天去北京.",
        "es": "Sujeto, luego CUÁNDO, luego el verbo: 我明天去北京。",
        "ja": "主語→いつ→動詞の順：我明天去北京。"
      },
      "nuance": {
        "en": "Chinese puts the time word before the verb, never at the end: 我明天去, not 我去明天.",
        "ko": "중국어는 시간 표현이 동사 앞에 와요. '我去明天'처럼 끝에 두지 않아요.",
        "es": "El tiempo va antes del verbo, nunca al final: 我明天去, no 我去明天.",
        "ja": "時間は動詞の前に置きます。我去明天のようには言いません。"
      },
      "ex": [
        {
          "h": "我明天去北京。",
          "p": "Wǒ míngtiān qù Běijīng.",
          "t": {
            "en": "I'm going to Beijing tomorrow.",
            "ko": "저 내일 베이징에 가요.",
            "es": "Voy a Pekín mañana.",
            "ja": "私は明日北京へ行きます。"
          }
        },
        {
          "h": "我们下午三点见面。",
          "p": "Wǒmen xiàwǔ sān diǎn jiànmiàn.",
          "t": {
            "en": "We'll meet at 3 p.m.",
            "ko": "우리 오후 3시에 만나요.",
            "es": "Nos vemos a las tres de la tarde.",
            "ja": "私たちは午後3時に会います。"
          }
        }
      ],
      "tier": "sample"
    },
    {
      "id": "pt-b-42",
      "level": "beginner",
      "formula": "[Subject] + 去 + [Place] + [Verb]",
      "pinyin": "[Subject] + qù + [Place] + [Verb]",
      "slot": {
        "en": "Place = 超市, 饭馆, 银行; Verb = 买东西, 吃饭, 取钱.",
        "ko": "장소에 超市·饭馆·银行, 동사에 买东西·吃饭·取钱.",
        "es": "Lugar = 超市, 饭馆, 银行; verbo = 买东西, 吃饭, 取钱.",
        "ja": "場所に超市・饭馆・银行、動詞に买东西・吃饭・取钱。"
      },
      "nuance": {
        "en": "Two verbs in a row without “to”: 去超市买东西 = go to the supermarket (to) buy things.",
        "ko": "‘~하러 가다’는 去+장소+동사로 이어 써요: 去超市买东西.",
        "es": "Dos verbos seguidos sin preposición: 去超市买东西 = ir al supermercado a comprar.",
        "ja": "「〜しに行く」は去＋場所＋動詞：去超市买东西。"
      },
      "ex": [
        {
          "h": "我去超市买东西。",
          "p": "Wǒ qù chāoshì mǎi dōngxi.",
          "t": {
            "en": "I'm going to the supermarket to buy things.",
            "ko": "저 슈퍼에 물건 사러 가요.",
            "es": "Voy al supermercado a comprar cosas.",
            "ja": "私はスーパーへ買い物に行きます。"
          }
        },
        {
          "h": "我们去饭馆吃饭吧。",
          "p": "Wǒmen qù fànguǎn chīfàn ba.",
          "t": {
            "en": "Let's go to a restaurant to eat.",
            "ko": "우리 식당에 밥 먹으러 가요.",
            "es": "Vamos a un restaurante a comer.",
            "ja": "レストランへ食べに行きましょう。"
          }
        }
      ],
      "tier": "sample"
    },
    {
      "id": "pt-b-43",
      "level": "beginner",
      "formula": "[Person] + 从 + [Place] + 来",
      "pinyin": "[Person] + cóng + [Place] + lái",
      "slot": {
        "en": "Person + 从 + place of origin + 来: 我从韩国来。",
        "ko": "사람 + 从 + 출신지 + 来: 我从韩国来.",
        "es": "Persona + 从 + lugar de origen + 来: 我从韩国来.",
        "ja": "人＋从＋出身地＋来：我从韩国来。"
      },
      "nuance": {
        "en": "从…来 marks where someone comes from; 我是从美国来的 adds 是…的 for emphasis.",
        "ko": "从…来는 어디서 왔는지를 나타내요. 我是从美国来的처럼 是…的로 강조하기도 해요.",
        "es": "从…来 indica de dónde viene alguien; 我是从美国来的 añade 是…的 para enfatizar.",
        "ja": "从…来はどこから来たか。我是从美国来的のように是…的で強調もできます。"
      },
      "ex": [
        {
          "h": "我从韩国来。",
          "p": "Wǒ cóng Hánguó lái.",
          "t": {
            "en": "I come from Korea.",
            "ko": "저는 한국에서 왔어요.",
            "es": "Vengo de Corea.",
            "ja": "韓国から来ました。"
          }
        },
        {
          "h": "他是从上海来的。",
          "p": "Tā shì cóng Shànghǎi lái de.",
          "t": {
            "en": "He's from Shanghai.",
            "ko": "그는 상하이에서 왔어요.",
            "es": "Él es de Shanghái.",
            "ja": "彼は上海から来ました。"
          }
        }
      ],
      "tier": "sample"
    },
    {
      "id": "pt-b-44",
      "level": "beginner",
      "formula": "[Subject] + 今年 + [Number] + 岁",
      "pinyin": "[Subject] + jīnnián + [Number] + suì",
      "slot": {
        "en": "Subject = a person; Number = age: 我今年二十五岁。",
        "ko": "주어는 사람, 숫자는 나이: 我今年二十五岁.",
        "es": "Sujeto = persona; número = edad: 我今年二十五岁.",
        "ja": "主語は人、数字は年齢：我今年二十五岁。"
      },
      "nuance": {
        "en": "岁 is the measure word for age; 今年 (this year) is optional: 我二十五岁.",
        "ko": "岁는 나이 단위예요. 今年(올해)은 빼도 돼요: 我二十五岁.",
        "es": "岁 es el clasificador de edad; 今年 es opcional: 我二十五岁.",
        "ja": "岁は年齢の単位。今年は省略できます：我二十五岁。"
      },
      "ex": [
        {
          "h": "我今年二十五岁。",
          "p": "Wǒ jīnnián èrshíwǔ suì.",
          "t": {
            "en": "I'm twenty-five this year.",
            "ko": "저는 올해 스물다섯 살이에요.",
            "es": "Tengo veinticinco años este año.",
            "ja": "私は今年25歳です。"
          }
        },
        {
          "h": "我儿子今年八岁。",
          "p": "Wǒ érzi jīnnián bā suì.",
          "t": {
            "en": "My son is eight this year.",
            "ko": "제 아들은 올해 여덟 살이에요.",
            "es": "Mi hijo tiene ocho años este año.",
            "ja": "息子は今年8歳です。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-b-45",
      "level": "beginner",
      "formula": "[Person] + 多大？",
      "pinyin": "[Person] + duō dà?",
      "slot": {
        "en": "Person + 多大？: 你多大了？ 他多大？",
        "ko": "사람 + 多大?: 你多大了? 他多大?",
        "es": "Persona + 多大？: 你多大了？ 他多大？",
        "ja": "人＋多大？：你多大了？ 他多大？"
      },
      "nuance": {
        "en": "多大 asks “how old” for people and things; 几岁 is for small kids. Don't ask strangers too directly.",
        "ko": "多大는 사람·물건의 '얼마나 큰지/몇 살인지'를 물어요. 어린아이에게는 几岁를 써요. 낯선 사람에게는 너무 직접적으로 묻지 마세요.",
        "es": "多大 pregunta «cuántos años» para personas y cosas; 几岁 se usa con niños pequeños. No preguntes muy directamente a desconocidos.",
        "ja": "多大は人や物の「いくつ／何歳」を聞きます。小さな子どもには几岁。知らない人にはあまり直接聞かないように。"
      },
      "ex": [
        {
          "h": "你多大了？",
          "p": "Nǐ duō dà le?",
          "t": {
            "en": "How old are you?",
            "ko": "나이가 어떻게 되세요?",
            "es": "¿Cuántos años tienes?",
            "ja": "おいくつですか？"
          }
        },
        {
          "h": "那个孩子多大了？",
          "p": "Nàge háizi duō dà le?",
          "t": {
            "en": "How old is that child?",
            "ko": "그 아이는 몇 살이에요?",
            "es": "¿Cuántos años tiene ese niño?",
            "ja": "あの子は何歳ですか？"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-b-46",
      "level": "beginner",
      "formula": "[Verb] + [Number] + 量词 + [Noun]",
      "pinyin": "[Verb] + [Number] + liàngcí + [Noun]",
      "slot": {
        "en": "买 + 两杯 + 奶茶, 吃 + 一碗 + 面, 看 + 两部 + 电影.",
        "ko": "买 + 两杯 + 奶茶, 吃 + 一碗 + 面, 看 + 两部 + 电影.",
        "es": "买 + 两杯 + 奶茶, 吃 + 一碗 + 面, 看 + 两部 + 电影.",
        "ja": "买＋两杯＋奶茶、吃＋一碗＋面、看＋两部＋电影。"
      },
      "nuance": {
        "en": "The number and measure word stay together after the verb — never put the number at the end like “买奶茶二杯”.",
        "ko": "숫자와 양사는 동사 뒤에 붙여 써요. '买奶茶二杯'처럼 끝에 두지 않아요.",
        "es": "El número y el clasificador van juntos después del verbo, nunca al final como «买奶茶二杯».",
        "ja": "数と量詞は動詞の後ろでセットにします。买奶茶二杯のように後ろに置きません。"
      },
      "ex": [
        {
          "h": "我买了两杯奶茶。",
          "p": "Wǒ mǎi le liǎng bēi nǎichá.",
          "t": {
            "en": "I bought two milk teas.",
            "ko": "저 밀크티 두 잔 샀어요.",
            "es": "Compré dos tés con leche.",
            "ja": "ミルクティーを2杯買いました。"
          }
        },
        {
          "h": "他吃了一碗面。",
          "p": "Tā chī le yì wǎn miàn.",
          "t": {
            "en": "He ate a bowl of noodles.",
            "ko": "그는 국수 한 그릇을 먹었어요.",
            "es": "Él comió un cuenco de fideos.",
            "ja": "彼は麺を一杯食べました。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-b-47",
      "level": "beginner",
      "formula": "给 + [Person] + [Noun]",
      "pinyin": "gěi + [Person] + [Noun]",
      "slot": {
        "en": "给 + 我 + 一杯水, 给 + 他 + 一本书, 给 + 你 + 我的电话.",
        "ko": "给 + 我 + 一杯水, 给 + 他 + 一本书, 给 + 你 + 我的电话.",
        "es": "给 + 我 + 一杯水, 给 + 他 + 一本书, 给 + 你 + 我的电话.",
        "ja": "给＋我＋一杯水、给＋他＋一本书、给＋你＋我的电话。"
      },
      "nuance": {
        "en": "给 comes before the person and the thing: 给我一杯水. 给…的 is possessive, 给… is to give.",
        "ko": "给는 사람과 물건 앞에 와요: 给我一杯水. 给…的는 소유, 给…는 주다예요.",
        "es": "给 va antes de la persona y la cosa: 给我一杯水. 给…的 es posesivo; 给… es dar.",
        "ja": "给は人と物の前に置きます：给我一杯水。给…的是所有、给…は与える。"
      },
      "ex": [
        {
          "h": "给我一杯水。",
          "p": "Gěi wǒ yì bēi shuǐ.",
          "t": {
            "en": "Give me a glass of water.",
            "ko": "물 한 잔 주세요.",
            "es": "Dame un vaso de agua.",
            "ja": "水を一杯ください。"
          }
        },
        {
          "h": "他给了我一本书。",
          "p": "Tā gěi le wǒ yì běn shū.",
          "t": {
            "en": "He gave me a book.",
            "ko": "그는 제게 책 한 권을 줬어요.",
            "es": "Me dio un libro.",
            "ja": "彼は私に本を一冊くれました。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-b-48",
      "level": "beginner",
      "formula": "[Noun] + 呢？",
      "pinyin": "[Noun] + ne?",
      "slot": {
        "en": "名词/代词 + 呢：我呢？ 你呢？ 这个呢？",
        "ko": "명사/대명사 + 呢: 我呢? 你呢? 这个呢?",
        "es": "Sustantivo/pronombre + 呢: 我呢？ 你呢？ 这个呢？",
        "ja": "名詞・代名詞＋呢：我呢？ 你呢？ 这个呢？"
      },
      "nuance": {
        "en": "呢 asks “and what about…?” without repeating the whole question. 你呢？ = and you?",
        "ko": "呢는 질문을 통째로 반복하지 않고 '~는?'이라고 되물어요. 你呢? = 너는?",
        "es": "呢 pregunta «¿y…?» sin repetir toda la pregunta. 你呢？ = ¿y tú?",
        "ja": "呢は質問全体を繰り返さず「〜は？」と聞き返します。你呢？＝あなたは？"
      },
      "ex": [
        {
          "h": "我很好，你呢？",
          "p": "Wǒ hěn hǎo, nǐ ne?",
          "t": {
            "en": "I'm fine, and you?",
            "ko": "잘 지내요, 너는?",
            "es": "Estoy bien, ¿y tú?",
            "ja": "元気です、あなたは？"
          }
        },
        {
          "h": "这个太贵了，那个呢？",
          "p": "Zhège tài guì le, nàge ne?",
          "t": {
            "en": "This one is too expensive — what about that one?",
            "ko": "이건 너무 비싸요, 저건?",
            "es": "Este es muy caro, ¿y aquel?",
            "ja": "これは高すぎます、あれは？"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-b-49",
      "level": "beginner",
      "formula": "最 + [Adj]",
      "pinyin": "zuì + [Adj]",
      "slot": {
        "en": "最 + 好 / 贵 / 近 / 喜欢.",
        "ko": "最 + 好 / 贵 / 近 / 喜欢.",
        "es": "最 + 好 / 贵 / 近 / 喜欢.",
        "ja": "最＋好／贵／近／喜欢。"
      },
      "nuance": {
        "en": "最 means “the most”: 最好 = the best, 最贵 = the most expensive. For “like best” say 最喜欢.",
        "ko": "最는 '가장': 最好는 최고, 最贵는 가장 비쌈. '가장 좋아하다'는 最喜欢.",
        "es": "最 significa «el más»: 最好 = el mejor, 最贵 = el más caro. Para «me gusta más» se dice 最喜欢.",
        "ja": "最は「一番」：最好是最高、最贵は一番高い。「一番好き」は最喜欢。"
      },
      "ex": [
        {
          "h": "这个最好吃。",
          "p": "Zhège zuì hǎochī.",
          "t": {
            "en": "This one tastes the best.",
            "ko": "이게 제일 맛있어요.",
            "es": "Este es el más rico.",
            "ja": "これが一番おいしいです。"
          }
        },
        {
          "h": "我最喜欢中国的火锅。",
          "p": "Wǒ zuì xǐhuan Zhōngguó de huǒguō.",
          "t": {
            "en": "I like Chinese hotpot best.",
            "ko": "저는 중국 훠궈를 가장 좋아해요.",
            "es": "Lo que más me gusta es el hotpot chino.",
            "ja": "私は中国の火鍋が一番好きです。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-b-50",
      "level": "beginner",
      "formula": "比较 + [Adj]",
      "pinyin": "bǐjiào + [Adj]",
      "slot": {
        "en": "比较 + 贵 / 远 / 安静 / 好吃.",
        "ko": "比较 + 贵 / 远 / 安静 / 好吃.",
        "es": "比较 + 贵 / 远 / 安静 / 好吃.",
        "ja": "比较＋贵／远／安静／好吃。"
      },
      "nuance": {
        "en": "比较 softens a judgment: 比较贵 = fairly expensive (less blunt than 很贵).",
        "ko": "比较는 판단을 부드럽게 해요: 比较贵 = 좀 비싸다(很贵보다 완곡).",
        "es": "比较 suaviza la opinión: 比较贵 = bastante caro (menos directo que 很贵).",
        "ja": "比较は判断をやわらげます：比较贵＝わりと高い（很贵より婉曲）。"
      },
      "ex": [
        {
          "h": "这个比较贵。",
          "p": "Zhège bǐjiào guì.",
          "t": {
            "en": "This one is fairly expensive.",
            "ko": "이건 좀 비싸요.",
            "es": "Este es algo caro.",
            "ja": "これは少し高いです。"
          }
        },
        {
          "h": "这家店比较安静。",
          "p": "Zhè jiā diàn bǐjiào ānjìng.",
          "t": {
            "en": "This shop is fairly quiet.",
            "ko": "이 가게는 비교적 조용해요.",
            "es": "Esta tienda es bastante tranquila.",
            "ja": "この店はわりと静かです。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-b-51",
      "level": "beginner",
      "formula": "[A] + 比 + [B] + [Adj]",
      "pinyin": "[A] + bǐ + [B] + [Adj]",
      "slot": {
        "en": "A 比 B + 形容词: 这个比那个便宜。 北京比上海冷。",
        "ko": "A 比 B + 형용사: 这个比那个便宜. 北京比上海冷.",
        "es": "A 比 B + adjetivo: 这个比那个便宜。 北京比上海冷。",
        "ja": "A 比 B＋形容詞：这个比那个便宜。 北京比上海冷。"
      },
      "nuance": {
        "en": "No 很 after 比: 这个比那个便宜, not 比那个很便宜. “Not as … as” is 没有…那么…",
        "ko": "比 뒤에 很은 쓰지 않아요: 这个比那个便宜. '~만큼 …하지 않다'는 没有…那么….",
        "es": "No se pone 很 después de 比: 这个比那个便宜. «No tan… como» es 没有…那么…",
        "ja": "比の後に很は付けません：这个比那个便宜。「〜ほど…ない」は没有…那么…。"
      },
      "ex": [
        {
          "h": "这个比那个便宜。",
          "p": "Zhège bǐ nàge piányi.",
          "t": {
            "en": "This one is cheaper than that one.",
            "ko": "이게 저거보다 싸요.",
            "es": "Este es más barato que aquel.",
            "ja": "これはあれより安いです。"
          }
        },
        {
          "h": "北京比上海冷。",
          "p": "Běijīng bǐ Shànghǎi lěng.",
          "t": {
            "en": "Beijing is colder than Shanghai.",
            "ko": "베이징이 상하이보다 추워요.",
            "es": "Pekín es más frío que Shanghái.",
            "ja": "北京は上海より寒いです。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-b-52",
      "level": "beginner",
      "formula": "[A] + 跟 + [B] + 一样",
      "pinyin": "[A] + gēn + [B] + yíyàng",
      "slot": {
        "en": "A 跟 B 一样: 这个包跟那个包一样。 你的跟我的一样。",
        "ko": "A 跟 B 一样: 这个包跟那个包一样. 你的跟我的一样.",
        "es": "A 跟 B 一样: 这个包跟那个包一样。 你的跟我的一样。",
        "ja": "A 跟 B 一样：这个包跟那个包一样。 你的跟我的一样。"
      },
      "nuance": {
        "en": "一样 = the same. 跟…一样 + adj = as … as: 跟他一样高 = as tall as him.",
        "ko": "一样은 '같다'. 跟…一样+형용사는 '~만큼 …하다': 跟他一样高 = 그만큼 크다.",
        "es": "一样 = igual. 跟…一样 + adjetivo = tan … como: 跟他一样高 = tan alto como él.",
        "ja": "一样は「同じ」。跟…一样＋形容詞で「〜と同じくらい…」：跟他一样高＝彼と同じ背丈。"
      },
      "ex": [
        {
          "h": "这个包跟那个包一样。",
          "p": "Zhège bāo gēn nàge bāo yíyàng.",
          "t": {
            "en": "This bag is the same as that bag.",
            "ko": "이 가방은 저 가방과 같아요.",
            "es": "Esta bolsa es igual que aquella.",
            "ja": "このかばんはあのかばんと同じです。"
          }
        },
        {
          "h": "他跟我一样高。",
          "p": "Tā gēn wǒ yíyàng gāo.",
          "t": {
            "en": "He's as tall as I am.",
            "ko": "그는 저와 키가 같아요.",
            "es": "Es tan alto como yo.",
            "ja": "彼は私と同じくらいの背丈です。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-b-53",
      "level": "beginner",
      "formula": "每 + 量词 + [Noun] + 都…",
      "pinyin": "měi + liàngcí + [Noun] + dōu + [Verb/Adj]",
      "slot": {
        "en": "每天 + 都, 每个人 + 都, 每星期 + 都.",
        "ko": "每天 + 都, 每个人 + 都, 每星期 + 都.",
        "es": "每天 + 都, 每个人 + 都, 每星期 + 都.",
        "ja": "每天＋都、每个人＋都、每星期＋都。"
      },
      "nuance": {
        "en": "Whenever 每 starts the subject, 都 must come before the verb: 我每天都喝咖啡.",
        "ko": "每가 주어를 시작하면 都가 동사 앞에 꼭 와야 해요: 我每天都喝咖啡.",
        "es": "Cuando 每 encabeza el sujeto, 都 va obligatoriamente antes del verbo: 我每天都喝咖啡.",
        "ja": "每が主語の頭に来たら都を動詞の前に必須：我每天都喝咖啡。"
      },
      "ex": [
        {
          "h": "我每天都喝咖啡。",
          "p": "Wǒ měi tiān dōu hē kāfēi.",
          "t": {
            "en": "I drink coffee every day.",
            "ko": "저는 매일 커피를 마셔요.",
            "es": "Bebo café todos los días.",
            "ja": "私は毎日コーヒーを飲みます。"
          }
        },
        {
          "h": "这里的每个人都很友好。",
          "p": "Zhèlǐ de měi ge rén dōu hěn yǒuhǎo.",
          "t": {
            "en": "Everyone here is friendly.",
            "ko": "여기 사람들은 모두 친절해요.",
            "es": "Todos aquí son simpáticos.",
            "ja": "ここの人はみんな親切です。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-b-54",
      "level": "beginner",
      "formula": "有些…，有些…",
      "pinyin": "yǒuxiē + [A] …, yǒuxiē + [B] …",
      "slot": {
        "en": "有些 + 人 / 店 / 菜 + 很…",
        "ko": "有些 + 人 / 店 / 菜 + 很…",
        "es": "有些 + 人 / 店 / 菜 + 很…",
        "ja": "有些＋人／店／菜＋很…"
      },
      "nuance": {
        "en": "有些…有些… contrasts groups: 有些人喜欢辣，有些人不喜欢.",
        "ko": "有些…有些…는 집단을 대조해요: 有些人喜欢辣，有些人不喜欢.",
        "es": "有些…有些… contrasta grupos: 有些人喜欢辣，有些人不喜欢.",
        "ja": "有些…有些…はグループを対比：有些人喜欢辣，有些人不喜欢。"
      },
      "ex": [
        {
          "h": "有些菜很辣，有些不太辣。",
          "p": "Yǒuxiē cài hěn là, yǒuxiē bú tài là.",
          "t": {
            "en": "Some dishes are very spicy, some are not so spicy.",
            "ko": "어떤 요리는 아주 맵고 어떤 건 별로 안 매워요.",
            "es": "Algunos platos pican mucho y otros no tanto.",
            "ja": "辛い料理もあれば、あまり辛くない料理もあります。"
          }
        },
        {
          "h": "有些人喜欢早起，有些人不喜欢。",
          "p": "Yǒuxiē rén xǐhuan zǎoqǐ, yǒuxiē rén bù xǐhuan.",
          "t": {
            "en": "Some people like getting up early, some don't.",
            "ko": "일찍 일어나길 좋아하는 사람도 있고 싫어하는 사람도 있어요.",
            "es": "A algunas personas les gusta madrugar y a otras no.",
            "ja": "早起きが好きな人もいれば、嫌いな人もいます。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-b-55",
      "level": "beginner",
      "formula": "真 + [Adj] + 啊！",
      "pinyin": "zhēn + [Adj] + a!",
      "slot": {
        "en": "真 + 好吃 / 好看 / 便宜 + 啊!",
        "ko": "真 + 好吃 / 好看 / 便宜 + 啊!",
        "es": "真 + 好吃 / 好看 / 便宜 + 啊！",
        "ja": "真＋好吃／好看／便宜＋啊！"
      },
      "nuance": {
        "en": "真…啊 gives real feeling — stronger than 很, warmer than 太…了.",
        "ko": "真…啊는 진심이 담긴 감탄이에요. 很보다 강하고 太…了보다 따뜻해요.",
        "es": "真…啊 expresa emoción real: más fuerte que 很 y más cálido que 太…了.",
        "ja": "真…啊は本当に感じたときの感嘆。很より強く、太…了より温かい響きです。"
      },
      "ex": [
        {
          "h": "真好吃啊！",
          "p": "Zhēn hǎochī a!",
          "t": {
            "en": "This is so delicious!",
            "ko": "정말 맛있네요!",
            "es": "¡Qué rico de verdad!",
            "ja": "本当においしい！"
          }
        },
        {
          "h": "这里的风景真美啊！",
          "p": "Zhèlǐ de fēngjǐng zhēn měi a!",
          "t": {
            "en": "The scenery here is so beautiful!",
            "ko": "여기 풍경 정말 아름답네요!",
            "es": "¡Qué bonito es el paisaje aquí!",
            "ja": "ここの景色は本当に美しい！"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-b-56",
      "level": "beginner",
      "formula": "好 + [Verb]",
      "pinyin": "hǎo + [Verb]",
      "slot": {
        "en": "好 + 吃 / 看 / 听 / 玩.",
        "ko": "好 + 吃 / 看 / 听 / 玩.",
        "es": "好 + 吃 / 看 / 听 / 玩.",
        "ja": "好＋吃／看／听／玩。"
      },
      "nuance": {
        "en": "好 before a verb makes “nice to…”: 好吃 tasty, 好看 good-looking, 好听 nice to listen to.",
        "ko": "동사 앞의 好는 '~기 좋다'는 뜻이에요: 好吃 맛있다, 好看 예쁘다, 好听 듣기 좋다.",
        "es": "好 delante de un verbo significa «agradable de…»: 好吃 rico, 好看 bonito, 好听 agradable de oír.",
        "ja": "動詞の前の好は「〜するのに良い」：好吃はおいしい、好看は美しい、好听は聞き心地が良い。"
      },
      "ex": [
        {
          "h": "这首歌很好听。",
          "p": "Zhè shǒu gē hěn hǎotīng.",
          "t": {
            "en": "This song sounds really nice.",
            "ko": "이 노래 정말 듣기 좋아요.",
            "es": "Esta canción suena muy bien.",
            "ja": "この歌はとてもいい曲です。"
          }
        },
        {
          "h": "这个电影很好看。",
          "p": "Zhège diànyǐng hěn hǎokàn.",
          "t": {
            "en": "This movie is really good.",
            "ko": "이 영화 정말 재미있어요.",
            "es": "Esta película está muy bien.",
            "ja": "この映画はとても面白いです。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-b-57",
      "level": "beginner",
      "formula": "多 + [Adj]？",
      "pinyin": "duō + [Adj]?",
      "slot": {
        "en": "多大 / 多远 / 多久 / 多高.",
        "ko": "多大 / 多远 / 多久 / 多高.",
        "es": "多大 / 多远 / 多久 / 多高.",
        "ja": "多大／多远／多久／多高。"
      },
      "nuance": {
        "en": "多 + adjective asks “how …”: 多大 how old/big, 多远 how far, 多久 how long.",
        "ko": "多+형용사는 '얼마나 …?'예요: 多大 몇 살/얼마나 큼, 多远 얼마나 먼, 多久 얼마나 오래.",
        "es": "多 + adjetivo pregunta «cuánto…»: 多大 cuántos años, 多远 cuánto de lejos, 多久 cuánto tiempo.",
        "ja": "多＋形容詞で「どれくらい…」：多大は何歳・どれだけ大きい、多远はどれだけ遠い、多久はどれくらいの時間。"
      },
      "ex": [
        {
          "h": "从这儿到机场多远？",
          "p": "Cóng zhèr dào jīchǎng duō yuǎn?",
          "t": {
            "en": "How far is the airport from here?",
            "ko": "여기서 공항까지 얼마나 멀어요?",
            "es": "¿A qué distancia está el aeropuerto de aquí?",
            "ja": "ここから空港までどのくらい遠いですか？"
          }
        },
        {
          "h": "你学中文多久了？",
          "p": "Nǐ xué Zhōngwén duōjiǔ le?",
          "t": {
            "en": "How long have you been learning Chinese?",
            "ko": "중국어 배운 지 얼마나 됐어요?",
            "es": "¿Cuánto tiempo llevas estudiando chino?",
            "ja": "中国語を勉強してどのくらいになりますか？"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-b-58",
      "level": "beginner",
      "formula": "[Verb] + [Duration]",
      "pinyin": "[Verb] + [shíjiān]",
      "slot": {
        "en": "动词 + 两个小时 / 三天 / 一年: 我睡了八个小时。",
        "ko": "동사 + 两个小时 / 三天 / 一年: 我睡了八个小时.",
        "es": "Verbo + 两个小时 / 三天 / 一年: 我睡了八个小时。",
        "ja": "動詞＋两个小时／三天／一年：我睡了八个小时。"
      },
      "nuance": {
        "en": "Duration comes after the verb — 我睡八个小时 = I sleep eight hours. 了 goes after the verb: 睡了八个小时.",
        "ko": "기간은 동사 뒤에 와요. 我睡八个小时 = 여덟 시간 잔다. 了는 동사 뒤에: 睡了八个小时.",
        "es": "La duración va después del verbo: 我睡八个小时 = duermo ocho horas. 了 va tras el verbo: 睡了八个小时.",
        "ja": "期間は動詞の後ろ：我睡八个小时＝8時間眠る。了は動詞の後に：睡了八个小时。"
      },
      "ex": [
        {
          "h": "我昨天睡了八个小时。",
          "p": "Wǒ zuótiān shuì le bā ge xiǎoshí.",
          "t": {
            "en": "I slept eight hours yesterday.",
            "ko": "저 어제 여덟 시간 잤어요.",
            "es": "Ayer dormí ocho horas.",
            "ja": "私は昨日8時間眠りました。"
          }
        },
        {
          "h": "我在这儿住三天。",
          "p": "Wǒ zài zhèr zhù sān tiān.",
          "t": {
            "en": "I'm staying here for three days.",
            "ko": "저는 여기서 사흘 묵어요.",
            "es": "Me quedo aquí tres días.",
            "ja": "私はここに3日間泊まります。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-b-59",
      "level": "beginner",
      "formula": "[Month] + 月 + [Day] + 号",
      "pinyin": "[Month] + yuè + [Day] + hào",
      "slot": {
        "en": "10月5号 / 12月28号: 今天几月几号？",
        "ko": "10月5号 / 12月28号: 今天几月几号?",
        "es": "10月5号 / 12月28号: 今天几月几号？",
        "ja": "10月5号／12月28号：今天几月几号？"
      },
      "nuance": {
        "en": "Dates go big to small: month → day → weekday. 号 means “the …th”: 5号 = the 5th.",
        "ko": "날짜는 월 → 일 → 요일 순서예요. 号는 '…일': 5号 = 5일.",
        "es": "Las fechas van de mayor a menor: mes → día → día de la semana. 号 = «el …»: 5号 = el 5.",
        "ja": "日付は月→日→曜日の順。号は「…日」：5号＝5日。"
      },
      "ex": [
        {
          "h": "今天十二月二十八号。",
          "p": "Jīntiān shí'èr yuè èrshíbā hào.",
          "t": {
            "en": "Today is December 28.",
            "ko": "오늘은 12월 28일이에요.",
            "es": "Hoy es 28 de diciembre.",
            "ja": "今日は12月28日です。"
          }
        },
        {
          "h": "我的生日是十月四号。",
          "p": "Wǒ de shēngrì shì shí yuè sì hào.",
          "t": {
            "en": "My birthday is October 4.",
            "ko": "제 생일은 10월 4일이에요.",
            "es": "Mi cumpleaños es el 4 de octubre.",
            "ja": "私の誕生日は10月4日です。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-b-60",
      "level": "beginner",
      "formula": "又…又…",
      "pinyin": "yòu + [Adj/Verb] + yòu + [Adj/Verb]",
      "slot": {
        "en": "又 + 便宜 + 又 + 好吃 / 又冷又下雨.",
        "ko": "又 + 便宜 + 又 + 好吃 / 又冷又下雨.",
        "es": "又 + 便宜 + 又 + 好吃 / 又冷又下雨。",
        "ja": "又＋便宜＋又＋好吃／又冷又下雨。"
      },
      "nuance": {
        "en": "又…又… lists two qualities at once: 又便宜又好吃 = cheap and tasty.",
        "ko": "又…又…는 두 가지 성질을 한꺼번에: 又便宜又好吃 = 싸고 맛있다.",
        "es": "又…又… enumera dos cualidades a la vez: 又便宜又好吃 = barato y rico.",
        "ja": "又…又…は二つの性質を同時に：又便宜又好吃＝安くておいしい。"
      },
      "ex": [
        {
          "h": "这家店又便宜又好吃。",
          "p": "Zhè jiā diàn yòu piányi yòu hǎochī.",
          "t": {
            "en": "This restaurant is both cheap and delicious.",
            "ko": "이 집은 싸고 맛있어요.",
            "es": "Este restaurante es barato y rico.",
            "ja": "この店は安くておいしいです。"
          }
        },
        {
          "h": "外面又冷又下雨。",
          "p": "Wàimian yòu lěng yòu xiàyǔ.",
          "t": {
            "en": "It's cold and raining outside.",
            "ko": "밖은 춥고 비가 와요.",
            "es": "Fuera hace frío y llueve.",
            "ja": "外は寒いし雨が降っています。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-t-41",
      "level": "travel",
      "formula": "请问 + [Question]",
      "pinyin": "qǐngwèn + [Question]",
      "slot": {
        "en": "请问洗手间在哪儿？ 请问几点关门？",
        "ko": "请问洗手间在哪儿? 请问几点关门?",
        "es": "请问洗手间在哪儿？ 请问几点关门？",
        "ja": "请问洗手间在哪儿？ 请问几点关门？"
      },
      "nuance": {
        "en": "请问 is the polite “excuse me, may I ask” before any question — much warmer than starting cold.",
        "ko": "请问는 질문 앞에 붙이는 공손한 '실례합니다, 여쭤볼게요'예요. 그냥 묻는 것보다 훨씬 부드러워요.",
        "es": "请问 es el «disculpe, ¿puedo preguntar?» cortés antes de cualquier pregunta: mucho más agradable que empezar en seco.",
        "ja": "请问は質問の前に付ける丁寧な「すみません、お尋ねします」。いきなり聞くよりずっと柔らかいです。"
      },
      "ex": [
        {
          "h": "请问洗手间在哪儿？",
          "p": "Qǐngwèn xǐshǒujiān zài nǎr?",
          "t": {
            "en": "Excuse me, where's the restroom?",
            "ko": "실례합니다, 화장실이 어디예요?",
            "es": "Disculpe, ¿dónde está el baño?",
            "ja": "すみません、お手洗いはどこですか？"
          }
        },
        {
          "h": "请问几点关门？",
          "p": "Qǐngwèn jǐ diǎn guānmén?",
          "t": {
            "en": "Excuse me, what time do you close?",
            "ko": "실례합니다, 몇 시에 문 닫아요?",
            "es": "Disculpe, ¿a qué hora cierran?",
            "ja": "すみません、何時に閉まりますか？"
          }
        }
      ],
      "tier": "sample"
    },
    {
      "id": "pt-t-42",
      "level": "travel",
      "formula": "麻烦你 + [Verb]",
      "pinyin": "máfan nǐ + [Verb]",
      "slot": {
        "en": "麻烦你帮我一下 / 麻烦你再说一遍.",
        "ko": "麻烦你帮我一下 / 麻烦你再说一遍.",
        "es": "麻烦你帮我一下 / 麻烦你再说一遍。",
        "ja": "麻烦你帮我一下／麻烦你再说一遍。"
      },
      "nuance": {
        "en": "麻烦你 literally “trouble you” — a very natural polite opener for asking a favor.",
        "ko": "麻烦你는 직역하면 '번거롭게 하다'지만, 부탁할 때 아주 자연스러운 공손한 말버릇이에요.",
        "es": "麻烦你 significa literalmente «molestarte»: es una forma muy natural y cortés de pedir un favor.",
        "ja": "麻烦你は直訳で「手を煩わせる」ですが、お願いするときのとても自然な丁寧な前置きです。"
      },
      "ex": [
        {
          "h": "麻烦你帮我拍张照。",
          "p": "Máfan nǐ bāng wǒ pāi zhāng zhào.",
          "t": {
            "en": "Could you take a photo for me?",
            "ko": "사진 한 장 찍어 주실 수 있어요?",
            "es": "¿Podría hacerme una foto?",
            "ja": "写真を一枚撮っていただけますか？"
          }
        },
        {
          "h": "麻烦你再说一遍。",
          "p": "Máfan nǐ zài shuō yí biàn.",
          "t": {
            "en": "Could you say that again?",
            "ko": "다시 한 번 말씀해 주시겠어요?",
            "es": "¿Podría repetirlo?",
            "ja": "もう一度言っていただけますか？"
          }
        }
      ],
      "tier": "sample"
    },
    {
      "id": "pt-t-43",
      "level": "travel",
      "formula": "离这儿 + [Place] + 远吗？",
      "pinyin": "lí zhèr + [Place] + yuǎn ma?",
      "slot": {
        "en": "离这儿 + 地铁站 / 机场 / 酒店 + 远吗?",
        "ko": "离这儿 + 地铁站 / 机场 / 酒店 + 远吗?",
        "es": "离这儿 + 地铁站 / 机场 / 酒店 + 远吗？",
        "ja": "离这儿＋地铁站／机场／酒店＋远吗？"
      },
      "nuance": {
        "en": "离 means “from” for distance. Answer: 很近 (very close) or 有点远 (a bit far).",
        "ko": "离는 거리를 나타내는 '~에서'예요. 대답은 很近(아주 가깝다) 또는 有点远(좀 멀다).",
        "es": "离 indica «desde» para distancias. Respuesta: 很近 (muy cerca) o 有点远 (algo lejos).",
        "ja": "离は距離の「〜から」。答えは很近（とても近い）か有点远（少し遠い）。"
      },
      "ex": [
        {
          "h": "离这儿地铁站远吗？",
          "p": "Lí zhèr dìtiězhàn yuǎn ma?",
          "t": {
            "en": "Is the metro station far from here?",
            "ko": "여기서 지하철역 멀어요?",
            "es": "¿Está lejos de aquí la estación de metro?",
            "ja": "ここから地下鉄の駅は遠いですか？"
          }
        },
        {
          "h": "离这儿机场远吗？",
          "p": "Lí zhèr jīchǎng yuǎn ma?",
          "t": {
            "en": "Is the airport far from here?",
            "ko": "여기서 공항 멀어요?",
            "es": "¿Está lejos de aquí el aeropuerto?",
            "ja": "ここから空港は遠いですか？"
          }
        }
      ],
      "tier": "sample"
    },
    {
      "id": "pt-t-44",
      "level": "travel",
      "formula": "到 + [Place] + 还有几站？",
      "pinyin": "dào + [Place] + hái yǒu jǐ zhàn?",
      "slot": {
        "en": "到 + 人民广场 / 火车站 + 还有几站?",
        "ko": "到 + 人民广场 / 火车站 + 还有几站?",
        "es": "到 + 人民广场 / 火车站 + 还有几站？",
        "ja": "到＋人民广场／火车站＋还有几站？"
      },
      "nuance": {
        "en": "还有… = there are still…; 站 is a stop or station: 还有三站 = three stops to go.",
        "ko": "还有… = 아직 … 남았다. 站은 정류장·역: 还有三站 = 세 정거장 남음.",
        "es": "还有… = todavía quedan…; 站 es una parada o estación: 还有三站 = quedan tres paradas.",
        "ja": "还有…は「あと…残っている」。站は停留所・駅：还有三站＝あと3駅。"
      },
      "ex": [
        {
          "h": "到火车站还有几站？",
          "p": "Dào huǒchēzhàn hái yǒu jǐ zhàn?",
          "t": {
            "en": "How many stops to the railway station?",
            "ko": "기차역까지 몇 정거장 남았어요?",
            "es": "¿Cuántas paradas faltan para la estación de tren?",
            "ja": "鉄道の駅まであと何駅ですか？"
          }
        },
        {
          "h": "到人民广场还有几站？",
          "p": "Dào Rénmín Guǎngchǎng hái yǒu jǐ zhàn?",
          "t": {
            "en": "How many stops to People's Square?",
            "ko": "런민광장까지 몇 정거장 남았어요?",
            "es": "¿Cuántas paradas faltan para la Plaza del Pueblo?",
            "ja": "人民広場まであと何駅ですか？"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-t-45",
      "level": "travel",
      "formula": "坐 + [Transport] + 要多久？",
      "pinyin": "zuò + [Transport] + yào duōjiǔ?",
      "slot": {
        "en": "坐 + 地铁 / 公交车 / 高铁 + 要多久?",
        "ko": "坐 + 地铁 / 公交车 / 高铁 + 要多久?",
        "es": "坐 + 地铁 / 公交车 / 高铁 + 要多久？",
        "ja": "坐＋地铁／公交车／高铁＋要多久？"
      },
      "nuance": {
        "en": "坐 = take (transport); 要多久 = how long it takes: 坐地铁要二十分钟.",
        "ko": "坐는 교통수단을 타는 것, 要多久는 얼마나 걸리는지예요: 坐地铁要二十分钟.",
        "es": "坐 = tomar (un transporte); 要多久 = cuánto tarda: 坐地铁要二十分钟.",
        "ja": "坐は交通機関に乗ること、要多久はどれくらいかかるか：坐地铁要二十分钟。"
      },
      "ex": [
        {
          "h": "坐地铁要多久？",
          "p": "Zuò dìtiě yào duōjiǔ?",
          "t": {
            "en": "How long does the metro take?",
            "ko": "지하철 타면 얼마나 걸려요?",
            "es": "¿Cuánto se tarda en metro?",
            "ja": "地下鉄でどのくらいかかりますか？"
          }
        },
        {
          "h": "坐高铁到北京要多久？",
          "p": "Zuò gāotiě dào Běijīng yào duōjiǔ?",
          "t": {
            "en": "How long does the high-speed train to Beijing take?",
            "ko": "고속열차로 베이징까지 얼마나 걸려요?",
            "es": "¿Cuánto tarda el tren de alta velocidad a Pekín?",
            "ja": "高速鉄道で北京までどのくらいかかりますか？"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-t-46",
      "level": "travel",
      "formula": "请送我到 + [Place]",
      "pinyin": "qǐng sòng wǒ dào + [Place]",
      "slot": {
        "en": "请送我到 + 这个地址 / 酒店 / 机场.",
        "ko": "请送我到 + 这个地址 / 酒店 / 机场.",
        "es": "请送我到 + 这个地址 / 酒店 / 机场。",
        "ja": "请送我到＋这个地址／酒店／机场。"
      },
      "nuance": {
        "en": "送 here means “take or deliver (someone)”; it sounds very natural to a taxi driver.",
        "ko": "送는 여기서 '모셔다 드리다'예요. 택시 기사에게 아주 자연스러워요.",
        "es": "送 aquí significa «llevar (a alguien)»: suena muy natural a un taxista.",
        "ja": "送はここでは「（人を）送る」。タクシーの運転手にとても自然な言い方です。"
      },
      "ex": [
        {
          "h": "请送我到这个地址。",
          "p": "Qǐng sòng wǒ dào zhège dìzhǐ.",
          "t": {
            "en": "Please take me to this address.",
            "ko": "이 주소로 가 주세요.",
            "es": "Lléveme a esta dirección, por favor.",
            "ja": "この住所までお願いします。"
          }
        },
        {
          "h": "请送我到机场。",
          "p": "Qǐng sòng wǒ dào jīchǎng.",
          "t": {
            "en": "Please take me to the airport.",
            "ko": "공항으로 가 주세요.",
            "es": "Lléveme al aeropuerto, por favor.",
            "ja": "空港までお願いします。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-t-47",
      "level": "travel",
      "formula": "请帮我 + [Verb]",
      "pinyin": "qǐng bāng wǒ + [Verb]",
      "slot": {
        "en": "请帮我 + 叫车 / 换一下毛巾 / 拍张照.",
        "ko": "请帮我 + 叫车 / 换一下毛巾 / 拍张照.",
        "es": "请帮我 + 叫车 / 换一下毛巾 / 拍张照。",
        "ja": "请帮我＋叫车／换一下毛巾／拍张照。"
      },
      "nuance": {
        "en": "请帮我… is the all-purpose polite request; adding 一下 makes it softer.",
        "ko": "请帮我…는 만능 공손 부탁이에요. 一下를 붙이면 더 부드러워요.",
        "es": "请帮我… es la petición cortés comodín; añadir 一下 la suaviza.",
        "ja": "请帮我…は万能の丁寧なお願い。一下を添えるとさらに柔らかくなります。"
      },
      "ex": [
        {
          "h": "请帮我叫一辆车。",
          "p": "Qǐng bāng wǒ jiào yí liàng chē.",
          "t": {
            "en": "Please call me a car.",
            "ko": "차 한 대 불러 주세요.",
            "es": "Llámeme un coche, por favor.",
            "ja": "車を一台呼んでください。"
          }
        },
        {
          "h": "请帮我换一下毛巾。",
          "p": "Qǐng bāng wǒ huàn yíxià máojīn.",
          "t": {
            "en": "Please change my towel.",
            "ko": "수건 좀 바꿔 주세요.",
            "es": "Cámbieme la toalla, por favor.",
            "ja": "タオルを交換してください。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-t-48",
      "level": "travel",
      "formula": "能不能 + [Verb]？",
      "pinyin": "néng bu néng + [Verb]?",
      "slot": {
        "en": "能不能 + 便宜一点 / 换一个 / 等一下?",
        "ko": "能不能 + 便宜一点 / 换一个 / 等一下?",
        "es": "能不能 + 便宜一点 / 换一个 / 等一下？",
        "ja": "能不能＋便宜一点／换一个／等一下？"
      },
      "nuance": {
        "en": "能不能…? is the spoken, friendly “can you…?” — same as 能…吗？ with a softer feel.",
        "ko": "能不能…?은 입말의 친근한 '~해 줄 수 있어요?'예요. 能…吗?보다 부드러워요.",
        "es": "能不能…? es el «¿puedes…?» hablado y amistoso: igual que 能…吗？ pero más suave.",
        "ja": "能不能…?は話し言葉の親しみある「〜してもらえる？」。能…吗？と同じ意味でより柔らかいです。"
      },
      "ex": [
        {
          "h": "能不能便宜一点？",
          "p": "Néng bu néng piányi yìdiǎn?",
          "t": {
            "en": "Could you make it a bit cheaper?",
            "ko": "조금 깎아 주실 수 있어요?",
            "es": "¿Podría hacerlo un poco más barato?",
            "ja": "少し安くしていただけますか？"
          }
        },
        {
          "h": "能不能换一个房间？",
          "p": "Néng bu néng huàn yí ge fángjiān?",
          "t": {
            "en": "Could we change rooms?",
            "ko": "방을 바꿀 수 있을까요?",
            "es": "¿Podríamos cambiar de habitación?",
            "ja": "部屋を替えていただけますか？"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-t-49",
      "level": "travel",
      "formula": "这里可以 + [Verb] 吗？",
      "pinyin": "zhèlǐ kěyǐ + [Verb] ma?",
      "slot": {
        "en": "这里可以 + 拍照 / 抽烟 / 付现金 + 吗?",
        "ko": "这里可以 + 拍照 / 抽烟 / 付现金 + 吗?",
        "es": "这里可以 + 拍照 / 抽烟 / 付现金 + 吗？",
        "ja": "这里可以＋拍照／抽烟／付现金＋吗？"
      },
      "nuance": {
        "en": "这里可以…吗？ asks about the rules of this place — whether something is allowed here.",
        "ko": "这里可以…吗?는 이 장소의 규칙을 묻는 말이에요. 여기서 ~해도 되는지.",
        "es": "这里可以…吗？ pregunta por las normas del lugar: si algo está permitido aquí.",
        "ja": "这里可以…吗？はこの場所のルールを聞く言い方。ここで…してよいかどうか。"
      },
      "ex": [
        {
          "h": "这里可以拍照吗？",
          "p": "Zhèlǐ kěyǐ pāizhào ma?",
          "t": {
            "en": "Can I take photos here?",
            "ko": "여기서 사진 찍어도 돼요?",
            "es": "¿Puedo sacar fotos aquí?",
            "ja": "ここで写真を撮ってもいいですか？"
          }
        },
        {
          "h": "这里可以用现金吗？",
          "p": "Zhèlǐ kěyǐ yòng xiànjīn ma?",
          "t": {
            "en": "Can I pay cash here?",
            "ko": "여기서 현금 써도 돼요?",
            "es": "¿Puedo pagar en efectivo aquí?",
            "ja": "ここで現金は使えますか？"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-t-50",
      "level": "travel",
      "formula": "要 + [Verb] 吗？",
      "pinyin": "yào + [Verb] ma?",
      "slot": {
        "en": "要 + 买票 / 换车 / 预约 + 吗?",
        "ko": "要 + 买票 / 换车 / 预约 + 吗?",
        "es": "要 + 买票 / 换车 / 预约 + 吗？",
        "ja": "要＋买票／换车／预约＋吗？"
      },
      "nuance": {
        "en": "要…吗？ asks whether an action is required: 要买票吗？ = do I need to buy a ticket?",
        "ko": "要…吗?는 행동이 필요한지 물어요: 要买票吗? = 표 사야 해요?",
        "es": "要…吗？ pregunta si hace falta una acción: 要买票吗？ = ¿hace falta comprar billete?",
        "ja": "要…吗？は行動が必要かを聞きます：要买票吗？＝切符を買う必要がありますか？"
      },
      "ex": [
        {
          "h": "要买票吗？",
          "p": "Yào mǎi piào ma?",
          "t": {
            "en": "Do I need to buy a ticket?",
            "ko": "표를 사야 해요?",
            "es": "¿Hace falta comprar billete?",
            "ja": "切符を買う必要がありますか？"
          }
        },
        {
          "h": "要换车吗？",
          "p": "Yào huàn chē ma?",
          "t": {
            "en": "Do I need to transfer?",
            "ko": "갈아타야 해요?",
            "es": "¿Hay que hacer transbordo?",
            "ja": "乗り換えが必要ですか？"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-t-51",
      "level": "travel",
      "formula": "需要 + [Noun] + 吗？",
      "pinyin": "xūyào + [Noun] + ma?",
      "slot": {
        "en": "需要 + 护照 / 身份证 / 预约 + 吗?",
        "ko": "需要 + 护照 / 身份证 / 预约 + 吗?",
        "es": "需要 + 护照 / 身份证 / 预约 + 吗？",
        "ja": "需要＋护照／身份证／预约＋吗？"
      },
      "nuance": {
        "en": "需要 = need; 需要…吗？ asks whether you need to bring or show something.",
        "ko": "需要는 필요하다. 需要…吗?는 무언가 가져와야 하거나 보여 줘야 하는지 물어요.",
        "es": "需要 = necesitar; 需要…吗？ pregunta si hay que traer o mostrar algo.",
        "ja": "需要は必要。需要…吗？は何かを持っていく・見せる必要があるかを聞きます。"
      },
      "ex": [
        {
          "h": "需要护照吗？",
          "p": "Xūyào hùzhào ma?",
          "t": {
            "en": "Do I need my passport?",
            "ko": "여권 필요해요?",
            "es": "¿Necesito el pasaporte?",
            "ja": "パスポートは必要ですか？"
          }
        },
        {
          "h": "需要预约吗？",
          "p": "Xūyào yùyuē ma?",
          "t": {
            "en": "Do I need to book?",
            "ko": "예약해야 해요?",
            "es": "¿Hay que reservar?",
            "ja": "予約は必要ですか？"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-t-52",
      "level": "travel",
      "formula": "还有 + [Noun] + 吗？",
      "pinyin": "hái yǒu + [Noun] + ma?",
      "slot": {
        "en": "还有 + 房间 / 票 / 座位 + 吗?",
        "ko": "还有 + 房间 / 票 / 座位 + 吗?",
        "es": "还有 + 房间 / 票 / 座位 + 吗？",
        "ja": "还有＋房间／票／座位＋吗？"
      },
      "nuance": {
        "en": "还有…吗？ asks if something is still available — very common at counters and hotels.",
        "ko": "还有…吗?는 아직 있는지 묻는 말이에요. 카운터와 호텔에서 아주 흔해요.",
        "es": "还有…吗？ pregunta si algo sigue disponible: muy común en mostradores y hoteles.",
        "ja": "还有…吗？はまだあるかを聞きます。カウンターやホテルでよく使います。"
      },
      "ex": [
        {
          "h": "还有房间吗？",
          "p": "Hái yǒu fángjiān ma?",
          "t": {
            "en": "Do you still have rooms?",
            "ko": "방 아직 있어요?",
            "es": "¿Todavía tienen habitaciones?",
            "ja": "まだ部屋はありますか？"
          }
        },
        {
          "h": "还有票吗？",
          "p": "Hái yǒu piào ma?",
          "t": {
            "en": "Are there still tickets?",
            "ko": "표 아직 있어요?",
            "es": "¿Quedan billetes?",
            "ja": "まだ切符はありますか？"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-t-53",
      "level": "travel",
      "formula": "[Shop] + 营业到几点？",
      "pinyin": "yíngyè dào jǐ diǎn?",
      "slot": {
        "en": "这店营业到几点？ 超市营业到几点？",
        "ko": "这店营业到几点? 超市营业到几点?",
        "es": "这店营业到几点？ 超市营业到几点？",
        "ja": "这店营业到几点？ 超市营业到几点？"
      },
      "nuance": {
        "en": "营业 = do business. 营业到几点？ asks the closing time; 几点开门？ asks the opening time.",
        "ko": "营业는 영업하다. 营业到几点?는 닫는 시간을, 几点开门?는 여는 시간을 물어요.",
        "es": "营业 = atender. 营业到几点？ pregunta la hora de cierre; 几点开门？ la de apertura.",
        "ja": "营业は営業する。营业到几点？は閉店時間、几点开门？は開店時間を聞きます。"
      },
      "ex": [
        {
          "h": "这家店营业到几点？",
          "p": "Zhè jiā diàn yíngyè dào jǐ diǎn?",
          "t": {
            "en": "What time does this shop close?",
            "ko": "이 가게 몇 시까지 해요?",
            "es": "¿A qué hora cierra esta tienda?",
            "ja": "この店は何時まで営業していますか？"
          }
        },
        {
          "h": "超市营业到几点？",
          "p": "Chāoshì yíngyè dào jǐ diǎn?",
          "t": {
            "en": "What time does the supermarket close?",
            "ko": "슈퍼 몇 시까지 해요?",
            "es": "¿A qué hora cierra el supermercado?",
            "ja": "スーパーは何時まで営業していますか？"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-t-54",
      "level": "travel",
      "formula": "先 + [Verb 1]，再 + [Verb 2]",
      "pinyin": "xiān + [Verb 1], zài + [Verb 2]",
      "slot": {
        "en": "先 + 取票 + 再 + 安检 / 先 + 吃饭 + 再 + 逛街.",
        "ko": "先 + 取票 + 再 + 安检 / 先 + 吃饭 + 再 + 逛街.",
        "es": "先 + 取票 + 再 + 安检 / 先 + 吃饭 + 再 + 逛街。",
        "ja": "先＋取票＋再＋安检／先＋吃饭＋再＋逛街。"
      },
      "nuance": {
        "en": "再 (not 又) means “then” in a sequence: 先取票，再安检.",
        "ko": "순서의 '그다음'은 又가 아니라 再예요: 先取票, 再安检.",
        "es": "再 (no 又) significa «luego» en una secuencia: 先取票，再安检.",
        "ja": "順番の「それから」は又ではなく再：先取票，再安检。"
      },
      "ex": [
        {
          "h": "先取票，再安检。",
          "p": "Xiān qǔpiào, zài ānjiǎn.",
          "t": {
            "en": "First collect the ticket, then go through security.",
            "ko": "먼저 표를 뽑고, 그다음 보안 검색을 해요.",
            "es": "Primero saque el billete y luego pase el control.",
            "ja": "まず切符を取り、それから手荷物検査を受けます。"
          }
        },
        {
          "h": "先吃饭，再逛街吧。",
          "p": "Xiān chīfàn, zài guàngjiē ba.",
          "t": {
            "en": "Let's eat first, then go shopping.",
            "ko": "먼저 밥 먹고 그다음 쇼핑해요.",
            "es": "Primero comemos y luego vamos de compras.",
            "ja": "まずご飯を食べて、それから買い物しましょう。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-t-55",
      "level": "travel",
      "formula": "在哪里 + [Verb]？",
      "pinyin": "zài nǎlǐ + [Verb]?",
      "slot": {
        "en": "在哪里 + 取票 / 买票 / 上车 / 还车?",
        "ko": "在哪里 + 取票 / 买票 / 上车 / 还车?",
        "es": "在哪里 + 取票 / 买票 / 上车 / 还车？",
        "ja": "在哪里＋取票／买票／上车／还车？"
      },
      "nuance": {
        "en": "在哪里 focuses on where an action happens: 在哪里买票？ = where do I buy tickets?",
        "ko": "在哪里는 행동이 일어나는 장소를 물어요: 在哪里买票? = 어디서 표를 사요?",
        "es": "在哪里 pregunta dónde ocurre la acción: 在哪里买票？ = ¿dónde compro los billetes?",
        "ja": "在哪里は行動する場所を聞きます：在哪里买票？＝どこで切符を買いますか？"
      },
      "ex": [
        {
          "h": "在哪里取票？",
          "p": "Zài nǎlǐ qǔpiào?",
          "t": {
            "en": "Where do I collect the ticket?",
            "ko": "어디서 표를 뽑아요?",
            "es": "¿Dónde saco el billete?",
            "ja": "どこで切符を受け取りますか？"
          }
        },
        {
          "h": "在哪里买地铁票？",
          "p": "Zài nǎlǐ mǎi dìtiě piào?",
          "t": {
            "en": "Where do I buy metro tickets?",
            "ko": "어디서 지하철 표를 사요?",
            "es": "¿Dónde compro los billetes de metro?",
            "ja": "どこで地下鉄の切符を買えますか？"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-t-56",
      "level": "travel",
      "formula": "[Noun] + 怎么用？",
      "pinyin": "[Noun] + zěnme yòng?",
      "slot": {
        "en": "名词 + 怎么用：这个怎么用？ 洗衣机怎么用？",
        "ko": "명사 + 怎么用: 这个怎么用? 洗衣机怎么用?",
        "es": "Sustantivo + 怎么用: 这个怎么用？ 洗衣机怎么用？",
        "ja": "名詞＋怎么用：这个怎么用？ 洗衣机怎么用？"
      },
      "nuance": {
        "en": "怎么用 = how to use. 这个怎么用？ with pointing is the simplest help line.",
        "ko": "怎么用는 '어떻게 쓰다'. 가리키며 这个怎么用?만 해도 가장 간단한 도움 요청이에요.",
        "es": "怎么用 = cómo se usa. 这个怎么用？ señalando es la petición de ayuda más sencilla.",
        "ja": "怎么用は「どう使う」。指さしながら这个怎么用？が一番簡単な助けの求め方です。"
      },
      "ex": [
        {
          "h": "这张卡怎么用？",
          "p": "Zhè zhāng kǎ zěnme yòng?",
          "t": {
            "en": "How do I use this card?",
            "ko": "이 카드 어떻게 써요?",
            "es": "¿Cómo se usa esta tarjeta?",
            "ja": "このカードはどう使いますか？"
          }
        },
        {
          "h": "这个洗衣机怎么用？",
          "p": "Zhège xǐyījī zěnme yòng?",
          "t": {
            "en": "How do I use this washing machine?",
            "ko": "이 세탁기 어떻게 써요?",
            "es": "¿Cómo se usa esta lavadora?",
            "ja": "この洗濯機はどう使いますか？"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-t-57",
      "level": "travel",
      "formula": "可以开 + [Noun] + 吗？",
      "pinyin": "kěyǐ kāi + [Noun] + ma?",
      "slot": {
        "en": "可以开 + 发票 / 收据 + 吗?",
        "ko": "可以开 + 发票 / 收据 + 吗?",
        "es": "可以开 + 发票 / 收据 + 吗？",
        "ja": "可以开＋发票／收据＋吗？"
      },
      "nuance": {
        "en": "开… is “issue” for documents: 开发票 = make out a receipt, 开证明 = issue a certificate.",
        "ko": "开…는 서류를 '발급하다'예요: 开发票 = 영수증 발급, 开证明 = 증명서 발급.",
        "es": "开… es «emitir» documentos: 开发票 = hacer una factura, 开证明 = emitir un certificado.",
        "ja": "开…は書類を「発行する」：开发票は領収書発行、开证明は証明書発行。"
      },
      "ex": [
        {
          "h": "可以开发票吗？",
          "p": "Kěyǐ kāi fāpiào ma?",
          "t": {
            "en": "Could I get a receipt?",
            "ko": "영수증 발급돼요?",
            "es": "¿Podría darme la factura?",
            "ja": "領収書を発行できますか？"
          }
        },
        {
          "h": "可以开一张收据吗？",
          "p": "Kěyǐ kāi yì zhāng shōujù ma?",
          "t": {
            "en": "Could you write me a receipt?",
            "ko": "영수증 한 장 써 주실 수 있어요?",
            "es": "¿Podría hacerme un recibo?",
            "ja": "領収書を一枚書いていただけますか？"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-t-58",
      "level": "travel",
      "formula": "我是来 + [Verb] 的",
      "pinyin": "wǒ shì lái + [Verb] + de",
      "slot": {
        "en": "我是来 + 旅游 / 出差 / 看朋友 + 的.",
        "ko": "我是来 + 旅游 / 出差 / 看朋友 + 的.",
        "es": "我是来 + 旅游 / 出差 / 看朋友 + 的。",
        "ja": "我是来＋旅游／出差／看朋友＋的。"
      },
      "nuance": {
        "en": "是来…的 states your purpose for being here — natural when you enter an office or meet someone.",
        "ko": "是来…的는 여기 온 목적을 나타내요. 사무실에 들어가거나 누군가를 만날 때 자연스러워요.",
        "es": "是来…的 declara el propósito de tu visita: natural al entrar en una oficina o al conocer a alguien.",
        "ja": "是来…的はここに来た目的を表します。オフィスに入るときや人に会うとき自然な言い方です。"
      },
      "ex": [
        {
          "h": "我是来旅游的。",
          "p": "Wǒ shì lái lǚyóu de.",
          "t": {
            "en": "I'm here as a tourist.",
            "ko": "저는 여행하러 왔어요.",
            "es": "Estoy aquí de turismo.",
            "ja": "観光で来ました。"
          }
        },
        {
          "h": "我是来出差的。",
          "p": "Wǒ shì lái chūchāi de.",
          "t": {
            "en": "I'm here on business.",
            "ko": "저는 출장 왔어요.",
            "es": "Estoy aquí por trabajo.",
            "ja": "出張で来ました。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-t-59",
      "level": "travel",
      "formula": "[Noun] + 忘了带",
      "pinyin": "[Noun] + wàng le dài",
      "slot": {
        "en": "名词 + 忘了带：护照忘了带。 钱包忘了带。",
        "ko": "명사 + 忘了带: 护照忘了带. 钱包忘了带.",
        "es": "Sustantivo + 忘了带: 护照忘了带。 钱包忘了带。",
        "ja": "名詞＋忘了带：护照忘了带。 钱包忘了带。"
      },
      "nuance": {
        "en": "忘了带 = forgot to bring. 忘了 alone = forgot. Say 我忘了带护照.",
        "ko": "忘了带 = 가지고 오는 걸 잊었다. 忘了만 쓰면 '잊었다'. 我忘了带护照라고 해요.",
        "es": "忘了带 = olvidó traer. 忘了 solo = olvidó. Di 我忘了带护照.",
        "ja": "忘了带は「持ってくるのを忘れた」。忘了だけなら「忘れた」。我忘了带护照と言います。"
      },
      "ex": [
        {
          "h": "我忘了带护照。",
          "p": "Wǒ wàng le dài hùzhào.",
          "t": {
            "en": "I forgot to bring my passport.",
            "ko": "여권 가져오는 걸 잊었어요.",
            "es": "Me olvidé el pasaporte.",
            "ja": "パスポートを持ってくるのを忘れました。"
          }
        },
        {
          "h": "他忘了带钱包。",
          "p": "Tā wàng le dài qiánbāo.",
          "t": {
            "en": "He forgot to bring his wallet.",
            "ko": "그는 지갑을 가져오는 걸 잊었어요.",
            "es": "Se olvidó la cartera.",
            "ja": "彼は財布を持ってくるのを忘れました。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-t-60",
      "level": "travel",
      "formula": "[Noun] + 丢了",
      "pinyin": "[Noun] + diū le",
      "slot": {
        "en": "名词 + 丢了：票丢了。 伞丢了。",
        "ko": "명사 + 丢了: 票丢了. 伞丢了.",
        "es": "Sustantivo + 丢了: 票丢了。 伞丢了。",
        "ja": "名詞＋丢了：票丢了。 伞丢了。"
      },
      "nuance": {
        "en": "丢了 = got lost. 我的…丢了 is the pattern for reporting a lost item.",
        "ko": "丢了 = 잃어버렸다. 我的…丢了는 분실 신고 패턴이에요.",
        "es": "丢了 = se perdió. 我的…丢了 es el patrón para avisar de una pérdida.",
        "ja": "丢了は「なくした」。我的…丢了は紛失を伝える型です。"
      },
      "ex": [
        {
          "h": "我的票丢了。",
          "p": "Wǒ de piào diū le.",
          "t": {
            "en": "I lost my ticket.",
            "ko": "표를 잃어버렸어요.",
            "es": "He perdido mi billete.",
            "ja": "切符をなくしました。"
          }
        },
        {
          "h": "我的伞丢了。",
          "p": "Wǒ de sǎn diū le.",
          "t": {
            "en": "I lost my umbrella.",
            "ko": "우산을 잃어버렸어요.",
            "es": "He perdido mi paraguas.",
            "ja": "傘をなくしました。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-d-41",
      "level": "daily",
      "formula": "不好意思，[Sentence]",
      "pinyin": "bù hǎoyìsi, [Sentence]",
      "slot": {
        "en": "不好意思 + 请问… / 我迟到了 / 让一下.",
        "ko": "不好意思 + 请问… / 我迟到了 / 让一下.",
        "es": "不好意思 + 请问… / 我迟到了 / 让一下。",
        "ja": "不好意思＋请问…／我迟到了／让一下。"
      },
      "nuance": {
        "en": "不好意思 is the everyday “sorry / excuse me” — lighter than 对不起.",
        "ko": "不好意思는 일상적인 '실례합니다·죄송해요'예요. 对不起보다 가벼워요.",
        "es": "不好意思 es el «perdón / disculpe» cotidiano: más ligero que 对不起.",
        "ja": "不好意思は日常の「すみません・ごめんなさい」。对不起より軽い言い方です。"
      },
      "ex": [
        {
          "h": "不好意思，请问一下。",
          "p": "Bù hǎoyìsi, qǐngwèn yíxià.",
          "t": {
            "en": "Excuse me, may I ask something?",
            "ko": "실례합니다, 뭐 좀 여쭤볼게요.",
            "es": "Disculpe, ¿puedo preguntar algo?",
            "ja": "すみません、ちょっとお尋ねします。"
          }
        },
        {
          "h": "不好意思，我来晚了。",
          "p": "Bù hǎoyìsi, wǒ lái wǎn le.",
          "t": {
            "en": "Sorry I'm late.",
            "ko": "늦어서 죄송해요.",
            "es": "Perdón por llegar tarde.",
            "ja": "遅れてすみません。"
          }
        }
      ],
      "tier": "sample"
    },
    {
      "id": "pt-d-42",
      "level": "daily",
      "formula": "方便 + [Verb] + 吗？",
      "pinyin": "fāngbiàn + [Verb] + ma?",
      "slot": {
        "en": "方便 + 打电话 / 见面 / 发给我 + 吗?",
        "ko": "方便 + 打电话 / 见面 / 发给我 + 吗?",
        "es": "方便 + 打电话 / 见面 / 发给我 + 吗？",
        "ja": "方便＋打电话／见面／发给我＋吗？"
      },
      "nuance": {
        "en": "方便…吗？ politely checks whether someone has time or it's okay to do something: 方便说话吗？",
        "ko": "方便…吗?는 상대의 시간이나 형편을 공손히 확인해요: 方便说话吗? = 지금 말씀 가능하세요?",
        "es": "方便…吗？ comprueba con cortesía si alguien tiene tiempo o si es buen momento: 方便说话吗？",
        "ja": "方便…吗？は相手の都合を丁寧に確認します：方便说话吗？＝今お話ししても大丈夫ですか？"
      },
      "ex": [
        {
          "h": "你现在方便说话吗？",
          "p": "Nǐ xiànzài fāngbiàn shuōhuà ma?",
          "t": {
            "en": "Is now a good time to talk?",
            "ko": "지금 통화하기 괜찮으세요?",
            "es": "¿Es un buen momento para hablar?",
            "ja": "今お話ししても大丈夫ですか？"
          }
        },
        {
          "h": "方便发给我吗？",
          "p": "Fāngbiàn fā gěi wǒ ma?",
          "t": {
            "en": "Could you send it to me when convenient?",
            "ko": "편하실 때 보내 주실 수 있어요?",
            "es": "¿Podría enviármelo cuando le venga bien?",
            "ja": "ご都合のいいときに送っていただけますか？"
          }
        }
      ],
      "tier": "sample"
    },
    {
      "id": "pt-d-43",
      "level": "daily",
      "formula": "不知道能不能 + [Verb]",
      "pinyin": "bù zhīdào néng bu néng + [Verb]",
      "slot": {
        "en": "不知道能不能 + 帮我 / 换一下 / 一起…",
        "ko": "不知道能不能 + 帮我 / 换一下 / 一起…",
        "es": "不知道能不能 + 帮我 / 换一下 / 一起…",
        "ja": "不知道能不能＋帮我／换一下／一起…"
      },
      "nuance": {
        "en": "不知道能不能… is a very soft way to ask: “I don't know if it's possible, but…”",
        "ko": "不知道能不能…는 아주 부드러운 부탁이에요. '될지 모르겠지만…'이라는 느낌.",
        "es": "不知道能不能… es una forma muy suave de pedir: «no sé si será posible, pero…».",
        "ja": "不知道能不能…はとても柔らかい頼み方。「できるか分かりませんが…」という感じです。"
      },
      "ex": [
        {
          "h": "不知道能不能帮我一下？",
          "p": "Bù zhīdào néng bu néng bāng wǒ yíxià?",
          "t": {
            "en": "I wonder if you could help me?",
            "ko": "혹시 좀 도와주실 수 있을까요?",
            "es": "¿Podría ayudarme, por si acaso?",
            "ja": "もしよかったら手伝っていただけますか？"
          }
        },
        {
          "h": "不知道能不能便宜一点？",
          "p": "Bù zhīdào néng bu néng piányi yìdiǎn?",
          "t": {
            "en": "I wonder if it could be a bit cheaper?",
            "ko": "혹시 조금 깎아 주실 수 있을까요?",
            "es": "¿Se podría rebajar un poco, por si acaso?",
            "ja": "少し安くしていただけないでしょうか？"
          }
        }
      ],
      "tier": "sample"
    },
    {
      "id": "pt-d-44",
      "level": "daily",
      "formula": "如果不麻烦的话 + [Sentence]",
      "pinyin": "rúguǒ bù máfan de huà, [Sentence]",
      "slot": {
        "en": "如果不麻烦的话 + 请帮我… / 能不能…",
        "ko": "如果不麻烦的话 + 请帮我… / 能不能…",
        "es": "如果不麻烦的话 + 请帮我… / 能不能…",
        "ja": "如果不麻烦的话＋请帮我…／能不能…"
      },
      "nuance": {
        "en": "…的话 = “if…” after a condition; 如果不麻烦的话 softens any request to the maximum.",
        "ko": "…的话는 조건 뒤에 붙는 '~라면'. 如果不麻烦的话는 어떤 부탁이든 최대한 부드럽게 해 줘요.",
        "es": "…的话 = «si…» después de una condición; 如果不麻烦的话 suaviza cualquier petición al máximo.",
        "ja": "…的话は条件の後の「〜なら」。如果不麻烦的话はどんなお願いも最大限やわらげます。"
      },
      "ex": [
        {
          "h": "如果不麻烦的话，请帮我订个车。",
          "p": "Rúguǒ bù máfan de huà, qǐng bāng wǒ dìng ge chē.",
          "t": {
            "en": "If it's not too much trouble, please book a car for me.",
            "ko": "폐 끼치지 않는다면, 차 좀 예약해 주세요.",
            "es": "Si no es mucha molestia, resérveme un coche.",
            "ja": "ご迷惑でなければ、車を手配してください。"
          }
        },
        {
          "h": "如果不麻烦的话，能不能换一下？",
          "p": "Rúguǒ bù máfan de huà, néng bu néng huàn yíxià?",
          "t": {
            "en": "If it's no trouble, could we swap it?",
            "ko": "괜찮으시다면, 바꿔 주실 수 있을까요?",
            "es": "Si no es molestia, ¿podríamos cambiarlo?",
            "ja": "差し支えなければ替えていただけますか？"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-d-45",
      "level": "daily",
      "formula": "要不要我 + [Verb]？",
      "pinyin": "yào bu yào wǒ + [Verb]?",
      "slot": {
        "en": "要不要我 + 帮你 / 陪你 / 叫车 + ?",
        "ko": "要不要我 + 帮你 / 陪你 / 叫车 + ?",
        "es": "要不要我 + 帮你 / 陪你 / 叫车 + ?",
        "ja": "要不要我＋帮你／陪你／叫车＋？"
      },
      "nuance": {
        "en": "要不要我…？ offers help: “want me to do…?” — friendly and polite.",
        "ko": "要不要我…?는 도움을 제안해요: '제가 …해 드릴까요?' 친근하고 공손해요.",
        "es": "要不要我…？ ofrece ayuda: «¿quieres que…?» — amistoso y cortés.",
        "ja": "要不要我…？は手助けの申し出。「私が…しましょうか？」親切で丁寧です。"
      },
      "ex": [
        {
          "h": "要不要我帮你拿？",
          "p": "Yào bu yào wǒ bāng nǐ ná?",
          "t": {
            "en": "Want me to carry it for you?",
            "ko": "제가 들어 드릴까요?",
            "es": "¿Te lo llevo yo?",
            "ja": "お持ちしましょうか？"
          }
        },
        {
          "h": "要不要我陪你去？",
          "p": "Yào bu yào wǒ péi nǐ qù?",
          "t": {
            "en": "Shall I go with you?",
            "ko": "제가 같이 가 드릴까요?",
            "es": "¿Te acompaño?",
            "ja": "一緒に行きましょうか？"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-d-46",
      "level": "daily",
      "formula": "我帮你 + [Verb] 吧",
      "pinyin": "wǒ bāng nǐ + [Verb] ba",
      "slot": {
        "en": "我帮你 + 拿 / 拍 / 叫 + 吧.",
        "ko": "我帮你 + 拿 / 拍 / 叫 + 吧.",
        "es": "我帮你 + 拿 / 拍 / 叫 + 吧。",
        "ja": "我帮你＋拿／拍／叫＋吧。"
      },
      "nuance": {
        "en": "我帮你…吧 offers help warmly; 吧 makes it a soft suggestion.",
        "ko": "我帮你…吧는 따뜻하게 도움을 제안해요. 吧는 부드러운 제안을 만들어요.",
        "es": "我帮你…吧 ofrece ayuda con calidez; 吧 lo convierte en sugerencia suave.",
        "ja": "我帮你…吧は温かく手助けを申し出ます。吧が柔らかい提案にします。"
      },
      "ex": [
        {
          "h": "我帮你拿吧。",
          "p": "Wǒ bāng nǐ ná ba.",
          "t": {
            "en": "Let me carry it for you.",
            "ko": "제가 들어 드릴게요.",
            "es": "Te lo llevo yo.",
            "ja": "お持ちしますね。"
          }
        },
        {
          "h": "我帮你拍照吧。",
          "p": "Wǒ bāng nǐ pāizhào ba.",
          "t": {
            "en": "Let me take your photo.",
            "ko": "제가 사진 찍어 드릴게요.",
            "es": "Te hago la foto yo.",
            "ja": "写真を撮ってあげますね。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-d-47",
      "level": "daily",
      "formula": "那就 + [Suggestion] + 吧",
      "pinyin": "nà jiù + [Verb/Suggestion] + ba",
      "slot": {
        "en": "那就 + 吃这个 / 明天去吧 / 买吧.",
        "ko": "那就 + 吃这个 / 明天去吧 / 买吧.",
        "es": "那就 + 吃这个 / 明天去吧 / 买吧。",
        "ja": "那就＋吃这个／明天去吧／买吧。"
      },
      "nuance": {
        "en": "那就…吧 = “in that case, let's…” — the natural answer to a suggestion or a problem.",
        "ko": "那就…吧 = '그럼 …하자'. 제안이나 문제에 대한 자연스러운 답이에요.",
        "es": "那就…吧 = «entonces, hagamos…»: la respuesta natural a una sugerencia o un problema.",
        "ja": "那就…吧＝「それなら…しましょう」。提案や問題への自然な答えです。"
      },
      "ex": [
        {
          "h": "那就吃这个吧。",
          "p": "Nà jiù chī zhège ba.",
          "t": {
            "en": "Then let's eat this one.",
            "ko": "그럼 이거 먹죠.",
            "es": "Entonces comamos esto.",
            "ja": "それならこれにしましょう。"
          }
        },
        {
          "h": "那就明天去吧。",
          "p": "Nà jiù míngtiān qù ba.",
          "t": {
            "en": "Then let's go tomorrow.",
            "ko": "그럼 내일 가요.",
            "es": "Entonces vayamos mañana.",
            "ja": "それなら明日行きましょう。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-d-48",
      "level": "daily",
      "formula": "其实 + [Sentence]",
      "pinyin": "qíshí + [Sentence]",
      "slot": {
        "en": "其实 + 我不太喜欢 / 他不忙 / 这个更便宜.",
        "ko": "其实 + 我不太喜欢 / 他不忙 / 这个更便宜.",
        "es": "其实 + 我不太喜欢 / 他不忙 / 这个更便宜。",
        "ja": "其实＋我不太喜欢／他不忙／这个更便宜。"
      },
      "nuance": {
        "en": "其实 corrects or reveals the real situation: “actually…” — softer than a flat contradiction.",
        "ko": "其实는 실제 상황을 바로잡거나 드러내요: '사실은…'. 딱 잘라 반박하는 것보다 부드러워요.",
        "es": "其实 corrige o revela la situación real: «en realidad…» — más suave que una contradicción directa.",
        "ja": "其实は実際の状況を正したり明かしたりする「実は…」。きっぱり否定するより柔らかいです。"
      },
      "ex": [
        {
          "h": "其实我不太饿。",
          "p": "Qíshí wǒ bú tài è.",
          "t": {
            "en": "Actually, I'm not that hungry.",
            "ko": "사실 별로 안 배고파요.",
            "es": "En realidad no tengo mucha hambre.",
            "ja": "実はそんなにお腹は空いていません。"
          }
        },
        {
          "h": "其实这个更便宜。",
          "p": "Qíshí zhège gèng piányi.",
          "t": {
            "en": "Actually this one is cheaper.",
            "ko": "사실 이게 더 싸요.",
            "es": "En realidad este es más barato.",
            "ja": "実はこちらのほうが安いです。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-d-49",
      "level": "daily",
      "formula": "说实话 + [Sentence]",
      "pinyin": "shuō shíhuà, [Sentence]",
      "slot": {
        "en": "说实话 + 我觉得… / 我不太喜欢…",
        "ko": "说实话 + 我觉得… / 我不太喜欢…",
        "es": "说实话 + 我觉得… / 我不太喜欢…",
        "ja": "说实话＋我觉得…／我不太喜欢…"
      },
      "nuance": {
        "en": "说实话 = “to tell the truth” — useful before an honest opinion or a gentle refusal.",
        "ko": "说实话는 '솔직히 말하면'이에요. 솔직한 의견이나 부드러운 거절 앞에 좋아요.",
        "es": "说实话 = «a decir verdad»: útil antes de una opinión sincera o un rechazo suave.",
        "ja": "说实话は「正直に言うと」。率直な意見ややわらかい断りの前に使います。"
      },
      "ex": [
        {
          "h": "说实话，我觉得有点贵。",
          "p": "Shuō shíhuà, wǒ juéde yǒudiǎn guì.",
          "t": {
            "en": "To be honest, I think it's a bit expensive.",
            "ko": "솔직히 좀 비싼 것 같아요.",
            "es": "A decir verdad, creo que es algo caro.",
            "ja": "正直に言うと、少し高いと思います。"
          }
        },
        {
          "h": "说实话，我不太喜欢这个味道。",
          "p": "Shuō shíhuà, wǒ bú tài xǐhuan zhège wèidào.",
          "t": {
            "en": "To be honest, I don't really like this taste.",
            "ko": "솔직히 이 맛은 별로 안 좋아요.",
            "es": "A decir verdad, este sabor no me gusta mucho.",
            "ja": "正直に言うと、この味はあまり好きではありません。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-d-50",
      "level": "daily",
      "formula": "说不定 + [Sentence]",
      "pinyin": "shuōbudìng + [Sentence]",
      "slot": {
        "en": "说不定 + 明天会下雨 / 他已经走了 / 更好.",
        "ko": "说不定 + 明天会下雨 / 他已经走了 / 更好.",
        "es": "说不定 + 明天会下雨 / 他已经走了 / 更好。",
        "ja": "说不定＋明天会下雨／他已经走了／更好。"
      },
      "nuance": {
        "en": "说不定 = “maybe, who knows” — suggests something is quite possible.",
        "ko": "说不定은 '어쩌면, 혹시 모르니'라는 뜻이에요. 꽤 가능성이 있다는 느낌.",
        "es": "说不定 = «quizá, quién sabe»: sugiere que algo es bastante posible.",
        "ja": "说不定は「もしかすると、ひょっとしたら」。かなり可能性があるというニュアンスです。"
      },
      "ex": [
        {
          "h": "说不定明天会下雨。",
          "p": "Shuōbudìng míngtiān huì xiàyǔ.",
          "t": {
            "en": "Maybe it'll rain tomorrow.",
            "ko": "어쩌면 내일 비가 올지도 몰라요.",
            "es": "Quizá llueva mañana.",
            "ja": "もしかすると明日は雨が降るかもしれません。"
          }
        },
        {
          "h": "说不定他会来。",
          "p": "Shuōbudìng tā huì lái.",
          "t": {
            "en": "Maybe he'll come.",
            "ko": "어쩌면 그가 올지도 몰라요.",
            "es": "Quizá venga.",
            "ja": "ひょっとすると彼が来るかもしれません。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-d-51",
      "level": "daily",
      "formula": "千万 + 别 + [Verb]",
      "pinyin": "qiānwàn + bié + [Verb]",
      "slot": {
        "en": "千万别 + 忘了 / 走错 / 客气.",
        "ko": "千万别 + 忘了 / 走错 / 客气.",
        "es": "千万别 + 忘了 / 走错 / 客气。",
        "ja": "千万别＋忘了／走错／客气。"
      },
      "nuance": {
        "en": "千万 adds a strong warning: “whatever you do, don't…” — for advice or friendly warnings.",
        "ko": "千万은 강한 경고를 더해요: '무슨 일이 있어도 …하지 마'. 조언이나 친근한 주의에 써요.",
        "es": "千万 añade una advertencia fuerte: «por nada del mundo…» — para consejos o avisos amistosos.",
        "ja": "千万は強い警告を加えます：「絶対に…しないで」。助言や親しい注意に使います。"
      },
      "ex": [
        {
          "h": "千万别忘了带护照。",
          "p": "Qiānwàn bié wàng le dài hùzhào.",
          "t": {
            "en": "Whatever you do, don't forget your passport.",
            "ko": "무슨 일이 있어도 여권 잊지 마세요.",
            "es": "Por nada del mundo te olvides del pasaporte.",
            "ja": "絶対にパスポートを忘れないでください。"
          }
        },
        {
          "h": "千万别走错了。",
          "p": "Qiānwàn bié zǒu cuò le.",
          "t": {
            "en": "Be sure not to go the wrong way.",
            "ko": "절대 길을 잘못 들지 마세요.",
            "es": "No te vayas a equivocar de camino.",
            "ja": "絶対に道を間違えないでください。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-d-52",
      "level": "daily",
      "formula": "最好 + [Verb]",
      "pinyin": "zuìhǎo + [Verb]",
      "slot": {
        "en": "最好 + 提前预约 / 早点去 / 穿舒服的鞋.",
        "ko": "最好 + 提前预约 / 早点去 / 穿舒服的鞋.",
        "es": "最好 + 提前预约 / 早点去 / 穿舒服的鞋。",
        "ja": "最好＋提前预约／早点去／穿舒服的鞋。"
      },
      "nuance": {
        "en": "最好 + verb gives advice: “it's best to…” — practical and clear.",
        "ko": "最好+동사는 '…하는 게 좋아요'라는 조언이에요. 실용적이고 분명해요.",
        "es": "最好 + verbo da un consejo: «es mejor…» — práctico y claro.",
        "ja": "最好＋動詞は「…するのが一番」という助言。実用的で分かりやすいです。"
      },
      "ex": [
        {
          "h": "最好提前预约。",
          "p": "Zuìhǎo tíqián yùyuē.",
          "t": {
            "en": "It's best to book ahead.",
            "ko": "미리 예약하는 게 좋아요.",
            "es": "Es mejor reservar con antelación.",
            "ja": "事前に予約するのがおすすめです。"
          }
        },
        {
          "h": "最好早点去。",
          "p": "Zuìhǎo zǎodiǎn qù.",
          "t": {
            "en": "It's best to go early.",
            "ko": "일찍 가는 게 좋아요.",
            "es": "Es mejor ir temprano.",
            "ja": "早めに行くのがいいですよ。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-d-53",
      "level": "daily",
      "formula": "只要 + [Condition]，就 + [Result]",
      "pinyin": "zhǐyào + [Condition], jiù + [Result]",
      "slot": {
        "en": "只要 + 有时间 / 不贵 + 就 + 可以 / 去.",
        "ko": "只要 + 有时间 / 不贵 + 就 + 可以 / 去.",
        "es": "只要 + 有时间 / 不贵 + 就 + 可以 / 去。",
        "ja": "只要＋有时间／不贵＋就＋可以／去。"
      },
      "nuance": {
        "en": "只要…就… = “as long as… then…”: 只要努力，就一定能学好.",
        "ko": "只要…就… = '…하기만 하면 …'. 只要努力，就一定能学好.",
        "es": "只要…就… = «con tal de que… entonces…»: 只要努力，就一定能学好.",
        "ja": "只要…就…＝「…さえすれば…」。只要努力，就一定能学好。"
      },
      "ex": [
        {
          "h": "只要有时间，我就去。",
          "p": "Zhǐyào yǒu shíjiān, wǒ jiù qù.",
          "t": {
            "en": "As long as I have time, I'll go.",
            "ko": "시간만 있으면 갈게요.",
            "es": "Con tal de tener tiempo, iré.",
            "ja": "時間さえあれば行きます。"
          }
        },
        {
          "h": "只要不太贵，就可以。",
          "p": "Zhǐyào bú tài guì, jiù kěyǐ.",
          "t": {
            "en": "As long as it's not too expensive, it's fine.",
            "ko": "너무 비싸지만 않으면 돼요.",
            "es": "Con tal de que no sea muy caro, está bien.",
            "ja": "あまり高くなければ大丈夫です。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-d-54",
      "level": "daily",
      "formula": "既然 + [Fact]，就 + [Result]",
      "pinyin": "jìrán + [Fact], jiù + [Result]",
      "slot": {
        "en": "既然 + 来了 / 下雨了 + 就 + 好好玩 / 不去了.",
        "ko": "既然 + 来了 / 下雨了 + 就 + 好好玩 / 不去了.",
        "es": "既然 + 来了 / 下雨了 + 就 + 好好玩 / 不去了。",
        "ja": "既然＋来了／下雨了＋就＋好好玩／不去了。"
      },
      "nuance": {
        "en": "既然…就… = “since the fact is already so, then…” — accepts a fact and draws the next step.",
        "ko": "既然…就… = '이미 …했으니 …하자'. 이미 정해진 사실을 받아들이고 다음 행동을 정해요.",
        "es": "既然…就… = «ya que…, entonces…»: acepta un hecho y saca el siguiente paso.",
        "ja": "既然…就…＝「…した以上は…」。事実を受け入れて次の行動を決めます。"
      },
      "ex": [
        {
          "h": "既然来了，就好好玩吧。",
          "p": "Jìrán lái le, jiù hǎohǎo wán ba.",
          "t": {
            "en": "Since we're here, let's make the most of it.",
            "ko": "왔으니 제대로 즐겨요.",
            "es": "Ya que estamos aquí, aprovechémoslo.",
            "ja": "来たからには、しっかり楽しみましょう。"
          }
        },
        {
          "h": "既然下雨了，就不去了。",
          "p": "Jìrán xiàyǔ le, jiù bú qù le.",
          "t": {
            "en": "Since it's raining, we won't go.",
            "ko": "비가 오니 안 가요.",
            "es": "Ya que llueve, no vamos.",
            "ja": "雨が降っているので行きません。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-d-55",
      "level": "daily",
      "formula": "不管 + [Question]，都 + [Result]",
      "pinyin": "bùguǎn + [Question], dōu + [Result]",
      "slot": {
        "en": "不管 + 多贵 / 几点 / 谁 + 都…",
        "ko": "不管 + 多贵 / 几点 / 谁 + 都…",
        "es": "不管 + 多贵 / 几点 / 谁 + 都…",
        "ja": "不管＋多贵／几点／谁＋都…"
      },
      "nuance": {
        "en": "不管 often pairs with question words (什么, 谁, 多贵): 不管多贵，我都喜欢.",
        "ko": "不管는 의문사(什么, 谁, 多贵)와 자주 짝을 이뤄요: 不管多贵，我都喜欢.",
        "es": "不管 suele ir con palabras interrogativas (什么, 谁, 多贵): 不管多贵，我都喜欢.",
        "ja": "不管は疑問詞（什么、谁、多贵）とよく組み合わさります：不管多贵，我都喜欢。"
      },
      "ex": [
        {
          "h": "不管多贵，我都买。",
          "p": "Bùguǎn duō guì, wǒ dōu mǎi.",
          "t": {
            "en": "No matter how expensive, I'll buy it.",
            "ko": "아무리 비싸도 살게요.",
            "es": "Por muy caro que sea, lo compro.",
            "ja": "どんなに高くても買います。"
          }
        },
        {
          "h": "不管几点，我都等你。",
          "p": "Bùguǎn jǐ diǎn, wǒ dōu děng nǐ.",
          "t": {
            "en": "No matter what time, I'll wait for you.",
            "ko": "몇 시든 기다릴게요.",
            "es": "A cualquier hora, te espero.",
            "ja": "何時でも待っています。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-d-56",
      "level": "daily",
      "formula": "为了 + [Purpose]，[Action]",
      "pinyin": "wèile + [Purpose], [Action]",
      "slot": {
        "en": "为了 + 学习中文 / 吃火锅 + 我去了中国.",
        "ko": "为了 + 学习中文 / 吃火锅 + 我去了中国.",
        "es": "为了 + 学习中文 / 吃火锅 + 我去了中国。",
        "ja": "为了＋学习中文／吃火锅＋我去了中国。"
      },
      "nuance": {
        "en": "为了 puts the purpose first: 为了吃火锅，我们去了成都.",
        "ko": "为了는 목적을 앞에 둬요: 为了吃火锅，我们去了成都.",
        "es": "为了 pone el propósito primero: 为了吃火锅，我们去了成都.",
        "ja": "为了は目的を先に置きます：为了吃火锅，我们去了成都。"
      },
      "ex": [
        {
          "h": "为了吃火锅，我们去了成都。",
          "p": "Wèile chī huǒguō, wǒmen qù le Chéngdū.",
          "t": {
            "en": "We went to Chengdu to eat hotpot.",
            "ko": "훠궈를 먹으러 우리는 청두에 갔어요.",
            "es": "Fuimos a Chengdu para comer hotpot.",
            "ja": "火鍋を食べるために成都へ行きました。"
          }
        },
        {
          "h": "为了方便，我买了一辆车。",
          "p": "Wèile fāngbiàn, wǒ mǎi le yí liàng chē.",
          "t": {
            "en": "For convenience, I bought a car.",
            "ko": "편하려고 차를 한 대 샀어요.",
            "es": "Por comodidad, compré un coche.",
            "ja": "便利さのために車を一台買いました。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-d-57",
      "level": "daily",
      "formula": "是 + [Time/Place/Manner] + [Verb] + 的",
      "pinyin": "shì + [Time/Place/Manner] + [Verb] + de",
      "slot": {
        "en": "我是昨天到的 / 他是坐飞机来的 / 是在哪儿买的?",
        "ko": "我是昨天到的 / 他是坐飞机来的 / 是在哪儿买的?",
        "es": "我是昨天到的 / 他是坐飞机来的 / 是在哪儿买的？",
        "ja": "我是昨天到的／他是坐飞机来的／是在哪儿买的？"
      },
      "nuance": {
        "en": "是…的 highlights the details around an action that already happened: 我是昨天来的 = it was yesterday that I came.",
        "ko": "是…的는 이미 일어난 일의 시간·장소·방식을 강조해요: 我是昨天来的 = 어제 왔어요(그게 어제).",
        "es": "是…的 destaca los detalles de una acción ya ocurrida: 我是昨天来的 = fue ayer cuando vine.",
        "ja": "是…的は既に起きた行動の時間・場所・方法を強調：我是昨天来的＝昨日来たんです。"
      },
      "ex": [
        {
          "h": "我是在网上买的。",
          "p": "Wǒ shì zài wǎngshang mǎi de.",
          "t": {
            "en": "I bought it online.",
            "ko": "저는 인터넷에서 샀어요.",
            "es": "Lo compré en internet.",
            "ja": "ネットで買ったんです。"
          }
        },
        {
          "h": "他是昨天来的。",
          "p": "Tā shì zuótiān lái de.",
          "t": {
            "en": "It was yesterday that he came.",
            "ko": "그는 어제 왔어요.",
            "es": "Él vino ayer.",
            "ja": "彼は昨日来たんです。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-d-58",
      "level": "daily",
      "formula": "[Verb/Adj] + 起来",
      "pinyin": "[Verb/Adj] + qǐlai",
      "slot": {
        "en": "说起来 / 看起来 / 吃起来 / 听起来.",
        "ko": "说起来 / 看起来 / 吃起来 / 听起来.",
        "es": "说起来 / 看起来 / 吃起来 / 听起来。",
        "ja": "说起来／看起来／吃起来／听起来。"
      },
      "nuance": {
        "en": "…起来 gives an impression “when you…”: 看起来不错 = looks nice; 吃起来很香 = tastes great.",
        "ko": "…起来는 '~해 보니'라는 인상을 줘요: 看起来不错 = 괜찮아 보인다, 吃起来很香 = 먹어 보니 맛있다.",
        "es": "…起来 da la impresión «al…»: 看起来不错 = se ve bien; 吃起来很香 = sabe muy bien.",
        "ja": "…起来は「…してみると」という印象：看起来不错＝よさそう、吃起来很香＝食べるとおいしい。"
      },
      "ex": [
        {
          "h": "这个看起来不错。",
          "p": "Zhège kàn qǐlai búcuò.",
          "t": {
            "en": "This looks nice.",
            "ko": "이거 괜찮아 보여요.",
            "es": "Esto se ve bien.",
            "ja": "これはよさそうですね。"
          }
        },
        {
          "h": "这个吃起来很香。",
          "p": "Zhège chī qǐlai hěn xiāng.",
          "t": {
            "en": "This tastes really good.",
            "ko": "이거 먹어 보니 정말 맛있어요.",
            "es": "Esto sabe muy bien.",
            "ja": "これは食べてみるととてもおいしいです。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-d-59",
      "level": "daily",
      "formula": "说起来，[Sentence]",
      "pinyin": "shuō qǐlai, [Sentence]",
      "slot": {
        "en": "说起来 + 我还真有点饿 / 我认识他.",
        "ko": "说起来 + 我还真有点饿 / 我认识他.",
        "es": "说起来 + 我还真有点饿 / 我认识他。",
        "ja": "说起来＋我还真有点饿／我认识他。"
      },
      "nuance": {
        "en": "说起来 changes the topic: “speaking of which…” — a natural conversation bridge.",
        "ko": "说起来은 화제를 바꿔요: '말이 나왔으니…'. 대화를 잇는 자연스러운 다리예요.",
        "es": "说起来 cambia de tema: «hablando de eso…» — un puente natural en la conversación.",
        "ja": "说起来は話題を変える「そういえば…」。会話をつなぐ自然な橋渡しです。"
      },
      "ex": [
        {
          "h": "说起来，我还真有点饿。",
          "p": "Shuō qǐlai, wǒ hái zhēn yǒudiǎn è.",
          "t": {
            "en": "Speaking of which, I'm actually a bit hungry.",
            "ko": "그러고 보니 저 좀 배고파요.",
            "es": "Hablando de eso, tengo algo de hambre.",
            "ja": "そういえば、ちょっとお腹が空いてきました。"
          }
        },
        {
          "h": "说起来，我认识那个人。",
          "p": "Shuō qǐlai, wǒ rènshi nàge rén.",
          "t": {
            "en": "Speaking of which, I know that person.",
            "ko": "그러고 보니 저 사람 알아요.",
            "es": "Hablando de eso, conozco a esa persona.",
            "ja": "そういえば、あの人を知っています。"
          }
        }
      ],
      "tier": "pro"
    },
    {
      "id": "pt-d-60",
      "level": "daily",
      "formula": "拜托你了",
      "pinyin": "bàituō nǐ le",
      "slot": {
        "en": "请求时固定用法：拜托你了！ 这件事拜托你了。",
        "ko": "부탁할 때 쓰는 고정 표현: 拜托你了! 这件事拜托你了.",
        "es": "Fórmula fija para pedir un favor: 拜托你了！ 这件事拜托你了。",
        "ja": "お願いするときの決まり文句：拜托你了！ 这件事拜托你了。"
      },
      "nuance": {
        "en": "拜托了 asks for a favor with sincerity and a touch of pleading — perfect for the last push of a request.",
        "ko": "拜托了는 진심과 간절함을 담아 부탁하는 말이에요. 마지막 한 번 더 부탁할 때 딱이에요.",
        "es": "拜托了 pide un favor con sinceridad y un toque de súplica: perfecto para el último empujón de una petición.",
        "ja": "拜托了は真心と少しの切実さを込めて頼む言葉。最後のひと押しにぴったりです。"
      },
      "ex": [
        {
          "h": "这件事拜托你了。",
          "p": "Zhè jiàn shì bàituō nǐ le.",
          "t": {
            "en": "I'm counting on you for this.",
            "ko": "이 일 부탁드려요.",
            "es": "Le encargo este asunto.",
            "ja": "この件、お願いします。"
          }
        },
        {
          "h": "拜托你了，帮帮我吧。",
          "p": "Bàituō nǐ le, bāngbāng wǒ ba.",
          "t": {
            "en": "Please, help me out.",
            "ko": "부탁이에요, 좀 도와주세요.",
            "es": "Por favor, ayúdeme.",
            "ja": "お願いします、助けてください。"
          }
        }
      ],
      "tier": "pro"
    }
  ]
});
