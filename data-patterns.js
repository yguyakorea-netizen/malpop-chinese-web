/* MalPop Chinese — Core Patterns (core pack: 3 levels × 40 = 120 formulas).
   Modular pack schema so it scales to 500/1,000 patterns: append another pack object
   (same shape: { packId, levels?, items }) to window.MALPOP_ZH_PATTERNS_PACKS.
   Item fields: id, level(beginner|travel|daily), formula (Hanzi + [Slots]), pinyin (tone-marked),
   slot{en,ko,es,ja} (what fits the slot), nuance{en,ko,es,ja}, ex[ { h (Hanzi), p (pinyin), t{en,ko,es,ja} } ],
   tier(sample|pro). 100% original; no textbook text. */
window.MALPOP_ZH_PATTERNS = {
  "version": 1,
  "packId": "core-120",
  "counts": { "total": 120, "sample": 18, "pro": 102 },
  "levels": [
    { "id": "beginner", "icon": "🌱", "tint": "mint",
      "name": { "en": "Beginner", "ko": "입문", "es": "Principiante", "ja": "入門" },
      "desc": { "en": "The 40 building blocks — be, have, want, like and questions.", "ko": "40개의 기본 골격 — 이다·있다·원하다·좋아하다·의문문.", "es": "Los 40 bloques básicos: ser, tener, querer, gustar y preguntas.", "ja": "40の基本ブロック — 〜だ・ある・欲しい・好き・質問。" } },
    { "id": "travel", "icon": "🧳", "tint": "sky",
      "name": { "en": "Travel / Daily", "ko": "여행·일상", "es": "Viaje / día a día", "ja": "旅行・日常" },
      "desc": { "en": "40 patterns for getting around, ordering and paying.", "ko": "이동·주문·결제를 위한 40개 패턴.", "es": "40 patrones para moverte, pedir y pagar.", "ja": "移動・注文・支払いのための40パターン。" } },
    { "id": "daily", "icon": "🗣️", "tint": "violet",
      "name": { "en": "Polite / Natural", "ko": "공손·자연", "es": "Cortés / natural", "ja": "丁寧・自然" },
      "desc": { "en": "40 patterns for sounding polite and natural in real talk.", "ko": "실제 대화에서 공손하고 자연스럽게 들리는 40개 패턴.", "es": "40 patrones para sonar cortés y natural en la conversación real.", "ja": "実際の会話で丁寧で自然に響く40パターン。" } }
  ],
  "items": [
    { "id": "pt-b-01", "level": "beginner", "formula": "[A] + 是 + [B]", "pinyin": "[A] + shì + [B]",
      "slot": { "en": "A and B are nouns: people, things, places.", "ko": "A·B 자리에 사람·사물·장소 명사가 와요.", "es": "A y B son sustantivos: personas, cosas, lugares.", "ja": "AとBには人・物・場所などの名詞が入ります。" },
      "nuance": { "en": "The basic “A is B”. Don’t use 是 with adjectives — say 很 + adjective instead.", "ko": "‘A는 B다’의 기본형. 형용사에는 是를 쓰지 않고 很+형용사를 써요.", "es": "El “A es B” básico. Con adjetivos no se usa 是, sino 很 + adjetivo.", "ja": "「AはBだ」の基本。形容詞には是を使わず、很＋形容詞にします。" },
      "ex": [
        { "h": "我是学生。", "p": "Wǒ shì xuésheng.", "t": { "en": "I'm a student.", "ko": "저는 학생이에요.", "es": "Soy estudiante.", "ja": "私は学生です。" } },
        { "h": "他是我的老师。", "p": "Tā shì wǒ de lǎoshī.", "t": { "en": "He is my teacher.", "ko": "그는 제 선생님이에요.", "es": "Él es mi profesor.", "ja": "彼は私の先生です。" } }
      ], "tier": "sample" },
    { "id": "pt-b-02", "level": "beginner", "formula": "[A] + 有 + [B]", "pinyin": "[A] + yǒu + [B]",
      "slot": { "en": "A = person or place; B = what is owned or exists.", "ko": "A는 사람·장소, B는 가진 것·있는 것.", "es": "A = persona o lugar; B = lo que se tiene o existe.", "ja": "Aは人・場所、Bは持っている物・ある物。" },
      "nuance": { "en": "有 covers both “have” and “there is/are”. The negative is 没有, never 不有.", "ko": "有는 ‘가지다’와 ‘있다’ 둘 다. 부정은 没有이고 不有는 안 써요.", "es": "有 sirve para “tener” y “hay”. La negación es 没有, nunca 不有.", "ja": "有は「持つ」と「ある」の両方。否定は没有で、不有は使いません。" },
      "ex": [
        { "h": "我有两个哥哥。", "p": "Wǒ yǒu liǎng ge gēge.", "t": { "en": "I have two older brothers.", "ko": "형이 두 명 있어요.", "es": "Tengo dos hermanos mayores.", "ja": "兄が二人います。" } },
        { "h": "这儿有洗手间吗？", "p": "Zhèr yǒu xǐshǒujiān ma?", "t": { "en": "Is there a restroom here?", "ko": "여기 화장실 있어요?", "es": "¿Hay un baño aquí?", "ja": "ここにトイレはありますか。" } }
      ], "tier": "sample" },
    { "id": "pt-b-03", "level": "beginner", "formula": "[A] + 没有 + [B]", "pinyin": "[A] + méiyǒu + [B]",
      "slot": { "en": "A = person or place; B = the thing that is missing.", "ko": "A는 사람·장소, B는 없는 것.", "es": "A = persona o lugar; B = lo que falta.", "ja": "Aは人・場所、Bはない物。" },
      "nuance": { "en": "The only negative of 有. Use it for “don’t have” and “there isn’t”.", "ko": "有의 유일한 부정형. ‘없다’를 말할 때 늘 没有를 써요.", "es": "La única negación de 有: sirve para “no tener” y “no hay”.", "ja": "有の唯一の否定形。「持っていない」「ない」の両方に使います。" },
      "ex": [
        { "h": "我没有时间。", "p": "Wǒ méiyǒu shíjiān.", "t": { "en": "I don't have time.", "ko": "시간이 없어요.", "es": "No tengo tiempo.", "ja": "時間がありません。" } },
        { "h": "这儿没有地铁。", "p": "Zhèr méiyǒu dìtiě.", "t": { "en": "There's no subway here.", "ko": "여긴 지하철이 없어요.", "es": "Aquí no hay metro.", "ja": "ここに地下鉄はありません。" } }
      ], "tier": "sample" },
    { "id": "pt-b-04", "level": "beginner", "formula": "[A] + 要 + [B]", "pinyin": "[A] + yào + [B]",
      "slot": { "en": "A = person; B = the thing you want or will have.", "ko": "A는 사람, B는 원하는 것·주문할 것.", "es": "A = persona; B = lo que quieres o vas a tomar.", "ja": "Aは人、Bは欲しい物・注文する物。" },
      "nuance": { "en": "要 is direct — “I want / I’ll have”. In shops it’s the normal way to order; 想要 is softer.", "ko": "要는 ‘원한다·주세요’의 직접 표현. 가게 주문에서 자연스럽고 想要는 더 부드러워요.", "es": "要 es directo: “quiero / me das”. Es lo normal al pedir; 想要 suena más suave.", "ja": "要は「欲しい・ください」の直球。店での注文はこれが普通で、想要はよりやわらかい言い方です。" },
      "ex": [
        { "h": "我要一杯水。", "p": "Wǒ yào yì bēi shuǐ.", "t": { "en": "I'd like a glass of water.", "ko": "물 한 잔 주세요.", "es": "Quiero un vaso de agua.", "ja": "水を1杯ください。" } },
        { "h": "我要这个。", "p": "Wǒ yào zhège.", "t": { "en": "I'll have this one.", "ko": "이거 주세요.", "es": "Quiero este.", "ja": "これをください。" } }
      ], "tier": "sample" },
    { "id": "pt-b-05", "level": "beginner", "formula": "[A] + 想 + [Verb]", "pinyin": "[A] + xiǎng + [Verb]",
      "slot": { "en": "Verb = what you would like to do: 去, 吃, 休息…", "ko": "동사 자리에 하고 싶은 일: 去, 吃, 休息….", "es": "Verbo = lo que te gustaría hacer: 去, 吃, 休息…", "ja": "動詞にはしたいこと：去・吃・休息…。" },
      "nuance": { "en": "想 + verb = would like to. Softer than 要; good for wishes and plans.", "ko": "想+동사는 ‘~하고 싶다’. 要보다 부드럽고 바람·계획에 좋아요.", "es": "想 + verbo = me gustaría. Más suave que 要; ideal para deseos y planes.", "ja": "想＋動詞で「〜したい」。要よりやわらかく、願いや予定に向いています。" },
      "ex": [
        { "h": "我想去中国。", "p": "Wǒ xiǎng qù Zhōngguó.", "t": { "en": "I want to go to China.", "ko": "중국에 가고 싶어요.", "es": "Quiero ir a China.", "ja": "中国に行きたいです。" } },
        { "h": "我想休息一下。", "p": "Wǒ xiǎng xiūxi yíxià.", "t": { "en": "I'd like to rest for a bit.", "ko": "좀 쉬고 싶어요.", "es": "Quiero descansar un poco.", "ja": "少し休みたいです。" } }
      ], "tier": "sample" },
    { "id": "pt-b-06", "level": "beginner", "formula": "[A] + 喜欢 + [B]", "pinyin": "[A] + xǐhuan + [B]",
      "slot": { "en": "B = a thing, a food, or a verb phrase (喜欢 + 吃…).", "ko": "B에는 사물·음식·동사구(喜欢+吃…)가 와요.", "es": "B = una cosa, comida o verbo (喜欢 + comer…).", "ja": "Bには物・食べ物・動詞句（喜欢＋吃…）。" },
      "nuance": { "en": "喜欢 + noun = like something; 喜欢 + verb = like doing it. Negative: 不喜欢.", "ko": "喜欢+명사는 ‘좋아하다’, 喜欢+동사는 ‘~하는 걸 좋아하다’. 부정은 不喜欢.", "es": "喜欢 + sustantivo = me gusta algo; 喜欢 + verbo = me gusta hacerlo. Negativo: 不喜欢.", "ja": "喜欢＋名詞で「好き」、喜欢＋動詞で「〜するのが好き」。否定は不喜欢。" },
      "ex": [
        { "h": "我喜欢吃饺子。", "p": "Wǒ xǐhuan chī jiǎozi.", "t": { "en": "I like eating dumplings.", "ko": "만두 먹는 걸 좋아해요.", "es": "Me gusta comer jiaozi.", "ja": "餃子を食べるのが好きです。" } },
        { "h": "你喜欢什么运动？", "p": "Nǐ xǐhuan shénme yùndòng?", "t": { "en": "What sports do you like?", "ko": "무슨 운동을 좋아해요?", "es": "¿Qué deportes te gustan?", "ja": "どんなスポーツが好きですか？" } }
      ], "tier": "sample" },
    { "id": "pt-b-07", "level": "beginner", "formula": "[A] + 叫 + [Name]", "pinyin": "[A] + jiào + [Name]",
      "slot": { "en": "Name = a person's name, or the name of a thing.", "ko": "Name 자리에 사람 이름이나 사물 이름이 와요.", "es": "Name = nombre de una persona o de una cosa.", "ja": "Nameには人の名前や物の名前が入ります。" },
      "nuance": { "en": "我叫… introduces your own name; 这个叫什么？ asks what something is called.", "ko": "我叫…은 자기 이름 소개, 这个叫什么?는 ‘이거 뭐라고 해요?’.", "es": "我叫… presenta tu nombre; 这个叫什么？ pregunta cómo se llama algo.", "ja": "我叫…で自分の名前を紹介。这个叫什么？で「これは何という名前？」。" },
      "ex": [
        { "h": "我叫大卫。", "p": "Wǒ jiào Dàwèi.", "t": { "en": "My name is David.", "ko": "제 이름은 데이비드예요.", "es": "Me llamo David.", "ja": "私の名前はデイビッドです。" } },
        { "h": "这个叫什么？", "p": "Zhège jiào shénme?", "t": { "en": "What's this called?", "ko": "이거 뭐라고 해요?", "es": "¿Cómo se llama esto?", "ja": "これは何と言いますか？" } }
      ], "tier": "pro" },
    { "id": "pt-b-08", "level": "beginner", "formula": "[Country] + 人", "pinyin": "[Country] + rén",
      "slot": { "en": "Put a country before 人: 中国, 韩国, 美国, 日本…", "ko": "人 앞에 나라: 中国, 韩国, 美国, 日本….", "es": "Pon un país antes de 人: 中国, 韩国, 美国, 日本…", "ja": "人の前に国名：中国・韩国・美国・日本…。" },
      "nuance": { "en": "No 是 needed with 人: 我是中国人. 你是哪里人？ = where are you from? (Taiwan: 哪裡)", "ko": "人에는 是 없이 我是中国人처럼 써요. 你是哪里人?는 ‘어디 출신?’(대만은 哪裡).", "es": "Con 人 no hace falta 是: 我是中国人. 你是哪里人？ = ¿de dónde eres? (Taiwán: 哪裡)", "ja": "人には是は不要：我是中国人。你是哪里人？で「出身はどこ？」（台湾では哪裡）。" },
      "ex": [
        { "h": "我是韩国人。", "p": "Wǒ shì Hánguórén.", "t": { "en": "I'm Korean.", "ko": "저는 한국 사람이에요.", "es": "Soy coreano/a.", "ja": "私は韓国人です。" } },
        { "h": "你是哪里人？", "p": "Nǐ shì nǎlǐ rén?", "t": { "en": "Where are you from?", "ko": "어디 출신이에요?", "es": "¿De dónde eres?", "ja": "出身はどこですか？" } }
      ], "tier": "pro" },
    { "id": "pt-b-09", "level": "beginner", "formula": "这 / 那 + 是 + [Noun]", "pinyin": "zhè / nà + shì + [Noun]",
      "slot": { "en": "这 = this (near); 那 = that (farther). Noun = the thing.", "ko": "这는 ‘이것’, 那는 ‘저것’. Noun 자리에 사물.", "es": "这 = esto (cerca); 那 = eso (lejos). Noun = la cosa.", "ja": "这は「これ」、那は「あれ」。Nounには物が入ります。" },
      "nuance": { "en": "这/那 + 是 point at things. Before a measure word use 这个/那个.", "ko": "这/那+是로 사물을 가리켜요. 양사 앞에서는 这个/那个.", "es": "这/那 + 是 señalan cosas. Con clasificador se dice 这个/那个.", "ja": "这/那＋是で物を指します。量詞の前では这个/那个。" },
      "ex": [
        { "h": "这是我的手机。", "p": "Zhè shì wǒ de shǒujī.", "t": { "en": "This is my phone.", "ko": "이건 제 휴대폰이에요.", "es": "Este es mi móvil.", "ja": "これは私の携帯です。" } },
        { "h": "那是你的包吗？", "p": "Nà shì nǐ de bāo ma?", "t": { "en": "Is that your bag?", "ko": "저거 당신 가방이에요?", "es": "¿Ese es tu bolso?", "ja": "あれはあなたのカバンですか？" } }
      ], "tier": "pro" },
    { "id": "pt-b-10", "level": "beginner", "formula": "[Noun] + 多少钱？", "pinyin": "[Noun] + duōshao qián?",
      "slot": { "en": "Noun = the thing you're buying — or just 这个/那个.", "ko": "Noun 자리에 살 물건, 또는 这个/那个.", "es": "Noun = lo que compras, o simplemente 这个/那个.", "ja": "Nounには買う物、または这个/那个。" },
      "nuance": { "en": "多少钱 = how much money. With a measure word: 多少钱一杯？ (how much per cup?)", "ko": "多少钱는 ‘얼마’. 양사를 붙여 多少钱一杯?(한 잔에 얼마?)처럼 써요.", "es": "多少钱 = cuánto dinero. Con clasificador: 多少钱一杯？ (¿cuánto la taza?)", "ja": "多少钱は「いくら」。量詞を付けて多少钱一杯？で「1杯いくら？」。" },
      "ex": [
        { "h": "这个多少钱？", "p": "Zhège duōshao qián?", "t": { "en": "How much is this?", "ko": "이거 얼마예요?", "es": "¿Cuánto cuesta esto?", "ja": "これはいくらですか？" } },
        { "h": "一杯奶茶多少钱？", "p": "Yì bēi nǎichá duōshao qián?", "t": { "en": "How much is a milk tea?", "ko": "밀크티 한 잔에 얼마예요?", "es": "¿Cuánto cuesta un té con leche?", "ja": "ミルクティー1杯はいくらですか？" } }
      ], "tier": "pro" },
    { "id": "pt-b-11", "level": "beginner", "formula": "[A] + 的 + [B]", "pinyin": "[A] + de + [B]",
      "slot": { "en": "A owns or describes B: 我的书, 老师的名字, 中国的城市.", "ko": "A가 B를 소유·설명: 我的书, 老师的名字, 中国的城市.", "es": "A posee o describe a B: 我的书, 老师的名字, 中国的城市.", "ja": "AがBを所有・説明：我的书、老师的名字、中国的城市。" },
      "nuance": { "en": "的 links owner and thing. With close people, spoken Chinese often drops it: 我朋友.", "ko": "的는 소유주와 사물을 이어요. 가까운 사람 앞에서는 我朋友처럼 的를 자주 생략해요.", "es": "的 une dueño y cosa. Con personas cercanas suele omitirse al hablar: 我朋友.", "ja": "的は持ち主と物をつなぎます。親しい人の前では我朋友のように省略されがち。" },
      "ex": [
        { "h": "那是老师的书。", "p": "Nà shì lǎoshī de shū.", "t": { "en": "That's the teacher's book.", "ko": "저건 선생님 책이에요.", "es": "Ese es el libro del profesor.", "ja": "あれは先生の本です。" } },
        { "h": "我的房间在二楼。", "p": "Wǒ de fángjiān zài èr lóu.", "t": { "en": "My room is on the second floor.", "ko": "제 방은 2층에 있어요.", "es": "Mi habitación está en el segundo piso.", "ja": "私の部屋は2階です。" } }
      ], "tier": "pro" },
    { "id": "pt-b-12", "level": "beginner", "formula": "谁 / 什么 / 哪儿", "pinyin": "shéi / shénme / nǎr",
      "slot": { "en": "The question word sits exactly where the answer goes: 他是谁？→ 他是小王。", "ko": "의문사가 답이 들어갈 자리에 그대로 와요: 他是谁? → 他是小王.", "es": "La palabra interrogativa va donde iría la respuesta: 他是谁？→ 他是小王。", "ja": "疑問詞は答えが入る位置にそのまま置きます：他是谁？→ 他是小王。" },
      "nuance": { "en": "谁 = who, 什么 = what, 哪儿 = where (Mainland; Taiwan 哪裡). No word-order change needed.", "ko": "谁=누구, 什么=무엇, 哪儿=어디(대만은 哪裡). 어순은 그대로예요.", "es": "谁 = quién, 什么 = qué, 哪儿 = dónde (Taiwán: 哪裡). No cambia el orden.", "ja": "谁＝誰、什么＝何、哪儿＝どこ（台湾では哪裡）。語順は変えません。" },
      "ex": [
        { "h": "他是谁？", "p": "Tā shì shéi?", "t": { "en": "Who is he?", "ko": "그는 누구예요?", "es": "¿Quién es él?", "ja": "彼は誰ですか？" } },
        { "h": "这是什么？", "p": "Zhè shì shénme?", "t": { "en": "What is this?", "ko": "이게 뭐예요?", "es": "¿Qué es esto?", "ja": "これは何ですか？" } }
      ], "tier": "pro" },
    { "id": "pt-b-13", "level": "beginner", "formula": "[A] + 在 + [Place]", "pinyin": "[A] + zài + [Place]",
      "slot": { "en": "Place = 家, 学校, 酒店, 餐厅, 地铁站…", "ko": "Place 자리에 家, 学校, 酒店, 餐厅, 地铁站….", "es": "Place = 家, 学校, 酒店, 餐厅, 地铁站…", "ja": "Placeには家・学校・酒店・餐厅・地铁站…。" },
      "nuance": { "en": "在 + place = be at a place. Negative: 不在 (bú zài).", "ko": "在+장소는 ‘~에 있다’. 부정은 不在(bú zài).", "es": "在 + lugar = estar en un sitio. Negativo: 不在 (bú zài).", "ja": "在＋場所で「〜にいる」。否定は不在（bú zài）。" },
      "ex": [
        { "h": "我在学校。", "p": "Wǒ zài xuéxiào.", "t": { "en": "I'm at school.", "ko": "저는 학교에 있어요.", "es": "Estoy en la escuela.", "ja": "私は学校にいます。" } },
        { "h": "他不在家。", "p": "Tā bú zài jiā.", "t": { "en": "He's not at home.", "ko": "그는 집에 없어요.", "es": "Él no está en casa.", "ja": "彼は家にいません。" } }
      ], "tier": "pro" },
    { "id": "pt-b-14", "level": "beginner", "formula": "[Sentence] + 吗？", "pinyin": "[Sentence] + ma?",
      "slot": { "en": "Add 吗 to the end of any statement to make a yes/no question.", "ko": "평서문 끝에 吗를 붙이면 예·아니오 의문문이 돼요.", "es": "Añade 吗 al final de una oración para hacer una pregunta de sí/no.", "ja": "文の最後に吗を付けると「はい・いいえ」の質問になります。" },
      "nuance": { "en": "吗 turns a statement into a question. Don't add 吗 to a sentence that already has 什么/谁/哪儿.", "ko": "吗는 평서문을 의문문으로 바꿔요. 什么·谁·哪儿가 있는 문장에 또 붙이지 않아요.", "es": "吗 convierte una afirmación en pregunta. No se añade si ya hay 什么/谁/哪儿.", "ja": "吗は文を質問に変えます。什么・谁・哪儿がある文には付けません。" },
      "ex": [
        { "h": "你是第一次来中国吗？", "p": "Nǐ shì dì-yī cì lái Zhōngguó ma?", "t": { "en": "Is this your first time in China?", "ko": "중국 처음이세요?", "es": "¿Es tu primera vez en China?", "ja": "中国は初めてですか？" } },
        { "h": "这是你的吗？", "p": "Zhè shì nǐ de ma?", "t": { "en": "Is this yours?", "ko": "이거 당신 거예요?", "es": "¿Esto es tuyo?", "ja": "これはあなたのですか？" } }
      ], "tier": "pro" },
    { "id": "pt-b-15", "level": "beginner", "formula": "很 + [Adj]", "pinyin": "hěn + [Adj]",
      "slot": { "en": "Adjective = 好, 贵, 辣, 热, 远, 累…", "ko": "형용사 자리에 好, 贵, 辣, 热, 远, 累….", "es": "Adjetivo = 好, 贵, 辣, 热, 远, 累…", "ja": "形容詞には好・贵・辣・热・远・累…。" },
      "nuance": { "en": "很 is the quiet “to be” for adjectives: 这个菜很辣. Don't use 是 here.", "ko": "很는 형용사 앞의 ‘이다’ 역할: 这个菜很辣. 여기서 是는 쓰지 않아요.", "es": "很 es el “ser” silencioso para adjetivos: 这个菜很辣. No se usa 是.", "ja": "很は形容詞の「〜である」役：这个菜很辣。ここで是は使いません。" },
      "ex": [
        { "h": "这个菜很辣。", "p": "Zhège cài hěn là.", "t": { "en": "This dish is very spicy.", "ko": "이 요리 매워요.", "es": "Este plato es muy picante.", "ja": "この料理はとても辛いです。" } },
        { "h": "今天很热。", "p": "Jīntiān hěn rè.", "t": { "en": "It's very hot today.", "ko": "오늘 더워요.", "es": "Hoy hace mucho calor.", "ja": "今日はとても暑いです。" } }
      ], "tier": "pro" },
    { "id": "pt-b-16", "level": "beginner", "formula": "太 + [Adj] + 了", "pinyin": "tài + [Adj] + le",
      "slot": { "en": "Adjective = 贵, 冷, 热, 吵, 甜, 小…", "ko": "형용사 자리에 贵, 冷, 热, 吵, 甜, 小….", "es": "Adjetivo = 贵, 冷, 热, 吵, 甜, 小…", "ja": "形容詞には贵・冷・热・吵・甜・小…。" },
      "nuance": { "en": "太…了 = too…, with a complaint or surprise. 太好了! means “great!”", "ko": "太…了는 ‘너무 …하다’라는 불만·놀람. 太好了!는 ‘잘됐다!’.", "es": "太…了 = demasiado…, con queja o sorpresa. 太好了! = ¡genial!", "ja": "太…了は「…すぎる」という不満や驚き。太好了!は「よかった！」。" },
      "ex": [
        { "h": "太贵了！", "p": "Tài guì le!", "t": { "en": "Too expensive!", "ko": "너무 비싸요!", "es": "¡Demasiado caro!", "ja": "高すぎます！" } },
        { "h": "今天太冷了。", "p": "Jīntiān tài lěng le.", "t": { "en": "It's too cold today.", "ko": "오늘 너무 추워요.", "es": "Hoy hace demasiado frío.", "ja": "今日は寒すぎます。" } }
      ], "tier": "pro" },
    { "id": "pt-b-17", "level": "beginner", "formula": "不 + [Verb / Adj]", "pinyin": "bù + [Verb / Adj]",
      "slot": { "en": "Put 不 before the verb or adjective: 不吃, 不贵, 不懂.", "ko": "동사·형용사 앞에 不: 不吃, 不贵, 不懂.", "es": "Pon 不 delante del verbo o adjetivo: 不吃, 不贵, 不懂.", "ja": "動詞・形容詞の前に不：不吃・不贵・不懂。" },
      "nuance": { "en": "不 negates verbs and adjectives. Before a 4th tone it is pronounced bú (不要 bú yào).", "ko": "不는 동사·형용사를 부정해요. 4성 앞에서는 bú로 발음(不要 bú yào).", "es": "不 niega verbos y adjetivos. Ante un 4.º tono se pronuncia bú (不要 bú yào).", "ja": "不は動詞・形容詞を否定します。第4声の前ではbúと発音（不要 bú yào）。" },
      "ex": [
        { "h": "我不饿。", "p": "Wǒ bú è.", "t": { "en": "I'm not hungry.", "ko": "안 배고파요.", "es": "No tengo hambre.", "ja": "お腹すいていません。" } },
        { "h": "他不喝咖啡。", "p": "Tā bù hē kāfēi.", "t": { "en": "He doesn't drink coffee.", "ko": "그는 커피를 안 마셔요.", "es": "Él no bebe café.", "ja": "彼はコーヒーを飲みません。" } }
      ], "tier": "pro" },
    { "id": "pt-b-18", "level": "beginner", "formula": "会 + [Verb]", "pinyin": "huì + [Verb]",
      "slot": { "en": "Verb = a learned skill: 说中文, 游泳, 开车, 做菜…", "ko": "동사 자리에 배운 기술: 说中文, 游泳, 开车, 做菜….", "es": "Verbo = una habilidad aprendida: 说中文, 游泳, 开车, 做菜…", "ja": "動詞には身につけた技能：说中文・游泳・开车・做菜…。" },
      "nuance": { "en": "会 = know how to (learned). For ability or permission right now, use 能 or 可以.", "ko": "会는 ‘배워서 할 줄 알다’. 지금 가능·허락은 能·可以를 써요.", "es": "会 = saber hacer algo aprendido. Para poder o permiso ahora, usa 能 o 可以.", "ja": "会は「習ってできる」。今の可能や許可には能・可以を使います。" },
      "ex": [
        { "h": "我会说一点中文。", "p": "Wǒ huì shuō yìdiǎn Zhōngwén.", "t": { "en": "I can speak a little Chinese.", "ko": "중국어를 조금 할 수 있어요.", "es": "Puedo hablar un poco de chino.", "ja": "中国語を少し話せます。" } },
        { "h": "你会游泳吗？", "p": "Nǐ huì yóuyǒng ma?", "t": { "en": "Can you swim?", "ko": "수영할 수 있어요?", "es": "¿Sabes nadar?", "ja": "泳げますか？" } }
      ], "tier": "pro" },
    { "id": "pt-b-19", "level": "beginner", "formula": "能 + [Verb]", "pinyin": "néng + [Verb]",
      "slot": { "en": "Verb = anything you are able to do right now: 帮, 来, 用, 去.", "ko": "지금 할 수 있는 일: 帮, 来, 用, 去.", "es": "Verbo = algo que puedes hacer ahora: 帮, 来, 用, 去.", "ja": "今できること：帮・来・用・去。" },
      "nuance": { "en": "能 = be able to / allowed to right now. Negative: 不能.", "ko": "能는 ‘지금 할 수 있다·해도 된다’. 부정은 不能.", "es": "能 = poder ahora mismo (capacidad o permiso). Negativo: 不能.", "ja": "能は「今できる・許可されている」。否定は不能。" },
      "ex": [
        { "h": "我能帮你。", "p": "Wǒ néng bāng nǐ.", "t": { "en": "I can help you.", "ko": "제가 도와드릴 수 있어요.", "es": "Puedo ayudarte.", "ja": "手伝えます。" } },
        { "h": "这里不能刷卡。", "p": "Zhèlǐ bù néng shuākǎ.", "t": { "en": "You can't pay by card here.", "ko": "여기선 카드가 안 돼요.", "es": "Aquí no se puede pagar con tarjeta.", "ja": "ここではカードが使えません。" } }
      ], "tier": "pro" },
    { "id": "pt-b-20", "level": "beginner", "formula": "可以 + [Verb]", "pinyin": "kěyǐ + [Verb]",
      "slot": { "en": "Verb = the action you're asking permission for: 进来, 坐, 用…", "ko": "Verb 자리에 허락을 묻는 행동: 进来, 坐, 用….", "es": "Verbo = la acción para la que pides permiso: 进来, 坐, 用…", "ja": "動詞には許可を求める行動：进来・坐・用…。" },
      "nuance": { "en": "可以 = may / can. 可以…吗？ is the polite way to ask permission or for help.", "ko": "可以는 ‘~해도 된다’. 可以…吗?는 허락·도움을 청하는 공손한 표현.", "es": "可以 = se puede / puedo. 可以…吗？ es la forma cortés de pedir permiso o ayuda.", "ja": "可以は「〜してよい」。可以…吗？が許可やお願いの丁寧な形です。" },
      "ex": [
        { "h": "我可以进来吗？", "p": "Wǒ kěyǐ jìnlái ma?", "t": { "en": "May I come in?", "ko": "들어가도 돼요?", "es": "¿Puedo entrar?", "ja": "入ってもいいですか？" } },
        { "h": "可以刷卡吗？", "p": "Kěyǐ shuākǎ ma?", "t": { "en": "Can I pay by card?", "ko": "카드로 결제돼요?", "es": "¿Puedo pagar con tarjeta?", "ja": "カードは使えますか？" } }
      ], "tier": "pro" },
    { "id": "pt-b-21", "level": "beginner", "formula": "请 + [Verb]", "pinyin": "qǐng + [Verb]",
      "slot": { "en": "Verb = 坐, 等, 看, 进, 说…", "ko": "동사 자리에 坐, 等, 看, 进, 说….", "es": "Verbo = 坐, 等, 看, 进, 说…", "ja": "動詞には坐・等・看・进・说…。" },
      "nuance": { "en": "请 + verb = please do. One word that makes any request polite.", "ko": "请+동사는 ‘~해 주세요’. 어떤 부탁든 공손하게 만드는 한 글자.", "es": "请 + verbo = por favor. Una palabra que hace cortés cualquier petición.", "ja": "请＋動詞で「〜してください」。どんなお願いも丁寧にする一言。" },
      "ex": [
        { "h": "请坐。", "p": "Qǐng zuò.", "t": { "en": "Please sit down.", "ko": "앉으세요.", "es": "Siéntese, por favor.", "ja": "どうぞお座りください。" } },
        { "h": "请等一下。", "p": "Qǐng děng yíxià.", "t": { "en": "Please wait a moment.", "ko": "잠깐만 기다려 주세요.", "es": "Espere un momento, por favor.", "ja": "少しお待ちください。" } }
      ], "tier": "pro" },
    { "id": "pt-b-22", "level": "beginner", "formula": "不要 + [Verb]", "pinyin": "bú yào + [Verb]",
      "slot": { "en": "Verb = what you don't want done or said: 走, 说, 动…", "ko": "Verb 자리에 원하지 않는 행동: 走, 说, 动….", "es": "Verbo = lo que no quieres que se haga o diga: 走, 说, 动…", "ja": "動詞にはしてほしくないこと：走・说・动…。" },
      "nuance": { "en": "不要 + verb = don't. For ordering without an ingredient it's 不要 + noun (不要辣, no chili).", "ko": "不要+동사는 ‘~하지 마’. 재료를 뺄 땐 不要+명사(不要辣).", "es": "不要 + verbo = no…. Para pedir sin un ingrediente: 不要 + sustantivo (不要辣).", "ja": "不要＋動詞で「…しないで」。具なし注文は不要＋名詞（不要辣）。" },
      "ex": [
        { "h": "不要辣。", "p": "Bú yào là.", "t": { "en": "Not spicy, please.", "ko": "맵지 않게 해 주세요.", "es": "Sin picante, por favor.", "ja": "辛くしないでください。" } },
        { "h": "不要走！", "p": "Bú yào zǒu!", "t": { "en": "Don't go!", "ko": "가지 마!", "es": "¡No te vayas!", "ja": "行かないで！" } }
      ], "tier": "pro" },
    { "id": "pt-b-23", "level": "beginner", "formula": "[Number] + 量词", "pinyin": "[Number] + measure word",
      "slot": { "en": "Number + 个/杯/张/位/瓶/碗… + noun: 一个汉堡, 两杯水, 三张票.", "ko": "숫자+个/杯/张/位/瓶/碗…+명사: 一个汉堡, 两杯水, 三张票.", "es": "Número + 个/杯/张/位/瓶/碗… + sustantivo: 一个汉堡, 两杯水.", "ja": "数＋个/杯/张/位/瓶/碗…＋名詞：一个汉堡・两杯水・三张票。" },
      "nuance": { "en": "Every noun needs a measure word after a number. 个 is the all-purpose one.", "ko": "숫자 뒤에는 양사가 꼭 필요해요. 个가 만능 양사예요.", "es": "Todo sustantivo necesita clasificador tras el número; 个 sirve para casi todo.", "ja": "数詞の後には量詞が必要。个が万能量詞です。" },
      "ex": [
        { "h": "我要一个汉堡。", "p": "Wǒ yào yí ge hànbǎo.", "t": { "en": "I'd like one burger.", "ko": "햄버거 하나 주세요.", "es": "Quiero una hamburguesa.", "ja": "ハンバーガーを1つください。" } },
        { "h": "给我两杯水。", "p": "Gěi wǒ liǎng bēi shuǐ.", "t": { "en": "Two glasses of water, please.", "ko": "물 두 잔 주세요.", "es": "Dame dos vasos de agua.", "ja": "水を2杯ください。" } }
      ], "tier": "pro" },
    { "id": "pt-b-24", "level": "beginner", "formula": "几 + 量词", "pinyin": "jǐ + measure word",
      "slot": { "en": "几 + 个/张/位/点: 几个人, 几张票, 现在几点.", "ko": "几+个/张/位/点: 几个人, 几张票, 现在几点.", "es": "几 + 个/张/位/点: 几个人, 几张票, 现在几点.", "ja": "几＋个/张/位/点：几个人・几张票・现在几点。" },
      "nuance": { "en": "几 asks for a small number (usually under 10). 现在几点？ = what time? 多少 is for bigger numbers.", "ko": "几는 작은 수(보통 10 미만)를 물어요. 现在几点?는 ‘지금 몇 시?’, 큰 수는 多少.", "es": "几 pregunta por un número pequeño (menos de 10). 现在几点？ = ¿qué hora? 多少, para números grandes.", "ja": "几は小さい数（おおむね10未満）を聞きます。现在几点？で「今何時？」。大きい数は多少。" },
      "ex": [
        { "h": "现在几点？", "p": "Xiànzài jǐ diǎn?", "t": { "en": "What time is it now?", "ko": "지금 몇 시예요?", "es": "¿Qué hora es ahora?", "ja": "今何時ですか？" } },
        { "h": "你有几个孩子？", "p": "Nǐ yǒu jǐ ge háizi?", "t": { "en": "How many children do you have?", "ko": "아이가 몇 명이에요?", "es": "¿Cuántos hijos tienes?", "ja": "お子さんは何人いますか？" } }
      ], "tier": "pro" },
    { "id": "pt-b-25", "level": "beginner", "formula": "什么时候 + [Verb]", "pinyin": "shénme shíhou + [Verb]",
      "slot": { "en": "Verb = 来, 出发, 开门, 回去…", "ko": "동사 자리에 来, 出发, 开门, 回去….", "es": "Verbo = 来, 出发, 开门, 回去…", "ja": "動詞には来・出发・开门・回去…。" },
      "nuance": { "en": "什么时候 = when. Like 什么, it sits where the answer would go.", "ko": "什么时候는 ‘언제’. 什么처럼 답이 들어갈 자리에 와요.", "es": "什么时候 = cuándo. Como 什么, va donde iría la respuesta.", "ja": "什么时候は「いつ」。什么と同じく答えが入る位置に置きます。" },
      "ex": [
        { "h": "你什么时候来？", "p": "Nǐ shénme shíhou lái?", "t": { "en": "When are you coming?", "ko": "언제 와요?", "es": "¿Cuándo vienes?", "ja": "いつ来ますか？" } },
        { "h": "我们什么时候出发？", "p": "Wǒmen shénme shíhou chūfā?", "t": { "en": "When are we leaving?", "ko": "우리 언제 출발해요?", "es": "¿Cuándo salimos?", "ja": "私たちはいつ出発しますか？" } }
      ], "tier": "pro" },
    { "id": "pt-b-26", "level": "beginner", "formula": "怎么 + [Verb]", "pinyin": "zěnme + [Verb]",
      "slot": { "en": "Verb = 走, 去, 用, 说, 做…", "ko": "동사 자리에 走, 去, 用, 说, 做….", "es": "Verbo = 走, 去, 用, 说, 做…", "ja": "動詞には走・去・用・说・做…。" },
      "nuance": { "en": "怎么 = how. 怎么走？ asks for directions; 怎么说？ asks how to say a word.", "ko": "怎么는 ‘어떻게’. 怎么走?는 길 묻기, 怎么说?는 ‘어떻게 말해요?’.", "es": "怎么 = cómo. 怎么走？ pide indicaciones; 怎么说？ pregunta cómo se dice algo.", "ja": "怎么は「どう」。怎么走？で道を尋ね、怎么说？で「どう言う？」。" },
      "ex": [
        { "h": "这个怎么用？", "p": "Zhège zěnme yòng?", "t": { "en": "How do you use this?", "ko": "이거 어떻게 써요?", "es": "¿Cómo se usa esto?", "ja": "これはどう使いますか？" } },
        { "h": "这个字怎么说？", "p": "Zhège zì zěnme shuō?", "t": { "en": "How do you say this character?", "ko": "이 글자 어떻게 말해요?", "es": "¿Cómo se dice este carácter?", "ja": "この漢字はどう言いますか？" } }
      ], "tier": "pro" },
    { "id": "pt-b-27", "level": "beginner", "formula": "为什么 + [Sentence]", "pinyin": "wèishénme + [Sentence]",
      "slot": { "en": "Follow 为什么 with any statement you're curious about.", "ko": "왜 궁금한 문장이면 뭐든 为什么 뒤에 붙여요.", "es": "Tras 为什么 pon cualquier afirmación que te intrigue.", "ja": "为什么の後に、気になる文をそのまま置きます。" },
      "nuance": { "en": "为什么 = why. The verb stays in its normal place: 你为什么学中文？", "ko": "为什么는 ‘왜’. 동사는 평소 자리에 그대로 있어요: 你为什么学中文?", "es": "为什么 = por qué. El verbo se queda en su sitio: 你为什么学中文？", "ja": "为什么は「なぜ」。動詞は普通の位置のまま：你为什么学中文？" },
      "ex": [
        { "h": "你为什么学中文？", "p": "Nǐ wèishénme xué Zhōngwén?", "t": { "en": "Why do you learn Chinese?", "ko": "왜 중국어를 배워요?", "es": "¿Por qué estudias chino?", "ja": "なぜ中国語を勉強していますか？" } },
        { "h": "为什么这么贵？", "p": "Wèishénme zhème guì?", "t": { "en": "Why is it so expensive?", "ko": "왜 이렇게 비싸요?", "es": "¿Por qué es tan caro?", "ja": "なぜこんなに高いですか？" } }
      ], "tier": "pro" },
    { "id": "pt-b-28", "level": "beginner", "formula": "因为 + [Reason]，所以 + [Result]", "pinyin": "yīnwèi + [Reason], suǒyǐ + [Result]",
      "slot": { "en": "因为 introduces the reason; 所以 introduces the result.", "ko": "因为 뒤에는 이유, 所以 뒤에는 결과가 와요.", "es": "因为 presenta la causa; 所以, el resultado.", "ja": "因为の後に理由、所以の後に結果が来ます。" },
      "nuance": { "en": "English uses “because” or “so”, not both. Chinese pairs them naturally — though speech often drops 所以.", "ko": "영어는 because나 so 하나만 쓰지만 중국어는 짝으로 써요. 구어에서는 所以를 자주 생략해요.", "es": "En español se usa “porque” o “así que”, no ambos. En chino van en pareja, aunque al hablar se omite 所以.", "ja": "英語は because か so の片方だけですが、中国語はセットで使います。話し言葉では所以を省きがちです。" },
      "ex": [
        { "h": "因为下雨，所以我们不去了。", "p": "Yīnwèi xiàyǔ, suǒyǐ wǒmen bú qù le.", "t": { "en": "Because it's raining, we're not going.", "ko": "비가 와서 우리 안 가요.", "es": "Como está lloviendo, no vamos.", "ja": "雨が降っているので、私たちは行きません。" } },
        { "h": "因为我饿了，所以想吃饭。", "p": "Yīnwèi wǒ è le, suǒyǐ xiǎng chīfàn.", "t": { "en": "Because I'm hungry, I want to eat.", "ko": "배가 고파서 밥 먹고 싶어요.", "es": "Como tengo hambre, quiero comer.", "ja": "お腹がすいたので、ご飯を食べたいです。" } }
      ], "tier": "pro" },
    { "id": "pt-b-29", "level": "beginner", "formula": "[A] + 和 + [B]", "pinyin": "[A] + hé + [B]",
      "slot": { "en": "Use 和 to join two nouns: A 和 B.", "ko": "명사 두 개를 이을 때 和: A 和 B.", "es": "Usa 和 para unir dos sustantivos: A 和 B.", "ja": "名詞2つをつなぐときは和：A 和 B。" },
      "nuance": { "en": "和 = and / with, but only between nouns. To join verbs or sentences, start a new sentence.", "ko": "和는 ‘~와/과’, 명사 사이에만 써요. 동사·문장은 새 문장으로 이어요.", "es": "和 = y / con, pero solo entre sustantivos. Para unir verbos u oraciones, empieza otra.", "ja": "和は「と・一緒に」で名詞の間にだけ使います。動詞や文は新しい文にします。" },
      "ex": [
        { "h": "我和朋友去吃饭。", "p": "Wǒ hé péngyou qù chīfàn.", "t": { "en": "I'm going to eat with a friend.", "ko": "친구와 밥 먹으러 가요.", "es": "Voy a comer con un amigo.", "ja": "友達とご飯を食べに行きます。" } },
        { "h": "我要咖啡和面包。", "p": "Wǒ yào kāfēi hé miànbāo.", "t": { "en": "I'd like coffee and bread.", "ko": "커피와 빵 주세요.", "es": "Quiero café y pan.", "ja": "コーヒーとパンをください。" } }
      ], "tier": "pro" },
    { "id": "pt-b-30", "level": "beginner", "formula": "[Subject] + 也 + [Verb]", "pinyin": "[Subject] + yě + [Verb]",
      "slot": { "en": "Put 也 before the verb or adjective: 我也是, 我也去.", "ko": "也는 동사·형용사 앞에: 我也是, 我也去.", "es": "Pon 也 delante del verbo o adjetivo: 我也是, 我也去.", "ja": "也は動詞・形容詞の前：我也是・我也去。" },
      "nuance": { "en": "也 = also / too. It comes before the verb, never at the end of the sentence.", "ko": "也는 ‘또한’. 동사 앞에 오고 문장 끝에는 오지 않아요.", "es": "也 = también. Va antes del verbo, nunca al final.", "ja": "也は「も」。動詞の前に置き、文末には来ません。" },
      "ex": [
        { "h": "我也是学生。", "p": "Wǒ yě shì xuésheng.", "t": { "en": "I'm a student too.", "ko": "저도 학생이에요.", "es": "Yo también soy estudiante.", "ja": "私も学生です。" } },
        { "h": "我也想去。", "p": "Wǒ yě xiǎng qù.", "t": { "en": "I want to go too.", "ko": "저도 가고 싶어요.", "es": "Yo también quiero ir.", "ja": "私も行きたいです。" } }
      ], "tier": "pro" },
    { "id": "pt-b-31", "level": "beginner", "formula": "[Subject] + 都 + [Verb]", "pinyin": "[Subject] + dōu + [Verb]",
      "slot": { "en": "Subject = 我们, 这两个, 大家…; 都 goes after it and before the verb.", "ko": "주어(我们, 这两个, 大家…) 뒤, 동사 앞에 都.", "es": "Sujeto = 我们, 这两个, 大家…; 都 va después y antes del verbo.", "ja": "主語（我们・这两个・大家…）の後、動詞の前に都。" },
      "nuance": { "en": "都 = all / both. Always after the subject: 我们都要水, never 都我们.", "ko": "都는 ‘모두’. 항상 주어 뒤: 我们都要水, 都我们은 틀려요.", "es": "都 = todos / ambos. Siempre después del sujeto: 我们都要水.", "ja": "都は「みな・両方」。必ず主語の後：我们都要水。" },
      "ex": [
        { "h": "我们都要水。", "p": "Wǒmen dōu yào shuǐ.", "t": { "en": "We all want water.", "ko": "우리 다 물을 원해요.", "es": "Todos queremos agua.", "ja": "私たちはみんな水が欲しいです。" } },
        { "h": "这两个都很好吃。", "p": "Zhè liǎng ge dōu hěn hǎochī.", "t": { "en": "Both of these are delicious.", "ko": "이 두 개 다 맛있어요.", "es": "Los dos están deliciosos.", "ja": "この2つはどちらも美味しいです。" } }
      ], "tier": "pro" },
    { "id": "pt-b-32", "level": "beginner", "formula": "[Subject] + 还 + [Verb]", "pinyin": "[Subject] + hái + [Verb]",
      "slot": { "en": "还 + verb = still / also / one more: 还要, 还在, 还有.", "ko": "还+동사는 ‘아직·또·더’: 还要, 还在, 还有.", "es": "还 + verbo = todavía / más: 还要, 还在, 还有.", "ja": "还＋動詞で「まだ・もう一つ」：还要・还在・还有。" },
      "nuance": { "en": "还 = still or “in addition”. 我还要一杯 = one more, please.", "ko": "还는 ‘아직’ 또는 ‘더’. 我还要一杯는 ‘한 잔 더요’.", "es": "还 = todavía o “además”. 我还要一杯 = otra más, por favor.", "ja": "还は「まだ」か「さらに」。我还要一杯で「もう1杯ください」。" },
      "ex": [
        { "h": "我还要一杯。", "p": "Wǒ hái yào yì bēi.", "t": { "en": "I'd like one more cup.", "ko": "한 잔 더요.", "es": "Quiero otra copa.", "ja": "もう1杯ください。" } },
        { "h": "他还在睡觉。", "p": "Tā hái zài shuìjiào.", "t": { "en": "He's still sleeping.", "ko": "그는 아직 자고 있어요.", "es": "Él todavía está durmiendo.", "ja": "彼はまだ寝ています。" } }
      ], "tier": "pro" },
    { "id": "pt-b-33", "level": "beginner", "formula": "[Subject] + 只 + [Verb]", "pinyin": "[Subject] + zhǐ + [Verb]",
      "slot": { "en": "Put 只 before the verb: 只要 (only want), 只待 (only stay).", "ko": "동사 앞에 只: 只要(…만 원하다), 只待(…만 머물다).", "es": "Pon 只 antes del verbo: 只要 (solo querer), 只待 (solo quedarse).", "ja": "動詞の前に只：只要（〜だけ欲しい）・只待（〜だけ滞在）。" },
      "nuance": { "en": "只 = only. It goes before the verb: 我只待两天.", "ko": "只는 ‘오직’. 동사 앞에 와요: 我只待两天.", "es": "只 = solo. Va antes del verbo: 我只待两天.", "ja": "只は「だけ」。動詞の前に置きます：我只待两天。" },
      "ex": [
        { "h": "我只要这个。", "p": "Wǒ zhǐ yào zhège.", "t": { "en": "I only want this one.", "ko": "이것만 주세요.", "es": "Solo quiero este.", "ja": "これだけ欲しいです。" } },
        { "h": "我只待两天。", "p": "Wǒ zhǐ dāi liǎng tiān.", "t": { "en": "I'm only staying two days.", "ko": "이틀만 머물러요.", "es": "Solo me quedo dos días.", "ja": "2日だけ滞在します。" } }
      ], "tier": "pro" },
    { "id": "pt-b-34", "level": "beginner", "formula": "有一点(儿) + [Adj]", "pinyin": "yǒu yìdiǎn(r) + [Adj]",
      "slot": { "en": "Adjective = 累, 贵, 辣, 热, 远…", "ko": "형용사 자리에 累, 贵, 辣, 热, 远….", "es": "Adjetivo = 累, 贵, 辣, 热, 远…", "ja": "形容詞には累・贵・辣・热・远…。" },
      "nuance": { "en": "有一点(儿) + adjective = a little…, often about something unwelcome. In speech people just say 有点.", "ko": "有一点(儿)+형용사는 ‘조금 …하다’ — 반갑지 않은 것에 주로. 구어에서는 有点만 많이 써요.", "es": "有一点(儿) + adjetivo = un poco…, a menudo algo molesto. Al hablar se dice solo 有点.", "ja": "有一点(儿)＋形容詞で「少し…」。好ましくないことに使います。口語では有点だけが多いです。" },
      "ex": [
        { "h": "我有一点累。", "p": "Wǒ yǒu yìdiǎn lèi.", "t": { "en": "I'm a little tired.", "ko": "좀 피곤해요.", "es": "Estoy un poco cansado/a.", "ja": "少し疲れています。" } },
        { "h": "这个有点辣。", "p": "Zhège yǒudiǎn là.", "t": { "en": "This is a bit spicy.", "ko": "이거 좀 매워요.", "es": "Esto está un poco picante.", "ja": "これは少し辛いです。" } }
      ], "tier": "pro" },
    { "id": "pt-b-35", "level": "beginner", "formula": "[Verb] + 一下", "pinyin": "[Verb] + yíxià",
      "slot": { "en": "Verb = 等, 看, 问, 试, 用…", "ko": "동사 자리에 等, 看, 问, 试, 用….", "es": "Verbo = 等, 看, 问, 试, 用…", "ja": "動詞には等・看・问・试・用…。" },
      "nuance": { "en": "一下 makes a verb short and soft: “just a moment / have a quick…”. 等一下 = wait a sec.", "ko": "一下는 동사를 짧고 부드럽게 해요: ‘잠깐/살짝 …하다’. 等一下은 ‘잠깐만’.", "es": "一下 acorta y suaviza el verbo: “un momento / un rato”. 等一下 = espera un segundo.", "ja": "一下で動詞が短くやわらかく：ちょっと…する。等一下で「ちょっと待って」。" },
      "ex": [
        { "h": "等一下。", "p": "Děng yíxià.", "t": { "en": "Wait a moment.", "ko": "잠깐만요.", "es": "Espera un momento.", "ja": "ちょっと待って。" } },
        { "h": "我看一下。", "p": "Wǒ kàn yíxià.", "t": { "en": "Let me take a look.", "ko": "제가 좀 볼게요.", "es": "Déjame ver.", "ja": "ちょっと見ます。" } }
      ], "tier": "pro" },
    { "id": "pt-b-36", "level": "beginner", "formula": "[Noun] + 在哪儿？", "pinyin": "[Noun] + zài nǎr?",
      "slot": { "en": "Noun = the place you're looking for: 洗手间, 地铁站, 酒店…", "ko": "찾는 장소: 洗手间, 地铁站, 酒店….", "es": "Sustantivo = el lugar que buscas: 洗手间, 地铁站, 酒店…", "ja": "探している場所：洗手间・地铁站・酒店…。" },
      "nuance": { "en": "在哪儿 = where is… (Mainland). In Taiwan you'll hear 在哪裡 (zài nǎlǐ).", "ko": "在哪儿는 ‘어디에 있어요?’(본토). 대만에서는 在哪裡(zài nǎlǐ).", "es": "在哪儿 = ¿dónde está…? (China continental). En Taiwán oirás 在哪裡.", "ja": "在哪儿で「どこにありますか」（本土）。台湾では在哪裡。" },
      "ex": [
        { "h": "洗手间在哪儿？", "p": "Xǐshǒujiān zài nǎr?", "t": { "en": "Where's the restroom?", "ko": "화장실이 어디예요?", "es": "¿Dónde está el baño?", "ja": "お手洗いはどこですか？" } },
        { "h": "最近的地铁站在哪儿？", "p": "Zuìjìn de dìtiězhàn zài nǎr?", "t": { "en": "Where's the nearest subway station?", "ko": "가장 가까운 지하철역이 어디예요?", "es": "¿Dónde está la estación de metro más cercana?", "ja": "一番近い地下鉄の駅はどこですか？" } }
      ], "tier": "pro" },
    { "id": "pt-b-37", "level": "beginner", "formula": "对 / 不是", "pinyin": "duì / bú shì",
      "slot": { "en": "对 = right, yes; 不是 = no, it isn't.", "ko": "对는 ‘맞아요’, 不是는 ‘아니에요’.", "es": "对 = sí, correcto; 不是 = no, no es.", "ja": "对は「そう・はい」、不是は「いいえ、違う」。" },
      "nuance": { "en": "Answer a yes/no question with 对 or 是 for yes, 不是 for no. 不对 means “that's not right”.", "ko": "예·아니오 질문에는 对·是로 긍정, 不是로 부정해요. 不对는 ‘그건 아니야’.", "es": "Responde sí/no con 对 o 是 para sí, 不是 para no. 不对 = “eso no es correcto”.", "ja": "はい・いいえの質問には对か是で肯定、不是で否定。不对は「それは違う」。" },
      "ex": [
        { "h": "对，是我。", "p": "Duì, shì wǒ.", "t": { "en": "Yes, that's me.", "ko": "네, 저예요.", "es": "Sí, soy yo.", "ja": "はい、私です。" } },
        { "h": "不是，他不是老师。", "p": "Bú shì, tā bú shì lǎoshī.", "t": { "en": "No, he isn't a teacher.", "ko": "아니요, 그는 선생님이 아니에요.", "es": "No, él no es profesor.", "ja": "いいえ、彼は先生ではありません。" } }
      ], "tier": "pro" },
    { "id": "pt-b-38", "level": "beginner", "formula": "[Suggestion]，好吗？ / 好不好？", "pinyin": "[Suggestion], hǎo ma? / hǎo bu hǎo?",
      "slot": { "en": "Put it at the end of a suggestion: 我们走吧，好吗？", "ko": "제안 문장 끝에 붙여요: 我们走吧，好吗?", "es": "Ponlo al final de una propuesta: 我们走吧，好吗？", "ja": "提案の文末に付けます：我们走吧，好吗？" },
      "nuance": { "en": "Tag questions that invite agreement — “okay?”. 好不好 is a little more casual.", "ko": "동의를 구하는 꼬리 질문 ‘괜찮죠?’. 好不好가 조금 더 편한 말이에요.", "es": "Coletillas que buscan acuerdo: “¿vale?”. 好不好 es más informal.", "ja": "同意を求める「いいですか？」。好不好は少しくだけた言い方です。" },
      "ex": [
        { "h": "我们明天见，好吗？", "p": "Wǒmen míngtiān jiàn, hǎo ma?", "t": { "en": "Let's meet tomorrow, okay?", "ko": "우리 내일 만나요, 괜찮죠?", "es": "Nos vemos mañana, ¿vale?", "ja": "明日会いましょう、いいですか？" } },
        { "h": "一起去，好不好？", "p": "Yìqǐ qù, hǎo bu hǎo?", "t": { "en": "Let's go together, okay?", "ko": "같이 가요, 어때요?", "es": "Vamos juntos, ¿sí?", "ja": "一緒に行きましょう、いい？" } }
      ], "tier": "pro" },
    { "id": "pt-b-39", "level": "beginner", "formula": "从 + [A] + 到 + [B]", "pinyin": "cóng + [A] + dào + [B]",
      "slot": { "en": "A and B are places or times: 从这儿到机场, 从早上到晚上.", "ko": "A·B 자리에 장소·시간: 从这儿到机场, 从早上到晚上.", "es": "A y B son lugares u horas: 从这儿到机场, 从早上到晚上.", "ja": "AとBには場所や時間：从这儿到机场・从早上到晚上。" },
      "nuance": { "en": "从…到… = from A to B, for both places and times.", "ko": "从…到…는 ‘A에서 B까지’ — 장소·시간 모두.", "es": "从…到… = de A a B, tanto lugares como tiempos.", "ja": "从…到…で「AからBまで」。場所にも時間にも使います。" },
      "ex": [
        { "h": "从这儿到机场多久？", "p": "Cóng zhèr dào jīchǎng duōjiǔ?", "t": { "en": "How long from here to the airport?", "ko": "여기서 공항까지 얼마나 걸려요?", "es": "¿Cuánto se tarda de aquí al aeropuerto?", "ja": "ここから空港までどのくらいですか？" } },
        { "h": "我从早上到晚上都在忙。", "p": "Wǒ cóng zǎoshang dào wǎnshang dōu zài máng.", "t": { "en": "I'm busy from morning to night.", "ko": "아침부터 저녁까지 계속 바빠요.", "es": "Estoy ocupado/a de la mañana a la noche.", "ja": "朝から晩までずっと忙しいです。" } }
      ], "tier": "pro" },
    { "id": "pt-b-40", "level": "beginner", "formula": "[Verb] + 不 + [Verb]？", "pinyin": "[Verb] + bu + [Verb]?",
      "slot": { "en": "Repeat the verb with 不 in the middle: 去不去? 好不好? 是不是?", "ko": "동사를 不와 함께 두 번: 去不去? 好不好? 是不是?", "es": "Repite el verbo con 不 en medio: 去不去? 好不好? 是不是?", "ja": "動詞を不で挟んで繰り返す：去不去? 好不好? 是不是?" },
      "nuance": { "en": "The A-not-A question: shorter and more spoken than 吗-questions, same meaning as …吗？", "ko": "A-不-A 의문문: 吗 의문문보다 짧고 입말답고 뜻은 같아요.", "es": "La pregunta A-no-A: más corta y hablada que la de 吗, mismo significado que …吗？", "ja": "A不A 疑問文：吗の質問より短く話し言葉的で、意味は…吗？と同じです。" },
      "ex": [
        { "h": "你去不去？", "p": "Nǐ qù bu qù?", "t": { "en": "Are you going or not?", "ko": "갈 거예요, 안 갈 거예요?", "es": "¿Vas o no?", "ja": "行くの、行かないの？" } },
        { "h": "这个好不好？", "p": "Zhège hǎo bu hǎo?", "t": { "en": "Is this one good?", "ko": "이거 괜찮아요?", "es": "¿Está bueno esto?", "ja": "これはいいですか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-01", "level": "travel", "formula": "[Place] + 怎么走？", "pinyin": "[Place] + zěnme zǒu?",
      "slot": { "en": "Place = 地铁站, 机场, 酒店, 这条街…", "ko": "Place 자리에 地铁站, 机场, 酒店, 这条街….", "es": "Lugar = 地铁站, 机场, 酒店, 这条街…", "ja": "Placeには地铁站・机场・酒店・这条街…。" },
      "nuance": { "en": "The most natural way to ask for directions: “how do I get to…?”. In a taxi just say 去[Place].", "ko": "길 물을 때 가장 자연스러운 말: ‘…어떻게 가요?’ 택시에서는 去[Place]면 돼요.", "es": "La forma más natural de pedir indicaciones: “¿cómo llego a…?”. En taxi basta con 去[Place].", "ja": "道を聞くときの定番「…へはどう行きますか？」。タクシーでは去[Place]でOK。" },
      "ex": [
        { "h": "请问，地铁站怎么走？", "p": "Qǐngwèn, dìtiězhàn zěnme zǒu?", "t": { "en": "Excuse me, how do I get to the subway station?", "ko": "실례합니다, 지하철역 어떻게 가요?", "es": "Disculpe, ¿cómo llego a la estación de metro?", "ja": "すみません、地下鉄の駅はどう行きますか？" } },
        { "h": "从这儿去机场怎么走？", "p": "Cóng zhèr qù jīchǎng zěnme zǒu?", "t": { "en": "How do I get to the airport from here?", "ko": "여기서 공항 어떻게 가요?", "es": "¿Cómo voy al aeropuerto desde aquí?", "ja": "ここから空港へはどう行きますか？" } }
      ], "tier": "sample" },
    { "id": "pt-t-02", "level": "travel", "formula": "[Place] + 怎么去？", "pinyin": "[Place] + zěnme qù?",
      "slot": { "en": "Place = 火车站, 市中心, 机场… ask about the transport option.", "ko": "Place 자리에 火车站, 市中心, 机场… 이동 수단을 묻는 말.", "es": "Lugar = 火车站, 市中心, 机场… pregunta por el medio de transporte.", "ja": "Placeには火车站・市中心・机场…。移動手段を尋ねる表現。" },
      "nuance": { "en": "Asks “how to go there” (metro? taxi? bus?). Answers often start with 坐地铁 / 打车.", "ko": "‘어떻게 가요?’(지하철? 택시? 버스?). 대답은 보통 坐地铁·打车로 시작해요.", "es": "Pregunta “cómo ir” (¿metro? ¿taxi? ¿autobús?). Suelen responder 坐地铁 o 打车.", "ja": "「どうやって行く？」（地下鉄？タクシー？）。答えは坐地铁や打车から始まります。" },
      "ex": [
        { "h": "火车站怎么去？", "p": "Huǒchēzhàn zěnme qù?", "t": { "en": "How do I get to the train station?", "ko": "기차역 어떻게 가요?", "es": "¿Cómo voy a la estación de tren?", "ja": "駅へはどう行きますか？" } },
        { "h": "市中心怎么去比较快？", "p": "Shì zhōngxīn zěnme qù bǐjiào kuài?", "t": { "en": "What's the fastest way downtown?", "ko": "시내에 어떻게 가는 게 빨라요?", "es": "¿Cómo se llega más rápido al centro?", "ja": "中心街へはどう行くのが早いですか？" } }
      ], "tier": "sample" },
    { "id": "pt-t-03", "level": "travel", "formula": "到 + [Place] + 多少钱？", "pinyin": "dào + [Place] + duōshao qián?",
      "slot": { "en": "Place = taxi destination: 机场, 酒店, 火车站…", "ko": "택시 목적지: 机场, 酒店, 火车站….", "es": "Lugar = destino del taxi: 机场, 酒店, 火车站…", "ja": "Placeにはタクシーの行き先：机场・酒店・火车站…。" },
      "nuance": { "en": "Ask a taxi driver the fare before getting in. Mainland taxis should run the meter (打表).", "ko": "택시에 타기 전에 요금을 물어보세요. 본토 택시는 미터기(打表)가 기본이에요.", "es": "Pregunta al taxista el precio antes de subir. En la China continental debe usar taxímetro (打表).", "ja": "タクシーに乗る前に運賃を確認。本土のタクシーはメーター制（打表）です。" },
      "ex": [
        { "h": "到机场多少钱？", "p": "Dào jīchǎng duōshao qián?", "t": { "en": "How much to the airport?", "ko": "공항까지 얼마예요?", "es": "¿Cuánto cuesta al aeropuerto?", "ja": "空港までいくらですか？" } },
        { "h": "到我的酒店多少钱？", "p": "Dào wǒ de jiǔdiàn duōshao qián?", "t": { "en": "How much to my hotel?", "ko": "제 호텔까지 얼마예요?", "es": "¿Cuánto cuesta a mi hotel?", "ja": "私のホテルまでいくらですか？" } }
      ], "tier": "sample" },
    { "id": "pt-t-04", "level": "travel", "formula": "去 + [Place] + 的票", "pinyin": "qù + [Place] + de piào",
      "slot": { "en": "Place = destination: 北京, 人民广场, 外滩…", "ko": "Place 자리에 목적지: 北京, 人民广场, 外滩….", "es": "Lugar = destino: 北京, 人民广场, 外滩…", "ja": "Placeには行き先：北京・人民广场・外滩…。" },
      "nuance": { "en": "Ticket-counter pattern: 一张去…的票 (one ticket to…). Start with 一张 when buying a single.", "ko": "매표소 패턴: 一张去…的票(…행 표 한 장). 한 장이면 一张부터 말해요.", "es": "Patrón de taquilla: 一张去…的票 (un billete a…). Empieza con 一张 si compras uno.", "ja": "切符売り場の型：一张去…的票（…行きの切符1枚）。1枚なら一张から。" },
      "ex": [
        { "h": "一张去人民广场的票。", "p": "Yì zhāng qù Rénmín Guǎngchǎng de piào.", "t": { "en": "One ticket to People's Square.", "ko": "인민광장 가는 표 한 장요.", "es": "Un billete a la Plaza del Pueblo.", "ja": "人民広場行きの切符を1枚。" } },
        { "h": "有两张去北京的高铁票吗？", "p": "Yǒu liǎng zhāng qù Běijīng de gāotiě piào ma?", "t": { "en": "Do you have two high-speed train tickets to Beijing?", "ko": "베이징 가는 고속철 표 두 장 있어요?", "es": "¿Tienen dos billetes de tren bala a Pekín?", "ja": "北京行きの高速鉄道の切符は2枚ありますか？" } }
      ], "tier": "sample" },
    { "id": "pt-t-05", "level": "travel", "formula": "有没有 + [Noun]？", "pinyin": "yǒu méiyǒu + [Noun]?",
      "slot": { "en": "Noun = the thing you're looking for: 勺子, 大号的, 无线网…", "ko": "찾는 것: 勺子, 大号的, 无线网….", "es": "Sustantivo = lo que buscas: 勺子, 大号的, 无线网…", "ja": "探している物：勺子・大号的・无线网…。" },
      "nuance": { "en": "有没有…？ is the relaxed spoken “do you have…?” — more natural in shops than 有…吗？", "ko": "有没有…?는 편한 입말 ‘…있어요?’ — 가게에서 有…吗?보다 자연스러워요.", "es": "有没有…？ es el “¿tienen…?” relajado, más natural en tiendas que 有…吗？", "ja": "有没有…？はくだけた「…ありますか？」。店では有…吗？より自然です。" },
      "ex": [
        { "h": "有没有勺子？", "p": "Yǒu méiyǒu sháozi?", "t": { "en": "Do you have a spoon?", "ko": "숟가락 있어요?", "es": "¿Tienen cuchara?", "ja": "スプーンはありますか？" } },
        { "h": "有没有大一号的？", "p": "Yǒu méiyǒu dà yí hào de?", "t": { "en": "Do you have one size bigger?", "ko": "한 사이즈 큰 거 있어요?", "es": "¿Tienen una talla más grande?", "ja": "1サイズ上はありますか？" } }
      ], "tier": "sample" },
    { "id": "pt-t-06", "level": "travel", "formula": "有 + [Adj] + 一点的吗？", "pinyin": "yǒu + [Adj] + yìdiǎn de ma?",
      "slot": { "en": "Adjective = 小, 便宜, 甜, 辣, 大…", "ko": "형용사 자리에 小, 便宜, 甜, 辣, 大….", "es": "Adjetivo = 小, 便宜, 甜, 辣, 大…", "ja": "形容詞には小・便宜・甜・辣・大…。" },
      "nuance": { "en": "Asks for a slightly more … version: 有小一点的吗？ (a smaller one?), 有便宜一点的吗？", "ko": "‘조금 더 …한 것’을 물어요: 有小一点的吗?(좀 작은 것?), 有便宜一点的吗?", "es": "Pide una versión un poco más…: 有小一点的吗？ (¿uno más pequeño?), 有便宜一点的吗？", "ja": "「もう少し…なのはありますか？」有小一点的吗？・有便宜一点的吗？" },
      "ex": [
        { "h": "有小一点的吗？", "p": "Yǒu xiǎo yìdiǎn de ma?", "t": { "en": "Do you have a smaller one?", "ko": "좀 작은 거 있어요?", "es": "¿Tiene uno más pequeño?", "ja": "もう少し小さいのはありますか？" } },
        { "h": "有便宜一点的吗？", "p": "Yǒu piányi yìdiǎn de ma?", "t": { "en": "Do you have a cheaper one?", "ko": "좀 더 싼 거 있어요?", "es": "¿Tiene uno más barato?", "ja": "もう少し安いのはありますか？" } }
      ], "tier": "sample" },
    { "id": "pt-t-07", "level": "travel", "formula": "我要一个 + [Noun]", "pinyin": "wǒ yào yí ge + [Noun]",
      "slot": { "en": "Noun = the item: 汉堡, 这个, 袋子…", "ko": "Noun 자리에 汉堡, 这个, 袋子….", "es": "Sustantivo = el artículo: 汉堡, 这个, 袋子…", "ja": "Nounには汉堡・这个・袋子…。" },
      "nuance": { "en": "The universal order line. Swap 个 for the right measure word: 一杯, 一份, 一张.", "ko": "만능 주문 문형. 个를 맞는 양사로 바꿔요: 一杯, 一份, 一张.", "es": "La frase de pedido universal. Cambia 个 por el clasificador correcto: 一杯, 一份, 一张.", "ja": "万能の注文フレーズ。个を正しい量詞に：一杯・一份・一张。" },
      "ex": [
        { "h": "我要一个汉堡。", "p": "Wǒ yào yí ge hànbǎo.", "t": { "en": "I'll have a burger.", "ko": "햄버거 하나 주세요.", "es": "Quiero una hamburguesa.", "ja": "ハンバーガーを1つください。" } },
        { "h": "我要一个袋子。", "p": "Wǒ yào yí ge dàizi.", "t": { "en": "I'd like a bag.", "ko": "봉지 하나 주세요.", "es": "Quiero una bolsa.", "ja": "袋を1枚ください。" } }
      ], "tier": "pro" },
    { "id": "pt-t-08", "level": "travel", "formula": "来 + [Number] + 量词", "pinyin": "lái + [Number] + measure word",
      "slot": { "en": "Number + 杯/碗/瓶/份 + noun: 来两杯, 来一碗, 来一瓶.", "ko": "숫자+杯/碗/瓶/份+명사: 来两杯, 来一碗, 来一瓶.", "es": "Número + 杯/碗/瓶/份 + sustantivo: 来两杯, 来一碗.", "ja": "数＋杯/碗/瓶/份＋名詞：来两杯・来一碗・来一瓶。" },
      "nuance": { "en": "来… is the brisk, local way to order: 来一杯奶茶. Friendly, not rude.", "ko": "来…는 현지인다운 경쾌한 주문: 来一杯奶茶. 무례하지 않아요.", "es": "来… es la forma ágil y local de pedir: 来一杯奶茶. Amable, no maleducada.", "ja": "来…は現地流の手早い注文：来一杯奶茶。失礼ではありません。" },
      "ex": [
        { "h": "来两杯奶茶。", "p": "Lái liǎng bēi nǎichá.", "t": { "en": "Two milk teas, please.", "ko": "밀크티 두 잔 주세요.", "es": "Dos tés con leche, por favor.", "ja": "ミルクティーを2杯。" } },
        { "h": "来一碗牛肉面。", "p": "Lái yì wǎn niúròumiàn.", "t": { "en": "One bowl of beef noodles.", "ko": "소고기 국수 한 그릇 주세요.", "es": "Un tazón de fideos con ternera.", "ja": "牛肉麺を1杯。" } }
      ], "tier": "pro" },
    { "id": "pt-t-09", "level": "travel", "formula": "请给我 + [Noun]", "pinyin": "qǐng gěi wǒ + [Noun]",
      "slot": { "en": "Noun = 菜单, 筷子, 水, 收据…", "ko": "Noun 자리에 菜单, 筷子, 水, 收据….", "es": "Sustantivo = 菜单, 筷子, 水, 收据…", "ja": "Nounには菜单・筷子・水・收据…。" },
      "nuance": { "en": "The politest simple request: “please give me…”. 给我… without 请 is fine but blunter.", "ko": "가장 공손한 단순 부탁: ‘…주세요’. 请 없는 给我…는 조금 더 퉁명스러워요.", "es": "La petición cortés más simple: “deme…, por favor”. 给我… sin 请 es más brusco.", "ja": "一番丁寧な単純なお願い「…をください」。请なしの给我…はややぶっきらぼう。" },
      "ex": [
        { "h": "请给我菜单。", "p": "Qǐng gěi wǒ càidān.", "t": { "en": "The menu, please.", "ko": "메뉴판 주세요.", "es": "El menú, por favor.", "ja": "メニューをください。" } },
        { "h": "请给我一双筷子。", "p": "Qǐng gěi wǒ yì shuāng kuàizi.", "t": { "en": "A pair of chopsticks, please.", "ko": "젓가락 한 켤레 주세요.", "es": "Un par de palillos, por favor.", "ja": "お箸を1膳ください。" } }
      ], "tier": "pro" },
    { "id": "pt-t-10", "level": "travel", "formula": "可以 + [Verb] + 吗？", "pinyin": "kěyǐ + [Verb] + ma?",
      "slot": { "en": "Verb = 用, 试穿, 刷卡, 打包, 拍照…", "ko": "Verb 자리에 用, 试穿, 刷卡, 打包, 拍照….", "es": "Verbo = 用, 试穿, 刷卡, 打包, 拍照…", "ja": "動詞には用・试穿・刷卡・打包・拍照…。" },
      "nuance": { "en": "The go-to permission question: “can I…?”. Also for requests: 可以帮我吗？", "ko": "허락을 구하는 기본 문형: ‘~해도 돼요?’. 부탁에도 可以帮我吗?처럼 써요.", "es": "La pregunta de permiso por excelencia: “¿puedo…?”. También para favores: 可以帮我吗？", "ja": "許可を求める定番「…してもいいですか？」。お願いにも可以帮我吗？。" },
      "ex": [
        { "h": "可以拍照吗？", "p": "Kěyǐ pāizhào ma?", "t": { "en": "Can I take photos?", "ko": "사진 찍어도 돼요?", "es": "¿Puedo hacer fotos?", "ja": "写真を撮ってもいいですか？" } },
        { "h": "可以打包吗？", "p": "Kěyǐ dǎbāo ma?", "t": { "en": "Can I get this to go?", "ko": "포장돼요?", "es": "¿Puede envolverlo para llevar?", "ja": "持ち帰りできますか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-11", "level": "travel", "formula": "[Verb] + 可以吗？", "pinyin": "[Verb] + kěyǐ ma?",
      "slot": { "en": "Verb = 坐这儿, 用这个, 刷手机…", "ko": "Verb 자리에 坐这儿, 用这个, 刷手机….", "es": "Verbo = 坐这儿, 用这个, 刷手机…", "ja": "動詞には坐这儿・用这个・刷手机…。" },
      "nuance": { "en": "Same as 可以…吗？ but the action comes first — very colloquial, like “…is that okay?”", "ko": "可以…吗?의 반대 어순 — 아주 구어적, ‘…해도 괜찮아요?’.", "es": "Igual que 可以…吗？ pero la acción va primero: muy coloquial, “¿…está bien?”", "ja": "可以…吗？と同義だが動作が先に来るくだけた言い方：「…して大丈夫？」" },
      "ex": [
        { "h": "坐这儿可以吗？", "p": "Zuò zhèr kěyǐ ma?", "t": { "en": "Can I sit here?", "ko": "여기 앉아도 돼요?", "es": "¿Puedo sentarme aquí?", "ja": "ここに座ってもいいですか？" } },
        { "h": "用这个付可以吗？", "p": "Yòng zhège fù kěyǐ ma?", "t": { "en": "Can I pay with this?", "ko": "이걸로 결제해도 돼요?", "es": "¿Puedo pagar con esto?", "ja": "これで払ってもいいですか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-12", "level": "travel", "formula": "不要 + [Noun]", "pinyin": "bú yào + [Noun]",
      "slot": { "en": "Noun = the ingredient or extra you don't want: 辣, 冰, 葱, 袋子.", "ko": "원하지 않는 것: 辣, 冰, 葱, 袋子.", "es": "Sustantivo = lo que no quieres: 辣, 冰, 葱, 袋子.", "ja": "いらない具や物：辣・冰・葱・袋子。" },
      "nuance": { "en": "At restaurants 不要辣 / 不要冰 = no chili / no ice; 不要葱 = no scallions.", "ko": "식당에서 不要辣·不要冰은 고추·얼음 빼기, 不要葱은 파 빼기.", "es": "En restaurantes 不要辣 / 不要冰 = sin chili / sin hielo; 不要葱 = sin cebolleta.", "ja": "レストランで不要辣・不要冰は唐辛子・氷なし、不要葱はネギなし。" },
      "ex": [
        { "h": "不要冰。", "p": "Bú yào bīng.", "t": { "en": "No ice, please.", "ko": "얼음 빼 주세요.", "es": "Sin hielo, por favor.", "ja": "氷なしで。" } },
        { "h": "不要葱，谢谢。", "p": "Bú yào cōng, xièxie.", "t": { "en": "No scallions, thanks.", "ko": "파 빼 주세요, 감사합니다.", "es": "Sin cebolleta, gracias.", "ja": "ネギ抜きで、ありがとう。" } }
      ], "tier": "pro" },
    { "id": "pt-t-13", "level": "travel", "formula": "少放 / 多放 + [Noun]", "pinyin": "shǎo fàng / duō fàng + [Noun]",
      "slot": { "en": "Noun = 盐, 油, 辣, 糖, 冰…", "ko": "Noun 자리에 盐, 油, 辣, 糖, 冰….", "es": "Sustantivo = 盐, 油, 辣, 糖, 冰…", "ja": "Nounには盐・油・辣・糖・冰…。" },
      "nuance": { "en": "少放… = put in less…, 多放… = put in more…. Locals use this at every kitchen counter.", "ko": "少放…은 ‘…적게 넣기’, 多放…은 ‘…많이 넣기’. 현지인들이 늘 쓰는 주문이에요.", "es": "少放… = poner menos…, 多放… = poner más…. Muy usado en cualquier mostrador.", "ja": "少放…は「…少なめ」、多放…は「…多め」。現地で必ず使う注文表現。" },
      "ex": [
        { "h": "少放点盐。", "p": "Shǎo fàng diǎn yán.", "t": { "en": "A little less salt, please.", "ko": "소금 조금만 넣어 주세요.", "es": "Un poco menos de sal, por favor.", "ja": "塩は少なめで。" } },
        { "h": "多放点辣。", "p": "Duō fàng diǎn là.", "t": { "en": "Make it extra spicy.", "ko": "매운 거 좀 더 넣어 주세요.", "es": "Póngale más picante.", "ja": "辛さを多めで。" } }
      ], "tier": "pro" },
    { "id": "pt-t-14", "level": "travel", "formula": "[Noun] + 是什么？", "pinyin": "[Noun] + shì shénme?",
      "slot": { "en": "Noun = the thing or word you're asking about: 这个, 这个菜…", "ko": "Noun 자리에 궁금한 것·단어: 这个, 这个菜….", "es": "Sustantivo = la cosa o palabra por la que preguntas: 这个, 这个菜…", "ja": "Nounには知りたい物や言葉：这个・这个菜…。" },
      "nuance": { "en": "是什么？ = what is…? For a thing: 这是什么？ For a word: 这三个字是什么意思？", "ko": "是什么?는 ‘무엇이에요?’ 사물은 这是什么?, 단어는 这三个字是什么意思?.", "es": "是什么？ = ¿qué es…? Para una palabra: 这三个字是什么意思？", "ja": "是什么？で「何ですか？」。言葉なら这三个字是什么意思？。" },
      "ex": [
        { "h": "这是什么？", "p": "Zhè shì shénme?", "t": { "en": "What is this?", "ko": "이게 뭐예요?", "es": "¿Qué es esto?", "ja": "これは何ですか？" } },
        { "h": "这个菜是什么？", "p": "Zhège cài shì shénme?", "t": { "en": "What is this dish?", "ko": "이 요리가 뭐예요?", "es": "¿Qué plato es este?", "ja": "この料理は何ですか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-15", "level": "travel", "formula": "这个 + [Noun] + 叫什么？", "pinyin": "zhège + [Noun] + jiào shénme?",
      "slot": { "en": "Noun = the object whose name you want: 菜, 水果, 鱼…", "ko": "이름을 알고 싶은 것: 菜, 水果, 鱼….", "es": "Sustantivo = el objeto cuyo nombre quieres: 菜, 水果, 鱼…", "ja": "名前を知りたい物：菜・水果・鱼…。" },
      "nuance": { "en": "Point and ask the name: 这个叫什么？ Great when you don't recognize a dish.", "ko": "가리키며 이름을 물어요: 这个叫什么? 모르는 요리에 좋아요.", "es": "Señala y pregunta el nombre: 这个叫什么？ Ideal con platos desconocidos.", "ja": "指さして名前を聞く：这个叫什么？見慣れない料理に便利。" },
      "ex": [
        { "h": "这个菜叫什么？", "p": "Zhège cài jiào shénme?", "t": { "en": "What's this dish called?", "ko": "이 요리 이름이 뭐예요?", "es": "¿Cómo se llama este plato?", "ja": "この料理の名前は何ですか？" } },
        { "h": "这个水果叫什么？", "p": "Zhège shuǐguǒ jiào shénme?", "t": { "en": "What's this fruit called?", "ko": "이 과일 이름이 뭐예요?", "es": "¿Cómo se llama esta fruta?", "ja": "この果物は何という名前ですか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-16", "level": "travel", "formula": "怎么卖？", "pinyin": "zěnme mài?",
      "slot": { "en": "Add a thing in front if you like: 这个怎么卖？ 一杯怎么卖？", "ko": "앞에 물건을 붙여도 돼요: 这个怎么卖? 一杯怎么卖?", "es": "Puedes poner algo delante: 这个怎么卖？ 一杯怎么卖？", "ja": "前に物を付けてもOK：这个怎么卖？ 一杯怎么卖？" },
      "nuance": { "en": "怎么卖？ = “how do you sell it?” — market shorthand for “how much?”. Sellers quote per jin (斤, 500 g) or per piece.", "ko": "怎么卖?는 ‘어떻게 파세요?’ — 시장식 ‘얼마예요?’. 보통 斤(500g)이나 하나당으로 불러요.", "es": "怎么卖？ = “¿a cómo lo vende?”, forma de mercado para “¿cuánto?”. Suelen dar precio por jin (500 g) o por pieza.", "ja": "怎么卖？は「いくらで売ってる？」の市場口語。斤（500g）単位か1個単位で答えます。" },
      "ex": [
        { "h": "怎么卖？", "p": "Zěnme mài?", "t": { "en": "How much is it?", "ko": "얼마예요?", "es": "¿A cuánto lo vende?", "ja": "いくらで売っていますか？" } },
        { "h": "这个怎么卖？", "p": "Zhège zěnme mài?", "t": { "en": "How much is this?", "ko": "이거 얼마예요?", "es": "¿Cuánto cuesta esto?", "ja": "これはいくらですか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-17", "level": "travel", "formula": "能便宜点儿吗？", "pinyin": "néng piányi diǎnr ma?",
      "slot": { "en": "Use alone, or add 再 (zài) = “even cheaper”.", "ko": "그냥 쓰거나 再(zài)를 붙여 ‘좀 더 싸게’.", "es": "Úsalo solo, o añade 再 (zài) = “aún más barato”.", "ja": "そのまま使うか、再（zài）を足して「もっと安く」。" },
      "nuance": { "en": "Bargain politely at markets and stalls — chain stores and supermarkets are fixed-price.", "ko": "시장·노점에서만 공손히 흥정. 체인점·슈퍼는 정찰제예요.", "es": "Regatea con educación en mercados y puestos; cadenas y supermercados tienen precio fijo.", "ja": "市場や屋台で丁寧に値切る。チェーン店やスーパーは定価です。" },
      "ex": [
        { "h": "能便宜点儿吗？", "p": "Néng piányi diǎnr ma?", "t": { "en": "Could you make it a little cheaper?", "ko": "좀 깎아 주실 수 있어요?", "es": "¿Puede bajarlo un poquito?", "ja": "少し安くなりませんか？" } },
        { "h": "再便宜点儿吧。", "p": "Zài piányi diǎnr ba.", "t": { "en": "Come on, a little cheaper.", "ko": "조금만 더 깎아 주세요.", "es": "Venga, un poquito menos.", "ja": "もう少し安くしてくださいよ。" } }
      ], "tier": "pro" },
    { "id": "pt-t-18", "level": "travel", "formula": "可以试 + [Verb] 吗？", "pinyin": "kěyǐ shì + [Verb] + ma?",
      "slot": { "en": "Verb = 穿 (clothes), 吃 (food), 喝 (drink), 用 (use).", "ko": "동사 자리에 穿(옷), 吃(음식), 喝(음료), 用(사용).", "es": "Verbo = 穿 (ropa), 吃 (comida), 喝 (bebida), 用 (uso).", "ja": "動詞には穿（服）・吃（食べ物）・喝（飲み物）・用（使う）。" },
      "nuance": { "en": "试穿 = try on clothes, 试吃 = taste food, 试喝 = taste a drink.", "ko": "试穿은 옷 입어 보기, 试吃는 음식 시식, 试喝는 음료 시음이에요.", "es": "试穿 = probarse ropa, 试吃 = probar comida, 试喝 = probar una bebida.", "ja": "试穿は服の試着、试吃は食べ物の試食、试喝は飲み物の試飲。" },
      "ex": [
        { "h": "可以试穿吗？", "p": "Kěyǐ shìchuān ma?", "t": { "en": "Can I try it on?", "ko": "입어 봐도 돼요?", "es": "¿Puedo probármelo?", "ja": "試着できますか？" } },
        { "h": "可以试吃吗？", "p": "Kěyǐ shìchī ma?", "t": { "en": "Can I taste it?", "ko": "먹어 봐도 돼요?", "es": "¿Puedo probarlo?", "ja": "試食できますか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-19", "level": "travel", "formula": "帮我 + [Verb]", "pinyin": "bāng wǒ + [Verb]",
      "slot": { "en": "Verb = 拍张照, 开一下门, 叫一辆车…", "ko": "Verb 자리에 拍张照, 开一下门, 叫一辆车….", "es": "Verbo = 拍张照, 开一下门, 叫一辆车…", "ja": "動詞には拍张照・开一下门・叫一辆车…。" },
      "nuance": { "en": "帮我… = do … for me. Add 一下 or 请 to soften: 请帮我拍张照.", "ko": "帮我…는 ‘저 대신 …해 주세요’. 一下·请을 붙이면 더 부드러워요.", "es": "帮我… = haz … por mí. Añade 一下 o 请 para suavizar: 请帮我拍张照.", "ja": "帮我…は「…してもらう」。一下や请を付けるとやわらかくなります。" },
      "ex": [
        { "h": "帮我拍张照，好吗？", "p": "Bāng wǒ pāi zhāng zhào, hǎo ma?", "t": { "en": "Could you take a photo for me?", "ko": "사진 좀 찍어 주실 수 있어요?", "es": "¿Me haces una foto?", "ja": "写真を撮ってもらえますか？" } },
        { "h": "帮我叫一辆车。", "p": "Bāng wǒ jiào yí liàng chē.", "t": { "en": "Please call me a car.", "ko": "차 좀 불러 주세요.", "es": "Llámeme un coche, por favor.", "ja": "車を呼んでください。" } }
      ], "tier": "pro" },
    { "id": "pt-t-20", "level": "travel", "formula": "我想 + [Verb]", "pinyin": "wǒ xiǎng + [Verb]",
      "slot": { "en": "Verb = 去, 买, 换, 退, 预订…", "ko": "Verb 자리에 去, 买, 换, 退, 预订….", "es": "Verbo = 去, 买, 换, 退, 预订…", "ja": "動詞には去・买・换・退・预订…。" },
      "nuance": { "en": "想 + verb states your wish politely — the safest opener at a counter or hotel desk.", "ko": "想+동사는 바람을 공손하게 말해요 — 카운터·호텔 데스크에서 가장 안전한 첫 문장.", "es": "想 + verbo expresa tu deseo con cortesía: la mejor forma de abrir en un mostrador u hotel.", "ja": "想＋動詞で希望を丁寧に。カウンターやフロントで一番安全な切り出し方です。" },
      "ex": [
        { "h": "我想换钱。", "p": "Wǒ xiǎng huàn qián.", "t": { "en": "I'd like to change money.", "ko": "환전하고 싶어요.", "es": "Quiero cambiar dinero.", "ja": "両替したいです。" } },
        { "h": "我想预订一个房间。", "p": "Wǒ xiǎng yùdìng yí ge fángjiān.", "t": { "en": "I'd like to book a room.", "ko": "방 하나 예약하고 싶어요.", "es": "Quiero reservar una habitación.", "ja": "部屋を1つ予約したいです。" } }
      ], "tier": "pro" },
    { "id": "pt-t-21", "level": "travel", "formula": "[Place] + 在几楼？", "pinyin": "[Place] + zài jǐ lóu?",
      "slot": { "en": "Place = 餐厅, 超市, 洗手间, 前台…", "ko": "Place 자리에 餐厅, 超市, 洗手间, 前台….", "es": "Lugar = 餐厅, 超市, 洗手间, 前台…", "ja": "Placeには餐厅・超市・洗手间・前台…。" },
      "nuance": { "en": "在几楼 = on which floor? Answers: 二楼 (2nd floor), 地下一层 (B1).", "ko": "在几楼는 ‘몇 층?’. 대답: 二楼(2층), 地下一层(지하 1층).", "es": "在几楼 = ¿en qué piso? Respuestas: 二楼 (2.º piso), 地下一层 (sótano 1).", "ja": "在几楼は「何階？」。答えは二楼（2階）・地下一层（地下1階）。" },
      "ex": [
        { "h": "餐厅在几楼？", "p": "Cāntīng zài jǐ lóu?", "t": { "en": "Which floor is the restaurant on?", "ko": "식당은 몇 층이에요?", "es": "¿En qué piso está el restaurante?", "ja": "レストランは何階ですか？" } },
        { "h": "洗手间在几楼？", "p": "Xǐshǒujiān zài jǐ lóu?", "t": { "en": "Which floor is the restroom on?", "ko": "화장실 몇 층이에요?", "es": "¿En qué piso está el baño?", "ja": "お手洗いは何階ですか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-22", "level": "travel", "formula": "从这儿到 + [Place] + 多远？", "pinyin": "cóng zhèr dào + [Place] + duō yuǎn?",
      "slot": { "en": "Place = 酒店, 车站, 机场, 外滩…", "ko": "Place 자리에 酒店, 车站, 机场, 外滩….", "es": "Lugar = 酒店, 车站, 机场, 外滩…", "ja": "Placeには酒店・车站・机场・外滩…。" },
      "nuance": { "en": "多远 = how far (distance); 多久 = how long (time).", "ko": "多远은 ‘얼마나 먼가’(거리), 多久는 ‘얼마나 오래’(시간).", "es": "多远 = ¿qué tan lejos? (distancia); 多久 = ¿cuánto tiempo?", "ja": "多远は「どれくらい遠い」（距離）、多久は「どれくらいかかる」（時間）。" },
      "ex": [
        { "h": "从这儿到酒店多远？", "p": "Cóng zhèr dào jiǔdiàn duō yuǎn?", "t": { "en": "How far is the hotel from here?", "ko": "여기서 호텔까지 얼마나 멀어요?", "es": "¿Qué tan lejos está el hotel desde aquí?", "ja": "ここからホテルまでどのくらいの距離ですか？" } },
        { "h": "从这儿到车站远不远？", "p": "Cóng zhèr dào chēzhàn yuǎn bu yuǎn?", "t": { "en": "Is the station far from here?", "ko": "여기서 역까지 멀어요?", "es": "¿Está lejos la estación de aquí?", "ja": "ここから駅は遠いですか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-23", "level": "travel", "formula": "坐 + [Line / Vehicle] + 到 + [Place]", "pinyin": "zuò + [Line] + dào + [Place]",
      "slot": { "en": "Line = 地铁2号线, 机场大巴, 这趟车…; Place = stop.", "ko": "Line에 地铁2号线, 机场大巴, 这趟车 …, Place에 정류장.", "es": "Línea = 地铁2号线, 机场大巴, 这趟车…; Lugar = parada.", "ja": "Lineには地铁2号线・机场大巴・这趟车…、Placeには停留所。" },
      "nuance": { "en": "坐 = take (a vehicle). 坐地铁2号线到人民广场 = take Metro Line 2 to People's Square.", "ko": "坐는 ‘타다’. 坐地铁2号线到人民广场는 ‘지하철 2호선 타고 인민광장까지’.", "es": "坐 = tomar (un vehículo). 坐地铁2号线到人民广场 = tomar la Línea 2 hasta Plaza del Pueblo.", "ja": "坐は「乗る」。坐地铁2号线到人民广场で「地下鉄2号線で人民広場まで」。" },
      "ex": [
        { "h": "坐地铁2号线到人民广场。", "p": "Zuò dìtiě èr hào xiàn dào Rénmín Guǎngchǎng.", "t": { "en": "Take Metro Line 2 to People's Square.", "ko": "지하철 2호선 타고 인민광장까지 가세요.", "es": "Tome el metro Línea 2 hasta Plaza del Pueblo.", "ja": "地下鉄2号線で人民広場まで行きます。" } },
        { "h": "坐这趟车到火车站吗？", "p": "Zuò zhè tàng chē dào huǒchēzhàn ma?", "t": { "en": "Does this bus go to the railway station?", "ko": "이 차 타면 기차역 가요?", "es": "¿Este autobús va a la estación de tren?", "ja": "このバスは駅に行きますか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-24", "level": "travel", "formula": "在 + [Place] + 换 + [Line]", "pinyin": "zài + [Place] + huàn + [Line]",
      "slot": { "en": "Place = transfer station; Line = 三号线, 地铁…", "ko": "Place에 갈아타는 역, Line에 三号线·地铁….", "es": "Lugar = estación de transbordo; Línea = 三号线, 地铁…", "ja": "Placeには乗り換え駅、Lineには三号线・地铁…。" },
      "nuance": { "en": "Mainland 换乘 (huànchéng) / 换 line; Taiwan says 轉乘 (zhuǎnchéng).", "ko": "본토는 换乘(huànchéng)·换, 대만은 轉乘(zhuǎnchéng).", "es": "En la China continental 换乘 (huànchéng); en Taiwán 轉乘 (zhuǎnchéng).", "ja": "本土は换乘（huànchéng）、台湾は轉乘（zhuǎnchéng）。" },
      "ex": [
        { "h": "在下一站换三号线。", "p": "Zài xià yí zhàn huàn sān hào xiàn.", "t": { "en": "Transfer to Line 3 at the next stop.", "ko": "다음 역에서 3호선으로 갈아타세요.", "es": "Transborde a la Línea 3 en la próxima estación.", "ja": "次の駅で3号線に乗り換えます。" } },
        { "h": "在哪儿换乘？", "p": "Zài nǎr huànchéng?", "t": { "en": "Where do I transfer?", "ko": "어디서 갈아타요?", "es": "¿Dónde hago transbordo?", "ja": "どこで乗り換えますか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-25", "level": "travel", "formula": "多久能到？", "pinyin": "duōjiǔ néng dào?",
      "slot": { "en": "Add the destination if you want: 到机场多久能到？", "ko": "목적지를 앞에 붙여도 돼요: 到机场多久能到?", "es": "Puedes añadir el destino: 到机场多久能到？", "ja": "目的地を前に付けてもOK：到机场多久能到？" },
      "nuance": { "en": "多久 = how long (duration). 能到 = can arrive. Answers: 十分钟, 半个小时.", "ko": "多久는 ‘얼마나 걸리나’. 能到는 ‘도착할 수 있다’. 대답은 十分钟·半个小时.", "es": "多久 = cuánto tiempo; 能到 = poder llegar. Respuestas: 十分钟, 半个小时.", "ja": "多久は「どのくらいかかる」。答えは十分钟・半个小时。" },
      "ex": [
        { "h": "多久能到？", "p": "Duōjiǔ néng dào?", "t": { "en": "How long until we get there?", "ko": "얼마나 걸려요?", "es": "¿Cuánto tarda en llegar?", "ja": "どのくらいで着きますか？" } },
        { "h": "走路到那儿多久？", "p": "Zǒulù dào nàr duōjiǔ?", "t": { "en": "How long does it take to walk there?", "ko": "걸어서 거기까지 얼마나 걸려요?", "es": "¿Cuánto se tarda caminando?", "ja": "歩いてそこまでどのくらいですか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-26", "level": "travel", "formula": "几点 + [Verb]？", "pinyin": "jǐ diǎn + [Verb]?",
      "slot": { "en": "Verb = 开门, 关门, 开始, 退房, 出发…", "ko": "Verb 자리에 开门, 关门, 开始, 退房, 出发….", "es": "Verbo = 开门, 关门, 开始, 退房, 出发…", "ja": "動詞には开门・关门・开始・退房・出发…。" },
      "nuance": { "en": "几点 = what time. 几点开门？ = what time do you open?", "ko": "几点은 ‘몇 시’. 几点开门?는 ‘몇 시에 열어요?’.", "es": "几点 = qué hora. 几点开门？ = ¿a qué hora abren?", "ja": "几点は「何時」。几点开门？で「何時に開きますか？」。" },
      "ex": [
        { "h": "几点开门？", "p": "Jǐ diǎn kāimén?", "t": { "en": "What time do you open?", "ko": "몇 시에 열어요?", "es": "¿A qué hora abren?", "ja": "何時に開きますか？" } },
        { "h": "几点退房？", "p": "Jǐ diǎn tuìfáng?", "t": { "en": "What time is check-out?", "ko": "체크아웃 몇 시예요?", "es": "¿A qué hora es el check-out?", "ja": "チェックアウトは何時ですか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-27", "level": "travel", "formula": "还有 + [Number] + 分钟", "pinyin": "hái yǒu + [Number] + fēnzhōng",
      "slot": { "en": "Number = 5, 10, 30…; swap 分钟 for 站 (stops) or 小时 (hours).", "ko": "숫자 자리에 5, 10, 30…; 分钟 대신 站(정류장)·小时(시간)도 돼요.", "es": "Número = 5, 10, 30…; cambia 分钟 por 站 (paradas) o 小时 (horas).", "ja": "数には5・10・30…。分钟を站や小时に替えられます。" },
      "nuance": { "en": "还有… = there are still…: 还有十分钟 = 10 minutes to go; 还有两站 = two stops left.", "ko": "还有…는 ‘아직 …남았다’: 还有十分钟=10분 남음, 还有两站=두 정거장 남음.", "es": "还有… = todavía quedan…: 还有十分钟 = faltan 10 min; 还有两站 = faltan dos paradas.", "ja": "还有…は「あと…残っている」：还有十分钟＝あと10分、还有两站＝あと2駅。" },
      "ex": [
        { "h": "还有十分钟。", "p": "Hái yǒu shí fēnzhōng.", "t": { "en": "Ten minutes to go.", "ko": "10분 남았어요.", "es": "Faltan diez minutos.", "ja": "あと10分です。" } },
        { "h": "还有两站就到了。", "p": "Hái yǒu liǎng zhàn jiù dào le.", "t": { "en": "Two stops and we're there.", "ko": "두 정거장 남았어요.", "es": "Faltan dos paradas.", "ja": "あと2駅で着きます。" } }
      ], "tier": "pro" },
    { "id": "pt-t-28", "level": "travel", "formula": "需要 + [Time]", "pinyin": "xūyào + [Time]",
      "slot": { "en": "Time = 十分钟, 半个小时, 一个小时…", "ko": "Time 자리에 十分钟, 半个小时, 一个小时….", "es": "Tiempo = 十分钟, 半个小时, 一个小时…", "ja": "Timeには十分钟・半个小时・一个小时…。" },
      "nuance": { "en": "需要 = need / take (time). 需要多久？ = how long does it take?", "ko": "需要는 ‘필요하다·걸리다’. 需要多久?는 ‘얼마나 걸려요?’.", "es": "需要 = necesitar / tardar. 需要多久？ = ¿cuánto tarda?", "ja": "需要は「必要・かかる」。需要多久？で「どのくらいかかりますか？」。" },
      "ex": [
        { "h": "需要半个小时。", "p": "Xūyào bàn ge xiǎoshí.", "t": { "en": "It takes half an hour.", "ko": "30분 걸려요.", "es": "Tarda media hora.", "ja": "30分かかります。" } },
        { "h": "从这里到机场需要多久？", "p": "Cóng zhèlǐ dào jīchǎng xūyào duōjiǔ?", "t": { "en": "How long does it take from here to the airport?", "ko": "여기서 공항까지 얼마나 걸려요?", "es": "¿Cuánto se tarda de aquí al aeropuerto?", "ja": "ここから空港までどのくらいかかりますか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-29", "level": "travel", "formula": "能 + [Verb] + 吗？", "pinyin": "néng + [Verb] + ma?",
      "slot": { "en": "Verb = 帮我, 再给, 看看, 等一下…", "ko": "Verb 자리에 帮我, 再给, 看看, 等一下….", "es": "Verbo = 帮我, 再给, 看看, 等一下…", "ja": "動詞には帮我・再给・看看・等一下…。" },
      "nuance": { "en": "能…吗？ is a friendly request: 能帮我一下吗？ = could you help me for a second?", "ko": "能…吗?는 친근한 부탁: 能帮我一下吗? = ‘잠깐 도와주실 수 있어요?’.", "es": "能…吗？ es una petición amable: 能帮我一下吗？ = ¿me ayuda un segundo?", "ja": "能…吗？は気さくなお願い：能帮我一下吗？で「ちょっと手伝ってもらえますか？」。" },
      "ex": [
        { "h": "能帮我一下吗？", "p": "Néng bāng wǒ yíxià ma?", "t": { "en": "Could you help me for a second?", "ko": "잠깐 도와주실 수 있어요?", "es": "¿Puede ayudarme un momento?", "ja": "ちょっと手伝ってもらえますか？" } },
        { "h": "能再给我一张纸吗？", "p": "Néng zài gěi wǒ yì zhāng zhǐ ma?", "t": { "en": "Could you give me one more napkin?", "ko": "휴지 한 장 더 주실 수 있어요?", "es": "¿Me da otra servilleta?", "ja": "紙をもう1枚もらえますか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-30", "level": "travel", "formula": "[Noun] + 可以用吗？", "pinyin": "[Noun] + kěyǐ yòng ma?",
      "slot": { "en": "Noun = the card, app, coupon or device you want to use.", "ko": "Noun 자리에 카드·앱·쿠폰·기기.", "es": "Sustantivo = la tarjeta, app, cupón o aparato que quieres usar.", "ja": "Nounにはカード・アプリ・クーポン・機器。" },
      "nuance": { "en": "可以用…吗？ = can I use…? For payment: 可以用支付宝吗？", "ko": "可以用…吗?는 ‘…써도 돼요?’. 결제라면 可以用支付宝吗?.", "es": "可以用…吗？ = ¿puedo usar…? Para pagar: 可以用支付宝吗？", "ja": "可以用…吗？で「…は使えますか？」。支払いなら可以用支付宝吗？。" },
      "ex": [
        { "h": "这个可以用吗？", "p": "Zhège kěyǐ yòng ma?", "t": { "en": "Can I use this?", "ko": "이거 써도 돼요?", "es": "¿Puedo usar esto?", "ja": "これは使えますか？" } },
        { "h": "交通卡可以用吗？", "p": "Jiāotōngkǎ kěyǐ yòng ma?", "t": { "en": "Can I use a transit card?", "ko": "교통카드 쓸 수 있어요?", "es": "¿Se puede usar la tarjeta de transporte?", "ja": "交通カードは使えますか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-31", "level": "travel", "formula": "用 + [Tool]", "pinyin": "yòng + [Tool]",
      "slot": { "en": "Tool = 手机, 支付宝, 微信, 现金, 卡…", "ko": "Tool 자리에 手机, 支付宝, 微信, 现金, 卡….", "es": "Herramienta = 手机, 支付宝, 微信, 现金, 卡…", "ja": "Toolには手机・支付宝・微信・现金・卡…。" },
      "nuance": { "en": "用 = use / with. 用支付宝 = pay with Alipay; 用手机拍 = take with a phone.", "ko": "用은 ‘쓰다·~로’. 用支付宝는 알리페이로, 用手机拍는 휴대폰으로 찍기.", "es": "用 = usar / con. 用支付宝 = pagar con Alipay; 用手机拍 = sacar con el móvil.", "ja": "用は「使う・〜で」。用支付宝でアリペイで、用手机拍でスマホで撮る。" },
      "ex": [
        { "h": "用支付宝吧。", "p": "Yòng Zhīfùbǎo ba.", "t": { "en": "Let's use Alipay.", "ko": "알리페이로 하죠.", "es": "Usemos Alipay.", "ja": "アリペイで払いましょう。" } },
        { "h": "我可以用现金。", "p": "Wǒ kěyǐ yòng xiànjīn.", "t": { "en": "I can use cash.", "ko": "현금 쓸 수 있어요.", "es": "Puedo usar efectivo.", "ja": "現金で払えます。" } }
      ], "tier": "pro" },
    { "id": "pt-t-32", "level": "travel", "formula": "用 + [Language] + 说", "pinyin": "yòng + [Language] + shuō",
      "slot": { "en": "Language = 中文, 英文, 普通话…", "ko": "Language 자리에 中文, 英文, 普通话….", "es": "Idioma = 中文, 英文, 普通话…", "ja": "Languageには中文・英文・普通话…。" },
      "nuance": { "en": "用…说 = say it in…: 请用中文说 = please say it in Chinese.", "ko": "用…说는 ‘…로 말하다’: 请用中文说 = 중국어로 말해 주세요.", "es": "用…说 = decirlo en…: 请用中文说 = dígalo en chino.", "ja": "用…说で「…で言う」：请用中文说＝中国語で言ってください。" },
      "ex": [
        { "h": "请用中文说。", "p": "Qǐng yòng Zhōngwén shuō.", "t": { "en": "Please say it in Chinese.", "ko": "중국어로 말해 주세요.", "es": "Dígalo en chino, por favor.", "ja": "中国語で言ってください。" } },
        { "h": "这个用英文怎么说？", "p": "Zhège yòng Yīngwén zěnme shuō?", "t": { "en": "How do you say this in English?", "ko": "이거 영어로 뭐라고 해요?", "es": "¿Cómo se dice esto en inglés?", "ja": "これは英語で何と言いますか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-33", "level": "travel", "formula": "[Place] + 有 + [Noun] + 吗？", "pinyin": "[Place] + yǒu + [Noun] + ma?",
      "slot": { "en": "Place = 这里, 附近, 酒店, 商场…; Noun = what you hope to find.", "ko": "Place에 这里, 附近, 酒店, 商场 …, Noun에 찾는 것.", "es": "Lugar = 这里, 附近, 酒店, 商场…; Sustantivo = lo que buscas.", "ja": "Placeには这里・附近・酒店・商场…、Nounには探している物。" },
      "nuance": { "en": "有…吗？ after a place asks whether it exists there: 附近有便利店吗？", "ko": "장소 뒤에 有…吗?를 붙여 ‘거기 …있어요?’: 附近有便利店吗?", "es": "有…吗？ tras un lugar pregunta si existe allí: 附近有便利店吗？", "ja": "場所の後に有…吗？で「そこに…がある？」：附近有便利店吗？" },
      "ex": [
        { "h": "附近有便利店吗？", "p": "Fùjìn yǒu biànlìdiàn ma?", "t": { "en": "Is there a convenience store nearby?", "ko": "근처에 편의점 있어요?", "es": "¿Hay una tienda de conveniencia cerca?", "ja": "近くにコンビニはありますか？" } },
        { "h": "酒店有健身房吗？", "p": "Jiǔdiàn yǒu jiànshēnfáng ma?", "t": { "en": "Does the hotel have a gym?", "ko": "호텔에 헬스장 있어요?", "es": "¿El hotel tiene gimnasio?", "ja": "ホテルにジムはありますか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-34", "level": "travel", "formula": "最近的 + [Place]", "pinyin": "zuìjìn de + [Place]",
      "slot": { "en": "Place = 地铁站, 医院, 药店, 银行, 便利店…", "ko": "Place 자리에 地铁站, 医院, 药店, 银行, 便利店….", "es": "Lugar = 地铁站, 医院, 药店, 银行, 便利店…", "ja": "Placeには地铁站・医院・药店・银行・便利店…。" },
      "nuance": { "en": "最近的 = the nearest. Combine with 在哪儿？: 最近的药店在哪儿？", "ko": "最近的는 ‘가장 가까운’. 在哪儿?와 합쳐 最近的药店在哪儿?.", "es": "最近的 = el/la más cercano/a. Combínalo con 在哪儿？: 最近的药店在哪儿？", "ja": "最近的は「一番近い」。在哪儿？と組み合わせて最近的药店在哪儿？。" },
      "ex": [
        { "h": "最近的药店在哪儿？", "p": "Zuìjìn de yàodiàn zài nǎr?", "t": { "en": "Where's the nearest pharmacy?", "ko": "가장 가까운 약국이 어디예요?", "es": "¿Dónde está la farmacia más cercana?", "ja": "一番近い薬局はどこですか？" } },
        { "h": "最近的银行怎么走？", "p": "Zuìjìn de yínháng zěnme zǒu?", "t": { "en": "How do I get to the nearest bank?", "ko": "가장 가까운 은행 어떻게 가요?", "es": "¿Cómo llego al banco más cercano?", "ja": "一番近い銀行へはどう行きますか？" } }
      ], "tier": "pro" },
    { "id": "pt-t-35", "level": "travel", "formula": "到 + [Place] + 叫我", "pinyin": "dào + [Place] + jiào wǒ",
      "slot": { "en": "Place = 酒店, 火车站, 机场, 路口…", "ko": "Place 자리에 酒店, 火车站, 机场, 路口….", "es": "Lugar = 酒店, 火车站, 机场, 路口…", "ja": "Placeには酒店・火车站・机场・路口…。" },
      "nuance": { "en": "Tell a driver or transit staff: 到了叫我 = tell me when we get there.", "ko": "기사·역무원에게: 到了叫我 = ‘도착하면 불러 주세요’.", "es": "Al conductor o personal: 到了叫我 = avíseme cuando lleguemos.", "ja": "運転手や駅員に：到了叫我＝「着いたら教えてください」。" },
      "ex": [
        { "h": "到了叫我。", "p": "Dào le jiào wǒ.", "t": { "en": "Tell me when we get there.", "ko": "도착하면 불러 주세요.", "es": "Avíseme cuando lleguemos.", "ja": "着いたら教えてください。" } },
        { "h": "到酒店叫我。", "p": "Dào jiǔdiàn jiào wǒ.", "t": { "en": "Wake me when we reach the hotel.", "ko": "호텔 도착하면 불러 주세요.", "es": "Avíseme al llegar al hotel.", "ja": "ホテルに着いたら呼んでください。" } }
      ], "tier": "pro" },
    { "id": "pt-t-36", "level": "travel", "formula": "我想去 + [Place]", "pinyin": "wǒ xiǎng qù + [Place]",
      "slot": { "en": "Place = 外滩, 故宫, 这附近的地铁站…", "ko": "Place 자리에 外滩, 故宫, 这附近的地铁站….", "es": "Lugar = 外滩, 故宫, 这附近的地铁站…", "ja": "Placeには外滩・故宫・这附近的地铁站…。" },
      "nuance": { "en": "To a taxi driver: 师傅，我想去… is warm and clear. Or simply 去…，谢谢.", "ko": "택시 기사에게 师傅，我想去…가 따뜻하고 분명해요. 또는 去…，谢谢.", "es": "Al taxista: 师傅，我想去… suena cálido y claro. O simplemente 去…，谢谢.", "ja": "タクシーで：师傅，我想去…が温かく明確。または去…，谢谢。" },
      "ex": [
        { "h": "我想去外滩。", "p": "Wǒ xiǎng qù Wàitān.", "t": { "en": "I want to go to the Bund.", "ko": "와이탄에 가고 싶어요.", "es": "Quiero ir al Bund.", "ja": "外灘に行きたいです。" } },
        { "h": "我想去这附近的地铁站。", "p": "Wǒ xiǎng qù zhè fùjìn de dìtiězhàn.", "t": { "en": "I want to go to the subway station near here.", "ko": "이 근처 지하철역에 가고 싶어요.", "es": "Quiero ir a la estación de metro cercana.", "ja": "この近くの地下鉄駅に行きたいです。" } }
      ], "tier": "pro" },
    { "id": "pt-t-37", "level": "travel", "formula": "我想买 + [Noun]", "pinyin": "wǒ xiǎng mǎi + [Noun]",
      "slot": { "en": "Noun = 这个, 一张车票, 纪念品, 两瓶水…", "ko": "Noun 자리에 这个, 一张车票, 纪念品, 两瓶水….", "es": "Sustantivo = 这个, 一张车票, 纪念品, 两瓶水…", "ja": "Nounには这个・一张车票・纪念品・两瓶水…。" },
      "nuance": { "en": "想买 = want to buy. In a pharmacy: 我想买感冒药.", "ko": "想买는 ‘사고 싶다’. 약국에서는 我想买感冒药.", "es": "想买 = querer comprar. En la farmacia: 我想买感冒药.", "ja": "想买は「買いたい」。薬局では我想买感冒药。" },
      "ex": [
        { "h": "我想买一张地图。", "p": "Wǒ xiǎng mǎi yì zhāng dìtú.", "t": { "en": "I'd like to buy a map.", "ko": "지도 한 장 사고 싶어요.", "es": "Quiero comprar un mapa.", "ja": "地図を1枚買いたいです。" } },
        { "h": "我想买点感冒药。", "p": "Wǒ xiǎng mǎi diǎn gǎnmào yào.", "t": { "en": "I'd like some cold medicine.", "ko": "감기약 좀 사고 싶어요.", "es": "Quiero comprar algún medicamento para el resfriado.", "ja": "風邪薬を買いたいです。" } }
      ], "tier": "pro" },
    { "id": "pt-t-38", "level": "travel", "formula": "我订了 + [Noun]", "pinyin": "wǒ dìng le + [Noun]",
      "slot": { "en": "Noun = 一个房间, 一张票, 位子, 车…", "ko": "Noun 자리에 一个房间, 一张票, 位子, 车….", "es": "Sustantivo = 一个房间, 一张票, 位子, 车…", "ja": "Nounには一个房间・一张票・位子・车…。" },
      "nuance": { "en": "订了 = booked / reserved. The opener at every hotel desk: 我订了一个房间.", "ko": "订了는 ‘예약했다’. 호텔 데스크 첫마디: 我订了一个房间.", "es": "订了 = reservé. La frase de apertura en cada hotel: 我订了一个房间.", "ja": "订了は「予約した」。ホテルの最初の一言：我订了一个房间。" },
      "ex": [
        { "h": "我订了一个房间。", "p": "Wǒ dìng le yí ge fángjiān.", "t": { "en": "I booked a room.", "ko": "방 하나 예약했어요.", "es": "Reservé una habitación.", "ja": "部屋を1つ予約しました。" } },
        { "h": "我订了一张票。", "p": "Wǒ dìng le yì zhāng piào.", "t": { "en": "I booked a ticket.", "ko": "표 한 장 예약했어요.", "es": "Reservé un billete.", "ja": "切符を1枚予約しました。" } }
      ], "tier": "pro" },
    { "id": "pt-t-39", "level": "travel", "formula": "这是我的 + [Noun]", "pinyin": "zhè shì wǒ de + [Noun]",
      "slot": { "en": "Noun = 护照, 订单, 手机, 朋友…", "ko": "Noun 자리에 护照, 订单, 手机, 朋友….", "es": "Sustantivo = 护照, 订单, 手机, 朋友…", "ja": "Nounには护照・订单・手机・朋友…。" },
      "nuance": { "en": "Show and say: 这是我的护照 / 我的预订. With people, spoken Chinese often drops 的: 这是我朋友.", "ko": "보여 주며: 这是我的护照·我的预订. 사람 앞에서는 这是我朋友처럼 的를 자주 빼요.", "es": "Muestra y di: 这是我的护照 / 我的预订. Con personas se omite 的: 这是我朋友.", "ja": "見せながら：这是我的护照・我的预订。人の場合は这是我朋友のように的を省きがち。" },
      "ex": [
        { "h": "这是我的护照。", "p": "Zhè shì wǒ de hùzhào.", "t": { "en": "This is my passport.", "ko": "제 여권이에요.", "es": "Este es mi pasaporte.", "ja": "私のパスポートです。" } },
        { "h": "这是我的预订。", "p": "Zhè shì wǒ de yùdìng.", "t": { "en": "This is my reservation.", "ko": "제 예약이에요.", "es": "Esta es mi reserva.", "ja": "私の予約です。" } }
      ], "tier": "pro" },
    { "id": "pt-t-40", "level": "travel", "formula": "[Noun] + 不用了", "pinyin": "[Noun] + bú yòng le",
      "slot": { "en": "Noun = 袋子, 收据, 勺子, 帮忙…", "ko": "Noun 자리에 袋子, 收据, 勺子, 帮忙….", "es": "Sustantivo = 袋子, 收据, 勺子, 帮忙…", "ja": "Nounには袋子・收据・勺子・帮忙…。" },
      "nuance": { "en": "不用了 = no need / I'm good. With 谢谢 it's a soft polite refusal: 谢谢，不用了.", "ko": "不用了는 ‘괜찮아요·필요 없어요’. 谢谢를 붙이면 부드러운 거절.", "es": "不用了 = no hace falta. Con 谢谢 es un rechazo suave y cortés: 谢谢，不用了.", "ja": "不用了は「要りません」。谢谢と合わせてやわらかいお断り：谢谢，不用了。" },
      "ex": [
        { "h": "谢谢，不用了。", "p": "Xièxie, bú yòng le.", "t": { "en": "Thanks, I'm fine.", "ko": "감사하지만 괜찮아요.", "es": "Gracias, no hace falta.", "ja": "ありがとう、大丈夫です。" } },
        { "h": "袋子不用了，谢谢。", "p": "Dàizi bú yòng le, xièxie.", "t": { "en": "No bag, thanks.", "ko": "봉지는 괜찮아요, 감사합니다.", "es": "No necesito bolsa, gracias.", "ja": "袋は要りません、ありがとう。" } }
      ], "tier": "pro" },
    { "id": "pt-d-01", "level": "daily", "formula": "[Verb] + 得了 / 不了", "pinyin": "[Verb] + de liǎo / bu liǎo",
      "slot": { "en": "Verb = 吃, 去, 来, 喝, 做…", "ko": "Verb 자리에 吃, 去, 来, 喝, 做….", "es": "Verbo = 吃, 去, 来, 喝, 做…", "ja": "動詞には吃・去・来・喝・做…。" },
      "nuance": { "en": "…得了 = can manage to…, …不了 = can't. 我吃不了辣的 = I can't eat spicy food.", "ko": "…得了는 ‘해낼 수 있다’, …不了는 ‘못 하다’. 我吃不了辣的 = 매운 걸 못 먹어요.", "es": "…得了 = poder con ello; …不了 = no poder. 我吃不了辣的 = no puedo comer picante.", "ja": "…得了は「できる」、…不了は「できない」。我吃不了辣的＝辛いものが食べられません。" },
      "ex": [
        { "h": "我吃不了辣的。", "p": "Wǒ chī bu liǎo là de.", "t": { "en": "I can't eat spicy food.", "ko": "매운 걸 못 먹어요.", "es": "No puedo comer picante.", "ja": "辛いものが食べられません。" } },
        { "h": "明天来得了吗？", "p": "Míngtiān lái de liǎo ma?", "t": { "en": "Can you make it tomorrow?", "ko": "내일 올 수 있어요?", "es": "¿Podrás venir mañana?", "ja": "明日来られますか？" } }
      ], "tier": "sample" },
    { "id": "pt-d-02", "level": "daily", "formula": "[Verb] + 得 + [Complement]", "pinyin": "[Verb] + de + [Complement]",
      "slot": { "en": "Complement = 很好, 很快, 很慢, 真漂亮…", "ko": "Complement 자리에 很好, 很快, 很慢, 真漂亮….", "es": "Complemento = 很好, 很快, 很慢, 真漂亮…", "ja": "Complementには很好・很快・很慢・真漂亮…。" },
      "nuance": { "en": "Describes HOW the action is done: 你说得很好 = you speak well. Negative: 说得不好.", "ko": "동작을 ‘얼마나 잘’ 하는지 설명: 你说得很好 = 말을 잘하세요. 부정은 说得不好.", "es": "Describe CÓMO se hace la acción: 你说得很好. Negativo: 说得不好.", "ja": "動作の「どんなふうに」を表す：你说得很好。否定は说得不好。" },
      "ex": [
        { "h": "你说得很好。", "p": "Nǐ shuō de hěn hǎo.", "t": { "en": "You speak very well.", "ko": "말을 정말 잘하세요.", "es": "Hablas muy bien.", "ja": "とても上手に話しますね。" } },
        { "h": "他跑得很快。", "p": "Tā pǎo de hěn kuài.", "t": { "en": "He runs very fast.", "ko": "그는 빨리 달려요.", "es": "Él corre muy rápido.", "ja": "彼は走るのが速いです。" } }
      ], "tier": "sample" },
    { "id": "pt-d-03", "level": "daily", "formula": "[Verb] + 过", "pinyin": "[Verb] + guo",
      "slot": { "en": "Verb = 去, 吃, 看, 见, 学…", "ko": "Verb 자리에 去, 吃, 看, 见, 学….", "es": "Verbo = 去, 吃, 看, 见, 学…", "ja": "動詞には去・吃・看・见・学…。" },
      "nuance": { "en": "…过 = have experienced something at some point. 我去过上海 = I've been to Shanghai.", "ko": "…过는 ‘…해 본 적 있다’. 我去过上海 = 상하이 가본 적 있어요.", "es": "…过 = haber experimentado algo alguna vez. 我去过上海 = he ido a Shanghái.", "ja": "…过は「…したことがある」。我去过上海＝上海に行ったことがあります。" },
      "ex": [
        { "h": "我去过上海。", "p": "Wǒ qùguo Shànghǎi.", "t": { "en": "I've been to Shanghai.", "ko": "상하이 가본 적 있어요.", "es": "He ido a Shanghái.", "ja": "上海に行ったことがあります。" } },
        { "h": "你吃过小笼包吗？", "p": "Nǐ chīguo xiǎolóngbāo ma?", "t": { "en": "Have you ever eaten xiaolongbao?", "ko": "샤오롱바오 먹어 본 적 있어요?", "es": "¿Has comido xiaolongbao?", "ja": "小籠包を食べたことありますか？" } }
      ], "tier": "sample" },
    { "id": "pt-d-04", "level": "daily", "formula": "[Verb] + 完", "pinyin": "[Verb] + wán",
      "slot": { "en": "Verb = 吃, 看, 写, 做, 买…", "ko": "Verb 자리에 吃, 看, 写, 做, 买….", "es": "Verbo = 吃, 看, 写, 做, 买…", "ja": "動詞には吃・看・写・做・买…。" },
      "nuance": { "en": "…完了 = finished doing. 我吃完了 = I'm done eating.", "ko": "…完了는 ‘…을 다 하다’. 我吃完了 = 다 먹었어요.", "es": "…完了 = terminar de hacer algo. 我吃完了 = he terminado de comer.", "ja": "…完了は「…し終わる」。我吃完了＝食べ終わりました。" },
      "ex": [
        { "h": "我吃完了。", "p": "Wǒ chī wán le.", "t": { "en": "I've finished eating.", "ko": "다 먹었어요.", "es": "He terminado de comer.", "ja": "食べ終わりました。" } },
        { "h": "作业写完了吗？", "p": "Zuòyè xiě wán le ma?", "t": { "en": "Have you finished your homework?", "ko": "숙제 다 썼어요?", "es": "¿Has terminado los deberes?", "ja": "宿題は書き終わりましたか？" } }
      ], "tier": "sample" },
    { "id": "pt-d-05", "level": "daily", "formula": "[Verb] + 到", "pinyin": "[Verb] + dào",
      "slot": { "en": "Verb = 找, 买, 看, 听, 收…", "ko": "Verb 자리에 找, 买, 看, 听, 收….", "es": "Verbo = 找, 买, 看, 听, 收…", "ja": "動詞には找・买・看・听・收…。" },
      "nuance": { "en": "…到 = successfully reach a result: 找到 = found, 买到 = managed to buy.", "ko": "…到는 ‘…해 내다·성공하다’: 找到=찾았다, 买到=샀다.", "es": "…到 = lograr un resultado: 找到 = encontró, 买到 = consiguió comprar.", "ja": "…到は「…し遂げる」：找到＝見つけた、买到＝買えた。" },
      "ex": [
        { "h": "我找到工作了。", "p": "Wǒ zhǎo dào gōngzuò le.", "t": { "en": "I found a job.", "ko": "일자리 찾았어요.", "es": "Encontré trabajo.", "ja": "仕事が見つかりました。" } },
        { "h": "买到票了吗？", "p": "Mǎi dào piào le ma?", "t": { "en": "Did you get the tickets?", "ko": "표 샀어요?", "es": "¿Conseguiste los billetes?", "ja": "切符は買えましたか？" } }
      ], "tier": "sample" },
    { "id": "pt-d-06", "level": "daily", "formula": "[Verb] + 好", "pinyin": "[Verb] + hǎo",
      "slot": { "en": "Verb = 做, 买, 吃, 写, 准备…", "ko": "Verb 자리에 做, 买, 吃, 写, 准备….", "es": "Verbo = 做, 买, 吃, 写, 准备…", "ja": "動詞には做・买・吃・写・准备…。" },
      "nuance": { "en": "…好了 = done and ready. 准备好了吗？ = are you ready?", "ko": "…好了는 ‘다 됐다·준비됐다’. 准备好了吗?는 ‘준비됐어요?’.", "es": "…好了 = hecho y listo. 准备好了吗？ = ¿estás listo/a?", "ja": "…好了は「できた・準備完了」。准备好了吗？で「準備できましたか？」。" },
      "ex": [
        { "h": "饭做好了。", "p": "Fàn zuò hǎo le.", "t": { "en": "The food is ready.", "ko": "밥 다 됐어요.", "es": "La comida está lista.", "ja": "ご飯ができました。" } },
        { "h": "准备好了吗？", "p": "Zhǔnbèi hǎo le ma?", "t": { "en": "Are you ready?", "ko": "준비됐어요?", "es": "¿Estás listo/a?", "ja": "準備できましたか？" } }
      ], "tier": "sample" },
    { "id": "pt-d-07", "level": "daily", "formula": "看起来 / 听起来 + [Complement]", "pinyin": "kàn qǐlái / tīng qǐlái + [Complement]",
      "slot": { "en": "Complement = 很好吃, 不错, 很开心…", "ko": "Complement 자리에 很好吃, 不错, 很开心….", "es": "Complemento = 很好吃, 不错, 很开心…", "ja": "Complementには很好吃・不错・很开心…。" },
      "nuance": { "en": "看起来 = looks like; 听起来 = sounds like. Perfect for first impressions.", "ko": "看起来는 ‘보기에 ~하다’, 听起来는 ‘들어 보니 ~하다’. 첫인상 표현에 딱.", "es": "看起来 = parece (a la vista); 听起来 = suena. Perfecto para primeras impresiones.", "ja": "看起来は「見た目は〜」、听起来は「聞くと〜」。第一印象にぴったり。" },
      "ex": [
        { "h": "看起来很好吃。", "p": "Kàn qǐlái hěn hǎochī.", "t": { "en": "It looks delicious.", "ko": "보기엔 맛있어 보여요.", "es": "Parece delicioso.", "ja": "美味しそうに見えます。" } },
        { "h": "这个主意听起来不错。", "p": "Zhège zhǔyi tīng qǐlái búcuò.", "t": { "en": "That idea sounds good.", "ko": "그 아이디어 괜찮게 들려요.", "es": "Esa idea suena bien.", "ja": "そのアイデア、よさそうですね。" } }
      ], "tier": "pro" },
    { "id": "pt-d-08", "level": "daily", "formula": "越来越 + [Adj]", "pinyin": "yuè lái yuè + [Adj]",
      "slot": { "en": "Adjective = 热, 冷, 贵, 好, 多…", "ko": "형용사 자리에 热, 冷, 贵, 好, 多….", "es": "Adjetivo = 热, 冷, 贵, 好, 多…", "ja": "形容詞には热・冷・贵・好・多…。" },
      "nuance": { "en": "越来越… = more and more…. 天气越来越热了 = it's getting hotter and hotter.", "ko": "越来越…는 ‘점점 더 …’. 天气越来越热了 = 날씨가 점점 더워져요.", "es": "越来越… = cada vez más…. 天气越来越热了 = está haciendo cada vez más calor.", "ja": "越来越…は「だんだん…」。天气越来越热了＝どんどん暑くなっています。" },
      "ex": [
        { "h": "天气越来越热了。", "p": "Tiānqì yuè lái yuè rè le.", "t": { "en": "It's getting hotter and hotter.", "ko": "날씨가 점점 더워져요.", "es": "Está haciendo cada vez más calor.", "ja": "どんどん暑くなっています。" } },
        { "h": "他中文说得越来越好。", "p": "Tā Zhōngwén shuō de yuè lái yuè hǎo.", "t": { "en": "His Chinese is getting better and better.", "ko": "그의 중국어가 점점 좋아져요.", "es": "Su chino es cada vez mejor.", "ja": "彼の中国語はどんどん上手になっています。" } }
      ], "tier": "pro" },
    { "id": "pt-d-09", "level": "daily", "formula": "越 + [Verb/Adj] + 越 + [Verb/Adj]", "pinyin": "yuè + [Verb/Adj] + yuè + [Verb/Adj]",
      "slot": { "en": "Repeat 越 on both sides: 越吃越想吃, 越早越好.", "ko": "양쪽에 越를 반복: 越吃越想吃, 越早越好.", "es": "Repite 越 en ambos lados: 越吃越想吃, 越早越好.", "ja": "両側に越を重ねる：越吃越想吃・越早越好。" },
      "nuance": { "en": "The more… the more…. 越早越好 = the earlier the better.", "ko": "‘…할수록 더 …’. 越早越好 = 빠를수록 좋아요.", "es": "Cuanto más…, más…. 越早越好 = cuanto antes, mejor.", "ja": "「…すればするほど…」。越早越好＝早ければ早いほどいい。" },
      "ex": [
        { "h": "越吃越想吃。", "p": "Yuè chī yuè xiǎng chī.", "t": { "en": "The more you eat, the more you want.", "ko": "먹을수록 더 먹고 싶어요.", "es": "Cuanto más comes, más quieres.", "ja": "食べれば食べるほどもっと食べたくなります。" } },
        { "h": "越早越好。", "p": "Yuè zǎo yuè hǎo.", "t": { "en": "The earlier the better.", "ko": "빠를수록 좋아요.", "es": "Cuanto antes, mejor.", "ja": "早ければ早いほどいいです。" } }
      ], "tier": "pro" },
    { "id": "pt-d-10", "level": "daily", "formula": "一 + [Verb] + 就…", "pinyin": "yī + [Verb] + jiù…",
      "slot": { "en": "Verb = 到, 看, 听, 吃, 问…: 一到就…, 一看就…", "ko": "Verb에 到, 看, 听, 吃, 问…: 一到就…, 一看就…", "es": "Verbo = 到, 看, 听, 吃, 问…: 一到就…, 一看就…", "ja": "動詞には到・看・听・吃・问…：一到就…・一看就…。" },
      "nuance": { "en": "As soon as… then…. 我一到就给你打电话 = I'll call you as soon as I arrive.", "ko": "‘…하자마자 …’. 我一到就给你打电话 = 도착하자마자 전화할게요.", "es": "En cuanto…, entonces…. 我一到就给你打电话 = te llamo en cuanto llegue.", "ja": "「…するとすぐに…」。我一到就给你打电话＝着いたらすぐ電話します。" },
      "ex": [
        { "h": "我一到就给你打电话。", "p": "Wǒ yí dào jiù gěi nǐ dǎ diànhuà.", "t": { "en": "I'll call you as soon as I arrive.", "ko": "도착하자마자 전화할게요.", "es": "Te llamo en cuanto llegue.", "ja": "着いたらすぐに電話します。" } },
        { "h": "他一看就懂了。", "p": "Tā yí kàn jiù dǒng le.", "t": { "en": "He understood as soon as he looked.", "ko": "그는 보자마자 이해했어요.", "es": "Lo entendió en cuanto lo vio.", "ja": "彼は見ただけで分かりました。" } }
      ], "tier": "pro" },
    { "id": "pt-d-11", "level": "daily", "formula": "一边 + [Verb 1] + 一边 + [Verb 2]", "pinyin": "yìbiān + [Verb 1] + yìbiān + [Verb 2]",
      "slot": { "en": "Two actions at the same time: 一边吃一边聊, 一边走一边看.", "ko": "동시에 하는 두 동작: 一边吃一边聊, 一边走一边看.", "es": "Dos acciones a la vez: 一边吃一边聊, 一边走一边看.", "ja": "同時にする2つの動作：一边吃一边聊・一边走一边看。" },
      "nuance": { "en": "一边…一边… = do two things at once: 一边走一边聊 = chat while walking.", "ko": "一边…一边…는 ‘…하면서 …한다’: 一边走一边聊 = 걸으면서 수다.", "es": "一边…一边… = hacer dos cosas a la vez: 一边走一边聊 = charlar mientras caminas.", "ja": "一边…一边…で「…しながら…する」：一边走一边聊＝歩きながら話す。" },
      "ex": [
        { "h": "我一边吃饭一边看电视。", "p": "Wǒ yìbiān chīfàn yìbiān kàn diànshì.", "t": { "en": "I eat while watching TV.", "ko": "밥 먹으면서 TV 봐요.", "es": "Como mientras veo la tele.", "ja": "ご飯を食べながらテレビを見ます。" } },
        { "h": "一边走一边聊吧。", "p": "Yìbiān zǒu yìbiān liáo ba.", "t": { "en": "Let's chat while we walk.", "ko": "걸으면서 얘기해요.", "es": "Hablemos mientras caminamos.", "ja": "歩きながら話しましょう。" } }
      ], "tier": "pro" },
    { "id": "pt-d-12", "level": "daily", "formula": "[Verb] + 的时候", "pinyin": "[Verb] + de shíhou",
      "slot": { "en": "Put 的时候 after a verb or clause: 吃饭的时候, 小的时候…", "ko": "동사·절 뒤에 的时候: 吃饭的时候, 小的时候….", "es": "Pon 的时候 tras un verbo u oración: 吃饭的时候, 小的时候…", "ja": "動詞や節の後に的时候：吃饭的时候・小的时候…。" },
      "nuance": { "en": "…的时候 = when…. 我吃饭的时候不看手机 = I don't look at my phone while eating.", "ko": "…的时候는 ‘…할 때’. 我吃饭的时候不看手机 = 밥 먹을 때 휴대폰 안 봐요.", "es": "…的时候 = cuando…. 我吃饭的时候不看手机 = no miro el móvil mientras como.", "ja": "…的时候は「…のとき」。我吃饭的时候不看手机＝ご飯のときはスマホを見ません。" },
      "ex": [
        { "h": "我吃饭的时候不看手机。", "p": "Wǒ chīfàn de shíhou bú kàn shǒujī.", "t": { "en": "I don't look at my phone while eating.", "ko": "밥 먹을 때 휴대폰 안 봐요.", "es": "No miro el móvil mientras como.", "ja": "ご飯のときはスマホを見ません。" } },
        { "h": "小的时候我住在北京。", "p": "Xiǎo de shíhou wǒ zhù zài Běijīng.", "t": { "en": "When I was little I lived in Beijing.", "ko": "어릴 때 베이징에 살았어요.", "es": "De pequeño vivía en Pekín.", "ja": "子どもの頃、北京に住んでいました。" } }
      ], "tier": "pro" },
    { "id": "pt-d-13", "level": "daily", "formula": "[Verb] + 以前 / 以后", "pinyin": "[Verb] + yǐqián / yǐhòu",
      "slot": { "en": "Put 以前 (before) or 以后 (after) after a verb: 吃饭以前, 下课以后.", "ko": "동사 뒤에 以前(전)이나 以后(후): 吃饭以前, 下课以后.", "es": "Pon 以前 (antes) o 以后 (después) tras el verbo: 吃饭以前, 下课以后.", "ja": "動詞の後に以前（前）か以后（後）：吃饭以前・下课以后。" },
      "nuance": { "en": "以前 = before, 以后 = after. 吃饭以前要洗手 = wash your hands before eating.", "ko": "以前은 ‘전’, 以后는 ‘후’. 吃饭以前要洗手 = 밥 먹기 전에 손 씻어야 해요.", "es": "以前 = antes; 以后 = después. 吃饭以前要洗手 = lávate las manos antes de comer.", "ja": "以前は「前」、以后は「後」。吃饭以前要洗手＝食べる前に手を洗います。" },
      "ex": [
        { "h": "吃饭以前要洗手。", "p": "Chīfàn yǐqián yào xǐshǒu.", "t": { "en": "Wash your hands before eating.", "ko": "밥 먹기 전에 손을 씻어야 해요.", "es": "Hay que lavarse las manos antes de comer.", "ja": "食べる前に手を洗います。" } },
        { "h": "下课以后我们去吧。", "p": "Xiàkè yǐhòu wǒmen qù ba.", "t": { "en": "Let's go after class.", "ko": "수업 끝나고 우리 가요.", "es": "Vamos después de clase.", "ja": "授業が終わったら行きましょう。" } }
      ], "tier": "pro" },
    { "id": "pt-d-14", "level": "daily", "formula": "先 + [Verb 1]，然后 + [Verb 2]", "pinyin": "xiān + [Verb 1], ránhòu + [Verb 2]",
      "slot": { "en": "先 + first action, 然后 + next action.", "ko": "先 뒤에 첫 동작, 然后 뒤에 다음 동작.", "es": "先 + primera acción, 然后 + siguiente acción.", "ja": "先の後に最初の動作、然后の後に次の動作。" },
      "nuance": { "en": "First… then…. 先洗手，然后吃饭 = wash hands first, then eat.", "ko": "‘먼저 …하고, 그다음에 …한다’. 先洗手，然后吃饭.", "es": "Primero… luego…. 先洗手，然后吃饭 = primero lávate las manos y luego come.", "ja": "「まず…、それから…」。先洗手，然后吃饭。" },
      "ex": [
        { "h": "先洗手，然后吃饭。", "p": "Xiān xǐshǒu, ránhòu chīfàn.", "t": { "en": "Wash your hands first, then eat.", "ko": "먼저 손 씻고, 그다음에 밥 먹어요.", "es": "Primero lávate las manos y luego come.", "ja": "まず手を洗って、それから食べます。" } },
        { "h": "我先看看，然后决定。", "p": "Wǒ xiān kànkan, ránhòu juédìng.", "t": { "en": "I'll look first, then decide.", "ko": "먼저 보고, 그다음에 결정할게요.", "es": "Primero miro y luego decido.", "ja": "まず見てから決めます。" } }
      ], "tier": "pro" },
    { "id": "pt-d-15", "level": "daily", "formula": "如果 + [Condition]，就 + [Result]", "pinyin": "rúguǒ + [Condition], jiù + [Result]",
      "slot": { "en": "如果 introduces the condition; 就 introduces the result.", "ko": "如果 뒤에는 조건, 就 뒤에는 결과.", "es": "如果 presenta la condición; 就, el resultado.", "ja": "如果の後に条件、就の後に結果。" },
      "nuance": { "en": "If… then…. 如果下雨，我们就不去 = if it rains, we won't go.", "ko": "‘만약 …하면, …한다’. 如果下雨，我们就不去.", "es": "Si…, entonces…. 如果下雨，我们就不去 = si llueve, no vamos.", "ja": "「もし…なら、…」。如果下雨，我们就不去。" },
      "ex": [
        { "h": "如果下雨，我们就不去。", "p": "Rúguǒ xiàyǔ, wǒmen jiù bú qù.", "t": { "en": "If it rains, we won't go.", "ko": "비 오면 우리 안 가요.", "es": "Si llueve, no vamos.", "ja": "雨が降ったら行きません。" } },
        { "h": "如果你不确定，就问我。", "p": "Rúguǒ nǐ bù quèdìng, jiù wèn wǒ.", "t": { "en": "If you're not sure, just ask me.", "ko": "확실하지 않으면 저한테 물어보세요.", "es": "Si no estás seguro, pregúntame.", "ja": "確かでなければ聞いてください。" } }
      ], "tier": "pro" },
    { "id": "pt-d-16", "level": "daily", "formula": "虽然 + [Fact]，但是 + [Fact]", "pinyin": "suīrán + [Fact], dànshì + [Fact]",
      "slot": { "en": "虽然 + one fact, 但是 + the opposite fact.", "ko": "虽然 뒤에 한 사실, 但是 뒤에 반대 사실.", "es": "虽然 + un hecho, 但是 + el hecho contrario.", "ja": "虽然の後に一方の事実、但是の後に反対の事実。" },
      "nuance": { "en": "Although… (but)…. Spoken Chinese often drops 但是: 虽然贵，很好吃.", "ko": "‘비록 …지만 …’. 구어에서는 但是를 자주 빼요: 虽然贵，很好吃.", "es": "Aunque…. Al hablar a menudo se omite 但是: 虽然贵，很好吃.", "ja": "「…だけど…」。話し言葉では但是を省きがち：虽然贵，很好吃。" },
      "ex": [
        { "h": "虽然有点贵，但是很好吃。", "p": "Suīrán yǒudiǎn guì, dànshì hěn hǎochī.", "t": { "en": "Although it's a bit pricey, it's delicious.", "ko": "좀 비싸지만 정말 맛있어요.", "es": "Aunque es algo caro, está delicioso.", "ja": "少し高いですが、とても美味しいです。" } },
        { "h": "虽然很累，但是很开心。", "p": "Suīrán hěn lèi, dànshì hěn kāixīn.", "t": { "en": "Although I'm tired, I'm happy.", "ko": "힘들지만 정말 즐거워요.", "es": "Aunque estoy cansado/a, estoy feliz.", "ja": "疲れたけど、とても楽しいです。" } }
      ], "tier": "pro" },
    { "id": "pt-d-17", "level": "daily", "formula": "除了 + [A] + 以外，还 + [B]", "pinyin": "chúle + [A] + yǐwài, hái + [B]",
      "slot": { "en": "除了 + thing A, 还 + thing B (besides A, also B).", "ko": "除了 뒤에 A, 还 뒤에 B (A 외에 B도).", "es": "除了 + A, 还 + B (además de A, también B).", "ja": "除了の後にA、还の後にB（AのほかにBも）。" },
      "nuance": { "en": "Besides… also…. 除了中文，我还学英语 = besides Chinese, I also study English.", "ko": "‘… 외에 …도’. 除了中文，我还学英语.", "es": "Además de… también…. 除了中文，我还学英语.", "ja": "「…のほかに…も」。除了中文，我还学英语。" },
      "ex": [
        { "h": "除了中文，我还学英语。", "p": "Chúle Zhōngwén, wǒ hái xué Yīngyǔ.", "t": { "en": "Besides Chinese, I also study English.", "ko": "중국어 외에 영어도 배워요.", "es": "Además de chino, también estudio inglés.", "ja": "中国語のほかに英語も勉強しています。" } },
        { "h": "除了周末，每天都上班。", "p": "Chúle zhōumò, měitiān dōu shàngbān.", "t": { "en": "Except weekends, I work every day.", "ko": "주말 빼고 매일 출근해요.", "es": "Salvo los fines de semana, trabajo todos los días.", "ja": "週末以外は毎日仕事です。" } }
      ], "tier": "pro" },
    { "id": "pt-d-18", "level": "daily", "formula": "[Focus] + 就是…", "pinyin": "[Focus] + jiùshì…",
      "slot": { "en": "Put the thing you want to spotlight before 就是: 他就是…, 就是现在.", "ko": "강조할 것을 就是 앞에: 他就是…, 就是现在.", "es": "Pon delante de 就是 lo que quieres destacar: 他就是…, 就是现在.", "ja": "強調したいものを就是の前に：他就是…・就是现在。" },
      "nuance": { "en": "就是 = “exactly / it's just…”. 他就是我要找的人 = he's exactly the person I'm looking for.", "ko": "就是는 ‘바로 …이다’. 他就是我要找的人 = 그가 바로 제가 찾는 사람.", "es": "就是 = “justo / precisamente”. 他就是我要找的人 = es justo la persona que busco.", "ja": "就是は「まさに…」。他就是我要找的人＝彼こそ探している人です。" },
      "ex": [
        { "h": "他就是我要找的人。", "p": "Tā jiùshì wǒ yào zhǎo de rén.", "t": { "en": "He's exactly the person I'm looking for.", "ko": "그가 바로 제가 찾는 사람이에요.", "es": "Él es justo la persona que busco.", "ja": "彼こそ私が探している人です。" } },
        { "h": "我最喜欢的水果就是芒果。", "p": "Wǒ zuì xǐhuan de shuǐguǒ jiùshì mángguǒ.", "t": { "en": "My favourite fruit is exactly mango.", "ko": "제가 제일 좋아하는 과일은 바로 망고예요.", "es": "Mi fruta favorita es justo el mango.", "ja": "一番好きな果物はまさにマンゴーです。" } }
      ], "tier": "pro" },
    { "id": "pt-d-19", "level": "daily", "formula": "[Suggestion] + 吧", "pinyin": "[Suggestion] + ba",
      "slot": { "en": "Add 吧 at the end of a suggestion: 我们走吧, 你问问吧.", "ko": "제안 문장 끝에 吧: 我们走吧, 你问问吧.", "es": "Añade 吧 al final de una propuesta: 我们走吧, 你问问吧.", "ja": "提案の文末に吧：我们走吧・你问问吧。" },
      "nuance": { "en": "吧 softens a suggestion or request: “let's…, how about…?”. Very common and friendly.", "ko": "吧는 제안·부탁을 부드럽게: ‘…하자, …해요’. 아주 흔하고 친근해요.", "es": "吧 suaviza una propuesta o petición: “vamos…, ¿qué tal…?”. Muy común y amable.", "ja": "吧は提案やお願いをやわらげます：「…しましょう」。とても一般的で親しみやすい。" },
      "ex": [
        { "h": "我们走吧。", "p": "Wǒmen zǒu ba.", "t": { "en": "Let's go.", "ko": "우리 가요.", "es": "Vamos.", "ja": "行きましょう。" } },
        { "h": "你问问老师吧。", "p": "Nǐ wènwen lǎoshī ba.", "t": { "en": "Why don't you ask the teacher?", "ko": "선생님께 물어보세요.", "es": "Pregúntale al profesor.", "ja": "先生に聞いてみて。" } }
      ], "tier": "pro" },
    { "id": "pt-d-20", "level": "daily", "formula": "别 + [Verb] + 了", "pinyin": "bié + [Verb] + le",
      "slot": { "en": "Verb = 说, 担心, 着急, 哭…", "ko": "Verb 자리에 说, 担心, 着急, 哭….", "es": "Verbo = 说, 担心, 着急, 哭…", "ja": "動詞には说・担心・着急・哭…。" },
      "nuance": { "en": "别…了 = stop it / don't anymore — warmer and more spoken than 不要….", "ko": "别…了는 ‘그만 …해’. 不要…보다 따뜻하고 구어적이에요.", "es": "别…了 = déjalo / ya no…, más cálido y hablado que 不要….", "ja": "别…了は「もう…しないで」。不要…より温かく話し言葉的です。" },
      "ex": [
        { "h": "别说了。", "p": "Bié shuō le.", "t": { "en": "Stop talking.", "ko": "그만 말해.", "es": "Deja de hablar.", "ja": "もう言わないで。" } },
        { "h": "别担心了。", "p": "Bié dānxīn le.", "t": { "en": "Don't worry anymore.", "ko": "걱정 그만해.", "es": "Ya no te preocupes.", "ja": "もう心配しないで。" } }
      ], "tier": "pro" },
    { "id": "pt-d-21", "level": "daily", "formula": "快要 + [Verb] + 了", "pinyin": "kuàiyào + [Verb] + le",
      "slot": { "en": "Verb = 下雨, 到, 开始, 关门…", "ko": "Verb 자리에 下雨, 到, 开始, 关门….", "es": "Verbo = 下雨, 到, 开始, 关门…", "ja": "動詞には下雨・到・开始・关门…。" },
      "nuance": { "en": "Soon / about to — a sense of imminence. 快要下雨了 = it's about to rain.", "ko": "‘곧 …하려 한다’는 임박함. 快要下雨了 = 곧 비가 와요.", "es": "Está a punto de… — inminencia. 快要下雨了 = está a punto de llover.", "ja": "「もうすぐ…しそう」。快要下雨了＝もうすぐ雨が降りそうです。" },
      "ex": [
        { "h": "快要下雨了。", "p": "Kuàiyào xiàyǔ le.", "t": { "en": "It's about to rain.", "ko": "곧 비가 올 거예요.", "es": "Está a punto de llover.", "ja": "もうすぐ雨が降りそうです。" } },
        { "h": "火车快要到了。", "p": "Huǒchē kuàiyào dào le.", "t": { "en": "The train is about to arrive.", "ko": "기차가 곧 도착해요.", "es": "El tren está por llegar.", "ja": "電車がもうすぐ着きます。" } }
      ], "tier": "pro" },
    { "id": "pt-d-22", "level": "daily", "formula": "才 + [Verb]", "pinyin": "cái + [Verb]",
      "slot": { "en": "Put 才 before the verb: 才到, 才知道, 才三岁.", "ko": "동사 앞에 才: 才到, 才知道, 才三岁.", "es": "Pon 才 antes del verbo: 才到, 才知道, 才三岁.", "ja": "動詞の前に才：才到・才知道・才三岁。" },
      "nuance": { "en": "才 = only then / just now / only (small). 他昨天才到 = he only arrived yesterday.", "ko": "才는 ‘겨우 그제서야·이제 막·겨우 (적음)’. 他昨天才到 = 어제 막 도착했어요.", "es": "才 = apenas entonces / recién / solo. 他昨天才到 = apenas llegó ayer.", "ja": "才は「やっと・ついさっき・たった」。他昨天才到＝昨日やっと着きました。" },
      "ex": [
        { "h": "他昨天才到。", "p": "Tā zuótiān cái dào.", "t": { "en": "He only arrived yesterday.", "ko": "그는 어제 막 도착했어요.", "es": "Él apenas llegó ayer.", "ja": "彼は昨日やっと着きました。" } },
        { "h": "我才知道。", "p": "Wǒ cái zhīdào.", "t": { "en": "I only just found out.", "ko": "이제야 알았어요.", "es": "Recién ahora me enteré.", "ja": "今やっと知りました。" } }
      ], "tier": "pro" },
    { "id": "pt-d-23", "level": "daily", "formula": "已经 + [Verb/Adj] + 了", "pinyin": "yǐjīng + [Verb/Adj] + le",
      "slot": { "en": "Verb/Adj = 吃, 到, 走, 黑, 晚…", "ko": "Verb/Adj 자리에 吃, 到, 走, 黑, 晚….", "es": "Verbo/Adj = 吃, 到, 走, 黑, 晚…", "ja": "動詞・形容詞には吃・到・走・黑・晚…。" },
      "nuance": { "en": "已经…了 = already. 我已经吃过了 = I've already eaten.", "ko": "已经…了는 ‘벌써 …했다’. 我已经吃过了 = 이미 먹었어요.", "es": "已经…了 = ya. 我已经吃过了 = ya he comido.", "ja": "已经…了は「もう…した」。我已经吃过了＝もう食べました。" },
      "ex": [
        { "h": "我已经吃过了。", "p": "Wǒ yǐjīng chīguo le.", "t": { "en": "I've already eaten.", "ko": "이미 먹었어요.", "es": "Ya he comido.", "ja": "もう食べました。" } },
        { "h": "天已经黑了。", "p": "Tiān yǐjīng hēi le.", "t": { "en": "It's already dark.", "ko": "벌써 어두워졌어요.", "es": "Ya está oscuro.", "ja": "もう暗くなりました。" } }
      ], "tier": "pro" },
    { "id": "pt-d-24", "level": "daily", "formula": "还没 + [Verb] + 呢", "pinyin": "hái méi + [Verb] + ne",
      "slot": { "en": "Verb = 决定, 回来, 吃饭, 开始…", "ko": "Verb 자리에 决定, 回来, 吃饭, 开始….", "es": "Verbo = 决定, 回来, 吃饭, 开始…", "ja": "動詞には决定・回来・吃饭・开始…。" },
      "nuance": { "en": "还没…呢 = have not … yet. 我还没决定呢 = I haven't decided yet.", "ko": "还没…呢 = ‘아직 …못 했다’. 我还没决定呢.", "es": "还没…呢 = todavía no…. 我还没决定呢 = todavía no me he decidido.", "ja": "还没…呢は「まだ…していない」。我还没决定呢。" },
      "ex": [
        { "h": "我还没决定呢。", "p": "Wǒ hái méi juédìng ne.", "t": { "en": "I haven't decided yet.", "ko": "아직 결정 못 했어요.", "es": "Todavía no me he decidido.", "ja": "まだ決めていません。" } },
        { "h": "他还没回来呢。", "p": "Tā hái méi huílái ne.", "t": { "en": "He isn't back yet.", "ko": "그는 아직 안 돌아왔어요.", "es": "Él aún no ha vuelto.", "ja": "彼はまだ帰っていません。" } }
      ], "tier": "pro" },
    { "id": "pt-d-25", "level": "daily", "formula": "正在 + [Verb] (+ 呢)", "pinyin": "zhèngzài + [Verb] (+ ne)",
      "slot": { "en": "Verb = 吃饭, 学习, 打电话, 开车…", "ko": "Verb 자리에 吃饭, 学习, 打电话, 开车….", "es": "Verbo = 吃饭, 学习, 打电话, 开车…", "ja": "動詞には吃饭・学习・打电话・开车…。" },
      "nuance": { "en": "正在… = right in the middle of doing; often paired with 呢 at the end.", "ko": "正在…는 ‘지금 …하는 중’; 끝에 呢를 자주 붙여요.", "es": "正在… = justo en medio de hacer algo; a menudo con 呢 al final.", "ja": "正在…は「まさに…している最中」。文末に呢を添えることが多いです。" },
      "ex": [
        { "h": "我正在吃饭呢。", "p": "Wǒ zhèngzài chīfàn ne.", "t": { "en": "I'm in the middle of eating.", "ko": "지금 밥 먹는 중이에요.", "es": "Estoy comiendo ahora mismo.", "ja": "今ご飯を食べているところです。" } },
        { "h": "他正在打电话。", "p": "Tā zhèngzài dǎ diànhuà.", "t": { "en": "He's on the phone right now.", "ko": "그는 지금 통화 중이에요.", "es": "Él está hablando por teléfono.", "ja": "彼は今電話中です。" } }
      ], "tier": "pro" },
    { "id": "pt-d-26", "level": "daily", "formula": "[Verb] + 着", "pinyin": "[Verb] + zhe",
      "slot": { "en": "Verb = 开, 关, 穿, 拿, 看… describes a continuing state.", "ko": "동사(开, 关, 穿, 拿, 看…)의 지속 상태를 설명.", "es": "Verbo = 开, 关, 穿, 拿, 看… describe un estado que continúa.", "ja": "動詞（开・关・穿・拿・看…）の続いている状態を表します。" },
      "nuance": { "en": "着 = a state that continues: 门开着呢 = the door is open. For an action in progress, use 正在.", "ko": "着는 지속되는 상태: 门开着呢 = 문이 열려 있어요. 진행 중 동작은 正在.", "es": "着 = un estado que sigue: 门开着呢 = la puerta está abierta. Para acción en curso, 正在.", "ja": "着は続く状態：门开着呢＝ドアが開いています。進行中の動作には正在。" },
      "ex": [
        { "h": "门开着呢。", "p": "Mén kāi zhe ne.", "t": { "en": "The door is open.", "ko": "문이 열려 있어요.", "es": "La puerta está abierta.", "ja": "ドアが開いています。" } },
        { "h": "他穿着一件红衬衫。", "p": "Tā chuān zhe yí jiàn hóng chènshān.", "t": { "en": "He's wearing a red shirt.", "ko": "그는 빨간 셔츠를 입고 있어요.", "es": "Lleva puesta una camisa roja.", "ja": "彼は赤いシャツを着ています。" } }
      ], "tier": "pro" },
    { "id": "pt-d-27", "level": "daily", "formula": "把 + [Object] + [Verb]", "pinyin": "bǎ + [Object] + [Verb]",
      "slot": { "en": "Object = the thing you act on: 门, 盐, 手机…", "ko": "Object에 작용받는 것: 门, 盐, 手机….", "es": "Objeto = la cosa sobre la que actúas: 门, 盐, 手机…", "ja": "Objectには働きかける物：门・盐・手机…。" },
      "nuance": { "en": "把 moves the object before the verb to show what happens to it — very common in speech: 把门关上.", "ko": "把는 목적어를 동사 앞으로 옮겨 어떤 변화가 일어나는지 보여요 — 회화에서 아주 흔해요.", "es": "把 adelanta el objeto al verbo para mostrar qué le pasa — muy común al hablar.", "ja": "把は目的語を動詞の前に出して変化を示します。会話でとてもよく使います。" },
      "ex": [
        { "h": "把门关上。", "p": "Bǎ mén guān shàng.", "t": { "en": "Close the door.", "ko": "문 좀 닫아 주세요.", "es": "Cierra la puerta.", "ja": "ドアを閉めてください。" } },
        { "h": "把盐给我。", "p": "Bǎ yán gěi wǒ.", "t": { "en": "Pass me the salt.", "ko": "소금 좀 주세요.", "es": "Pásame la sal.", "ja": "塩を取ってください。" } }
      ], "tier": "pro" },
    { "id": "pt-d-28", "level": "daily", "formula": "被 + [Person] + [Verb]", "pinyin": "bèi + [Person] + [Verb]",
      "slot": { "en": "被 + doer + verb = passive: 被偷了, 被打破了.", "ko": "被+행위자+동사 = 피동: 被偷了, 被打破了.", "es": "被 + agente + verbo = pasiva: 被偷了, 被打破了.", "ja": "被＋行為者＋動詞で受身：被偷了・被打破了。" },
      "nuance": { "en": "被 marks the passive — often something unpleasant. 我的手机被偷了 = my phone was stolen.", "ko": "被는 피동 표시 — 주로 안 좋은 일. 我的手机被偷了 = 휴대폰을 도둑맞았어요.", "es": "被 marca la pasiva, a menudo algo desagradable: 我的手机被偷了 = me robaron el móvil.", "ja": "被は受け身の印。嫌なことに使われがち：我的手机被偷了＝携帯を盗まれました。" },
      "ex": [
        { "h": "我的手机被偷了。", "p": "Wǒ de shǒujī bèi tōu le.", "t": { "en": "My phone was stolen.", "ko": "휴대폰을 도둑맞았어요.", "es": "Me robaron el móvil.", "ja": "携帯を盗まれました。" } },
        { "h": "杯子被他打破了。", "p": "Bēizi bèi tā dǎpò le.", "t": { "en": "The cup was broken by him.", "ko": "그가 컵을 깼어요.", "es": "Él rompió la taza.", "ja": "彼にコップを割られました。" } }
      ], "tier": "pro" },
    { "id": "pt-d-29", "level": "daily", "formula": "[Verb] + 给 + [Person]", "pinyin": "[Verb] + gěi + [Person]",
      "slot": { "en": "Verb = 送, 递, 交, 还, 借…", "ko": "Verb 자리에 送, 递, 交, 还, 借….", "es": "Verbo = 送, 递, 交, 还, 借…", "ja": "動詞には送・递・交・还・借…。" },
      "nuance": { "en": "给 after the verb shows who receives: 递给我 = pass it to me.", "ko": "동사 뒤의 给는 받는 사람: 递给我 = 저에게 건네주세요.", "es": "给 tras el verbo indica quién recibe: 递给我 = pásamelo.", "ja": "動詞の後の给は受け取る人：递给我＝私に渡してください。" },
      "ex": [
        { "h": "请把书递给我。", "p": "Qǐng bǎ shū dì gěi wǒ.", "t": { "en": "Please pass me the book.", "ko": "책 좀 건네주세요.", "es": "Pásame el libro, por favor.", "ja": "本を渡してください。" } },
        { "h": "这个还给你。", "p": "Zhège hái gěi nǐ.", "t": { "en": "I'm giving this back to you.", "ko": "이거 돌려줄게요.", "es": "Te devuelvo esto.", "ja": "これ、返しますね。" } }
      ], "tier": "pro" },
    { "id": "pt-d-30", "level": "daily", "formula": "让 + [Person] + [Verb]", "pinyin": "ràng + [Person] + [Verb]",
      "slot": { "en": "让 + someone + verb = let / ask someone to do.", "ko": "让+사람+동사 = ‘…하게 두다·시키다’.", "es": "让 + persona + verbo = dejar / pedir a alguien que haga.", "ja": "让＋人＋動詞で「〜させる・〜してもらう」。" },
      "nuance": { "en": "让 = let / ask someone to. 让我看看 = let me see; 他让我等他 = he asked me to wait.", "ko": "让은 ‘~하게 하다·시키다’. 让我看看 = 제가 좀 볼게요.", "es": "让 = dejar / pedir que. 让我看看 = déjame ver; 他让我等他 = me pidió esperarlo.", "ja": "让は「させる・させる（頼む）」。让我看看＝見せてください。" },
      "ex": [
        { "h": "让我看看。", "p": "Ràng wǒ kànkan.", "t": { "en": "Let me see.", "ko": "제가 좀 볼게요.", "es": "Déjame ver.", "ja": "見せてください。" } },
        { "h": "他让我等他。", "p": "Tā ràng wǒ děng tā.", "t": { "en": "He asked me to wait for him.", "ko": "그는 제게 기다리라고 했어요.", "es": "Me pidió que lo esperara.", "ja": "彼は私に待つように言いました。" } }
      ], "tier": "pro" },
    { "id": "pt-d-31", "level": "daily", "formula": "对 + [Person] + 说", "pinyin": "duì + [Person] + shuō",
      "slot": { "en": "对 + person + 说 = say to someone.", "ko": "对+사람+说 = ‘…에게 말하다’.", "es": "对 + persona + 说 = decir a alguien.", "ja": "对＋人＋说で「…に言う」。" },
      "nuance": { "en": "对…说 = speak to someone. 他对我说谢谢 = he said thanks to me.", "ko": "对…说는 ‘…에게 말하다’. 他对我说谢谢 = 그는 제게 고맙다고 했어요.", "es": "对…说 = decir a alguien. 他对我说谢谢 = él me dio las gracias.", "ja": "对…说は「…に言う」。他对我说谢谢＝彼は私にお礼を言いました。" },
      "ex": [
        { "h": "他对我说谢谢。", "p": "Tā duì wǒ shuō xièxie.", "t": { "en": "He said thanks to me.", "ko": "그는 제게 고맙다고 했어요.", "es": "Él me dio las gracias.", "ja": "彼は私にありがとうと言いました。" } },
        { "h": "别对别人说。", "p": "Bié duì biérén shuō.", "t": { "en": "Don't tell anyone.", "ko": "다른 사람에게 말하지 마세요.", "es": "No se lo digas a nadie.", "ja": "他の人に言わないで。" } }
      ], "tier": "pro" },
    { "id": "pt-d-32", "level": "daily", "formula": "跟 + [Person] + 一起", "pinyin": "gēn + [Person] + yìqǐ",
      "slot": { "en": "跟 + person + 一起 + verb = together with someone.", "ko": "跟+사람+一起+동사 = ‘…와 함께’.", "es": "跟 + persona + 一起 + verbo = junto con alguien.", "ja": "跟＋人＋一起＋動詞で「…と一緒に」。" },
      "nuance": { "en": "跟…一起 = with / together with. 跟朋友一起去 = go together with a friend.", "ko": "跟…一起는 ‘…와 같이’. 跟朋友一起去 = 친구랑 같이 가요.", "es": "跟…一起 = con / junto con. 跟朋友一起去 = ir con un amigo.", "ja": "跟…一起は「…と一緒に」。跟朋友一起去＝友達と一緒に行く。" },
      "ex": [
        { "h": "我跟朋友一起去。", "p": "Wǒ gēn péngyou yìqǐ qù.", "t": { "en": "I'm going together with a friend.", "ko": "친구랑 같이 가요.", "es": "Voy junto con un amigo.", "ja": "友達と一緒に行きます。" } },
        { "h": "我想跟你学中文。", "p": "Wǒ xiǎng gēn nǐ xué Zhōngwén.", "t": { "en": "I want to learn Chinese with you.", "ko": "당신에게 중국어를 배우고 싶어요.", "es": "Quiero aprender chino contigo.", "ja": "あなたに中国語を習いたいです。" } }
      ], "tier": "pro" },
    { "id": "pt-d-33", "level": "daily", "formula": "给 + [Person] + 打电话", "pinyin": "gěi + [Person] + dǎ diànhuà",
      "slot": { "en": "Person = 我, 酒店, 医院, 朋友…", "ko": "Person 자리에 我, 酒店, 医院, 朋友….", "es": "Persona = 我, 酒店, 医院, 朋友…", "ja": "Personには我・酒店・医院・朋友…。" },
      "nuance": { "en": "给…打电话 = call someone. 我一会儿给你打电话 = I'll call you in a bit.", "ko": "给…打电话 = ‘…에게 전화하다’. 我一会儿给你打电话 = 이따가 전화할게요.", "es": "给…打电话 = llamar a alguien. 我一会儿给你打电话 = te llamo en un rato.", "ja": "给…打电话で「…に電話する」。我一会儿给你打电话＝後で電話します。" },
      "ex": [
        { "h": "我一会儿给你打电话。", "p": "Wǒ yíhuìr gěi nǐ dǎ diànhuà.", "t": { "en": "I'll call you in a bit.", "ko": "이따가 전화할게요.", "es": "Te llamo en un rato.", "ja": "後で電話します。" } },
        { "h": "你给酒店打电话吧。", "p": "Nǐ gěi jiǔdiàn dǎ diànhuà ba.", "t": { "en": "Call the hotel.", "ko": "호텔에 전화해 보세요.", "es": "Llama al hotel.", "ja": "ホテルに電話してみて。" } }
      ], "tier": "pro" },
    { "id": "pt-d-34", "level": "daily", "formula": "对 + [Noun] + 感兴趣", "pinyin": "duì + [Noun] + gǎn xìngqù",
      "slot": { "en": "Noun = 中国历史, 美食, 音乐, 运动…", "ko": "Noun 자리에 中国历史, 美食, 音乐, 运动….", "es": "Sustantivo = 中国历史, 美食, 音乐, 运动…", "ja": "Nounには中国历史・美食・音乐・运动…。" },
      "nuance": { "en": "对…感兴趣 = be interested in…. 我对中国历史很感兴趣.", "ko": "对…感兴趣 = ‘…에 관심 있다’. 我对中国历史很感兴趣.", "es": "对…感兴趣 = interesarse por…. 我对中国历史很感兴趣.", "ja": "对…感兴趣で「…に興味がある」。我对中国历史很感兴趣。" },
      "ex": [
        { "h": "我对中国历史很感兴趣。", "p": "Wǒ duì Zhōngguó lìshǐ hěn gǎn xìngqù.", "t": { "en": "I'm very interested in Chinese history.", "ko": "중국 역사에 관심이 많아요.", "es": "Me interesa mucho la historia de China.", "ja": "中国の歴史にとても興味があります。" } },
        { "h": "你对什么感兴趣？", "p": "Nǐ duì shénme gǎn xìngqù?", "t": { "en": "What are you interested in?", "ko": "무엇에 관심 있어요?", "es": "¿Qué te interesa?", "ja": "何に興味がありますか？" } }
      ], "tier": "pro" },
    { "id": "pt-d-35", "level": "daily", "formula": "觉得 + [Opinion]", "pinyin": "juéde + [Opinion]",
      "slot": { "en": "Opinion = 有点贵, 不错, 很好吃, 怎么样…", "ko": "Opinion 자리에 有点贵, 不错, 很好吃, 怎么样….", "es": "Opinión = 有点贵, 不错, 很好吃, 怎么样…", "ja": "Opinionには有点贵・不错・很好吃・怎么样…。" },
      "nuance": { "en": "觉得 = think / feel: 我觉得有点贵 = I think it's a bit expensive — softer than stating a fact.", "ko": "觉得는 ‘~라고 생각하다’: 我觉得有点贵 = 좀 비싼 것 같아요 — 단정보다 부드러워요.", "es": "觉得 = pensar / parecer: 我觉得有点贵 = creo que es un poco caro, más suave que afirmar.", "ja": "觉得は「…と思う」：我觉得有点贵＝少し高いと思う。断定よりやわらかい。" },
      "ex": [
        { "h": "我觉得有点贵。", "p": "Wǒ juéde yǒudiǎn guì.", "t": { "en": "I think it's a bit expensive.", "ko": "좀 비싼 것 같아요.", "es": "Creo que es un poco caro.", "ja": "少し高いと思います。" } },
        { "h": "你觉得怎么样？", "p": "Nǐ juéde zěnmeyàng?", "t": { "en": "What do you think?", "ko": "어떻게 생각해요?", "es": "¿Qué opinas?", "ja": "どう思いますか？" } }
      ], "tier": "pro" },
    { "id": "pt-d-36", "level": "daily", "formula": "是不是 + [Statement]？", "pinyin": "shì bu shì + [Statement]?",
      "slot": { "en": "Add a statement: 你是不是累了？ 这个是不是很贵？", "ko": "문장을 붙여요: 你是不是累了? 这个是不是很贵?", "es": "Añade una afirmación: 你是不是累了？ 这个是不是很贵？", "ja": "文を続けます：你是不是累了？ 这个是不是很贵？" },
      "nuance": { "en": "是不是…？ seeks confirmation: 你是不是累了？ = are you tired (or not)?", "ko": "是不是…?는 확인을 구해요: 你是不是累了? = 피곤한 거 아니에요?", "es": "是不是…？ busca confirmación: 你是不是累了？ = ¿estás cansado/a?", "ja": "是不是…？は確認を求めます：你是不是累了？＝疲れてるんじゃない？" },
      "ex": [
        { "h": "你是不是累了？", "p": "Nǐ shì bu shì lèi le?", "t": { "en": "Are you tired?", "ko": "피곤한 거 아니에요?", "es": "¿Estás cansado/a?", "ja": "疲れているんじゃない？" } },
        { "h": "这个是不是很贵？", "p": "Zhège shì bu shì hěn guì?", "t": { "en": "Isn't this very expensive?", "ko": "이거 꽤 비싸죠?", "es": "¿Esto no es muy caro?", "ja": "これ、すごく高いんじゃない？" } }
      ], "tier": "pro" },
    { "id": "pt-d-37", "level": "daily", "formula": "要不要 + [Verb/Noun]？", "pinyin": "yào bu yào + [Verb/Noun]?",
      "slot": { "en": "要不要 + 喝点什么 / 一起去 / 这个？", "ko": "要不要 뒤에 喝点什么 / 一起去 / 这个?", "es": "要不要 + 喝点什么 / 一起去 / 这个？", "ja": "要不要の後に喝点什么・一起去・这个？" },
      "nuance": { "en": "要不要…？ offers something or invites: 要不要一起去？ = want to come along?", "ko": "要不要…?는 권유·초대: 要不要一起去? = 같이 갈래요?", "es": "要不要…？ ofrece o invita: 要不要一起去？ = ¿quieres venir?", "ja": "要不要…？は誘いや提案：要不要一起去？＝一緒に行く？" },
      "ex": [
        { "h": "要不要喝点什么？", "p": "Yào bu yào hē diǎn shénme?", "t": { "en": "Would you like something to drink?", "ko": "뭐 좀 마실래요?", "es": "¿Quieres tomar algo?", "ja": "何か飲みますか？" } },
        { "h": "要不要一起去？", "p": "Yào bu yào yìqǐ qù?", "t": { "en": "Want to come along?", "ko": "같이 갈래요?", "es": "¿Quieres venir?", "ja": "一緒に行く？" } }
      ], "tier": "pro" },
    { "id": "pt-d-38", "level": "daily", "formula": "有没有 + [Verb] + 过？", "pinyin": "yǒu méi yǒu + [Verb] + guo?",
      "slot": { "en": "Verb = 去, 吃, 看, 见, 试…", "ko": "Verb 자리에 去, 吃, 看, 见, 试….", "es": "Verbo = 去, 吃, 看, 见, 试…", "ja": "動詞には去・吃・看・见・试…。" },
      "nuance": { "en": "Have you ever…? 有没有去过…？ is the spoken twin of 去过…吗？", "ko": "‘…해 본 적 있어요?’ 有没有去过…?는 去过…吗?의 입말 버전.", "es": "¿Alguna vez has…? 有没有去过…？ es la versión hablada de 去过…吗？", "ja": "「…したことある？」有没有去过…？は去过…吗？の話し言葉版。" },
      "ex": [
        { "h": "你有没有去过成都？", "p": "Nǐ yǒu méi yǒu qùguo Chéngdū?", "t": { "en": "Have you ever been to Chengdu?", "ko": "청두 가본 적 있어요?", "es": "¿Has estado alguna vez en Chengdu?", "ja": "成都に行ったことありますか？" } },
        { "h": "有没有吃过这个菜？", "p": "Yǒu méi yǒu chīguo zhège cài?", "t": { "en": "Have you tried this dish?", "ko": "이 요리 먹어 본 적 있어요?", "es": "¿Has probado este plato?", "ja": "この料理食べたことありますか？" } }
      ], "tier": "pro" },
    { "id": "pt-d-39", "level": "daily", "formula": "要是 + [Condition]，就 + [Result]", "pinyin": "yàoshi + [Condition], jiù + [Result]",
      "slot": { "en": "要是 + condition, 就 + result — a more spoken 如果…就….", "ko": "要是+조건, 就+결과 — 더 구어적인 如果…就….", "es": "要是 + condición, 就 + resultado: un 如果…就… más coloquial.", "ja": "要是＋条件、就＋結果 — 如果…就…のより話し言葉的な形。" },
      "nuance": { "en": "要是…就… = if… then…, very colloquial. 要是不行，就算了 = if it doesn't work, forget it.", "ko": "要是…就…는 ‘만약 …하면 …’의 구어체. 要是不行，就算了.", "es": "要是…就… = si…, entonces…, muy coloquial. 要是不行，就算了.", "ja": "要是…就…は「もし…なら…」のくだけた形。要是不行，就算了。" },
      "ex": [
        { "h": "要是不行，就算了。", "p": "Yàoshi bù xíng, jiù suàn le.", "t": { "en": "If it doesn't work, forget it.", "ko": "안 되면 그냥 포기해요.", "es": "Si no funciona, déjalo.", "ja": "だめなら諦めましょう。" } },
        { "h": "要是你有空，就来我家吧。", "p": "Yàoshi nǐ yǒu kòng, jiù lái wǒ jiā ba.", "t": { "en": "If you have time, come to my place.", "ko": "시간 있으면 우리 집에 와요.", "es": "Si tienes tiempo, ven a mi casa.", "ja": "時間があったら家に来てね。" } }
      ], "tier": "pro" },
    { "id": "pt-d-40", "level": "daily", "formula": "都 + [Verb/Adj] + 了", "pinyin": "dōu + [Verb/Adj] + le",
      "slot": { "en": "都 + 这么晚了 / 吃完了 / 十二点了: “already this much”.", "ko": "都 뒤에 这么晚了 / 吃完了 / 十二点了: ‘벌써 이렇게 …’.", "es": "都 + 这么晚了 / 吃完了 / 十二点了: “ya es tan…”.", "ja": "都の後に这么晚了・吃完了・十二点了：「もうこんなに…」。" },
      "nuance": { "en": "都…了 expresses “already this much”: 都这么晚了 = it's already so late; 饭都吃完了 = all eaten.", "ko": "都…了는 ‘벌써 이렇게 …됐다’: 都这么晚了 = 이렇게나 늦었네; 饭都吃完了 = 다 먹었어요.", "es": "都…了 expresa “ya es tan…”: 都这么晚了 = ya es tardísimo; 饭都吃完了 = todo comido.", "ja": "都…了は「もうこんなに…」：都这么晚了＝もうこんなに遅い。" },
      "ex": [
        { "h": "都这么晚了。", "p": "Dōu zhème wǎn le.", "t": { "en": "It's already so late.", "ko": "이렇게나 늦었네.", "es": "Ya es tardísimo.", "ja": "もうこんなに遅い。" } },
        { "h": "饭都吃完了。", "p": "Fàn dōu chī wán le.", "t": { "en": "All the food is eaten.", "ko": "밥 다 먹었어요.", "es": "Se acabó toda la comida.", "ja": "ご飯は全部食べ終わりました。" } }
      ], "tier": "pro" }
  ]
};
window.MALPOP_ZH_PATTERNS_PACKS = window.MALPOP_ZH_PATTERNS_PACKS || [];
