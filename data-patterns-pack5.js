/* MalPop Chinese — Core Patterns Pack 5 (+400 formulas · beginner +140 / travel +130 / daily +130 → 1,000 total).
   Modular: window.MALPOP_ZH_PATTERNS_PACKS is an array — append more packs with the same item shape.
   Item fields: id, level(beginner|travel|daily), formula (Hanzi + [Slots]), pinyin (tone-marked),
   slot{en,ko,es,ja}, nuance{en,ko,es,ja}, ex[2]{h,p,t{en,ko,es,ja}}, tier(sample|pro).
   100% original; no textbook text. */
window.MALPOP_ZH_PATTERNS_PACKS = window.MALPOP_ZH_PATTERNS_PACKS || [];
window.MALPOP_ZH_PATTERNS_PACKS.push({
 "packId": "pack5-400",
 "version": 1,
 "counts": {
  "added": 400,
  "sample": 42,
  "pro": 358
 },
 "items": [
  {
   "id": "pt-b-201",
   "level": "beginner",
   "formula": "[Name] + 叫什么名字？",
   "pinyin": "[Name] + jiào shénme míngzi?",
   "slot": {
    "en": "Ask anyone's name: 你叫什么名字？",
    "ko": "이름을 묻기: 你叫什么名字？",
    "es": "Preguntar el nombre: 你叫什么名字？",
    "ja": "名前を聞く：你叫什么名字？"
   },
   "nuance": {
    "en": "The softest way to ask a name. Add 请问 for strangers.",
    "ko": "낯선 사람에게는 请问를 붙이면 공손해요.",
    "es": "Con 请问 suena más cortés con desconocidos.",
    "ja": "知らない人には请问を付けると丁寧。"
   },
   "ex": [
    {
     "h": "你叫什么名字？",
     "p": "Nǐ jiào shénme míngzi?",
     "t": {
      "en": "What's your name?",
      "ko": "이름이 뭐예요?",
      "es": "¿Cómo te llamas?",
      "ja": "お名前は何ですか。"
     }
    },
    {
     "h": "这只小猫叫什么名字？",
     "p": "Zhè zhī xiǎo māo jiào shénme míngzi?",
     "t": {
      "en": "What's this little cat called?",
      "ko": "이 새끼 고양이 이름이 뭐예요?",
      "es": "¿Cómo se llama este gatito?",
      "ja": "この子猫の名前は何ですか。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-202",
   "level": "beginner",
   "formula": "我叫 + [Name]，很高兴认识你",
   "pinyin": "Wǒ jiào + [Name], hěn gāoxìng rènshi nǐ",
   "slot": {
    "en": "Fill the slot with your own words: Name",
    "ko": "빈칸에 알맞은 말을 넣으세요: Name",
    "es": "Rellena el hueco con tus palabras: Name",
    "ja": "空欄に自分の言葉を入れる：Name"
   },
   "nuance": {
    "en": "Give your name, then add 很高兴认识你.",
    "ko": "이름을 말한 뒤 很高兴认识你를 붙여요.",
    "es": "Di tu nombre y añade 很高兴认识你.",
    "ja": "名前を言って 很高兴认识你 を添える。"
   },
   "ex": [
    {
     "h": "我叫小林，很高兴认识你。",
     "p": "Wǒ jiào Xiǎolín, hěn gāoxìng rènshi nǐ.",
     "t": {
      "en": "I'm Xiaolin, nice to meet you.",
      "ko": "저는 샤오린이라고 해요, 만나서 반가워요.",
      "es": "Soy Xiaolin, encantado de conocerte.",
      "ja": "私は小林です、お会いできてうれしいです。"
     }
    },
    {
     "h": "我叫安娜，很高兴认识你。",
     "p": "Wǒ jiào Ānnà, hěn gāoxìng rènshi nǐ.",
     "t": {
      "en": "I'm Anna, nice to meet you.",
      "ko": "저는 안나예요, 만나서 반가워요.",
      "es": "Soy Anna, encantada de conocerte.",
      "ja": "私はアンナです、お会いできてうれしいです。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-203",
   "level": "beginner",
   "formula": "我家有 + [Number] + 口人",
   "pinyin": "Wǒ jiā yǒu + [Number] + kǒu rén",
   "slot": {
    "en": "Fill the slot with your own words: Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: Number",
    "es": "Rellena el hueco con tus palabras: Number",
    "ja": "空欄に自分の言葉を入れる：Number"
   },
   "nuance": {
    "en": "Number of family members; 口 is the measure word here.",
    "ko": "식구 수를 말할 때 口를 써요.",
    "es": "Número de familiares; 口 es el clasificador.",
    "ja": "家族の人数。口は人数の助数詞。"
   },
   "ex": [
    {
     "h": "我家有六口人。",
     "p": "Wǒ jiā yǒu liù kǒu rén.",
     "t": {
      "en": "There are six people in my family.",
      "ko": "우리 집은 식구가 여섯 명이에요.",
      "es": "En mi familia somos seis personas.",
      "ja": "私の家は六人家族です。"
     }
    },
    {
     "h": "他家有五口人。",
     "p": "Tā jiā yǒu wǔ kǒu rén.",
     "t": {
      "en": "There are five people in his family.",
      "ko": "그의 집은 식구가 다섯 명이에요.",
      "es": "En su familia son cinco.",
      "ja": "彼の家は五人家族です。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-204",
   "level": "beginner",
   "formula": "[Person] + 是 + [Place] + 人",
   "pinyin": "[Person] + shì + [Place] + rén",
   "slot": {
    "en": "Fill the slot with your own words: Person、Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Place",
    "es": "Rellena el hueco con tus palabras: Person、Place",
    "ja": "空欄に自分の言葉を入れる：Person、Place"
   },
   "nuance": {
    "en": "Say where someone comes from: 我是山东人。",
    "ko": "출신지를 말해요: 我是山东人。",
    "es": "De dónde es alguien: 我是山东人。",
    "ja": "出身を言う：我是山东人。"
   },
   "ex": [
    {
     "h": "他是四川人。",
     "p": "Tā shì Sìchuān rén.",
     "t": {
      "en": "He is from Sichuan.",
      "ko": "그는 쓰촨 사람이에요.",
      "es": "Él es de Sichuan.",
      "ja": "彼は四川出身です。"
     }
    },
    {
     "h": "我妈妈是杭州人。",
     "p": "Wǒ māma shì Hángzhōu rén.",
     "t": {
      "en": "My mom is from Hangzhou.",
      "ko": "우리 엄마는 항저우 사람이에요.",
      "es": "Mi madre es de Hangzhou.",
      "ja": "母は杭州出身です。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-205",
   "level": "beginner",
   "formula": "[Person] + 的 + [Family] + 是 + [Job]",
   "pinyin": "[Person] + de + [Family] + shì + [Job]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Family、Job",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Family、Job",
    "es": "Rellena el hueco con tus palabras: Person、Family、Job",
    "ja": "空欄に自分の言葉を入れる：Person、Family、Job"
   },
   "nuance": {
    "en": "Link a person's relative to their job.",
    "ko": "누구의 가족 직업을 말해요.",
    "es": "Relaciona a un familiar con su trabajo.",
    "ja": "ある人の家族の職業を言う。"
   },
   "ex": [
    {
     "h": "他爸爸是医生。",
     "p": "Tā bàba shì yīshēng.",
     "t": {
      "en": "His father is a doctor.",
      "ko": "그의 아빠는 의사예요.",
      "es": "Su padre es médico.",
      "ja": "彼のお父さんは医者です。"
     }
    },
    {
     "h": "我姐姐是老师。",
     "p": "Wǒ jiějie shì lǎoshī.",
     "t": {
      "en": "My older sister is a teacher.",
      "ko": "우리 언니는 선생님이에요.",
      "es": "Mi hermana es profesora.",
      "ja": "私の姉は先生です。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-206",
   "level": "beginner",
   "formula": "[Person] + 在 + [Place] + 上班",
   "pinyin": "[Person] + zài + [Place] + shàngbān",
   "slot": {
    "en": "Fill the slot with your own words: Person、Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Place",
    "es": "Rellena el hueco con tus palabras: Person、Place",
    "ja": "空欄に自分の言葉を入れる：Person、Place"
   },
   "nuance": {
    "en": "Where someone works: 在银行上班。",
    "ko": "어디에서 일하는지: 在银行上班。",
    "es": "Dónde trabaja: 在银行上班。",
    "ja": "どこで働くか：在银行上班。"
   },
   "ex": [
    {
     "h": "她在医院上班。",
     "p": "Tā zài yīyuàn shàngbān.",
     "t": {
      "en": "She works at a hospital.",
      "ko": "그녀는 병원에 다녀요.",
      "es": "Ella trabaja en un hospital.",
      "ja": "彼女は病院に勤めています。"
     }
    },
    {
     "h": "我叔叔在一家公司上班。",
     "p": "Wǒ shūshu zài yì jiā gōngsī shàngbān.",
     "t": {
      "en": "My uncle works at a company.",
      "ko": "삼촌은 한 회사에 다니세요.",
      "es": "Mi tío trabaja en una empresa.",
      "ja": "おじは会社に勤めています。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-207",
   "level": "beginner",
   "formula": "[Person] + 教 + [Subject]",
   "pinyin": "[Person] + jiāo + [Subject]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Subject",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Subject",
    "es": "Rellena el hueco con tus palabras: Person、Subject",
    "ja": "空欄に自分の言葉を入れる：Person、Subject"
   },
   "nuance": {
    "en": "Say what someone teaches.",
    "ko": "무엇을 가르치는지 말해요.",
    "es": "Qué enseña alguien.",
    "ja": "何を教えているか。"
   },
   "ex": [
    {
     "h": "王老师教中文。",
     "p": "Wáng lǎoshī jiāo Zhōngwén.",
     "t": {
      "en": "Teacher Wang teaches Chinese.",
      "ko": "왕 선생님은 중국어를 가르쳐요.",
      "es": "La profesora Wang enseña chino.",
      "ja": "王先生は中国語を教えています。"
     }
    },
    {
     "h": "他教我们数学。",
     "p": "Tā jiāo wǒmen shùxué.",
     "t": {
      "en": "He teaches us math.",
      "ko": "그는 우리에게 수학을 가르쳐요.",
      "es": "Nos enseña matemáticas.",
      "ja": "彼は私たちに数学を教えます。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-208",
   "level": "beginner",
   "formula": "[Person] + 学 + [Subject]",
   "pinyin": "[Person] + xué + [Subject]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Subject",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Subject",
    "es": "Rellena el hueco con tus palabras: Person、Subject",
    "ja": "空欄に自分の言葉を入れる：Person、Subject"
   },
   "nuance": {
    "en": "Say what someone studies.",
    "ko": "무엇을 배우는지 말해요.",
    "es": "Qué estudia alguien.",
    "ja": "何を学んでいるか。"
   },
   "ex": [
    {
     "h": "妹妹学钢琴。",
     "p": "Mèimei xué gāngqín.",
     "t": {
      "en": "My little sister learns piano.",
      "ko": "여동생은 피아노를 배워요.",
      "es": "Mi hermana pequeña aprende piano.",
      "ja": "妹はピアノを習っています。"
     }
    },
    {
     "h": "我在学汉语。",
     "p": "Wǒ zài xué Hànyǔ.",
     "t": {
      "en": "I'm learning Chinese.",
      "ko": "저는 중국어를 배우고 있어요.",
      "es": "Estoy aprendiendo chino.",
      "ja": "私は中国語を学んでいます。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-209",
   "level": "beginner",
   "formula": "[Subject] + 很有意思",
   "pinyin": "[Subject] + hěn yǒu yìsi",
   "slot": {
    "en": "Fill the slot with your own words: Subject",
    "ko": "빈칸에 알맞은 말을 넣으세요: Subject",
    "es": "Rellena el hueco con tus palabras: Subject",
    "ja": "空欄に自分の言葉を入れる：Subject"
   },
   "nuance": {
    "en": "Something is interesting/fun.",
    "ko": "흥미롭다는 뜻.",
    "es": "Algo es interesante.",
    "ja": "面白いという意味。"
   },
   "ex": [
    {
     "h": "这个游戏很有意思。",
     "p": "Zhège yóuxì hěn yǒu yìsi.",
     "t": {
      "en": "This game is a lot of fun.",
      "ko": "이 게임은 아주 재미있어요.",
      "es": "Este juego es muy interesante.",
      "ja": "このゲームはとても面白い。"
     }
    },
    {
     "h": "学中文很有意思。",
     "p": "Xué Zhōngwén hěn yǒu yìsi.",
     "t": {
      "en": "Learning Chinese is interesting.",
      "ko": "중국어 배우는 건 아주 재미있어요.",
      "es": "Aprender chino es interesante.",
      "ja": "中国語を学ぶのは面白い。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-210",
   "level": "beginner",
   "formula": "[Subject] + 很难，可是很有趣",
   "pinyin": "[Subject] + hěn nán, kěshì hěn yǒuqù",
   "slot": {
    "en": "Fill the slot with your own words: Subject",
    "ko": "빈칸에 알맞은 말을 넣으세요: Subject",
    "es": "Rellena el hueco con tus palabras: Subject",
    "ja": "空欄に自分の言葉を入れる：Subject"
   },
   "nuance": {
    "en": "Contrast difficulty with fun; 可是 = but (spoken).",
    "ko": "어렵지만 재미있다는 대조. 可是는 구어의 '하지만'.",
    "es": "Contrasta dificultad y diversión; 可是 = pero.",
    "ja": "難しいけれど面白い。可是は話し言葉の「でも」。"
   },
   "ex": [
    {
     "h": "汉字很难，可是很有趣。",
     "p": "Hànzì hěn nán, kěshì hěn yǒuqù.",
     "t": {
      "en": "Chinese characters are hard but interesting.",
      "ko": "한자는 어렵지만 아주 재미있어요.",
      "es": "Los caracteres son difíciles pero interesantes.",
      "ja": "漢字は難しいけれど面白い。"
     }
    },
    {
     "h": "这家菜很辣，可是很好吃。",
     "p": "Zhè jiā cài hěn là, kěshì hěn hǎochī.",
     "t": {
      "en": "This restaurant's food is spicy but delicious.",
      "ko": "이 집 음식은 맵지만 아주 맛있어요.",
      "es": "La comida de este sitio es picante pero deliciosa.",
      "ja": "この店の料理は辛いけれどとてもおいしい。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-211",
   "level": "beginner",
   "formula": "[Noun] + 用 + [Language] + 怎么写？",
   "pinyin": "[Noun] + yòng + [Language] + zěnme xiě?",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Language",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Language",
    "es": "Rellena el hueco con tus palabras: Noun、Language",
    "ja": "空欄に自分の言葉を入れる：Noun、Language"
   },
   "nuance": {
    "en": "Ask how a word is written in a language.",
    "ko": "어떻게 쓰는지 물어요.",
    "es": "Preguntar cómo se escribe algo.",
    "ja": "どう書くか尋ねる。"
   },
   "ex": [
    {
     "h": "你的名字用汉字怎么写？",
     "p": "Nǐ de míngzi yòng Hànzì zěnme xiě?",
     "t": {
      "en": "How do you write your name in Chinese characters?",
      "ko": "당신 이름을 한자로 어떻게 써요?",
      "es": "¿Cómo se escribe tu nombre en caracteres chinos?",
      "ja": "あなたの名前は漢字でどう書きますか。"
     }
    },
    {
     "h": "这个词用英文怎么写？",
     "p": "Zhège cí yòng Yīngwén zěnme xiě?",
     "t": {
      "en": "How do you write this word in English?",
      "ko": "이 단어를 영어로 어떻게 써요?",
      "es": "¿Cómo se escribe esta palabra en inglés?",
      "ja": "この単語は英語でどう書きますか。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-212",
   "level": "beginner",
   "formula": "请再说一遍",
   "pinyin": "Qǐng zài shuō yí biàn",
   "slot": {
    "en": "Fill the slot with your own words: 请再说一遍",
    "ko": "빈칸에 알맞은 말을 넣으세요: 请再说一遍",
    "es": "Rellena el hueco con tus palabras: 请再说一遍",
    "ja": "空欄に自分の言葉を入れる：请再说一遍"
   },
   "nuance": {
    "en": "Ask politely to repeat.",
    "ko": "다시 말해 달라고 공손히 부탁.",
    "es": "Pide que repita con cortesía.",
    "ja": "もう一度言うよう丁寧に頼む。"
   },
   "ex": [
    {
     "h": "不好意思，请再说一遍。",
     "p": "Bù hǎoyìsi, qǐng zài shuō yí biàn.",
     "t": {
      "en": "Sorry, could you say that again?",
      "ko": "죄송하지만 다시 한 번 말해 주세요.",
      "es": "Perdón, ¿puede repetirlo?",
      "ja": "すみません、もう一度お願いします。"
     }
    },
    {
     "h": "请再说一遍，我没听清。",
     "p": "Qǐng zài shuō yí biàn, wǒ méi tīngqīng.",
     "t": {
      "en": "Please say it again, I didn't hear clearly.",
      "ko": "다시 한 번 말해 주세요, 잘 못 들었어요.",
      "es": "Repítalo, por favor, no lo oí bien.",
      "ja": "もう一度言ってください、よく聞こえませんでした。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-213",
   "level": "beginner",
   "formula": "我听不懂，请说慢一点",
   "pinyin": "Wǒ tīng bù dǒng, qǐng shuō màn yìdiǎn",
   "slot": {
    "en": "Fill the slot with your own words: 我听不懂，请说慢一点",
    "ko": "빈칸에 알맞은 말을 넣으세요: 我听不懂，请说慢一点",
    "es": "Rellena el hueco con tus palabras: 我听不懂，请说慢一点",
    "ja": "空欄に自分の言葉を入れる：我听不懂，请说慢一点"
   },
   "nuance": {
    "en": "Say you don't understand and ask for slower speech.",
    "ko": "못 알아듣겠다고 하고 천천히 말해 달라고 해요.",
    "es": "No entiendo, habla más despacio.",
    "ja": "聞き取れないと伝え、ゆっくり話してもらう。"
   },
   "ex": [
    {
     "h": "我听不懂，请说慢一点。",
     "p": "Wǒ tīng bù dǒng, qǐng shuō màn yìdiǎn.",
     "t": {
      "en": "I don't understand — please speak a bit slower.",
      "ko": "못 알아듣겠어요, 조금 천천히 말해 주세요.",
      "es": "No lo entiendo, hable un poco más despacio.",
      "ja": "聞き取れません、もう少しゆっくり言ってください。"
     }
    },
    {
     "h": "中文我听不懂，请说慢一点。",
     "p": "Zhōngwén wǒ tīng bù dǒng, qǐng shuō màn yìdiǎn.",
     "t": {
      "en": "I don't understand Chinese, please speak slower.",
      "ko": "중국어는 못 알아듣겠으니 천천히 말해 주세요.",
      "es": "No entiendo el chino, hable más despacio.",
      "ja": "中国語は分かりません、もう少しゆっくり言ってください。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-214",
   "level": "beginner",
   "formula": "[Noun] + 怎么读？",
   "pinyin": "[Noun] + zěnme dú?",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Ask how to pronounce a word.",
    "ko": "어떻게 읽는지 물어요.",
    "es": "Preguntar cómo se pronuncia.",
    "ja": "どう読むか尋ねる。"
   },
   "ex": [
    {
     "h": "这个字怎么读？",
     "p": "Zhège zì zěnme dú?",
     "t": {
      "en": "How do you pronounce this character?",
      "ko": "이 글자는 어떻게 읽어요?",
      "es": "¿Cómo se pronuncia este carácter?",
      "ja": "この字はどう読みますか。"
     }
    },
    {
     "h": "你的名字怎么读？",
     "p": "Nǐ de míngzi zěnme dú?",
     "t": {
      "en": "How do you pronounce your name?",
      "ko": "당신 이름은 어떻게 읽어요?",
      "es": "¿Cómo se pronuncia tu nombre?",
      "ja": "あなたの名前はどう読みますか。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-b-215",
   "level": "beginner",
   "formula": "[A] + 和 + [B] + 都 + [Verb]",
   "pinyin": "[A] + hé + [B] + dōu + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: A、B、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: A、B、Verb",
    "es": "Rellena el hueco con tus palabras: A、B、Verb",
    "ja": "空欄に自分の言葉を入れる：A、B、Verb"
   },
   "nuance": {
    "en": "Both A and B do something.",
    "ko": "A와 B 둘 다 ~해요.",
    "es": "Tanto A como B hacen algo.",
    "ja": "AもBも両方〜する。"
   },
   "ex": [
    {
     "h": "我和朋友都喜欢吃辣。",
     "p": "Wǒ hé péngyou dōu xǐhuan chī là.",
     "t": {
      "en": "My friend and I both like spicy food.",
      "ko": "저와 친구는 둘 다 매운 걸 좋아해요.",
      "es": "Mi amigo y yo, ambos comemos picante.",
      "ja": "私と友達は二人とも辛いものが好きです。"
     }
    },
    {
     "h": "哥哥和弟弟都上学了。",
     "p": "Gēge hé dìdi dōu shàngxué le.",
     "t": {
      "en": "Both my older and younger brothers go to school.",
      "ko": "형과 남동생 둘 다 학교에 다녀요.",
      "es": "Tanto mi hermano mayor como el menor van a la escuela.",
      "ja": "兄も弟も学校に通っています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-216",
   "level": "beginner",
   "formula": "我最喜欢 + [Noun]",
   "pinyin": "[A] zuì xǐhuan + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Say your top favorite.",
    "ko": "가장 좋아하는 것을 말해요.",
    "es": "Di lo que más te gusta.",
    "ja": "一番好きなものを言う。"
   },
   "ex": [
    {
     "h": "我最喜欢春天。",
     "p": "Wǒ zuì xǐhuan chūntiān.",
     "t": {
      "en": "Spring is my favorite season.",
      "ko": "저는 봄을 제일 좋아해요.",
      "es": "La primavera es lo que más me gusta.",
      "ja": "私は春が一番好きです。"
     }
    },
    {
     "h": "孩子最喜欢巧克力。",
     "p": "Háizi zuì xǐhuan qiǎokèlì.",
     "t": {
      "en": "Kids love chocolate the most.",
      "ko": "아이들은 초콜릿을 제일 좋아해요.",
      "es": "A los niños les encanta el chocolate.",
      "ja": "子どもはチョコレートが一番好きです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-217",
   "level": "beginner",
   "formula": "[Noun] + 是我的最爱",
   "pinyin": "[Noun] + shì wǒ de zuì'ài",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Say something is your absolute favorite.",
    "ko": "내 최애라고 말해요.",
    "es": "Di que es tu favorito absoluto.",
    "ja": "一番のお気に入りだと言う。"
   },
   "ex": [
    {
     "h": "火锅是我的最爱。",
     "p": "Huǒguō shì wǒ de zuì'ài.",
     "t": {
      "en": "Hot pot is my absolute favorite.",
      "ko": "훠궈는 제 최애예요.",
      "es": "La olla caliente es mi favorito absoluto.",
      "ja": "火鍋が私の一番のお気に入りです。"
     }
    },
    {
     "h": "这首歌是我的最爱。",
     "p": "Zhè shǒu gē shì wǒ de zuì'ài.",
     "t": {
      "en": "This song is my absolute favorite.",
      "ko": "이 노래는 제 최애예요.",
      "es": "Esta canción es mi favorita absoluta.",
      "ja": "この歌が私の一番のお気に入りです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-218",
   "level": "beginner",
   "formula": "对 + [Noun] + 有兴趣",
   "pinyin": "duì + [Noun] + yǒu xìngqù",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Show interest in something (milder than 感兴趣).",
    "ko": "무언가에 관심이 있다고 말해요.",
    "es": "Mostrar interés por algo.",
    "ja": "何かに興味があると示す。"
   },
   "ex": [
    {
     "h": "孩子们对恐龙有兴趣。",
     "p": "Háizimen duì kǒnglóng yǒu xìngqù.",
     "t": {
      "en": "Kids are interested in dinosaurs.",
      "ko": "아이들은 공룡에 관심이 있어요.",
      "es": "A los niños les interesan los dinosaurios.",
      "ja": "子どもたちは恐竜に興味があります。"
     }
    },
    {
     "h": "他对历史很有兴趣。",
     "p": "Tā duì lìshǐ hěn yǒu xìngqù.",
     "t": {
      "en": "He's very interested in history.",
      "ko": "그는 역사에 관심이 많아요.",
      "es": "Le interesa mucho la historia.",
      "ja": "彼は歴史にとても興味があります。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-219",
   "level": "beginner",
   "formula": "[Person] + 很会 + [Verb]",
   "pinyin": "[Person] + hěn huì + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Verb",
    "es": "Rellena el hueco con tus palabras: Person、Verb",
    "ja": "空欄に自分の言葉を入れる：Person、Verb"
   },
   "nuance": {
    "en": "Someone is good at doing something.",
    "ko": "~을 잘한다고 말해요.",
    "es": "Alguien es bueno haciendo algo.",
    "ja": "〜が上手だとほめる。"
   },
   "ex": [
    {
     "h": "她很会做饭。",
     "p": "Tā hěn huì zuòfàn.",
     "t": {
      "en": "She's great at cooking.",
      "ko": "그녀는 요리를 아주 잘해요.",
      "es": "Se le da muy bien cocinar.",
      "ja": "彼女は料理がとても上手です。"
     }
    },
    {
     "h": "我弟弟很会画画。",
     "p": "Wǒ dìdi hěn huì huàhuà.",
     "t": {
      "en": "My little brother is very good at drawing.",
      "ko": "남동생은 그림을 아주 잘 그려요.",
      "es": "Mi hermano pequeño dibuja muy bien.",
      "ja": "弟は絵を描くのがとても得意です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-220",
   "level": "beginner",
   "formula": "[Person] + 不太会 + [Verb]",
   "pinyin": "[Person] + bú tài huì + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Verb",
    "es": "Rellena el hueco con tus palabras: Person、Verb",
    "ja": "空欄に自分の言葉を入れる：Person、Verb"
   },
   "nuance": {
    "en": "Someone isn't very good at something.",
    "ko": "~을 잘 못한다고 말해요.",
    "es": "Alguien no es muy bueno en algo.",
    "ja": "あまり得意ではないと言う。"
   },
   "ex": [
    {
     "h": "我不太会跳舞。",
     "p": "Wǒ bú tài huì tiàowǔ.",
     "t": {
      "en": "I'm not very good at dancing.",
      "ko": "저는 춤을 잘 못 춰요.",
      "es": "No se me da muy bien bailar.",
      "ja": "私はダンスがあまり得意ではありません。"
     }
    },
    {
     "h": "爷爷不太会用手机。",
     "p": "Yéye bú tài huì yòng shǒujī.",
     "t": {
      "en": "Grandpa isn't very good at using a phone.",
      "ko": "할아버지는 휴대폰을 잘 못 쓰세요.",
      "es": "El abuelo no maneja muy bien el móvil.",
      "ja": "おじいさんはスマホがあまり使えません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-221",
   "level": "beginner",
   "formula": "[Verb] + 得很好",
   "pinyin": "[Verb] + de hěn hǎo",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Praise how well something is done.",
    "ko": "아주 잘한다고 칭찬해요.",
    "es": "Elogiar lo bien que se hace algo.",
    "ja": "とても上手だとほめる。"
   },
   "ex": [
    {
     "h": "他中文说得很好。",
     "p": "Tā Zhōngwén shuō de hěn hǎo.",
     "t": {
      "en": "He speaks Chinese very well.",
      "ko": "그는 중국어를 아주 잘해요.",
      "es": "Habla chino muy bien.",
      "ja": "彼は中国語をとても上手に話します。"
     }
    },
    {
     "h": "这道菜做得很好。",
     "p": "Zhè dào cài zuò de hěn hǎo.",
     "t": {
      "en": "This dish is really well made.",
      "ko": "이 요리는 아주 잘 만들었어요.",
      "es": "Este plato está muy bien hecho.",
      "ja": "この料理はとても上手に作られています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-222",
   "level": "beginner",
   "formula": "从 + [Place] + 去 + [Place]",
   "pinyin": "cóng + [Place] + qù + [Place]",
   "slot": {
    "en": "Fill the slot with your own words: Place、Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place、Place",
    "es": "Rellena el hueco con tus palabras: Place、Place",
    "ja": "空欄に自分の言葉を入れる：Place、Place"
   },
   "nuance": {
    "en": "Describe a route between two places.",
    "ko": "두 장소 사이의 이동 경로.",
    "es": "Describe un trayecto entre dos lugares.",
    "ja": "二つの場所の移動経路。"
   },
   "ex": [
    {
     "h": "从学校去火车站要二十分钟。",
     "p": "Cóng xuéxiào qù huǒchēzhàn yào èrshí fēnzhōng.",
     "t": {
      "en": "It takes twenty minutes to get from school to the train station.",
      "ko": "학교에서 기차역까지 20분 걸려요.",
      "es": "De la escuela a la estación se tarda veinte minutos.",
      "ja": "学校から駅まで二十分かかります。"
     }
    },
    {
     "h": "从我家去机场很近。",
     "p": "Cóng wǒ jiā qù jīchǎng hěn jìn.",
     "t": {
      "en": "The airport is close to my home.",
      "ko": "우리 집에서 공항까지 아주 가까워요.",
      "es": "El aeropuerto está cerca de mi casa.",
      "ja": "私の家から空港はとても近いです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-223",
   "level": "beginner",
   "formula": "去 + [Place] + 买 + [Noun]",
   "pinyin": "qù + [Place] + mǎi + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Place、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place、Noun",
    "es": "Rellena el hueco con tus palabras: Place、Noun",
    "ja": "空欄に自分の言葉を入れる：Place、Noun"
   },
   "nuance": {
    "en": "Go somewhere to buy something.",
    "ko": "어디에 가서 무엇을 사는지.",
    "es": "Ir a un lugar a comprar algo.",
    "ja": "どこへ何を買いに行くか。"
   },
   "ex": [
    {
     "h": "我去超市买水果。",
     "p": "Wǒ qù chāoshì mǎi shuǐguǒ.",
     "t": {
      "en": "I'm going to the supermarket to buy fruit.",
      "ko": "저는 마트에 가서 과일을 사요.",
      "es": "Voy al supermercado a comprar fruta.",
      "ja": "私はスーパーへ果物を買いに行きます。"
     }
    },
    {
     "h": "周末去商场买衣服。",
     "p": "Zhōumò qù shāngchǎng mǎi yīfu.",
     "t": {
      "en": "On weekends we go to the mall to buy clothes.",
      "ko": "주말에 백화점에 가서 옷을 사요.",
      "es": "Los fines de semana vamos al centro a comprar ropa.",
      "ja": "週末はモールへ服を買いに行きます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-224",
   "level": "beginner",
   "formula": "在 + [Place] + 吃 + [Noun]",
   "pinyin": "zài + [Place] + chī + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Place、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place、Noun",
    "es": "Rellena el hueco con tus palabras: Place、Noun",
    "ja": "空欄に自分の言葉を入れる：Place、Noun"
   },
   "nuance": {
    "en": "Say where you eat something.",
    "ko": "어디에서 무엇을 먹는지.",
    "es": "Dónde comes algo.",
    "ja": "どこで何を食べるか。"
   },
   "ex": [
    {
     "h": "我们在食堂吃午饭。",
     "p": "Wǒmen zài shítáng chī wǔfàn.",
     "t": {
      "en": "We eat lunch in the cafeteria.",
      "ko": "우리는 구내식당에서 점심을 먹어요.",
      "es": "Comemos en el comedor.",
      "ja": "私たちは食堂で昼食を食べます。"
     }
    },
    {
     "h": "在路边吃烧烤很热闹。",
     "p": "Zài lùbiān chī shāokǎo hěn rènao.",
     "t": {
      "en": "Eating barbecue by the roadside is lively.",
      "ko": "길가에서 바비큐를 먹으면 아주 활기차요.",
      "es": "Comer barbacoa en la calle es muy animado.",
      "ja": "道端で焼き物を食べると賑やかです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-225",
   "level": "beginner",
   "formula": "跟 + [Person] + 学 + [Noun]",
   "pinyin": "gēn + [Person] + xué + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Noun",
    "es": "Rellena el hueco con tus palabras: Person、Noun",
    "ja": "空欄に自分の言葉を入れる：Person、Noun"
   },
   "nuance": {
    "en": "Learn something from someone.",
    "ko": "누구에게 무엇을 배우는지.",
    "es": "Aprender algo de alguien.",
    "ja": "誰から何を学ぶか。"
   },
   "ex": [
    {
     "h": "我跟朋友学做饺子。",
     "p": "Wǒ gēn péngyou xué zuò jiǎozi.",
     "t": {
      "en": "I'm learning to make dumplings from a friend.",
      "ko": "저는 친구에게 만두 만드는 걸 배워요.",
      "es": "Aprendo a hacer empanadillas con un amigo.",
      "ja": "友達から餃子の作り方を学んでいます。"
     }
    },
    {
     "h": "孩子跟爷爷学下棋。",
     "p": "Háizi gēn yéye xué xiàqí.",
     "t": {
      "en": "The child learns chess from grandpa.",
      "ko": "아이는 할아버지에게 장기 두는 걸 배워요.",
      "es": "El niño aprende ajedrez con el abuelo.",
      "ja": "子どもはおじいさんから将棋を習います。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-226",
   "level": "beginner",
   "formula": "[Num] + 月 + [Num] + 日",
   "pinyin": "[Num] + yuè + [Num] + rì",
   "slot": {
    "en": "Fill the slot with your own words: Num、Num",
    "ko": "빈칸에 알맞은 말을 넣으세요: Num、Num",
    "es": "Rellena el hueco con tus palabras: Num、Num",
    "ja": "空欄に自分の言葉を入れる：Num、Num"
   },
   "nuance": {
    "en": "Say a date formally (written style).",
    "ko": "날짜를 격식체로 말해요.",
    "es": "Decir una fecha en estilo formal.",
    "ja": "日付を改まった言い方で。"
   },
   "ex": [
    {
     "h": "十月一日是国庆节。",
     "p": "Shí yuè yī rì shì Guóqìngjié.",
     "t": {
      "en": "October 1st is National Day.",
      "ko": "10월 1일은 국경절이에요.",
      "es": "El 1 de octubre es el Día Nacional.",
      "ja": "10月1日は国慶節です。"
     }
    },
    {
     "h": "我的生日是五月十二日。",
     "p": "Wǒ de shēngrì shì wǔ yuè shí'èr rì.",
     "t": {
      "en": "My birthday is May 12th.",
      "ko": "제 생일은 5월 12일이에요.",
      "es": "Mi cumpleaños es el 12 de mayo.",
      "ja": "私の誕生日は5月12日です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-227",
   "level": "beginner",
   "formula": "属 + [Zodiac] + 的",
   "pinyin": "shǔ + [Zodiac] + de",
   "slot": {
    "en": "Fill the slot with your own words: Zodiac",
    "ko": "빈칸에 알맞은 말을 넣으세요: Zodiac",
    "es": "Rellena el hueco con tus palabras: Zodiac",
    "ja": "空欄に自分の言葉を入れる：Zodiac"
   },
   "nuance": {
    "en": "Say someone's Chinese zodiac sign.",
    "ko": "띠를 말해요.",
    "es": "Decir el signo del zodíaco chino.",
    "ja": "十二支の動物を言う。"
   },
   "ex": [
    {
     "h": "我属龙的。",
     "p": "Wǒ shǔ lóng de.",
     "t": {
      "en": "I was born in the Year of the Dragon.",
      "ko": "저는 용띠예요.",
      "es": "Nací en el año del Dragón.",
      "ja": "私は辰年生まれです。"
     }
    },
    {
     "h": "她属兔的。",
     "p": "Tā shǔ tù de.",
     "t": {
      "en": "She was born in the Year of the Rabbit.",
      "ko": "그녀는 토끼띠예요.",
      "es": "Ella nació en el año del Conejo.",
      "ja": "彼女は卯年生まれです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-228",
   "level": "beginner",
   "formula": "[Noun] + 里 / 外",
   "pinyin": "[Noun] + lǐ / wài",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Inside or outside something.",
    "ko": "안과 밖.",
    "es": "Dentro o fuera.",
    "ja": "中と外。"
   },
   "ex": [
    {
     "h": "屋里比外面暖和。",
     "p": "Wū lǐ bǐ wàimiàn nuǎnhuo.",
     "t": {
      "en": "It's warmer inside than outside.",
      "ko": "집 안이 밖보다 따뜻해요.",
      "es": "Dentro hace más calor que fuera.",
      "ja": "家の中は外より暖かいです。"
     }
    },
    {
     "h": "包里面有一本书。",
     "p": "Bāo lǐmiàn yǒu yì běn shū.",
     "t": {
      "en": "There is a book inside the bag.",
      "ko": "가방 안에 책 한 권이 있어요.",
      "es": "Hay un libro dentro del bolso.",
      "ja": "かばんの中に本が一冊あります。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-229",
   "level": "beginner",
   "formula": "[Verb] + 进去 / 出来",
   "pinyin": "[Verb] + jìnqù / chūlái",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Direction: going in or coming out.",
    "ko": "안으로/밖으로 나오는 방향.",
    "es": "Dirección: hacia dentro o hacia fuera.",
    "ja": "中へ・外へという方向。"
   },
   "ex": [
    {
     "h": "请走进来，别站在门口。",
     "p": "Qǐng zǒu jìnlái, bié zhàn zài ménkǒu.",
     "t": {
      "en": "Please come in, don't stand at the door.",
      "ko": "들어오세요, 문 앞에 서 있지 마세요.",
      "es": "Pase, no se quede en la puerta.",
      "ja": "どうぞ入ってください、ドアのところに立たないで。"
     }
    },
    {
     "h": "他从包里拿出一本书来。",
     "p": "Tā cóng bāo lǐ náchū yì běn shū lái.",
     "t": {
      "en": "He took a book out of the bag.",
      "ko": "그는 가방에서 책 한 권을 꺼냈어요.",
      "es": "Sacó un libro del bolso.",
      "ja": "彼はかばんから本を一冊取り出しました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-230",
   "level": "beginner",
   "formula": "上 + [Vehicle]",
   "pinyin": "shàng + [Vehicle]",
   "slot": {
    "en": "Fill the slot with your own words: Vehicle",
    "ko": "빈칸에 알맞은 말을 넣으세요: Vehicle",
    "es": "Rellena el hueco con tus palabras: Vehicle",
    "ja": "空欄に自分の言葉を入れる：Vehicle"
   },
   "nuance": {
    "en": "Get on a vehicle.",
    "ko": "교통수단에 올라타요.",
    "es": "Subirse a un vehículo.",
    "ja": "乗り物に乗る。"
   },
   "ex": [
    {
     "h": "快上车吧，要开了。",
     "p": "Kuài shàng chē ba, yào kāi le.",
     "t": {
      "en": "Get on the bus, it's about to leave.",
      "ko": "빨리 차에 타세요, 출발해요.",
      "es": "Sube al coche, va a salir.",
      "ja": "早く車に乗って、出発しますよ。"
     }
    },
    {
     "h": "我们上地铁吧。",
     "p": "Wǒmen shàng dìtiě ba.",
     "t": {
      "en": "Let's get on the metro.",
      "ko": "지하철에 탑시다.",
      "es": "Subámonos al metro.",
      "ja": "地下鉄に乗りましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-231",
   "level": "beginner",
   "formula": "下 + [Vehicle]",
   "pinyin": "xià + [Vehicle]",
   "slot": {
    "en": "Fill the slot with your own words: Vehicle",
    "ko": "빈칸에 알맞은 말을 넣으세요: Vehicle",
    "es": "Rellena el hueco con tus palabras: Vehicle",
    "ja": "空欄に自分の言葉を入れる：Vehicle"
   },
   "nuance": {
    "en": "Get off a vehicle.",
    "ko": "교통수단에서 내려요.",
    "es": "Bajarse de un vehículo.",
    "ja": "乗り物を降りる。"
   },
   "ex": [
    {
     "h": "下一站下车。",
     "p": "Xià yí zhàn xià chē.",
     "t": {
      "en": "Get off at the next stop.",
      "ko": "다음 역에서 내리세요.",
      "es": "Bájese en la próxima parada.",
      "ja": "次の駅で降ります。"
     }
    },
    {
     "h": "我们在这儿下车吧。",
     "p": "Wǒmen zài zhèr xià chē ba.",
     "t": {
      "en": "Let's get off here.",
      "ko": "우리 여기서 내리자.",
      "es": "Bajémonos aquí.",
      "ja": "ここで降りましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-232",
   "level": "beginner",
   "formula": "坐上 + [Vehicle]",
   "pinyin": "zuò shàng + [Vehicle]",
   "slot": {
    "en": "Fill the slot with your own words: Vehicle",
    "ko": "빈칸에 알맞은 말을 넣으세요: Vehicle",
    "es": "Rellena el hueco con tus palabras: Vehicle",
    "ja": "空欄に自分の言葉を入れる：Vehicle"
   },
   "nuance": {
    "en": "Take a seat on a vehicle.",
    "ko": "교통수단에 올라 앉아요.",
    "es": "Subirse y sentarse en un vehículo.",
    "ja": "乗り物に乗り込む。"
   },
   "ex": [
    {
     "h": "他坐上了去上海的高铁。",
     "p": "Tā zuòshàngle qù Shànghǎi de gāotiě.",
     "t": {
      "en": "He got on the high-speed train to Shanghai.",
      "ko": "그는 상하이행 고속열차에 올랐어요.",
      "es": "Subió al tren de alta velocidad a Shanghái.",
      "ja": "彼は上海行きの高速列車に乗りました。"
     }
    },
    {
     "h": "我们坐上了最后一班公交。",
     "p": "Wǒmen zuòshàngle zuìhòu yì bān gōngjiāo.",
     "t": {
      "en": "We got on the last bus.",
      "ko": "우리는 마지막 버스에 올랐어요.",
      "es": "Subimos al último autobús.",
      "ja": "私たちは最終バスに乗りました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-233",
   "level": "beginner",
   "formula": "[Noun] + 在 + [Place] + 的 + [Direction]",
   "pinyin": "[Noun] + zài + [Place] + de + [Direction]",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Place、Direction",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Place、Direction",
    "es": "Rellena el hueco con tus palabras: Noun、Place、Direction",
    "ja": "空欄に自分の言葉を入れる：Noun、Place、Direction"
   },
   "nuance": {
    "en": "Locate something on the left/right side.",
    "ko": "어느 장소의 왼쪽·오른쪽에 있다고 말해요.",
    "es": "Situar algo a la izquierda o derecha.",
    "ja": "左右どちら側にあるか。"
   },
   "ex": [
    {
     "h": "超市在银行的左边。",
     "p": "Chāoshì zài yínháng de zuǒbiān.",
     "t": {
      "en": "The supermarket is to the left of the bank.",
      "ko": "마트는 은행 왼쪽에 있어요.",
      "es": "El supermercado está a la izquierda del banco.",
      "ja": "スーパーは銀行の左側にあります。"
     }
    },
    {
     "h": "我家在地铁站的南边。",
     "p": "Wǒ jiā zài dìtiězhàn de nánbiān.",
     "t": {
      "en": "My home is south of the metro station.",
      "ko": "우리 집은 지하철역 남쪽에 있어요.",
      "es": "Mi casa está al sur del metro.",
      "ja": "私の家は地下鉄駅の南側にあります。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-234",
   "level": "beginner",
   "formula": "[Place] + 离 + [Place] + 很近",
   "pinyin": "[Place] + lí + [Place] + hěn jìn",
   "slot": {
    "en": "Fill the slot with your own words: Place、Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place、Place",
    "es": "Rellena el hueco con tus palabras: Place、Place",
    "ja": "空欄に自分の言葉を入れる：Place、Place"
   },
   "nuance": {
    "en": "Two places are close together.",
    "ko": "두 장소가 가깝다고 말해요.",
    "es": "Dos lugares están muy cerca.",
    "ja": "二つの場所が近い。"
   },
   "ex": [
    {
     "h": "酒店离机场很近。",
     "p": "Jiǔdiàn lí jīchǎng hěn jìn.",
     "t": {
      "en": "The hotel is very close to the airport.",
      "ko": "호텔은 공항과 아주 가까워요.",
      "es": "El hotel está muy cerca del aeropuerto.",
      "ja": "ホテルは空港にとても近いです。"
     }
    },
    {
     "h": "学校离超市很近。",
     "p": "Xuéxiào lí chāoshì hěn jìn.",
     "t": {
      "en": "The school is close to the supermarket.",
      "ko": "학교는 마트와 아주 가까워요.",
      "es": "La escuela está cerca del supermercado.",
      "ja": "学校はスーパーにとても近いです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-235",
   "level": "beginner",
   "formula": "[Place] + 离 + [Place] + 很远",
   "pinyin": "[Place] + lí + [Place] + hěn yuǎn",
   "slot": {
    "en": "Fill the slot with your own words: Place、Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place、Place",
    "es": "Rellena el hueco con tus palabras: Place、Place",
    "ja": "空欄に自分の言葉を入れる：Place、Place"
   },
   "nuance": {
    "en": "Two places are far apart.",
    "ko": "두 장소가 멀다고 말해요.",
    "es": "Dos lugares están muy lejos.",
    "ja": "二つの場所が遠い。"
   },
   "ex": [
    {
     "h": "火车站离市中心很远。",
     "p": "Huǒchēzhàn lí shìzhōngxīn hěn yuǎn.",
     "t": {
      "en": "The train station is far from the city center.",
      "ko": "기차역은 시내 중심과 아주 멀어요.",
      "es": "La estación está muy lejos del centro.",
      "ja": "駅は都心からとても遠いです。"
     }
    },
    {
     "h": "我家离公司很远。",
     "p": "Wǒ jiā lí gōngsī hěn yuǎn.",
     "t": {
      "en": "My home is far from the office.",
      "ko": "우리 집은 회사와 아주 멀어요.",
      "es": "Mi casa está lejos de la oficina.",
      "ja": "私の家は会社からとても遠いです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-236",
   "level": "beginner",
   "formula": "最 + [Adj] + 的 + [Noun] + 是 + [X]",
   "pinyin": "zuì + [Adj] + de + [Noun] + shì + [X]",
   "slot": {
    "en": "Fill the slot with your own words: Adj、Noun、X",
    "ko": "빈칸에 알맞은 말을 넣으세요: Adj、Noun、X",
    "es": "Rellena el hueco con tus palabras: Adj、Noun、X",
    "ja": "空欄に自分の言葉を入れる：Adj、Noun、X"
   },
   "nuance": {
    "en": "Say which one is the most...",
    "ko": "가장 ~한 것은 무엇인지 말해요.",
    "es": "Di cuál es el más...",
    "ja": "一番〜なのは何か。"
   },
   "ex": [
    {
     "h": "最好吃的是烤鸭。",
     "p": "Zuì hǎochī de shì kǎoyā.",
     "t": {
      "en": "The most delicious thing is roast duck.",
      "ko": "가장 맛있는 건 카오야예요.",
      "es": "Lo más rico es el pato laqueado.",
      "ja": "一番おいしいのはローストダックです。"
     }
    },
    {
     "h": "最便宜的那家是这家。",
     "p": "Zuì piányi de nà jiā shì zhè jiā.",
     "t": {
      "en": "The cheapest one is this shop.",
      "ko": "가장 싼 곳은 이 집이에요.",
      "es": "El más barato es este.",
      "ja": "一番安いのはこの店です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-237",
   "level": "beginner",
   "formula": "[A] + 比 + [B] + 大 + [Number] + 岁",
   "pinyin": "[A] + bǐ + [B] + dà + [Number] + suì",
   "slot": {
    "en": "Fill the slot with your own words: A、B、Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: A、B、Number",
    "es": "Rellena el hueco con tus palabras: A、B、Number",
    "ja": "空欄に自分の言葉を入れる：A、B、Number"
   },
   "nuance": {
    "en": "Compare ages.",
    "ko": "나이 차이를 비교해요.",
    "es": "Comparar edades.",
    "ja": "年齢を比べる。"
   },
   "ex": [
    {
     "h": "哥哥比我大三岁。",
     "p": "Gēge bǐ wǒ dà sān suì.",
     "t": {
      "en": "My older brother is three years older than me.",
      "ko": "형은 저보다 세 살 많아요.",
      "es": "Mi hermano es tres años mayor que yo.",
      "ja": "兄は私より三つ年上です。"
     }
    },
    {
     "h": "她比弟弟大五岁。",
     "p": "Tā bǐ dìdi dà wǔ suì.",
     "t": {
      "en": "She is five years older than her little brother.",
      "ko": "그녀는 남동생보다 다섯 살 많아요.",
      "es": "Ella es cinco años mayor que su hermano.",
      "ja": "彼女は弟より五つ年上です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-238",
   "level": "beginner",
   "formula": "[A] + 比 + [B] + 高",
   "pinyin": "[A] + bǐ + [B] + gāo",
   "slot": {
    "en": "Fill the slot with your own words: A、B",
    "ko": "빈칸에 알맞은 말을 넣으세요: A、B",
    "es": "Rellena el hueco con tus palabras: A、B",
    "ja": "空欄に自分の言葉を入れる：A、B"
   },
   "nuance": {
    "en": "Compare height.",
    "ko": "키를 비교해요.",
    "es": "Comparar altura.",
    "ja": "背を比べる。"
   },
   "ex": [
    {
     "h": "哥哥比弟弟高。",
     "p": "Gēge bǐ dìdi gāo.",
     "t": {
      "en": "The older brother is taller than the younger one.",
      "ko": "형이 동생보다 커요.",
      "es": "El hermano mayor es más alto que el menor.",
      "ja": "兄は弟より背が高いです。"
     }
    },
    {
     "h": "这座楼比那座高。",
     "p": "Zhè zuò lóu bǐ nà zuò gāo.",
     "t": {
      "en": "This building is taller than that one.",
      "ko": "이 건물이 저 건물보다 높아요.",
      "es": "Este edificio es más alto que aquel.",
      "ja": "この建物はあれより高いです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-239",
   "level": "beginner",
   "formula": "[A] + 比 + [B] + 瘦",
   "pinyin": "[A] + bǐ + [B] + shòu",
   "slot": {
    "en": "Fill the slot with your own words: A、B",
    "ko": "빈칸에 알맞은 말을 넣으세요: A、B",
    "es": "Rellena el hueco con tus palabras: A、B",
    "ja": "空欄に自分の言葉を入れる：A、B"
   },
   "nuance": {
    "en": "Compare slimness.",
    "ko": "마른 정도를 비교해요.",
    "es": "Comparar delgadez.",
    "ja": "痩せている度合いを比べる。"
   },
   "ex": [
    {
     "h": "她比我瘦。",
     "p": "Tā bǐ wǒ shòu.",
     "t": {
      "en": "She is slimmer than me.",
      "ko": "그녀가 저보다 말라요.",
      "es": "Ella es más delgada que yo.",
      "ja": "彼女は私より痩せています。"
     }
    },
    {
     "h": "小狗比小猫胖。",
     "p": "Xiǎogǒu bǐ xiǎomāo pàng.",
     "t": {
      "en": "The puppy is fatter than the kitten.",
      "ko": "강아지가 새끼 고양이보다 뚱뚱해요.",
      "es": "El perrito es más gordo que el gatito.",
      "ja": "子犬は子猫より太っています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-240",
   "level": "beginner",
   "formula": "[A] + 长得像 + [B]",
   "pinyin": "[A] + zhǎng de xiàng + [B]",
   "slot": {
    "en": "Fill the slot with your own words: A、B",
    "ko": "빈칸에 알맞은 말을 넣으세요: A、B",
    "es": "Rellena el hueco con tus palabras: A、B",
    "ja": "空欄に自分の言葉を入れる：A、B"
   },
   "nuance": {
    "en": "Say someone looks like another person.",
    "ko": "누구를 닮았다고 말해요.",
    "es": "Parecerse a alguien.",
    "ja": "誰かに似ていると言う。"
   },
   "ex": [
    {
     "h": "她长得很像妈妈。",
     "p": "Tā zhǎng de hěn xiàng māma.",
     "t": {
      "en": "She looks just like her mom.",
      "ko": "그녀는 엄마를 아주 닮았어요.",
      "es": "Se parece mucho a su madre.",
      "ja": "彼女はお母さんにそっくりです。"
     }
    },
    {
     "h": "弟弟长得像爸爸。",
     "p": "Dìdi zhǎng de xiàng bàba.",
     "t": {
      "en": "My little brother looks like dad.",
      "ko": "남동생은 아빠를 닮았어요.",
      "es": "Mi hermano pequeño se parece a papá.",
      "ja": "弟はお父さんに似ています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-241",
   "level": "beginner",
   "formula": "[A] + 穿 + [Color] + 的 + [Clothes]",
   "pinyin": "[A] + chuān + [Color] + de + [Clothes]",
   "slot": {
    "en": "Fill the slot with your own words: A、Color、Clothes",
    "ko": "빈칸에 알맞은 말을 넣으세요: A、Color、Clothes",
    "es": "Rellena el hueco con tus palabras: A、Color、Clothes",
    "ja": "空欄に自分の言葉を入れる：A、Color、Clothes"
   },
   "nuance": {
    "en": "Describe what someone is wearing.",
    "ko": "무슨 색 옷을 입었는지 묘사해요.",
    "es": "Describir la ropa y su color.",
    "ja": "服装と色を描写する。"
   },
   "ex": [
    {
     "h": "她穿了一件红色的毛衣。",
     "p": "Tā chuānle yí jiàn hóngsè de máoyī.",
     "t": {
      "en": "She wore a red sweater.",
      "ko": "그녀는 빨간색 스웨터를 입었어요.",
      "es": "Llevó un jersey rojo.",
      "ja": "彼女は赤いセーターを着ていました。"
     }
    },
    {
     "h": "他穿着蓝色的外套。",
     "p": "Tā chuānzhe lánsè de wàitào.",
     "t": {
      "en": "He's wearing a blue coat.",
      "ko": "그는 파란색 외투를 입고 있어요.",
      "es": "Lleva un abrigo azul.",
      "ja": "彼は青いコートを着ています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-242",
   "level": "beginner",
   "formula": "[Person] + 戴 + [Accessory]",
   "pinyin": "[Person] + dài + [Accessory]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Accessory",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Accessory",
    "es": "Rellena el hueco con tus palabras: Person、Accessory",
    "ja": "空欄に自分の言葉を入れる：Person、Accessory"
   },
   "nuance": {
    "en": "Say someone wears an accessory (hat, glasses...).",
    "ko": "액세서리를 착용했는지 말해요.",
    "es": "Alguien lleva un accesorio.",
    "ja": "帽子や眼鏡などを身につけている。"
   },
   "ex": [
    {
     "h": "他戴着一副眼镜。",
     "p": "Tā dàizhe yí fù yǎnjìng.",
     "t": {
      "en": "He wears a pair of glasses.",
      "ko": "그는 안경을 끼고 있어요.",
      "es": "Lleva unas gafas.",
      "ja": "彼は眼鏡をかけています。"
     }
    },
    {
     "h": "她戴了一顶帽子。",
     "p": "Tā dàile yì dǐng màozi.",
     "t": {
      "en": "She wore a hat.",
      "ko": "그녀는 모자를 썼어요.",
      "es": "Llevó un sombrero.",
      "ja": "彼女は帽子をかぶりました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-243",
   "level": "beginner",
   "formula": "[Question] + 呢？",
   "pinyin": "[Question] + ne?",
   "slot": {
    "en": "Fill the slot with your own words: Question",
    "ko": "빈칸에 알맞은 말을 넣으세요: Question",
    "es": "Rellena el hueco con tus palabras: Question",
    "ja": "空欄に自分の言葉を入れる：Question"
   },
   "nuance": {
    "en": "Bounce the same question back.",
    "ko": "같은 질문을 되돌려 물어요.",
    "es": "Devolver la misma pregunta.",
    "ja": "同じ質問を聞き返す。"
   },
   "ex": [
    {
     "h": "我很好，谢谢。你呢？",
     "p": "Wǒ hěn hǎo, nǐ ne?",
     "t": {
      "en": "I'm fine — and you?",
      "ko": "저는 잘 지내요,你呢?",
      "es": "Estoy bien, ¿y tú?",
      "ja": "元気です、你呢？"
     }
    },
    {
     "h": "我要咖啡，你呢？",
     "p": "Wǒ yào kāfēi, nǐ ne?",
     "t": {
      "en": "I'll have coffee — and you?",
      "ko": "저는 커피 마실게요,你呢?",
      "es": "Yo quiero café, ¿y tú?",
      "ja": "コーヒーにします、你呢？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-244",
   "level": "beginner",
   "formula": "[Verb] + 得 + 很 + [Adj]",
   "pinyin": "[Verb] + de hěn + [Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Adj",
    "es": "Rellena el hueco con tus palabras: Verb、Adj",
    "ja": "空欄に自分の言葉を入れる：Verb、Adj"
   },
   "nuance": {
    "en": "Describe how an action is done.",
    "ko": "행동을 어느 정도로 하는지 묘사해요.",
    "es": "Describir cómo se hace una acción.",
    "ja": "動作の程度を描写する。"
   },
   "ex": [
    {
     "h": "我弟弟跑得很快。",
     "p": "Tā pǎo de hěn kuài.",
     "t": {
      "en": "He runs very fast.",
      "ko": "그는 아주 빨리 달려요.",
      "es": "Corre muy rápido.",
      "ja": "彼は走るのがとても速いです。"
     }
    },
    {
     "h": "她唱得很好听。",
     "p": "Tā chàng de hěn hǎotīng.",
     "t": {
      "en": "She sings beautifully.",
      "ko": "그녀는 노래를 아주 잘 불러요.",
      "es": "Canta muy bonito.",
      "ja": "彼女は歌がとても上手です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-245",
   "level": "beginner",
   "formula": "别 + [Adj] + 了",
   "pinyin": "bié + [Adj] + le",
   "slot": {
    "en": "Fill the slot with your own words: Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Adj",
    "es": "Rellena el hueco con tus palabras: Adj",
    "ja": "空欄に自分の言葉を入れる：Adj"
   },
   "nuance": {
    "en": "Tell someone not to be a certain way.",
    "ko": "~하지 말라고 달래요.",
    "es": "Dile a alguien que no esté así.",
    "ja": "そうならないでと促す。"
   },
   "ex": [
    {
     "h": "别生气了，我们好好说。",
     "p": "Bié shēngqì le, wǒmen hǎohāo shuō.",
     "t": {
      "en": "Don't be angry — let's talk nicely.",
      "ko": "화내지 말고 잘 이야기해요.",
      "es": "No te enfades, hablemos bien.",
      "ja": "怒らないで、ちゃんと話そう。"
     }
    },
    {
     "h": "别着急了，还有时间。",
     "p": "Bié zháojí le, hái yǒu shíjiān.",
     "t": {
      "en": "Don't be anxious, there's still time.",
      "ko": "초조해하지 마세요, 시간이 있어요.",
      "es": "No te pongas nervioso, aún hay tiempo.",
      "ja": "あせらないで、まだ時間があります。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-246",
   "level": "beginner",
   "formula": "太 + [Adj] + 了吧！",
   "pinyin": "tài + [Adj] + le ba!",
   "slot": {
    "en": "Fill the slot with your own words: Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Adj",
    "es": "Rellena el hueco con tus palabras: Adj",
    "ja": "空欄に自分の言葉を入れる：Adj"
   },
   "nuance": {
    "en": "Strong exclamation: how ...!",
    "ko": "너무 ~하잖아! 강한 감탄.",
    "es": "¡Qué ...! con fuerza.",
    "ja": "なんて〜なんだろう！という強調。"
   },
   "ex": [
    {
     "h": "太好吃了吧！",
     "p": "Tài hǎochī le ba!",
     "t": {
      "en": "This is so delicious!",
      "ko": "너무 맛있잖아요!",
      "es": "¡Qué rico es esto!",
      "ja": "本当においしい！"
     }
    },
    {
     "h": "这里太漂亮了吧！",
     "p": "Zhèlǐ tài piàoliang le ba!",
     "t": {
      "en": "This place is gorgeous!",
      "ko": "여기 너무 예쁘잖아요!",
      "es": "¡Qué precioso es este lugar!",
      "ja": "ここは本当にきれい！"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-247",
   "level": "beginner",
   "formula": "[Noun] + 够 + [Adj] + 吗？",
   "pinyin": "[Noun] + gòu + [Adj] + 吗？",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Adj",
    "es": "Rellena el hueco con tus palabras: Noun、Adj",
    "ja": "空欄に自分の言葉を入れる：Noun、Adj"
   },
   "nuance": {
    "en": "Ask if something is enough.",
    "ko": "충분한지 물어요.",
    "es": "Preguntar si es suficiente.",
    "ja": "十分かどうか尋ねる。"
   },
   "ex": [
    {
     "h": "钱够多吗？",
     "p": "Qián gòu duō ma?",
     "t": {
      "en": "Is the money enough?",
      "ko": "돈이 충분해요?",
      "es": "¿Basta el dinero?",
      "ja": "お金は足りていますか。"
     }
    },
    {
     "h": "这件衣服够大吗？",
     "p": "Zhè jiàn yīfu gòu dà ma?",
     "t": {
      "en": "Is this piece of clothing big enough?",
      "ko": "이 옷이 충분히 커요?",
      "es": "¿Esta prenda es lo bastante grande?",
      "ja": "この服は十分大きいですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-248",
   "level": "beginner",
   "formula": "有 + [Adj] + 的 + [Noun] + 吗？",
   "pinyin": "yǒu + [Adj] + de + [Noun] + ma?",
   "slot": {
    "en": "Fill the slot with your own words: Adj、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Adj、Noun",
    "es": "Rellena el hueco con tus palabras: Adj、Noun",
    "ja": "空欄に自分の言葉を入れる：Adj、Noun"
   },
   "nuance": {
    "en": "Ask for a version with that quality.",
    "ko": "그런 성질의 것이 있는지 물어요.",
    "es": "Preguntar si hay uno con esa cualidad.",
    "ja": "そういう性質のものがあるか尋ねる。"
   },
   "ex": [
    {
     "h": "有甜一点的水果吗？",
     "p": "Yǒu tián yìdiǎn de shuǐguǒ ma?",
     "t": {
      "en": "Do you have any sweeter fruit?",
      "ko": "좀 더 단 과일 있어요?",
      "es": "¿Tiene fruta más dulce?",
      "ja": "もう少し甘い果物はありますか。"
     }
    },
    {
     "h": "有便宜一点的水果吗？",
     "p": "Yǒu piányi yìdiǎn de ma?",
     "t": {
      "en": "Do you have a cheaper one?",
      "ko": "좀 더 싼 거 있어요?",
      "es": "¿Tiene uno más barato?",
      "ja": "もう少し安いものはありますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-249",
   "level": "beginner",
   "formula": "[Verb] + 得快 / 得慢",
   "pinyin": "[Verb] + de kuài / de màn",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Describe speed of an action.",
    "ko": "행동 속도를 말해요.",
    "es": "Describir la velocidad.",
    "ja": "動作の速さを表す。"
   },
   "ex": [
    {
     "h": "他走得很快，我跟不上。",
     "p": "Tā zǒu de hěn kuài, wǒ gēn bú shàng.",
     "t": {
      "en": "He walks fast and I can't keep up.",
      "ko": "그는 빨리 걸어서 제가 못 따라가요.",
      "es": "Camina rápido y no puedo seguirle.",
      "ja": "彼は歩くのが速くてついていけません。"
     }
    },
    {
     "h": "请说得慢一点。",
     "p": "Qǐng shuō de màn yìdiǎn.",
     "t": {
      "en": "Please speak more slowly.",
      "ko": "조금 천천히 말해 주세요.",
      "es": "Hable más despacio, por favor.",
      "ja": "もう少しゆっくり話してください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-250",
   "level": "beginner",
   "formula": "[Number] + 点 + [Number] + 分",
   "pinyin": "[Number] + diǎn + [Number] + fēn",
   "slot": {
    "en": "Fill the slot with your own words: Number、Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: Number、Number",
    "es": "Rellena el hueco con tus palabras: Number、Number",
    "ja": "空欄に自分の言葉を入れる：Number、Number"
   },
   "nuance": {
    "en": "Say the exact time.",
    "ko": "정확한 시각을 말해요.",
    "es": "Decir la hora exacta.",
    "ja": "正確な時刻を言う。"
   },
   "ex": [
    {
     "h": "现在是三点二十分。",
     "p": "Xiànzài shì sān diǎn èrshí fēn.",
     "t": {
      "en": "It's three twenty now.",
      "ko": "지금은 3시 20분이에요.",
      "es": "Ahora son las tres y veinte.",
      "ja": "今は3時20分です。"
     }
    },
    {
     "h": "会议七点四十五分开始。",
     "p": "Huìyì qī diǎn sìshíwǔ fēn kāishǐ.",
     "t": {
      "en": "The meeting starts at 7:45.",
      "ko": "회의는 7시 45분에 시작해요.",
      "es": "La reunión empieza a las 7:45.",
      "ja": "会議は7時45分に始まります。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-251",
   "level": "beginner",
   "formula": "[Person] + 想 + [Verb] + 很久了",
   "pinyin": "[Person] + xiǎng + [Verb] + hěn jiǔ le",
   "slot": {
    "en": "Fill the slot with your own words: Person、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Verb",
    "es": "Rellena el hueco con tus palabras: Person、Verb",
    "ja": "空欄に自分の言葉を入れる：Person、Verb"
   },
   "nuance": {
    "en": "Say you've wanted to do something for a long time.",
    "ko": "오래전부터 ~하고 싶었다고 말해요.",
    "es": "Expresa que llevas mucho tiempo queriendo algo.",
    "ja": "前からずっと〜したいと思っていたと表す。"
   },
   "ex": [
    {
     "h": "我想学游泳很久了。",
     "p": "Wǒ xiǎng xué yóuyǒng hěn jiǔ le.",
     "t": {
      "en": "I've wanted to learn to swim for a long time.",
      "ko": "저는 오래전부터 수영을 배우고 싶었어요.",
      "es": "Llevo mucho tiempo queriendo aprender a nadar.",
      "ja": "私は前からずっと泳ぎを習いたいと思っていました。"
     }
    },
    {
     "h": "他想去中国很久了。",
     "p": "Tā xiǎng qù Zhōngguó hěn jiǔ le.",
     "t": {
      "en": "He has wanted to go to China for a long time.",
      "ko": "그는 오래전부터 중국에 가고 싶어 했어요.",
      "es": "Lleva mucho tiempo queriendo ir a China.",
      "ja": "彼は前からずっと中国に行きたがっていました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-252",
   "level": "beginner",
   "formula": "[Subject] + [Verb] + 了 + [Duration] + 了",
   "pinyin": "[Subject] + [Verb] + le + [Duration] + le",
   "slot": {
    "en": "Fill the slot with your own words: Subject、Verb、Duration",
    "ko": "빈칸에 알맞은 말을 넣으세요: Subject、Verb、Duration",
    "es": "Rellena el hueco con tus palabras: Subject、Verb、Duration",
    "ja": "空欄に自分の言葉を入れる：Subject、Verb、Duration"
   },
   "nuance": {
    "en": "Action has continued for a duration and still goes on.",
    "ko": "동작이 ~동안 계속되고 있음을 나타내요.",
    "es": "La acción lleva ese tiempo y continúa.",
    "ja": "その動作がその時間ずっと続いていることを表す。"
   },
   "ex": [
    {
     "h": "他睡了十个小时了。",
     "p": "Tā shuìle shí ge xiǎoshí le.",
     "t": {
      "en": "He has been asleep for ten hours.",
      "ko": "그는 열 시간째 자고 있어요.",
      "es": "Lleva diez horas durmiendo.",
      "ja": "彼は十時間も寝ています。"
     }
    },
    {
     "h": "我学了三年中文了。",
     "p": "Wǒ xuéle sān nián Zhōngwén le.",
     "t": {
      "en": "I've been learning Chinese for three years.",
      "ko": "저는 중국어를 3년째 배우고 있어요.",
      "es": "Llevo tres años estudiando chino.",
      "ja": "私は三年間中国語を学んでいます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-253",
   "level": "beginner",
   "formula": "[Subject] + 快 + [Number] + 岁了",
   "pinyin": "[Subject] + kuài + [Number] + suì le",
   "slot": {
    "en": "Fill the slot with your own words: Subject、Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: Subject、Number",
    "es": "Rellena el hueco con tus palabras: Subject、Number",
    "ja": "空欄に自分の言葉を入れる：Subject、Number"
   },
   "nuance": {
    "en": "Someone is almost a certain age.",
    "ko": "곧 ~살이 된다고 말해요.",
    "es": "Casi cumple cierta edad.",
    "ja": "もうすぐ〜歳になると言う。"
   },
   "ex": [
    {
     "h": "女儿快六岁了。",
     "p": "Nǚ'ér kuài liù suì le.",
     "t": {
      "en": "My daughter is almost six.",
      "ko": "딸이 곧 여섯 살이 돼요.",
      "es": "Mi hija ya casi tiene seis años.",
      "ja": "娘はもうすぐ六歳になります。"
     }
    },
    {
     "h": "爷爷快八十岁了。",
     "p": "Yéye kuài bāshí suì le.",
     "t": {
      "en": "Grandpa is almost eighty.",
      "ko": "할아버지는 곧 여든 살이세요.",
      "es": "El abuelo ya casi tiene ochenta.",
      "ja": "おじいさんはもうすぐ八十歳です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-254",
   "level": "beginner",
   "formula": "已经 + [Number] + 年了",
   "pinyin": "yǐjīng + [Number] + nián le",
   "slot": {
    "en": "Fill the slot with your own words: Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: Number",
    "es": "Rellena el hueco con tus palabras: Number",
    "ja": "空欄に自分の言葉を入れる：Number"
   },
   "nuance": {
    "en": "That much time has already passed.",
    "ko": "벌써 ~년이 지났다고 말해요.",
    "es": "Ya han pasado tantos años.",
    "ja": "もう〜年たったと言う。"
   },
   "ex": [
    {
     "h": "我们认识已经十年了。",
     "p": "Wǒmen rènshi yǐjīng shí nián le.",
     "t": {
      "en": "We've known each other for ten years already.",
      "ko": "우리는 안 지 벌써 10년이 됐어요.",
      "es": "Ya llevamos diez años conociéndonos.",
      "ja": "私たちは知り合ってもう十年になります。"
     }
    },
    {
     "h": "这家店已经开了二十年了。",
     "p": "Zhè jiā diàn yǐjīng kāile èrshí nián le.",
     "t": {
      "en": "This shop has been open for twenty years already.",
      "ko": "이 가게는 벌써 20년째 열려 있어요.",
      "es": "Esta tienda lleva ya veinte años abierta.",
      "ja": "この店はもう二十年営業しています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-255",
   "level": "beginner",
   "formula": "从 + [Time] + 到 + [Time] + 一直 + [Verb]",
   "pinyin": "cóng + [Time] + dào + [Time] + yìzhí + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Time、Time、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Time、Time、Verb",
    "es": "Rellena el hueco con tus palabras: Time、Time、Verb",
    "ja": "空欄に自分の言葉を入れる：Time、Time、Verb"
   },
   "nuance": {
    "en": "Something keeps happening the whole time span.",
    "ko": "~부터 ~까지 계속 ~해요.",
    "es": "Algo ocurre sin parar durante ese tramo.",
    "ja": "〜から〜までずっと〜している。"
   },
   "ex": [
    {
     "h": "从早上到晚上一直在下雨。",
     "p": "Cóng zǎoshang dào wǎnshang yìzhí zài xiàyǔ.",
     "t": {
      "en": "It kept raining from morning till night.",
      "ko": "아침부터 저녁까지 계속 비가 와요.",
      "es": "Estuvo lloviendo desde la mañana hasta la noche.",
      "ja": "朝から晩までずっと雨が降っています。"
     }
    },
    {
     "h": "从上周到今天我一直在加班。",
     "p": "Cóng shàng zhōu dào jīntiān wǒ yìzhí zài jiābān.",
     "t": {
      "en": "I've been working overtime from last week until today.",
      "ko": "지난주부터 오늘까지 계속 야근했어요.",
      "es": "He estado haciendo horas extra desde la semana pasada.",
      "ja": "先週から今日までずっと残業しています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-256",
   "level": "beginner",
   "formula": "[Noun] + 太多了，少 + [Verb] + 点",
   "pinyin": "[Noun] + tài duō le, shǎo + [Verb] + diǎn",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Verb",
    "es": "Rellena el hueco con tus palabras: Noun、Verb",
    "ja": "空欄に自分の言葉を入れる：Noun、Verb"
   },
   "nuance": {
    "en": "Too much of something — do less.",
    "ko": "너무 많으니 덜 하라고 해요.",
    "es": "Demasiado: hazlo menos.",
    "ja": "多すぎるので控えめに。"
   },
   "ex": [
    {
     "h": "菜太多了，少点两个吧。",
     "p": "Cài tài duō le, shǎo diǎn liǎng ge ba.",
     "t": {
      "en": "That's too much food — order two fewer dishes.",
      "ko": "음식이 너무 많으니 두 개 덜 주문해요.",
      "es": "Es demasiada comida, pide dos menos.",
      "ja": "料理が多すぎるので二品減らしましょう。"
     }
    },
    {
     "h": "话太多了，少说点吧。",
     "p": "Huà tài duō le, shǎo shuō diǎn ba.",
     "t": {
      "en": "You're talking too much — say a bit less.",
      "ko": "말이 너무 많으니 좀 적게 해요.",
      "es": "Hablas demasiado, di un poco menos.",
      "ja": "話が多すぎるので少し控えめに。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-257",
   "level": "beginner",
   "formula": "哪有 + [Noun] + 啊！",
   "pinyin": "nǎ yǒu + [Noun] + a!",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Playful denial: no such thing!",
    "ko": "그런 게 어디 있냐는 가벼운 반박.",
    "es": "Negación divertida: ¡qué va!",
    "ja": "そんなのないよ、という軽い否定。"
   },
   "ex": [
    {
     "h": "哪有这么贵的水果啊！",
     "p": "Nǎ yǒu zhème guì de shuǐguǒ a!",
     "t": {
      "en": "Fruit can't be that expensive!",
      "ko": "이렇게 비싼 과일이 어디 있어요!",
      "es": "¡No hay fruta tan cara!",
      "ja": "そんなに高い果物なんてないよ！"
     }
    },
    {
     "h": "哪有这种事啊！",
     "p": "Nǎ yǒu zhè zhǒng shì a!",
     "t": {
      "en": "No way something like that happened!",
      "ko": "그런 일이 어디 있어요!",
      "es": "¡No puede ser algo así!",
      "ja": "そんなことあるわけない！"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-258",
   "level": "beginner",
   "formula": "这个 + [Noun] + 太小了，有没有大一点的？",
   "pinyin": "Zhège + [Noun] + tài xiǎo le, yǒu méiyǒu dà yìdiǎn de?",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Too small — ask for a bigger one.",
    "ko": "너무 작으니 큰 걸 달라고 해요.",
    "es": "Demasiado pequeño: pide uno más grande.",
    "ja": "小さすぎるので大きいのを頼む。"
   },
   "ex": [
    {
     "h": "这双鞋太小了，有没有大一点的？",
     "p": "Zhè shuāng xié tài xiǎo le, yǒu méiyǒu dà yìdiǎn de?",
     "t": {
      "en": "These shoes are too small — do you have a bigger size?",
      "ko": "이 신발이 너무 작으니 큰 걸 주세요.",
      "es": "Estos zapatos son pequeños, ¿tiene unos más grandes?",
      "ja": "この靴は小さすぎます、大きいのはありますか。"
     }
    },
    {
     "h": "这个包太小了，有没有大一点的？",
     "p": "Zhège bāo tài xiǎo le, yǒu méiyǒu dà yìdiǎn de?",
     "t": {
      "en": "This bag is too small — is there a bigger one?",
      "ko": "이 가방이 너무 작으니 큰 거 있어요?",
      "es": "Este bolso es pequeño, ¿hay uno más grande?",
      "ja": "このバッグは小さすぎます、大きいのはありますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-259",
   "level": "beginner",
   "formula": "[Noun] + 不够 + [Adj]",
   "pinyin": "[Noun] + bú gòu + [Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Adj",
    "es": "Rellena el hueco con tus palabras: Noun、Adj",
    "ja": "空欄に自分の言葉を入れる：Noun、Adj"
   },
   "nuance": {
    "en": "Something isn't quite enough.",
    "ko": "~이 충분히 ~하지 않아요.",
    "es": "No es suficientemente...",
    "ja": "〜が十分〜ではない。"
   },
   "ex": [
    {
     "h": "这碗面不够辣。",
     "p": "Zhè wǎn miàn bú gòu là.",
     "t": {
      "en": "This bowl of noodles isn't spicy enough.",
      "ko": "이 국수는 충분히 맵지 않아요.",
      "es": "Este plato de fideos no está bastante picante.",
      "ja": "この麺は十分辛くないです。"
     }
    },
    {
     "h": "房间不够干净。",
     "p": "Fángjiān bú gòu gānjìng.",
     "t": {
      "en": "The room isn't clean enough.",
      "ko": "방이 충분히 깨끗하지 않아요.",
      "es": "La habitación no está bastante limpia.",
      "ja": "部屋は十分きれいではありません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-260",
   "level": "beginner",
   "formula": "[Verb] + 不了",
   "pinyin": "[Verb] + bù liǎo",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Can't do something (capacity/possibility).",
    "ko": "~할 수 없다고 말해요.",
    "es": "No se puede hacer algo.",
    "ja": "〜しきれない、できない。"
   },
   "ex": [
    {
     "h": "太多了，我吃不了。",
     "p": "Tài duō le, wǒ chī bù liǎo.",
     "t": {
      "en": "It's too much — I can't eat it all.",
      "ko": "너무 많아서 다 못 먹어요.",
      "es": "Es demasiado, no puedo comérmelo.",
      "ja": "多すぎて食べきれません。"
     }
    },
    {
     "h": "这么远，今天去不了。",
     "p": "Zhème yuǎn, jīntiān qù bù liǎo.",
     "t": {
      "en": "It's too far — I can't go today.",
      "ko": "이렇게 멀어서 오늘은 못 가요.",
      "es": "Está muy lejos, hoy no puedo ir.",
      "ja": "こんなに遠いので今日は行けません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-261",
   "level": "beginner",
   "formula": "[Verb] + 得完 / 不完",
   "pinyin": "[Verb] + de wán / bù wán",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Can / can't finish doing something.",
    "ko": "다 ~할 수 있는지 없는지.",
    "es": "Poder o no terminar de hacer algo.",
    "ja": "やり終えられるかどうか。"
   },
   "ex": [
    {
     "h": "这么多菜，吃得完吗？",
     "p": "Zhème duō cài, chī de wán ma?",
     "t": {
      "en": "With so much food, can you finish it?",
      "ko": "이렇게 많은 음식 다 먹을 수 있어요?",
      "es": "Con tanta comida, ¿puedes acabártela?",
      "ja": "こんなに多い料理、食べきれますか。"
     }
    },
    {
     "h": "作业太多，写不完。",
     "p": "Zuòyè tài duō, xiě bù wán.",
     "t": {
      "en": "There's too much homework to finish.",
      "ko": "숙제가 너무 많아서 다 못 써요.",
      "es": "Hay demasiados deberes y no puedo acabarlos.",
      "ja": "宿題が多すぎて書き終えられません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-262",
   "level": "beginner",
   "formula": "[Verb] + 起来很 + [Adj]",
   "pinyin": "[Verb] + qǐlái hěn + [Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Adj",
    "es": "Rellena el hueco con tus palabras: Verb、Adj",
    "ja": "空欄に自分の言葉を入れる：Verb、Adj"
   },
   "nuance": {
    "en": "When you do it, it feels...",
    "ko": "~해 보니 ~하다고 말해요.",
    "es": "Al hacerlo se siente...",
    "ja": "やってみると〜だ。"
   },
   "ex": [
    {
     "h": "这道菜做起来很简单。",
     "p": "Zhè dào cài zuò qǐlái hěn jiǎndān.",
     "t": {
      "en": "This dish is very easy to make.",
      "ko": "이 요리는 만들기가 아주 쉬워요.",
      "es": "Este plato es muy fácil de hacer.",
      "ja": "この料理は作るのがとても簡単です。"
     }
    },
    {
     "h": "这个包背起来很舒服。",
     "p": "Zhège bāo bēi qǐlái hěn shūfu.",
     "t": {
      "en": "This bag is comfortable to carry.",
      "ko": "이 가방은 메기가 아주 편해요.",
      "es": "Este bolso es cómodo de llevar.",
      "ja": "このバッグは背負うととても楽です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-263",
   "level": "beginner",
   "formula": "[Verb] + 下去",
   "pinyin": "[Verb] + xiàqù",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Keep doing something from now on.",
    "ko": "계속 ~해 나가라고 해요.",
    "es": "Seguir haciendo algo.",
    "ja": "このまま〜し続ける。"
   },
   "ex": [
    {
     "h": "雨一直下，我们还是等下去吧。",
     "p": "Yǔ yìzhí xià, wǒmen háishì děng xiàqù ba.",
     "t": {
      "en": "The rain keeps falling, let's keep waiting.",
      "ko": "비가 계속 오니 계속 기다려요.",
      "es": "Sigue lloviendo, sigamos esperando.",
      "ja": "雨が降り続くので待ち続けよう。"
     }
    },
    {
     "h": "不要放弃，继续跑下去！",
     "p": "Búyào fàngqì, jìxù pǎo xiàqù!",
     "t": {
      "en": "Don't give up — keep running!",
      "ko": "포기하지 말고 계속 달려요!",
      "es": "¡No te rindas, sigue corriendo!",
      "ja": "あきらめずに走り続けて！"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-264",
   "level": "beginner",
   "formula": "[Verb] + 出来",
   "pinyin": "[Verb] + chūlái",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Do something out (produce/discover).",
    "ko": "해내다·알아내다의 뜻.",
    "es": "Hacer que algo salga o se descubra.",
    "ja": "〜して外へ出す、見つけ出す。"
   },
   "ex": [
    {
     "h": "我想出来了！",
     "p": "Wǒ xiǎng chūlái le!",
     "t": {
      "en": "I've got it!",
      "ko": "생각이 났어요!",
      "es": "¡Ya lo tengo!",
      "ja": "思いつきました！"
     }
    },
    {
     "h": "这个字我写不出来。",
     "p": "Zhège zì wǒ xiě bù chūlái.",
     "t": {
      "en": "I can't write this character.",
      "ko": "이 글자가 안 써져요.",
      "es": "No puedo escribir este carácter.",
      "ja": "この字が書けません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-265",
   "level": "beginner",
   "formula": "[Verb] + 上去 / 下来",
   "pinyin": "[Verb] + shàngqù / xiàlái",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Direction away/up or back/down.",
    "ko": "위로·아래로의 이동 방향.",
    "es": "Hacia arriba o hacia abajo.",
    "ja": "上へ・下へという方向。"
   },
   "ex": [
    {
     "h": "他跑上山去了。",
     "p": "Tā pǎo shàngshān qù le.",
     "t": {
      "en": "He ran up the mountain.",
      "ko": "그는 산 위로 뛰어 올라갔어요.",
      "es": "Subió corriendo a la montaña.",
      "ja": "彼は山へ走って上っていきました。"
     }
    },
    {
     "h": "请坐下来。",
     "p": "Qǐng zuò xiàlái.",
     "t": {
      "en": "Please sit down.",
      "ko": "앉으세요.",
      "es": "Siéntese, por favor.",
      "ja": "座ってください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-266",
   "level": "beginner",
   "formula": "[Noun] + 上有 + [Noun]",
   "pinyin": "[Noun] + shàng yǒu + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Noun",
    "es": "Rellena el hueco con tus palabras: Noun、Noun",
    "ja": "空欄に自分の言葉を入れる：Noun、Noun"
   },
   "nuance": {
    "en": "There is something on top of something.",
    "ko": "~위에 ~이 있어요.",
    "es": "En la parte superior hay algo.",
    "ja": "〜の上に〜がある。"
   },
   "ex": [
    {
     "h": "桌子上有一本书。",
     "p": "Zhuōzi shàng yǒu yì běn shū.",
     "t": {
      "en": "There's a book on the table.",
      "ko": "책상 위에 책 한 권이 있어요.",
      "es": "Hay un libro en la mesa.",
      "ja": "テーブルの上に本が一冊あります。"
     }
    },
    {
     "h": "墙上有一幅画。",
     "p": "Qiáng shàng yǒu yì fú huà.",
     "t": {
      "en": "There's a picture on the wall.",
      "ko": "벽에 그림이 한 점 있어요.",
      "es": "Hay un cuadro en la pared.",
      "ja": "壁に絵が一枚かかっています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-267",
   "level": "beginner",
   "formula": "[Place] + 门口 + 有 + [Noun]",
   "pinyin": "[Place] + ménkǒu yǒu + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Place、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place、Noun",
    "es": "Rellena el hueco con tus palabras: Place、Noun",
    "ja": "空欄に自分の言葉を入れる：Place、Noun"
   },
   "nuance": {
    "en": "There is something at the entrance of a place.",
    "ko": "~입구에 ~이 있어요.",
    "es": "Hay algo en la entrada del lugar.",
    "ja": "〜の入り口に〜がある。"
   },
   "ex": [
    {
     "h": "学校门口有一家文具店。",
     "p": "Xuéxiào ménkǒu yǒu yì jiā wénjùdiàn.",
     "t": {
      "en": "There's a stationery shop at the school gate.",
      "ko": "학교 입구에 문구점이 있어요.",
      "es": "En la puerta de la escuela hay una papelería.",
      "ja": "学校の入り口に文房具屋があります。"
     }
    },
    {
     "h": "医院门口有很多出租车。",
     "p": "Yīyuàn ménkǒu yǒu hěn duō chūzūchē.",
     "t": {
      "en": "There are many taxis at the hospital entrance.",
      "ko": "병원 입구에 택시가 아주 많아요.",
      "es": "En la entrada del hospital hay muchos taxis.",
      "ja": "病院の入り口にタクシーがたくさんいます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-268",
   "level": "beginner",
   "formula": "[Place] + 里 + 有 + [Noun]",
   "pinyin": "[Place] + lǐ yǒu + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Place、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place、Noun",
    "es": "Rellena el hueco con tus palabras: Place、Noun",
    "ja": "空欄に自分の言葉を入れる：Place、Noun"
   },
   "nuance": {
    "en": "Inside a place there is something.",
    "ko": "~안에 ~이 있어요.",
    "es": "Dentro de un lugar hay algo.",
    "ja": "〜の中に〜がある。"
   },
   "ex": [
    {
     "h": "房间里有两张床。",
     "p": "Fángjiān lǐ yǒu liǎng zhāng chuáng.",
     "t": {
      "en": "There are two beds in the room.",
      "ko": "방 안에 침대가 두 개 있어요.",
      "es": "Hay dos camas en la habitación.",
      "ja": "部屋の中にベッドが二つあります。"
     }
    },
    {
     "h": "冰箱里有一些水果。",
     "p": "Bīngxiāng lǐ yǒu yìxiē shuǐguǒ.",
     "t": {
      "en": "There's some fruit in the fridge.",
      "ko": "냉장고 안에 과일이 좀 있어요.",
      "es": "Hay algo de fruta en la nevera.",
      "ja": "冷蔵庫の中に果物が少しあります。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-269",
   "level": "beginner",
   "formula": "[Noun] + 中间 + 有 + [Noun]",
   "pinyin": "[Noun] + zhōngjiān yǒu + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Noun",
    "es": "Rellena el hueco con tus palabras: Noun、Noun",
    "ja": "空欄に自分の言葉を入れる：Noun、Noun"
   },
   "nuance": {
    "en": "There is something in the middle.",
    "ko": "가운데에 ~이 있어요.",
    "es": "En el centro hay algo.",
    "ja": "真ん中に〜がある。"
   },
   "ex": [
    {
     "h": "桌子中间有一盘花。",
     "p": "Zhuōzi zhōngjiān yǒu yì pán huā.",
     "t": {
      "en": "There's a plate of flowers in the middle of the table.",
      "ko": "탁자 가운데에 화분이 있어요.",
      "es": "En el centro de la mesa hay un cuenco de flores.",
      "ja": "テーブルの真ん中に花の鉢があります。"
     }
    },
    {
     "h": "两个房子中间有一棵树。",
     "p": "Liǎng ge fángzi zhōngjiān yǒu yì kē shù.",
     "t": {
      "en": "There is a tree between the two houses.",
      "ko": "두 집 사이에 나무 한 그루가 있어요.",
      "es": "Entre las dos casas hay un árbol.",
      "ja": "二つの家の間に木が一本あります。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-270",
   "level": "beginner",
   "formula": "跟 + [Person] + 一样 + [Adj]",
   "pinyin": "[Person] + gēn + [Person] + yíyàng + [Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Adj",
    "es": "Rellena el hueco con tus palabras: Person、Adj",
    "ja": "空欄に自分の言葉を入れる：Person、Adj"
   },
   "nuance": {
    "en": "Just as ... as someone.",
    "ko": "~와 똑같이 ~하다고 말해요.",
    "es": "Tan ... como alguien.",
    "ja": "〜と同じくらい〜だ。"
   },
   "ex": [
    {
     "h": "妹妹跟我一样高。",
     "p": "Mèimei gēn wǒ yíyàng gāo.",
     "t": {
      "en": "My little sister is as tall as me.",
      "ko": "여동생은 저와 키가 같아요.",
      "es": "Mi hermana es tan alta como yo.",
      "ja": "妹は私と同じ背の高さです。"
     }
    },
    {
     "h": "他跟他爸爸一样忙。",
     "p": "Tā gēn tā bàba yíyàng máng.",
     "t": {
      "en": "He is as busy as his father.",
      "ko": "그는 아빠처럼 바빠요.",
      "es": "Está tan ocupado como su padre.",
      "ja": "彼はお父さんと同じくらい忙しいです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-271",
   "level": "beginner",
   "formula": "比 + [Noun] + 还 + [Adj]",
   "pinyin": "bǐ + [Noun] + hái + [Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Adj",
    "es": "Rellena el hueco con tus palabras: Noun、Adj",
    "ja": "空欄に自分の言葉を入れる：Noun、Adj"
   },
   "nuance": {
    "en": "Even more ... than something.",
    "ko": "~보다 더 ~하다고 강조해요.",
    "es": "Aún más ... que algo.",
    "ja": "〜よりさらに〜だ。"
   },
   "ex": [
    {
     "h": "今天比昨天还热。",
     "p": "Jīntiān bǐ zuótiān hái rè.",
     "t": {
      "en": "Today is even hotter than yesterday.",
      "ko": "오늘은 어제보다 더 더워요.",
      "es": "Hoy hace aún más calor que ayer.",
      "ja": "今日は昨日よりさらに暑いです。"
     }
    },
    {
     "h": "他比我想象的还能干。",
     "p": "Tā bǐ wǒ xiǎngxiàng de hái nénggàn.",
     "t": {
      "en": "He's even more capable than I imagined.",
      "ko": "그는 제가 생각한 것보다 더 유능해요.",
      "es": "Es aún más capaz de lo que imaginaba.",
      "ja": "彼は想像よりさらに有能です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-272",
   "level": "beginner",
   "formula": "[Adj] + 得 + 不得了",
   "pinyin": "[Adj] + de bùdéliǎo",
   "slot": {
    "en": "Fill the slot with your own words: Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Adj",
    "es": "Rellena el hueco con tus palabras: Adj",
    "ja": "空欄に自分の言葉を入れる：Adj"
   },
   "nuance": {
    "en": "Extremely ... (spoken).",
    "ko": "매우 ~하다는 구어 표현.",
    "es": "Extremadamente...",
    "ja": "ものすごく〜だ。"
   },
   "ex": [
    {
     "h": "今天冷得不得了。",
     "p": "Jīntiān lěng de bùdéliǎo.",
     "t": {
      "en": "It's extremely cold today.",
      "ko": "오늘 엄청 추워요.",
      "es": "Hoy hace un frío terrible.",
      "ja": "今日はものすごく寒いです。"
     }
    },
    {
     "h": "他高兴得不得了。",
     "p": "Tā gāoxìng de bùdéliǎo.",
     "t": {
      "en": "He's overjoyed.",
      "ko": "그는 엄청 기뻐해요.",
      "es": "Está contentísimo.",
      "ja": "彼はものすごく喜んでいます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-273",
   "level": "beginner",
   "formula": "[Number] + 个 + [Noun] + 里 + 最 + [Adj] + 的",
   "pinyin": "[Number] + ge + [Noun] + lǐ + zuì + [Adj] + de",
   "slot": {
    "en": "Fill the slot with your own words: Number、Noun、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Number、Noun、Adj",
    "es": "Rellena el hueco con tus palabras: Number、Noun、Adj",
    "ja": "空欄に自分の言葉を入れる：Number、Noun、Adj"
   },
   "nuance": {
    "en": "The most ... among a number of things.",
    "ko": "여러 ~ 중에 가장 ~한 것.",
    "es": "El más ... entre varios.",
    "ja": "いくつかの中で一番〜なもの。"
   },
   "ex": [
    {
     "h": "三个里面最好吃的。",
     "p": "Sān ge lǐmiàn zuì hǎochī de.",
     "t": {
      "en": "The tastiest of the three.",
      "ko": "세 개 중에 제일 맛있는 거요.",
      "es": "El más rico de los tres.",
      "ja": "三つの中で一番おいしいもの。"
     }
    },
    {
     "h": "十个人里最高的。",
     "p": "Shí ge rén lǐ zuì gāo de.",
     "t": {
      "en": "The tallest of the ten people.",
      "ko": "열 명 중에 제일 키 큰 사람.",
      "es": "El más alto de las diez personas.",
      "ja": "十人の中で一番背が高い人。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-274",
   "level": "beginner",
   "formula": "每 + [Time] + [Verb]",
   "pinyin": "měi + [Time] + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Time、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Time、Verb",
    "es": "Rellena el hueco con tus palabras: Time、Verb",
    "ja": "空欄に自分の言葉を入れる：Time、Verb"
   },
   "nuance": {
    "en": "Do something every (time period).",
    "ko": "~마다 ~해요.",
    "es": "Hacer algo cada...",
    "ja": "〜ごとに〜する。"
   },
   "ex": [
    {
     "h": "每天我都喝咖啡。",
     "p": "Měitiān wǒ dōu hē kāfēi.",
     "t": {
      "en": "I drink coffee every day.",
      "ko": "매일 커피를 마셔요.",
      "es": "Tomo café todos los días.",
      "ja": "毎日コーヒーを飲みます。"
     }
    },
    {
     "h": "每周去一次超市。",
     "p": "Měi zhōu qù yí cì chāoshì.",
     "t": {
      "en": "I go to the supermarket once a week.",
      "ko": "매주 한 번 마트에 가요.",
      "es": "Voy al supermercado una vez por semana.",
      "ja": "毎週一度スーパーへ行きます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-275",
   "level": "beginner",
   "formula": "以前 + [Sentence]",
   "pinyin": "[Time] + yǐqián + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Before a time in the past.",
    "ko": "~전에는 ~했다고 말해요.",
    "es": "Antes de tal momento...",
    "ja": "〜の前は…していた。"
   },
   "ex": [
    {
     "h": "以前我不会开车。",
     "p": "Yǐqián wǒ bú huì kāichē.",
     "t": {
      "en": "I couldn't drive before.",
      "ko": "예전에는 운전을 못 했어요.",
      "es": "Antes no sabía conducir.",
      "ja": "以前は運転ができませんでした。"
     }
    },
    {
     "h": "以前这里是一家书店。",
     "p": "Yǐqián zhèlǐ shì yì jiā shūdiàn.",
     "t": {
      "en": "This used to be a bookstore.",
      "ko": "예전에 여기는 서점이었어요.",
      "es": "Antes esto era una librería.",
      "ja": "以前ここは書店でした。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-276",
   "level": "beginner",
   "formula": "原来 + [Sentence]",
   "pinyin": "yuánlái + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Realize something all along.",
    "ko": "알고 보니 ~였다고 말해요.",
    "es": "Resulta que...",
    "ja": "実は〜だったと気づく。"
   },
   "ex": [
    {
     "h": "原来你也住在上海！",
     "p": "Yuánlái nǐ yě zhù zài Shànghǎi!",
     "t": {
      "en": "So you live in Shanghai too!",
      "ko": "알고 보니 당신도 상하이에 사는군요!",
      "es": "¡Así que tú también vives en Shanghái!",
      "ja": "なんだ、あなたも上海に住んでいたんですね！"
     }
    },
    {
     "h": "原来他是我的老乡。",
     "p": "Yuánlái tā shì wǒ de lǎoxiāng.",
     "t": {
      "en": "Turns out he's from my hometown.",
      "ko": "알고 보니 그도 제 고향 사람이었어요.",
      "es": "Resulta que él es de mi pueblo.",
      "ja": "実は彼も私の故郷の人でした。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-277",
   "level": "beginner",
   "formula": "一开始 + [Sentence]",
   "pinyin": "yì kāishǐ + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "At the very beginning...",
    "ko": "처음에는 ~였다고 말해요.",
    "es": "Al principio...",
    "ja": "最初は〜だった。"
   },
   "ex": [
    {
     "h": "一开始我一个字都不认识。",
     "p": "Yì kāishǐ wǒ yí ge zì dōu bú rènshi.",
     "t": {
      "en": "At the start I didn't know a single character.",
      "ko": "처음에는 한 글자도 몰랐어요.",
      "es": "Al principio no conocía ni un carácter.",
      "ja": "最初は一字も分かりませんでした。"
     }
    },
    {
     "h": "一开始有点紧张。",
     "p": "Yì kāishǐ yǒudiǎn jǐnzhāng.",
     "t": {
      "en": "I was a bit nervous at first.",
      "ko": "처음에는 좀 긴장했어요.",
      "es": "Al principio estaba algo nervioso.",
      "ja": "最初は少し緊張しました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-278",
   "level": "beginner",
   "formula": "后来 + [Sentence]",
   "pinyin": "hòulái + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Later something happened.",
    "ko": "그 뒤에 ~했다고 말해요.",
    "es": "Más tarde...",
    "ja": "その後〜した。"
   },
   "ex": [
    {
     "h": "后来我慢慢习惯了。",
     "p": "Hòulái wǒ mànmàn xíguàn le.",
     "t": {
      "en": "Later I slowly got used to it.",
      "ko": "그 뒤로 차츰 익숙해졌어요.",
      "es": "Más tarde me acostumbré poco a poco.",
      "ja": "その後少しずつ慣れました。"
     }
    },
    {
     "h": "后来我们换了新的房子。",
     "p": "Hòulái wǒmen huànle xīn de fángzi.",
     "t": {
      "en": "Later we moved to a new place.",
      "ko": "나중에 우리는 새 집으로 옮겼어요.",
      "es": "Más tarde cambiamos a una casa nueva.",
      "ja": "その後私たちは新しい家に引っ越しました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-279",
   "level": "beginner",
   "formula": "现在 + [Sentence] + 了",
   "pinyin": "xiànzài + [Sentence] + le",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Now things have changed (with 了).",
    "ko": "이제 ~하게 됐다고 말해요.",
    "es": "Ahora ya ha cambiado.",
    "ja": "今はもう〜になった。"
   },
   "ex": [
    {
     "h": "现在我能看懂菜单了。",
     "p": "Xiànzài wǒ néng kàndǒng càidān le.",
     "t": {
      "en": "Now I can read the menu.",
      "ko": "이제 메뉴를 읽을 수 있어요.",
      "es": "Ahora ya puedo leer el menú.",
      "ja": "今はメニューが読めるようになりました。"
     }
    },
    {
     "h": "现在天气凉快了。",
     "p": "Xiànzài tiānqì liángkuai le.",
     "t": {
      "en": "Now the weather has cooled down.",
      "ko": "이제 날씨가 선선해졌어요.",
      "es": "Ahora el tiempo se ha refrescado.",
      "ja": "今は天気が涼しくなりました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-280",
   "level": "beginner",
   "formula": "[Noun] + 是 + [Number] + 块 + [Number] + 毛",
   "pinyin": "[Noun] + shì + [Number] + kuài + [Number] + máo",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Number、Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Number、Number",
    "es": "Rellena el hueco con tus palabras: Noun、Number、Number",
    "ja": "空欄に自分の言葉を入れる：Noun、Number、Number"
   },
   "nuance": {
    "en": "Say a price in yuan and jiao.",
    "ko": "가격을 위안·마오로 말해요.",
    "es": "Decir un precio en yuanes y jiao.",
    "ja": "元と角で値段を言う。"
   },
   "ex": [
    {
     "h": "这个西瓜是八块五毛。",
     "p": "Zhège xīguā shì bā kuài wǔ máo.",
     "t": {
      "en": "This watermelon is 8.5 yuan.",
      "ko": "이 수박은 8위안 5마오예요.",
      "es": "Esta sandía cuesta 8,50 yuanes.",
      "ja": "このスイカは8元5角です。"
     }
    },
    {
     "h": "一杯奶茶是十二块五毛。",
     "p": "Yì bēi nǎichá shì shí'èr kuài wǔ máo.",
     "t": {
      "en": "One milk tea is 12.5 yuan.",
      "ko": "밀크티 한 잔은 12위안 5마오예요.",
      "es": "Un té con leche cuesta 12,50 yuanes.",
      "ja": "ミルクティー一杯は12元5角です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-281",
   "level": "beginner",
   "formula": "一共 + [Number] + 块",
   "pinyin": "yígòng + [Number] + kuài",
   "slot": {
    "en": "Fill the slot with your own words: Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: Number",
    "es": "Rellena el hueco con tus palabras: Number",
    "ja": "空欄に自分の言葉を入れる：Number"
   },
   "nuance": {
    "en": "The total is ... yuan.",
    "ko": "모두 ~위안이라고 말해요.",
    "es": "En total son ... yuanes.",
    "ja": "全部で〜元です。"
   },
   "ex": [
    {
     "h": "一共三十块，谢谢。",
     "p": "Yígòng sānshí kuài, xièxie.",
     "t": {
      "en": "Thirty yuan in total, thanks.",
      "ko": "모두 30위안이에요, 감사합니다.",
      "es": "En total treinta yuanes, gracias.",
      "ja": "全部で三十元です、ありがとう。"
     }
    },
    {
     "h": "一共五个人，刚好。",
     "p": "Yígòng wǔ ge rén, gānghǎo.",
     "t": {
      "en": "Five people in total — perfect.",
      "ko": "모두 다섯 명이에요, 딱 맞아요.",
      "es": "Cinco personas en total, justo.",
      "ja": "全部で五人、ちょうどいいです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-282",
   "level": "beginner",
   "formula": "还剩 + [Number] + 块",
   "pinyin": "hái shèng + [Number] + kuài",
   "slot": {
    "en": "Fill the slot with your own words: Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: Number",
    "es": "Rellena el hueco con tus palabras: Number",
    "ja": "空欄に自分の言葉を入れる：Number"
   },
   "nuance": {
    "en": "There's ... yuan left.",
    "ko": "아직 ~위안 남았다고 말해요.",
    "es": "Quedan ... yuanes.",
    "ja": "まだ〜元残っている。"
   },
   "ex": [
    {
     "h": "钱包里还剩五十块。",
     "p": "Qiánbāo lǐ hái shèng wǔshí kuài.",
     "t": {
      "en": "There's still fifty yuan left in the wallet.",
      "ko": "지갑에 아직 50위안이 남았어요.",
      "es": "Aún quedan cincuenta yuanes en la cartera.",
      "ja": "財布にまだ五十元残っています。"
     }
    },
    {
     "h": "只剩一百块了，得省着花。",
     "p": "Zhǐ shèng yìbǎi kuài le, děi shěngzhe huā.",
     "t": {
      "en": "Only a hundred yuan left — we need to spend carefully.",
      "ko": "이제 100위안만 남아서 알뜰히 써야 해요.",
      "es": "Solo quedan cien yuanes, hay que gastar con cuidado.",
      "ja": "もう百元しか残っていない、節約しないと。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-283",
   "level": "beginner",
   "formula": "找 + [Person] + [Number] + 块",
   "pinyin": "zhǎo + [Person] + [Number] + kuài",
   "slot": {
    "en": "Fill the slot with your own words: Person、Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Number",
    "es": "Rellena el hueco con tus palabras: Person、Number",
    "ja": "空欄に自分の言葉を入れる：Person、Number"
   },
   "nuance": {
    "en": "Give change to someone.",
    "ko": "누구에게 ~위안 거스름돈을 주다.",
    "es": "Dar el cambio a alguien.",
    "ja": "誰かに〜元のおつりを渡す。"
   },
   "ex": [
    {
     "h": "老板找我五块。",
     "p": "Lǎobǎn zhǎo wǒ wǔ kuài.",
     "t": {
      "en": "The shopkeeper gave me five yuan change.",
      "ko": "사장님이 제게 5위안을 거슬러 줬어요.",
      "es": "El tendero me devolvió cinco yuanes.",
      "ja": "店主が五元のおつりをくれました。"
     }
    },
    {
     "h": "收银员找错了钱。",
     "p": "Shōuyínyuán zhǎo cuò le qián.",
     "t": {
      "en": "The cashier gave the wrong change.",
      "ko": "계산원이 거스름돈을 잘못 줬어요.",
      "es": "El cajero dio mal el cambio.",
      "ja": "レジ係がおつりを間違えました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-284",
   "level": "beginner",
   "formula": "太贵了，便宜 + [Number] + 块吧",
   "pinyin": "tài guì le, piányi + [Number] + kuài ba",
   "slot": {
    "en": "Fill the slot with your own words: Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: Number",
    "es": "Rellena el hueco con tus palabras: Number",
    "ja": "空欄に自分の言葉を入れる：Number"
   },
   "nuance": {
    "en": "Bargain: too pricey, knock off ... yuan.",
    "ko": "너무 비싸니 ~위안 깎아 달라고 해요.",
    "es": "Regatear: es caro, rebaja ... yuanes.",
    "ja": "高すぎるので〜元まけてと交渉する。"
   },
   "ex": [
    {
     "h": "太贵了，便宜十块吧。",
     "p": "Tài guì le, piányi shí kuài ba.",
     "t": {
      "en": "That's too expensive — knock off ten yuan.",
      "ko": "너무 비싸요, 10위안 깎아 주세요.",
      "es": "Es muy caro, rebaje diez yuanes.",
      "ja": "高すぎます、十元まけてください。"
     }
    },
    {
     "h": "太贵了，便宜五块吧。",
     "p": "Tài guì le, piányi wǔ kuài ba.",
     "t": {
      "en": "Too expensive — make it five yuan less.",
      "ko": "너무 비싸요, 5위안 빼 주세요.",
      "es": "Muy caro, quítele cinco yuanes.",
      "ja": "高すぎます、五元引いてください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-285",
   "level": "beginner",
   "formula": "就当 + [Verb]",
   "pinyin": "jiù dāng + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Just treat it as ...",
    "ko": "그냥 ~라고 생각해요.",
    "es": "Considéralo como...",
    "ja": "〜だと思ってください。"
   },
   "ex": [
    {
     "h": "你就当没听见吧。",
     "p": "Nǐ jiù dāng méi tīngjiàn ba.",
     "t": {
      "en": "Just pretend you didn't hear it.",
      "ko": "그냥 못 들은 걸로 해요.",
      "es": "Haz como que no lo oíste.",
      "ja": "聞かなかったことにして。"
     }
    },
    {
     "h": "就当是帮我一个忙吧。",
     "p": "Jiù dāng shì bāng wǒ yí ge máng ba.",
     "t": {
      "en": "Just treat it as doing me a favor.",
      "ko": "그냥 제 부탁 하나 들어주는 셈 쳐요.",
      "es": "Considéralo un favor.",
      "ja": "私の頼みを一つ聞くと思って。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-286",
   "level": "beginner",
   "formula": "拿 + [Noun] + 给 + [Person]",
   "pinyin": "ná + [Noun] + gěi + [Person]",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Person",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Person",
    "es": "Rellena el hueco con tus palabras: Noun、Person",
    "ja": "空欄に自分の言葉を入れる：Noun、Person"
   },
   "nuance": {
    "en": "Bring something to someone.",
    "ko": "무언가를 가져다 ~에게 주다.",
    "es": "Llevar algo a alguien.",
    "ja": "何かを持って〜に渡す。"
   },
   "ex": [
    {
     "h": "请把菜单拿给我。",
     "p": "Qǐng bǎ càidān ná gěi wǒ.",
     "t": {
      "en": "Please bring me the menu.",
      "ko": "메뉴 좀 가져다 주세요.",
      "es": "Tráigame el menú, por favor.",
      "ja": "メニューを持ってきてください。"
     }
    },
    {
     "h": "他拿了一杯水给我。",
     "p": "Tā nále yì bēi shuǐ gěi wǒ.",
     "t": {
      "en": "He brought me a glass of water.",
      "ko": "그는 물 한 잔을 가져다 나에게 줬어요.",
      "es": "Me trajo un vaso de agua.",
      "ja": "彼は水を一杯持ってきてくれました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-287",
   "level": "beginner",
   "formula": "借给 + [Person] + [Noun]",
   "pinyin": "jiè gěi + [Person] + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Noun",
    "es": "Rellena el hueco con tus palabras: Person、Noun",
    "ja": "空欄に自分の言葉を入れる：Person、Noun"
   },
   "nuance": {
    "en": "Lend something to someone.",
    "ko": "누구에게 무엇을 빌려주다.",
    "es": "Prestar algo a alguien.",
    "ja": "誰かに何を貸す。"
   },
   "ex": [
    {
     "h": "我把书借给朋友了。",
     "p": "Wǒ bǎ shū jiè gěi péngyou le.",
     "t": {
      "en": "I lent my friend the book.",
      "ko": "책을 친구에게 빌려줬어요.",
      "es": "Le presté el libro a mi amigo.",
      "ja": "本を友達に貸しました。"
     }
    },
    {
     "h": "能借给我一支笔吗？",
     "p": "Néng jiè gěi wǒ yì zhī bǐ ma?",
     "t": {
      "en": "Could you lend me a pen?",
      "ko": "펜 한 자루 빌려 줄 수 있어요?",
      "es": "¿Me prestas un bolígrafo?",
      "ja": "ペンを一本貸してもらえますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-288",
   "level": "beginner",
   "formula": "送 + 给 + [Person]",
   "pinyin": "sòng gěi + [Person]",
   "slot": {
    "en": "Fill the slot with your own words: Person",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person",
    "es": "Rellena el hueco con tus palabras: Person",
    "ja": "空欄に自分の言葉を入れる：Person"
   },
   "nuance": {
    "en": "Give something to someone (as a gift).",
    "ko": "누구에게 선물을 주다.",
    "es": "Regalar a alguien.",
    "ja": "誰かに贈り物を渡す。"
   },
   "ex": [
    {
     "h": "这个礼物送给你。",
     "p": "Zhège lǐwù sòng gěi nǐ.",
     "t": {
      "en": "This gift is for you.",
      "ko": "이 선물을 너에게 줄게.",
      "es": "Este regalo es para ti.",
      "ja": "このプレゼントをあなたにあげます。"
     }
    },
    {
     "h": "他把花送给了妈妈。",
     "p": "Tā bǎ huā sòng gěi le māma.",
     "t": {
      "en": "He gave the flowers to his mom.",
      "ko": "그는 꽃을 엄마에게 드렸어요.",
      "es": "Le dio las flores a su madre.",
      "ja": "彼は花をお母さんに贈りました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-289",
   "level": "beginner",
   "formula": "帮 + [Person] + 拿 + [Noun]",
   "pinyin": "bāng + [Person] + ná + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Noun",
    "es": "Rellena el hueco con tus palabras: Person、Noun",
    "ja": "空欄に自分の言葉を入れる：Person、Noun"
   },
   "nuance": {
    "en": "Help someone carry something.",
    "ko": "누구를 대신해 무언가를 들다.",
    "es": "Ayudar a alguien a llevar algo.",
    "ja": "誰かの代わりに何かを持つ。"
   },
   "ex": [
    {
     "h": "我帮你拿包吧。",
     "p": "Wǒ bāng nǐ ná bāo ba.",
     "t": {
      "en": "Let me carry your bag.",
      "ko": "가방 들어 드릴게요.",
      "es": "Te llevo el bolso.",
      "ja": "かばんを持ちましょうか。"
     }
    },
    {
     "h": "他帮我拿了一个箱子。",
     "p": "Tā bāng wǒ nále yí ge xiāngzi.",
     "t": {
      "en": "He carried a box for me.",
      "ko": "그는 제 대신 상자를 하나 들어 줬어요.",
      "es": "Me llevó una caja.",
      "ja": "彼は私の代わりに箱を持ってくれました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-290",
   "level": "beginner",
   "formula": "把 + [Noun] + 给 + [Person]",
   "pinyin": "bǎ + [Noun] + gěi + [Person]",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Person",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Person",
    "es": "Rellena el hueco con tus palabras: Noun、Person",
    "ja": "空欄に自分の言葉を入れる：Noun、Person"
   },
   "nuance": {
    "en": "Hand something over to someone.",
    "ko": "무언가를 누구에게 건너다.",
    "es": "Entregar algo a alguien.",
    "ja": "何かを誰かに渡す。"
   },
   "ex": [
    {
     "h": "请把钥匙给前台。",
     "p": "Qǐng bǎ yàoshi gěi qiántái.",
     "t": {
      "en": "Please give the key to reception.",
      "ko": "열쇠를 프런트에 맡겨 주세요.",
      "es": "Entregue la llave en recepción.",
      "ja": "鍵をフロントに渡してください。"
     }
    },
    {
     "h": "把钱给司机就行。",
     "p": "Bǎ qián gěi sījī jiù xíng.",
     "t": {
      "en": "Just give the money to the driver.",
      "ko": "돈을 기사님에게 주면 돼요.",
      "es": "Solo dele el dinero al conductor.",
      "ja": "お金を運転手に渡せばいい。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-291",
   "level": "beginner",
   "formula": "请 + [Person] + 吃 + [Noun]",
   "pinyin": "qǐng + [Person] + chī + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Noun",
    "es": "Rellena el hueco con tus palabras: Person、Noun",
    "ja": "空欄に自分の言葉を入れる：Person、Noun"
   },
   "nuance": {
    "en": "Treat someone to something to eat.",
    "ko": "누구에게 무엇을 사다 주다.",
    "es": "Invitar a alguien a comer algo.",
    "ja": "誰かに何かをごちそうする。"
   },
   "ex": [
    {
     "h": "今天我请你吃火锅。",
     "p": "Jīntiān wǒ qǐng nǐ chī huǒguō.",
     "t": {
      "en": "Today I'm treating you to hot pot.",
      "ko": "오늘 제가 훠궈를 살게요.",
      "es": "Hoy te invito a una olla caliente.",
      "ja": "今日は火鍋をごちそうします。"
     }
    },
    {
     "h": "他请我吃了一顿大餐。",
     "p": "Tā qǐng wǒ chīle yí dùn dàcān.",
     "t": {
      "en": "He treated me to a big meal.",
      "ko": "그가 저에게 성대한 한 끼를 샀어요.",
      "es": "Me invitó a un gran banquete.",
      "ja": "彼は私に豪華な食事をごちそうしてくれました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-292",
   "level": "beginner",
   "formula": "[Verb] + 给 + 你 + 看",
   "pinyin": "[Verb] + gěi + nǐ + kàn",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Do something to show you.",
    "ko": "~해서 너에게 보여 주다.",
    "es": "Hacer algo para mostrártelo.",
    "ja": "〜して見せてあげる。"
   },
   "ex": [
    {
     "h": "这个我拍给你看。",
     "p": "Zhège wǒ pāi gěi nǐ kàn.",
     "t": {
      "en": "I'll take a photo of this to show you.",
      "ko": "이거 찍어서 보여 줄게.",
      "es": "Te lo fotografío para que lo veas.",
      "ja": "これを撮って見せてあげます。"
     }
    },
    {
     "h": "我把地址发给你看。",
     "p": "Wǒ bǎ dìzhǐ fā gěi nǐ kàn.",
     "t": {
      "en": "I'll send you the address to look at.",
      "ko": "주소를 보내서 보여 줄게요.",
      "es": "Te envío la dirección para que la veas.",
      "ja": "住所を送って見せてあげます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-293",
   "level": "beginner",
   "formula": "让 + [Person] + 等 + [Duration]",
   "pinyin": "ràng + [Person] + děng + [Duration]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Duration",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Duration",
    "es": "Rellena el hueco con tus palabras: Person、Duration",
    "ja": "空欄に自分の言葉を入れる：Person、Duration"
   },
   "nuance": {
    "en": "Make someone wait for a duration.",
    "ko": "누구를 얼마 동안 기다리게 하다.",
    "es": "Hacer esperar a alguien un tiempo.",
    "ja": "誰かを〜の間待たせる。"
   },
   "ex": [
    {
     "h": "不好意思，让你等了很久。",
     "p": "Bù hǎoyìsi, ràng nǐ děngle hěn jiǔ.",
     "t": {
      "en": "Sorry to keep you waiting so long.",
      "ko": "죄송해요, 오래 기다리게 했어요.",
      "es": "Perdón por hacerte esperar tanto.",
      "ja": "すみません、長く待たせました。"
     }
    },
    {
     "h": "别让客人等太久。",
     "p": "Bié ràng kèrén děng tài jiǔ.",
     "t": {
      "en": "Don't keep the guests waiting too long.",
      "ko": "손님을 너무 오래 기다리게 하지 마세요.",
      "es": "No hagas esperar mucho a los invitados.",
      "ja": "お客さんをあまり長く待たせないで。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-294",
   "level": "beginner",
   "formula": "叫 + [Person] + 来 + [Verb]",
   "pinyin": "jiào + [Person] + lái + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Verb",
    "es": "Rellena el hueco con tus palabras: Person、Verb",
    "ja": "空欄に自分の言葉を入れる：Person、Verb"
   },
   "nuance": {
    "en": "Call someone over to do something.",
    "ko": "누구를 불러서 ~하게 하다.",
    "es": "Llamar a alguien para que haga algo.",
    "ja": "誰かを呼んで〜させる。"
   },
   "ex": [
    {
     "h": "我叫师傅来修一下。",
     "p": "Wǒ jiào shīfu lái xiū yíxià.",
     "t": {
      "en": "I'll call the repairman to fix it.",
      "ko": "기사를 불러서 좀 고치게 할게요.",
      "es": "Llamo al técnico para que lo arregle.",
      "ja": "職人を呼んで直してもらいます。"
     }
    },
    {
     "h": "老板叫服务员来结账。",
     "p": "Lǎobǎn jiào fúwùyuán lái jiézhàng.",
     "t": {
      "en": "The boss called the waiter to take the bill.",
      "ko": "사장님이 종업원을 불러 계산하게 했어요.",
      "es": "El jefe llamó al camarero para cobrar.",
      "ja": "店主は店員を呼んで会計させました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-295",
   "level": "beginner",
   "formula": "把 + [Noun] + [Verb] + 完",
   "pinyin": "bǎ + [Noun] + [Verb] + wán",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Verb",
    "es": "Rellena el hueco con tus palabras: Noun、Verb",
    "ja": "空欄に自分の言葉を入れる：Noun、Verb"
   },
   "nuance": {
    "en": "Finish doing something (把-construction).",
    "ko": "무언가를 다 ~해 버리다.",
    "es": "Terminar de hacer algo con 把.",
    "ja": "何かを〜し終える。"
   },
   "ex": [
    {
     "h": "把作业写完再玩。",
     "p": "Bǎ zuòyè xiěwán zài wán.",
     "t": {
      "en": "Finish your homework before playing.",
      "ko": "숙제를 다 쓰고 나서 놀아요.",
      "es": "Termina los deberes antes de jugar.",
      "ja": "宿題を書き終えてから遊びなさい。"
     }
    },
    {
     "h": "把饭吃完，别浪费。",
     "p": "Bǎ fàn chīwán, bié làngfèi.",
     "t": {
      "en": "Finish your food, don't waste it.",
      "ko": "밥을 다 먹어요, 낭비하지 마세요.",
      "es": "Acábate la comida, no desperdicies.",
      "ja": "ご飯を食べきって、無駄にしないで。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-296",
   "level": "beginner",
   "formula": "别忘了 + [Verb]",
   "pinyin": "bié wàng le + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Don't forget to do something.",
    "ko": "~하는 걸 잊지 마세요.",
    "es": "No olvides hacer algo.",
    "ja": "〜するのを忘れないで。"
   },
   "ex": [
    {
     "h": "别忘了带伞。",
     "p": "Bié wàng le dài sǎn.",
     "t": {
      "en": "Don't forget to bring an umbrella.",
      "ko": "우산 챙기는 거 잊지 마세요.",
      "es": "No olvides llevar paraguas.",
      "ja": "傘を持っていくのを忘れないで。"
     }
    },
    {
     "h": "别忘了明天开会。",
     "p": "Bié wàng le míngtiān kāihuì.",
     "t": {
      "en": "Don't forget the meeting tomorrow.",
      "ko": "내일 회의 있는 거 잊지 마세요.",
      "es": "No olvides la reunión de mañana.",
      "ja": "明日会議があるのを忘れないで。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-297",
   "level": "beginner",
   "formula": "记得 + [Verb]",
   "pinyin": "jìde + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Remember to do something.",
    "ko": "~하는 걸 기억하세요.",
    "es": "Acuérdate de hacer algo.",
    "ja": "〜するのを覚えておいて。"
   },
   "ex": [
    {
     "h": "记得吃药。",
     "p": "Jìde chī yào.",
     "t": {
      "en": "Remember to take your medicine.",
      "ko": "약 먹는 거 잊지 마세요.",
      "es": "Acuérdate de tomar la medicina.",
      "ja": "薬を飲むのを忘れないで。"
     }
    },
    {
     "h": "记得关灯。",
     "p": "Jìde guāndēng.",
     "t": {
      "en": "Remember to turn off the light.",
      "ko": "불 끄는 거 기억하세요.",
      "es": "Acuérdate de apagar la luz.",
      "ja": "電気を消すのを忘れないで。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-298",
   "level": "beginner",
   "formula": "没想到 + [Sentence]",
   "pinyin": "méi xiǎngdào + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Didn't expect that...",
    "ko": "~할 줄은 몰랐다고 말해요.",
    "es": "No esperaba que...",
    "ja": "〜とは思わなかった。"
   },
   "ex": [
    {
     "h": "没想到这么快就到了。",
     "p": "Méi xiǎngdào zhème kuài jiù dào le.",
     "t": {
      "en": "I didn't expect to arrive so soon.",
      "ko": "이렇게 빨리 도착할 줄 몰랐어요.",
      "es": "No esperaba llegar tan pronto.",
      "ja": "こんなに早く着くとは思いませんでした。"
     }
    },
    {
     "h": "没想到今天这么多人。",
     "p": "Méi xiǎngdào jīntiān zhème duō rén.",
     "t": {
      "en": "I didn't expect so many people today.",
      "ko": "오늘 이렇게 사람이 많을 줄 몰랐어요.",
      "es": "No esperaba tanta gente hoy.",
      "ja": "今日こんなに人が多いとは思いませんでした。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-299",
   "level": "beginner",
   "formula": "原来如此",
   "pinyin": "yuánlái rú cǐ",
   "slot": {
    "en": "Fill the slot with your own words: 原来如此",
    "ko": "빈칸에 알맞은 말을 넣으세요: 原来如此",
    "es": "Rellena el hueco con tus palabras: 原来如此",
    "ja": "空欄に自分の言葉を入れる：原来如此"
   },
   "nuance": {
    "en": "So that's how it is.",
    "ko": "아하, 그렇군요.",
    "es": "Ah, ya veo.",
    "ja": "なるほど、そうだったのか。"
   },
   "ex": [
    {
     "h": "原来如此，我明白了。",
     "p": "Yuánlái rúcǐ, wǒ míngbai le.",
     "t": {
      "en": "So that's how it is — now I understand.",
      "ko": "아, 그렇군요, 이해했어요.",
      "es": "Ah, ya veo, ahora entiendo.",
      "ja": "なるほど、分かりました。"
     }
    },
    {
     "h": "原来如此，怪不得你这么高兴。",
     "p": "Yuánlái rúcǐ, guàibude nǐ zhème gāoxìng.",
     "t": {
      "en": "So that's it — no wonder you're so happy.",
      "ko": "아, 그렇군요, 어쩐지 기뻐하더라.",
      "es": "Ah, por eso estabas tan contento.",
      "ja": "なるほど、だからそんなに喜んでいたんですね。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-300",
   "level": "beginner",
   "formula": "就是 + [Noun] + 啊",
   "pinyin": "jiù shì + [Noun] + a",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "It's just ... (emphatic).",
    "ko": "바로 ~라고 강조해요.",
    "es": "Es justamente...",
    "ja": "まさに〜だよ。"
   },
   "ex": [
    {
     "h": "他就是我们的新同事啊。",
     "p": "Tā jiùshì wǒmen de xīn tóngshì a.",
     "t": {
      "en": "He is our new colleague.",
      "ko": "그가 바로 우리의 새 동료예요.",
      "es": "Él es justamente nuestro nuevo compañero.",
      "ja": "彼がまさに私たちの新しい同僚です。"
     }
    },
    {
     "h": "这就是我们要找的地方啊。",
     "p": "Zhè jiùshì wǒmen yào zhǎo de dìfang a.",
     "t": {
      "en": "This is exactly the place we were looking for.",
      "ko": "여기가 바로 우리가 찾던 곳이에요.",
      "es": "Este es justamente el lugar que buscábamos.",
      "ja": "ここがまさに私たちが探していた場所です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-301",
   "level": "beginner",
   "formula": "[Verb] + 得 + 不 + [Adj]",
   "pinyin": "[Verb] + de bù + [Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Adj",
    "es": "Rellena el hueco con tus palabras: Verb、Adj",
    "ja": "空欄に自分の言葉を入れる：Verb、Adj"
   },
   "nuance": {
    "en": "Say an action is not done well.",
    "ko": "잘 안 된다고 말해요.",
    "es": "No se hace bien.",
    "ja": "上手くできないと表す。"
   },
   "ex": [
    {
     "h": "他写得不太整齐。",
     "p": "Tā xiě de bú tài zhěngqí.",
     "t": {
      "en": "He doesn't write very neatly.",
      "ko": "그는 글씨를 별로 반듯하게 못 써요.",
      "es": "No escribe muy ordenado.",
      "ja": "彼はあまりきれいに書けません。"
     }
    },
    {
     "h": "你说得不清楚，再说一遍。",
     "p": "Nǐ shuō de bù qīngchu, zài shuō yí biàn.",
     "t": {
      "en": "You didn't say it clearly — say it again.",
      "ko": "당신 말이 불분명하니 다시 말해 주세요.",
      "es": "No lo dijiste claro, repítelo.",
      "ja": "よく聞き取れないので、もう一度言ってください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-302",
   "level": "beginner",
   "formula": "[Noun] + 是 + [Noun] + 吗？",
   "pinyin": "[Noun] + shì + [Noun] + ma?",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Noun",
    "es": "Rellena el hueco con tus palabras: Noun、Noun",
    "ja": "空欄に自分の言葉を入れる：Noun、Noun"
   },
   "nuance": {
    "en": "Check whether something is something.",
    "ko": "무엇인지 맞는지 확인해요.",
    "es": "Confirmar si algo es algo.",
    "ja": "〜が〜かどうか確認する。"
   },
   "ex": [
    {
     "h": "这是你的手机吗？",
     "p": "Zhè shì nǐ de shǒujī ma?",
     "t": {
      "en": "Is this your phone?",
      "ko": "이거 당신 휴대폰이에요?",
      "es": "¿Es este tu móvil?",
      "ja": "これはあなたのスマホですか。"
     }
    },
    {
     "h": "你是老师吗？",
     "p": "Nǐ shì lǎoshī ma?",
     "t": {
      "en": "Are you a teacher?",
      "ko": "선생님이세요?",
      "es": "¿Es usted profesor?",
      "ja": "あなたは先生ですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-303",
   "level": "beginner",
   "formula": "[Place] + 有 + [Noun] + 还是 + [Noun]？",
   "pinyin": "[Place] + yǒu + [Noun] + háishi + [Noun]?",
   "slot": {
    "en": "Fill the slot with your own words: Place、Noun、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place、Noun、Noun",
    "es": "Rellena el hueco con tus palabras: Place、Noun、Noun",
    "ja": "空欄に自分の言葉を入れる：Place、Noun、Noun"
   },
   "nuance": {
    "en": "Ask which of two options a place has.",
    "ko": "두 선택지 중 어느 것인지 물어요.",
    "es": "Preguntar entre dos opciones.",
    "ja": "二つのうちどちらか尋ねる。"
   },
   "ex": [
    {
     "h": "这里有咖啡还是茶？",
     "p": "Zhèlǐ yǒu kāfēi háishi chá?",
     "t": {
      "en": "Do you have coffee or tea here?",
      "ko": "여기 커피 있어요, 차 있어요?",
      "es": "¿Hay café o té aquí?",
      "ja": "ここはコーヒーですか、お茶ですか。"
     }
    },
    {
     "h": "超市里有苹果还是香蕉？",
     "p": "Chāoshì lǐ yǒu píngguǒ háishi xiāngjiāo?",
     "t": {
      "en": "Does the supermarket have apples or bananas?",
      "ko": "마트에 사과가 있어요, 바나나가 있어요?",
      "es": "¿El supermercado tiene manzanas o plátanos?",
      "ja": "スーパーにはりんごですか、バナナですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-304",
   "level": "beginner",
   "formula": "[Verb] + 的时候，[Sentence]",
   "pinyin": "[Verb] + de shíhou, [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Sentence",
    "es": "Rellena el hueco con tus palabras: Verb、Sentence",
    "ja": "空欄に自分の言葉を入れる：Verb、Sentence"
   },
   "nuance": {
    "en": "When doing something, ...",
    "ko": "~할 때 ~해요.",
    "es": "Al hacer algo, ...",
    "ja": "〜するとき、…"
   },
   "ex": [
    {
     "h": "吃饭的时候不要看手机。",
     "p": "Chīfàn de shíhou búyào kàn shǒujī.",
     "t": {
      "en": "Don't look at your phone while eating.",
      "ko": "밥 먹을 때 휴대폰 보지 마세요.",
      "es": "No mires el móvil mientras comes.",
      "ja": "ご飯を食べるときはスマホを見ないで。"
     }
    },
    {
     "h": "开车的时候要小心。",
     "p": "Kāichē de shíhou yào xiǎoxīn.",
     "t": {
      "en": "Be careful when driving.",
      "ko": "운전할 때 조심해야 해요.",
      "es": "Ten cuidado al conducir.",
      "ja": "運転するときは気をつけて。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-305",
   "level": "beginner",
   "formula": "[Verb] + 以前，[Sentence]",
   "pinyin": "[Verb] + yǐqián, [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Sentence",
    "es": "Rellena el hueco con tus palabras: Verb、Sentence",
    "ja": "空欄に自分の言葉を入れる：Verb、Sentence"
   },
   "nuance": {
    "en": "Before doing something, ...",
    "ko": "~하기 전에 ~해요.",
    "es": "Antes de hacer algo, ...",
    "ja": "〜する前に、…"
   },
   "ex": [
    {
     "h": "出门以前要关窗。",
     "p": "Chūmén yǐqián yào guān chuāng.",
     "t": {
      "en": "Close the window before going out.",
      "ko": "외출하기 전에 창문을 닫아야 해요.",
      "es": "Cierra la ventana antes de salir.",
      "ja": "出かける前に窓を閉める。"
     }
    },
    {
     "h": "睡觉以前不要喝咖啡。",
     "p": "Shuìjiào yǐqián búyào hē kāfēi.",
     "t": {
      "en": "Don't drink coffee before bed.",
      "ko": "자기 전에 커피를 마시지 마세요.",
      "es": "No bebas café antes de dormir.",
      "ja": "寝る前にコーヒーを飲まないで。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-306",
   "level": "beginner",
   "formula": "才 + [Number] + 岁",
   "pinyin": "cái + [Number] + suì",
   "slot": {
    "en": "Fill the slot with your own words: Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: Number",
    "es": "Rellena el hueco con tus palabras: Number",
    "ja": "空欄に自分の言葉を入れる：Number"
   },
   "nuance": {
    "en": "Only that many years old.",
    "ko": "겨우 ~살밖에 안 됐다고 말해요.",
    "es": "Solo tiene ... años.",
    "ja": "まだ〜歳しかない。"
   },
   "ex": [
    {
     "h": "弟弟才五岁。",
     "p": "Dìdi cái wǔ suì.",
     "t": {
      "en": "My little brother is only five.",
      "ko": "남동생은 겨우 다섯 살이에요.",
      "es": "Mi hermano tiene solo cinco años.",
      "ja": "弟はまだ五歳です。"
     }
    },
    {
     "h": "她才十八岁就一个人出国了。",
     "p": "Tā cái shíbā suì jiù yí ge rén chūguó le.",
     "t": {
      "en": "At only eighteen she went abroad alone.",
      "ko": "그녀는 겨우 열여덟 살에 혼자 해외로 나갔어요.",
      "es": "Con solo dieciocho años se fue sola al extranjero.",
      "ja": "彼女はまだ十八歳で一人で海外へ行きました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-307",
   "level": "beginner",
   "formula": "有 + [Number] + 层 / 楼",
   "pinyin": "yǒu + [Number] + céng / lóu",
   "slot": {
    "en": "Fill the slot with your own words: Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: Number",
    "es": "Rellena el hueco con tus palabras: Number",
    "ja": "空欄に自分の言葉を入れる：Number"
   },
   "nuance": {
    "en": "Describe how many floors a building has.",
    "ko": "건물 층수를 말해요.",
    "es": "Describir cuántos pisos tiene un edificio.",
    "ja": "建物の階数を言う。"
   },
   "ex": [
    {
     "h": "这座楼有二十层。",
     "p": "Zhè zuò lóu yǒu èrshí céng.",
     "t": {
      "en": "This building has twenty floors.",
      "ko": "이 건물은 스무 층이에요.",
      "es": "Este edificio tiene veinte pisos.",
      "ja": "このビルは二十階建てです。"
     }
    },
    {
     "h": "我家住三楼。",
     "p": "Wǒ jiā zhù sān lóu.",
     "t": {
      "en": "My home is on the third floor.",
      "ko": "우리 집은 3층에 있어요.",
      "es": "Mi casa está en el tercer piso.",
      "ja": "私の家は三階です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-308",
   "level": "beginner",
   "formula": "[Noun] + 放在 + [Place]",
   "pinyin": "[Noun] + fàng zài + [Place]",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Place",
    "es": "Rellena el hueco con tus palabras: Noun、Place",
    "ja": "空欄に自分の言葉を入れる：Noun、Place"
   },
   "nuance": {
    "en": "Put something at a place.",
    "ko": "무언가를 어디에 두다.",
    "es": "Poner algo en un lugar.",
    "ja": "何かをどこに置く。"
   },
   "ex": [
    {
     "h": "钥匙放在桌子上。",
     "p": "Yàoshi fàng zài zhuōzi shàng.",
     "t": {
      "en": "The keys are on the table.",
      "ko": "열쇠는 탁자 위에 두세요.",
      "es": "Las llaves están en la mesa.",
      "ja": "鍵はテーブルの上に置く。"
     }
    },
    {
     "h": "手机放在包里。",
     "p": "Shǒujī fàng zài bāo lǐ.",
     "t": {
      "en": "The phone is in the bag.",
      "ko": "휴대폰은 가방 안에 둬요.",
      "es": "El móvil está en el bolso.",
      "ja": "スマホはかばんの中に入れる。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-309",
   "level": "beginner",
   "formula": "[Noun] + 挂在 + [Place]",
   "pinyin": "[Noun] + guà zài + [Place]",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Place",
    "es": "Rellena el hueco con tus palabras: Noun、Place",
    "ja": "空欄に自分の言葉を入れる：Noun、Place"
   },
   "nuance": {
    "en": "Hang something at a place.",
    "ko": "무언가를 어디에 걸다.",
    "es": "Colgar algo en un lugar.",
    "ja": "何かをどこに掛ける。"
   },
   "ex": [
    {
     "h": "衣服挂在衣柜里。",
     "p": "Yīfu guà zài yīguì lǐ.",
     "t": {
      "en": "The clothes hang in the wardrobe.",
      "ko": "옷은 옷장에 걸어요.",
      "es": "La ropa está colgada en el armario.",
      "ja": "服はクローゼットに掛ける。"
     }
    },
    {
     "h": "画挂在墙上。",
     "p": "Huà guà zài qiáng shàng.",
     "t": {
      "en": "The picture hangs on the wall.",
      "ko": "그림은 벽에 걸려 있어요.",
      "es": "El cuadro cuelga de la pared.",
      "ja": "絵は壁に掛けてある。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-310",
   "level": "beginner",
   "formula": "[Noun] + 写上 + [Text]",
   "pinyin": "[Noun] + xiě shàng + [Text]",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Text",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Text",
    "es": "Rellena el hueco con tus palabras: Noun、Text",
    "ja": "空欄に自分の言葉を入れる：Noun、Text"
   },
   "nuance": {
    "en": "Write text on something.",
    "ko": "무언가에 글자를 적다.",
    "es": "Escribir texto en algo.",
    "ja": "何かに文字を書き込む。"
   },
   "ex": [
    {
     "h": "请在这里写上你的名字。",
     "p": "Qǐng zài zhèlǐ xiě shàng nǐ de míngzi.",
     "t": {
      "en": "Please write your name here.",
      "ko": "여기에 이름을 적어 주세요.",
      "es": "Escriba aquí su nombre.",
      "ja": "ここに名前を書いてください。"
     }
    },
    {
     "h": "信封上写上地址。",
     "p": "Xìnfēng shàng xiě shàng dìzhǐ.",
     "t": {
      "en": "Write the address on the envelope.",
      "ko": "봉투에 주소를 적으세요.",
      "es": "Escriba la dirección en el sobre.",
      "ja": "封筒に住所を書く。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-311",
   "level": "beginner",
   "formula": "[Person] + 穿着 + [Clothes]",
   "pinyin": "[Person] + chuānzhe + [Clothes]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Clothes",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Clothes",
    "es": "Rellena el hueco con tus palabras: Person、Clothes",
    "ja": "空欄に自分の言葉を入れる：Person、Clothes"
   },
   "nuance": {
    "en": "Describe what someone is wearing now.",
    "ko": "지금 입고 있는 옷을 묘사해요.",
    "es": "Describir la ropa que lleva puesta.",
    "ja": "今着ている服を描写する。"
   },
   "ex": [
    {
     "h": "她穿着一条白色的裙子。",
     "p": "Tā chuānzhe yì tiáo báisè de qúnzi.",
     "t": {
      "en": "She's wearing a white skirt.",
      "ko": "그녀는 흰색 치마를 입고 있어요.",
      "es": "Lleva puesta una falda blanca.",
      "ja": "彼女は白いスカートを着ています。"
     }
    },
    {
     "h": "他穿着运动鞋。",
     "p": "Tā chuānzhe yùndòngxié.",
     "t": {
      "en": "He's wearing sneakers.",
      "ko": "그는 운동화를 신고 있어요.",
      "es": "Lleva zapatillas deportivas.",
      "ja": "彼はスニーカーを履いています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-312",
   "level": "beginner",
   "formula": "[Person] + 戴着 + [Accessory]",
   "pinyin": "[Person] + dàizhe + [Accessory]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Accessory",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Accessory",
    "es": "Rellena el hueco con tus palabras: Person、Accessory",
    "ja": "空欄に自分の言葉を入れる：Person、Accessory"
   },
   "nuance": {
    "en": "Describe an accessory someone is wearing now.",
    "ko": "지금 착용한 액세서리를 묘사해요.",
    "es": "Describir un accesorio que lleva puesto.",
    "ja": "今身につけている小物を描写する。"
   },
   "ex": [
    {
     "h": "她戴着一条围巾。",
     "p": "Tā dàizhe yì tiáo wéijīn.",
     "t": {
      "en": "She's wearing a scarf.",
      "ko": "그녀는 목도리를 하고 있어요.",
      "es": "Lleva una bufanda puesta.",
      "ja": "彼女はマフラーを巻いています。"
     }
    },
    {
     "h": "他戴着手表。",
     "p": "Tā dàizhe shǒubiǎo.",
     "t": {
      "en": "He's wearing a watch.",
      "ko": "그는 손목시계를 차고 있어요.",
      "es": "Lleva un reloj de pulsera.",
      "ja": "彼は腕時計をしています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-313",
   "level": "beginner",
   "formula": "[Food] + 吃起来 + [Adj]",
   "pinyin": "[Food] + chī qǐlái + [Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Food、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Food、Adj",
    "es": "Rellena el hueco con tus palabras: Food、Adj",
    "ja": "空欄に自分の言葉を入れる：Food、Adj"
   },
   "nuance": {
    "en": "Describe how food tastes when eaten.",
    "ko": "먹어 보니 어떤 맛인지 말해요.",
    "es": "Cómo sabe la comida al comerla.",
    "ja": "食べてみた食感・味を表す。"
   },
   "ex": [
    {
     "h": "这个苹果吃起来很甜。",
     "p": "Zhège píngguǒ chī qǐlái hěn tián.",
     "t": {
      "en": "This apple tastes very sweet.",
      "ko": "이 사과는 먹어 보니 아주 달아요.",
      "es": "Esta manzana sabe muy dulce.",
      "ja": "このりんごは食べるととても甘い。"
     }
    },
    {
     "h": "烤鸭吃起来外酥里嫩。",
     "p": "Kǎoyā chī qǐlái wài sū lǐ nèn.",
     "t": {
      "en": "The roast duck tastes crispy outside and tender inside.",
      "ko": "카오야는 먹어 보면 겉바속촉이에요.",
      "es": "El pato laqueado sabe crujiente por fuera y tierno por dentro.",
      "ja": "ローストダックは外はサクサク、中はやわらかい。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-314",
   "level": "beginner",
   "formula": "[Noun] + 闻起来 + [Adj]",
   "pinyin": "[Noun] + wén qǐlái + [Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Adj",
    "es": "Rellena el hueco con tus palabras: Noun、Adj",
    "ja": "空欄に自分の言葉を入れる：Noun、Adj"
   },
   "nuance": {
    "en": "Describe how something smells.",
    "ko": "냄새를 맡아 보니 어떤지 말해요.",
    "es": "Cómo huele algo.",
    "ja": "匂いを嗅いでどうか表す。"
   },
   "ex": [
    {
     "h": "这碗汤闻起来很香。",
     "p": "Zhè wǎn tāng wén qǐlái hěn xiāng.",
     "t": {
      "en": "This soup smells delicious.",
      "ko": "이 국은 냄새가 아주 고소해요.",
      "es": "Esta sopa huele deliciosa.",
      "ja": "このスープはとてもいい匂いがする。"
     }
    },
    {
     "h": "花闻起来很香。",
     "p": "Huā wén qǐlái hěn xiāng.",
     "t": {
      "en": "The flowers smell lovely.",
      "ko": "꽃에서 좋은 향기가 나요.",
      "es": "Las flores huelen muy bien.",
      "ja": "花はいい香りがする。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-315",
   "level": "beginner",
   "formula": "[Noun] + 摸起来 + [Adj]",
   "pinyin": "[Noun] + mō qǐlái + [Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Adj",
    "es": "Rellena el hueco con tus palabras: Noun、Adj",
    "ja": "空欄に自分の言葉を入れる：Noun、Adj"
   },
   "nuance": {
    "en": "Describe how something feels to touch.",
    "ko": "만져 보니 어떤 감촉인지 말해요.",
    "es": "Cómo se siente al tacto.",
    "ja": "触った感じを表す。"
   },
   "ex": [
    {
     "h": "这件毛衣摸起来很软。",
     "p": "Zhè jiàn máoyī mō qǐlái hěn ruǎn.",
     "t": {
      "en": "This sweater feels very soft.",
      "ko": "이 스웨터는 만져 보니 아주 부드러워요.",
      "es": "Este jersey se nota muy suave.",
      "ja": "このセーターは触るととてもやわらかい。"
     }
    },
    {
     "h": "石头摸起来很凉。",
     "p": "Shítou mō qǐlái hěn liáng.",
     "t": {
      "en": "The stone feels cold to the touch.",
      "ko": "돌은 만져 보니 차가워요.",
      "es": "La piedra se siente fría.",
      "ja": "石は触ると冷たい。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-316",
   "level": "beginner",
   "formula": "[Place] + 太 + [Adj] + 了",
   "pinyin": "[Place] + tài + [Adj] + le",
   "slot": {
    "en": "Fill the slot with your own words: Place、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place、Adj",
    "es": "Rellena el hueco con tus palabras: Place、Adj",
    "ja": "空欄に自分の言葉を入れる：Place、Adj"
   },
   "nuance": {
    "en": "Complain that a place is too...",
    "ko": "장소가 너무 ~하다고 말해요.",
    "es": "Que un lugar es demasiado...",
    "ja": "場所が〜すぎると言う。"
   },
   "ex": [
    {
     "h": "这里太吵了，换个地方吧。",
     "p": "Zhèlǐ tài chǎo le, huàn ge dìfang ba.",
     "t": {
      "en": "It's too noisy here — let's go somewhere else.",
      "ko": "여기 너무 시끄러워요, 다른 곳으로 가요.",
      "es": "Aquí hay demasiado ruido, cambiemos de sitio.",
      "ja": "ここはうるさすぎます、別の場所にしましょう。"
     }
    },
    {
     "h": "这条街太挤了。",
     "p": "Zhè tiáo jiē tài jǐ le.",
     "t": {
      "en": "This street is too crowded.",
      "ko": "이 거리는 너무 붐벼요.",
      "es": "Esta calle está demasiado llena.",
      "ja": "この通りは混みすぎています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-317",
   "level": "beginner",
   "formula": "[Noun] + 很 + [Adj]，很 + [Adj]",
   "pinyin": "[Noun] + hěn + [Adj], hěn + [Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Adj、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Adj、Adj",
    "es": "Rellena el hueco con tus palabras: Noun、Adj、Adj",
    "ja": "空欄に自分の言葉を入れる：Noun、Adj、Adj"
   },
   "nuance": {
    "en": "Two qualities at once, repeated for emphasis.",
    "ko": "두 가지 성질을 거듭 강조해요.",
    "es": "Dos cualidades a la vez.",
    "ja": "二つの性質を重ねて強調する。"
   },
   "ex": [
    {
     "h": "这个房间很大，很干净。",
     "p": "Zhège fángjiān hěn dà, hěn gānjìng.",
     "t": {
      "en": "This room is big and very clean.",
      "ko": "이 방은 크고 아주 깨끗해요.",
      "es": "Esta habitación es grande y muy limpia.",
      "ja": "この部屋は広くてとてもきれいです。"
     }
    },
    {
     "h": "那家店很便宜，很好吃。",
     "p": "Nà jiā diàn hěn piányi, hěn hǎochī.",
     "t": {
      "en": "That shop is cheap and delicious.",
      "ko": "그 가게는 싸고 아주 맛있어요.",
      "es": "Esa tienda es barata y deliciosa.",
      "ja": "あの店は安くてとてもおいしいです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-318",
   "level": "beginner",
   "formula": "[Person] + 很 + [Adj] + 的 + [Noun]",
   "pinyin": "[Person] + hěn + [Adj] + de + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Adj、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Adj、Noun",
    "es": "Rellena el hueco con tus palabras: Person、Adj、Noun",
    "ja": "空欄に自分の言葉を入れる：Person、Adj、Noun"
   },
   "nuance": {
    "en": "Describe a person with an adjective.",
    "ko": "사람을 형용사로 묘사해요.",
    "es": "Describir a una persona con un adjetivo.",
    "ja": "形容詞で人を描写する。"
   },
   "ex": [
    {
     "h": "她是一个很温柔的姑娘。",
     "p": "Tā shì yí ge hěn wēnróu de gūniang.",
     "t": {
      "en": "She is a very gentle girl.",
      "ko": "그녀는 아주 다정한 아가씨예요.",
      "es": "Es una chica muy tierna.",
      "ja": "彼女はとても優しい娘さんです。"
     }
    },
    {
     "h": "他是一位很认真的老师。",
     "p": "Tā shì yí wèi hěn rènzhēn de lǎoshī.",
     "t": {
      "en": "He is a very earnest teacher.",
      "ko": "그는 아주 성실한 선생님이에요.",
      "es": "Es un profesor muy responsable.",
      "ja": "彼はとても真面目な先生です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-319",
   "level": "beginner",
   "formula": "[Person] + 是一个 + [Noun]",
   "pinyin": "[Person] + shì yí ge + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Noun",
    "es": "Rellena el hueco con tus palabras: Person、Noun",
    "ja": "空欄に自分の言葉を入れる：Person、Noun"
   },
   "nuance": {
    "en": "Say what kind of person someone is.",
    "ko": "어떤 사람인지 말해요.",
    "es": "Decir qué tipo de persona es.",
    "ja": "どんな人かを言う。"
   },
   "ex": [
    {
     "h": "他是一个很幽默的人。",
     "p": "Tā shì yí ge hěn yōumò de rén.",
     "t": {
      "en": "He is a very humorous person.",
      "ko": "그는 아주 유머러스한 사람이에요.",
      "es": "Es una persona con mucho humor.",
      "ja": "彼はとてもユーモアのある人です。"
     }
    },
    {
     "h": "她是一个爱笑的孩子。",
     "p": "Tā shì yí ge ài xiào de háizi.",
     "t": {
      "en": "She is a child who loves to smile.",
      "ko": "그녀는 잘 웃는 아이예요.",
      "es": "Es una niña que sonríe mucho.",
      "ja": "彼女はよく笑う子どもです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-320",
   "level": "beginner",
   "formula": "[Person] + 不是 + [Noun]",
   "pinyin": "[Person] + bú shì + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Noun",
    "es": "Rellena el hueco con tus palabras: Person、Noun",
    "ja": "空欄に自分の言葉を入れる：Person、Noun"
   },
   "nuance": {
    "en": "Say what someone is not.",
    "ko": "어떤 사람이 아니라고 말해요.",
    "es": "Decir lo que alguien no es.",
    "ja": "〜ではないと否定する。"
   },
   "ex": [
    {
     "h": "他不是我的同学。",
     "p": "Tā bú shì wǒ de tóngxué.",
     "t": {
      "en": "He isn't my classmate.",
      "ko": "그는 제 반 친구가 아니에요.",
      "es": "No es mi compañero de clase.",
      "ja": "彼は私の同級生ではありません。"
     }
    },
    {
     "h": "这不是我的包。",
     "p": "Zhè bú shì wǒ de bāo.",
     "t": {
      "en": "This isn't my bag.",
      "ko": "이건 제 가방이 아니에요.",
      "es": "Este no es mi bolso.",
      "ja": "これは私のかばんではありません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-321",
   "level": "beginner",
   "formula": "[Subject] + 喜欢 + [Verb] + 吗？",
   "pinyin": "[Subject] + xǐhuan + [Verb] + ma?",
   "slot": {
    "en": "Fill the slot with your own words: Subject、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Subject、Verb",
    "es": "Rellena el hueco con tus palabras: Subject、Verb",
    "ja": "空欄に自分の言葉を入れる：Subject、Verb"
   },
   "nuance": {
    "en": "Ask if someone likes doing something.",
    "ko": "~하는 걸 좋아하는지 물어요.",
    "es": "Preguntar si le gusta hacer algo.",
    "ja": "〜するのが好きか尋ねる。"
   },
   "ex": [
    {
     "h": "你喜欢吃辣吗？",
     "p": "Nǐ xǐhuan chī là ma?",
     "t": {
      "en": "Do you like spicy food?",
      "ko": "매운 거 좋아해요?",
      "es": "¿Te gusta comer picante?",
      "ja": "辛いものは好きですか。"
     }
    },
    {
     "h": "孩子们喜欢画画吗？",
     "p": "Háizimen xǐhuan huàhuà ma?",
     "t": {
      "en": "Do the kids like drawing?",
      "ko": "아이들은 그림 그리는 걸 좋아해요?",
      "es": "¿A los niños les gusta dibujar?",
      "ja": "子どもたちは絵を描くのが好きですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-322",
   "level": "beginner",
   "formula": "[Subject] + 想 + 去 + [Place]",
   "pinyin": "[Subject] + xiǎng + qù + [Place]",
   "slot": {
    "en": "Fill the slot with your own words: Subject、Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Subject、Place",
    "es": "Rellena el hueco con tus palabras: Subject、Place",
    "ja": "空欄に自分の言葉を入れる：Subject、Place"
   },
   "nuance": {
    "en": "Want to go somewhere.",
    "ko": "어디에 가고 싶다고 말해요.",
    "es": "Querer ir a un lugar.",
    "ja": "どこへ行きたいと言う。"
   },
   "ex": [
    {
     "h": "我想去云南旅游。",
     "p": "Wǒ xiǎng qù Yúnnán lǚyóu.",
     "t": {
      "en": "I want to travel to Yunnan.",
      "ko": "저는 윈난으로 여행 가고 싶어요.",
      "es": "Quiero viajar a Yunnan.",
      "ja": "雲南へ旅行に行きたいです。"
     }
    },
    {
     "h": "他想去图书馆看书。",
     "p": "Tā xiǎng qù túshūguǎn kànshū.",
     "t": {
      "en": "He wants to go to the library to read.",
      "ko": "그는 도서관에 가서 책을 보고 싶어 해요.",
      "es": "Quiere ir a la biblioteca a leer.",
      "ja": "彼は図書館へ本を読みに行きたいです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-323",
   "level": "beginner",
   "formula": "[Subject] + 想 + [Verb] + 一下",
   "pinyin": "[Subject] + xiǎng + [Verb] + yíxià",
   "slot": {
    "en": "Fill the slot with your own words: Subject、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Subject、Verb",
    "es": "Rellena el hueco con tus palabras: Subject、Verb",
    "ja": "空欄に自分の言葉を入れる：Subject、Verb"
   },
   "nuance": {
    "en": "Want to give something a quick try.",
    "ko": "잠깐 ~해 보고 싶다고 말해요.",
    "es": "Querer probar algo un momento.",
    "ja": "ちょっと〜してみたいと言う。"
   },
   "ex": [
    {
     "h": "我想试一下这件衣服。",
     "p": "Wǒ xiǎng shì yíxià zhè jiàn yīfu.",
     "t": {
      "en": "I'd like to try on this piece of clothing.",
      "ko": "이 옷을 한번 입어 보고 싶어요.",
      "es": "Me gustaría probarme esta prenda.",
      "ja": "この服を試着してみたいです。"
     }
    },
    {
     "h": "我想问一下路。",
     "p": "Wǒ xiǎng wèn yíxià lù.",
     "t": {
      "en": "I'd like to ask the way.",
      "ko": "길을 좀 물어보고 싶어요.",
      "es": "Quisiera preguntar el camino.",
      "ja": "道をちょっと聞きたいです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-324",
   "level": "beginner",
   "formula": "我 + 觉得 + [Sentence] + 不错",
   "pinyin": "Wǒ juéde + [Sentence] + búcuò",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Express that you think something is good.",
    "ko": "~이 괜찮다고 생각해요.",
    "es": "Creo que algo está bien.",
    "ja": "〜はいいと思うと言う。"
   },
   "ex": [
    {
     "h": "我觉得这家餐厅不错。",
     "p": "Wǒ juéde zhè jiā cāntīng búcuò.",
     "t": {
      "en": "I think this restaurant is good.",
      "ko": "이 식당 괜찮은 것 같아요.",
      "es": "Creo que este restaurante está bien.",
      "ja": "このレストランはいいと思います。"
     }
    },
    {
     "h": "我觉得这个主意不错。",
     "p": "Wǒ juéde zhège zhǔyi búcuò.",
     "t": {
      "en": "I think this idea is good.",
      "ko": "이 생각 괜찮은 것 같아요.",
      "es": "Creo que esta idea es buena.",
      "ja": "このアイデアはいいと思います。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-325",
   "level": "beginner",
   "formula": "[Person] + 认为 + [Sentence]",
   "pinyin": "[Person] + rènwéi + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Sentence",
    "es": "Rellena el hueco con tus palabras: Person、Sentence",
    "ja": "空欄に自分の言葉を入れる：Person、Sentence"
   },
   "nuance": {
    "en": "Someone holds an opinion (more formal).",
    "ko": "격식 있게 의견을 말해요.",
    "es": "Alguien opina (más formal).",
    "ja": "やや改まった意見の述べ方。"
   },
   "ex": [
    {
     "h": "老师认为这个办法很好。",
     "p": "Lǎoshī rènwéi zhège bànfǎ hěn hǎo.",
     "t": {
      "en": "The teacher thinks this approach is good.",
      "ko": "선생님은 이 방법이 좋다고 생각하세요.",
      "es": "La profesora opina que esta solución es buena.",
      "ja": "先生はこの方法がいいと考えています。"
     }
    },
    {
     "h": "我认为这样不太合适。",
     "p": "Wǒ rènwéi zhèyàng bú tài héshì.",
     "t": {
      "en": "I think this isn't quite appropriate.",
      "ko": "이렇게 하는 건 좀 적절하지 않다고 생각해요.",
      "es": "Creo que así no es muy adecuado.",
      "ja": "このやり方はあまり適切ではないと思います。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-326",
   "level": "beginner",
   "formula": "[Subject] + 看起来 + 很 + [Adj]",
   "pinyin": "[Subject] + kàn qǐlái hěn + [Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Subject、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Subject、Adj",
    "es": "Rellena el hueco con tus palabras: Subject、Adj",
    "ja": "空欄に自分の言葉を入れる：Subject、Adj"
   },
   "nuance": {
    "en": "It looks ...",
    "ko": "보기에 ~해 보여요.",
    "es": "Se ve muy...",
    "ja": "見た目はとても〜だ。"
   },
   "ex": [
    {
     "h": "这道菜看起来很好吃。",
     "p": "Zhè dào cài kàn qǐlái hěn hǎochī.",
     "t": {
      "en": "This dish looks delicious.",
      "ko": "이 요리는 보기에 아주 맛있어 보여요.",
      "es": "Este plato se ve delicioso.",
      "ja": "この料理は見た目がとてもおいしそうです。"
     }
    },
    {
     "h": "他看起来很累。",
     "p": "Tā kàn qǐlái hěn lèi.",
     "t": {
      "en": "He looks very tired.",
      "ko": "그는 보기에 아주 피곤해 보여요.",
      "es": "Se le ve muy cansado.",
      "ja": "彼はとても疲れているように見えます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-327",
   "level": "beginner",
   "formula": "[Place] + 好像 + [Sentence]",
   "pinyin": "[Place] + hǎoxiàng + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Place、Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place、Sentence",
    "es": "Rellena el hueco con tus palabras: Place、Sentence",
    "ja": "空欄に自分の言葉を入れる：Place、Sentence"
   },
   "nuance": {
    "en": "Something seems to be the case (guess).",
    "ko": "~인 것 같다고 추측해요.",
    "es": "Parece que...",
    "ja": "〜のようだ、と推測する。"
   },
   "ex": [
    {
     "h": "这家店好像关门了。",
     "p": "Zhè jiā diàn hǎoxiàng guānmén le.",
     "t": {
      "en": "This shop seems to be closed.",
      "ko": "이 가게는 문을 닫은 것 같아요.",
      "es": "Parece que esta tienda está cerrada.",
      "ja": "この店は閉まったようです。"
     }
    },
    {
     "h": "外面好像在下雨。",
     "p": "Wàimiàn hǎoxiàng zài xiàyǔ.",
     "t": {
      "en": "It seems to be raining outside.",
      "ko": "밖에 비가 오는 것 같아요.",
      "es": "Parece que está lloviendo fuera.",
      "ja": "外は雨が降っているようです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-328",
   "level": "beginner",
   "formula": "[Number] + 个人 + 一起 + [Verb]",
   "pinyin": "[Number] + ge rén + yìqǐ + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Number、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Number、Verb",
    "es": "Rellena el hueco con tus palabras: Number、Verb",
    "ja": "空欄に自分の言葉を入れる：Number、Verb"
   },
   "nuance": {
    "en": "So many people doing something together.",
    "ko": "몇 명이 함께 ~해요.",
    "es": "Varias personas hacen algo juntas.",
    "ja": "〜人で一緒に〜する。"
   },
   "ex": [
    {
     "h": "我们三个人一起去吧。",
     "p": "Wǒmen sān ge rén yìqǐ qù ba.",
     "t": {
      "en": "Let's go together, the three of us.",
      "ko": "우리 세 명이 같이 가요.",
      "es": "Vamos los tres juntos.",
      "ja": "私たち三人で一緒に行きましょう。"
     }
    },
    {
     "h": "五个人一起吃火锅。",
     "p": "Wǔ ge rén yìqǐ chī huǒguō.",
     "t": {
      "en": "Five people eat hot pot together.",
      "ko": "다섯 명이 함께 훠궈를 먹어요.",
      "es": "Cinco personas comen olla caliente juntos.",
      "ja": "五人で一緒に火鍋を食べます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-329",
   "level": "beginner",
   "formula": "[Person] + 给 + [Person] + [Verb]",
   "pinyin": "[Person] + gěi + [Person] + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Person、Person、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Person、Verb",
    "es": "Rellena el hueco con tus palabras: Person、Person、Verb",
    "ja": "空欄に自分の言葉を入れる：Person、Person、Verb"
   },
   "nuance": {
    "en": "Do something for someone.",
    "ko": "누구를 위해 ~해 주다.",
    "es": "Hacer algo para alguien.",
    "ja": "誰かのために〜する。"
   },
   "ex": [
    {
     "h": "妈妈给我做饭。",
     "p": "Māma gěi wǒ zuòfàn.",
     "t": {
      "en": "Mom cooks for me.",
      "ko": "엄마가 저에게 밥을 해 주세요.",
      "es": "Mamá me cocina.",
      "ja": "母が私にご飯を作ってくれます。"
     }
    },
    {
     "h": "他给我打电话。",
     "p": "Tā gěi wǒ dǎ diànhuà.",
     "t": {
      "en": "He called me.",
      "ko": "그가 저에게 전화했어요.",
      "es": "Me llamó por teléfono.",
      "ja": "彼が私に電話をくれました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-330",
   "level": "beginner",
   "formula": "[Subject] + 让 + [Person] + [Adj]",
   "pinyin": "[Subject] + ràng + [Person] + [Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Subject、Person、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Subject、Person、Adj",
    "es": "Rellena el hueco con tus palabras: Subject、Person、Adj",
    "ja": "空欄に自分の言葉を入れる：Subject、Person、Adj"
   },
   "nuance": {
    "en": "Something makes someone feel a certain way.",
    "ko": "무언가가 누구를 ~하게 만들다.",
    "es": "Algo hace que alguien se sienta así.",
    "ja": "何かが誰かを〜させる。"
   },
   "ex": [
    {
     "h": "这件事让我很高兴。",
     "p": "Zhè jiàn shì ràng wǒ hěn gāoxìng.",
     "t": {
      "en": "This makes me very happy.",
      "ko": "이 일이 저를 아주 기쁘게 해요.",
      "es": "Esto me alegra mucho.",
      "ja": "このことは私をとても喜ばせます。"
     }
    },
    {
     "h": "他的话让我很生气。",
     "p": "Tā de huà ràng wǒ hěn shēngqì.",
     "t": {
      "en": "His words made me angry.",
      "ko": "그의 말에 화가 났어요.",
      "es": "Sus palabras me enfadaron.",
      "ja": "彼の言葉に腹が立ちました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-331",
   "level": "beginner",
   "formula": "[Noun] + 好 + [Adj]",
   "pinyin": "[Noun] + hǎo + [Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Adj",
    "es": "Rellena el hueco con tus palabras: Noun、Adj",
    "ja": "空欄に自分の言葉を入れる：Noun、Adj"
   },
   "nuance": {
    "en": "Exclaim how ... something is.",
    "ko": "정말 ~하다고 감탄해요.",
    "es": "¡Qué ... tan...!",
    "ja": "なんて〜なんだろう。"
   },
   "ex": [
    {
     "h": "这朵花好漂亮啊！",
     "p": "Zhè duǒ huā hǎo piàoliang a!",
     "t": {
      "en": "This flower is so pretty!",
      "ko": "이 꽃 정말 예쁘다!",
      "es": "¡Qué bonita es esta flor!",
      "ja": "この花、なんてきれいなんだろう。"
     }
    },
    {
     "h": "今天的风好大啊！",
     "p": "Jīntiān de fēng hǎo dà a!",
     "t": {
      "en": "The wind is so strong today!",
      "ko": "오늘 바람 정말 세다!",
      "es": "¡Qué viento hace hoy!",
      "ja": "今日は風がとても強いです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-332",
   "level": "beginner",
   "formula": "[Noun] + 多 + [Adj] + 啊！",
   "pinyin": "[Noun] + duō + [Adj] + a!",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Adj",
    "es": "Rellena el hueco con tus palabras: Noun、Adj",
    "ja": "空欄に自分の言葉を入れる：Noun、Adj"
   },
   "nuance": {
    "en": "Exclaim how ... something is (多...啊).",
    "ko": "얼마나 ~한지 감탄해요.",
    "es": "¡Qué ... es!",
    "ja": "なんて〜なんだろう！"
   },
   "ex": [
    {
     "h": "这个公园多大啊！",
     "p": "Zhège gōngyuán duō dà a!",
     "t": {
      "en": "What a huge park this is!",
      "ko": "이 공원 얼마나 크게요!",
      "es": "¡Qué grande es este parque!",
      "ja": "この公園はなんて広いんだろう。"
     }
    },
    {
     "h": "这里的夜景多美啊！",
     "p": "Zhèlǐ de yèjǐng duō měi a!",
     "t": {
      "en": "How beautiful the night view is here!",
      "ko": "여기 야경이 얼마나 아름다운지요!",
      "es": "¡Qué preciosa es la vista nocturna!",
      "ja": "ここの夜景はなんて美しいんだろう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-333",
   "level": "beginner",
   "formula": "[Adj] + 一点儿",
   "pinyin": "[Adj] + yìdiǎnr",
   "slot": {
    "en": "Fill the slot with your own words: Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Adj",
    "es": "Rellena el hueco con tus palabras: Adj",
    "ja": "空欄に自分の言葉を入れる：Adj"
   },
   "nuance": {
    "en": "A little more ... (spoken).",
    "ko": "조금 더 ~하게.",
    "es": "Un poco más...",
    "ja": "もう少し〜に。"
   },
   "ex": [
    {
     "h": "请便宜一点儿。",
     "p": "Qǐng piányi yìdiǎnr.",
     "t": {
      "en": "A little cheaper, please.",
      "ko": "조금 깎아 주세요.",
      "es": "Un poco más barato, por favor.",
      "ja": "もう少し安くしてください。"
     }
    },
    {
     "h": "说得慢一点儿。",
     "p": "Shuō de màn yìdiǎnr.",
     "t": {
      "en": "Speak a little slower.",
      "ko": "조금 천천히 말해 주세요.",
      "es": "Hable un poco más despacio.",
      "ja": "もう少しゆっくり話してください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-334",
   "level": "beginner",
   "formula": "[Verb] + 一点儿 + [Noun]",
   "pinyin": "[Verb] + yìdiǎnr + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Noun",
    "es": "Rellena el hueco con tus palabras: Verb、Noun",
    "ja": "空欄に自分の言葉を入れる：Verb、Noun"
   },
   "nuance": {
    "en": "Do a little of something.",
    "ko": "무언가를 조금 ~하다.",
    "es": "Hacer un poco de algo.",
    "ja": "何かを少し〜する。"
   },
   "ex": [
    {
     "h": "我买一点儿水果。",
     "p": "Wǒ mǎi yìdiǎnr shuǐguǒ.",
     "t": {
      "en": "I'll buy a little fruit.",
      "ko": "과일을 조금 살게요.",
      "es": "Compraré un poco de fruta.",
      "ja": "果物を少し買います。"
     }
    },
    {
     "h": "他说了一点儿意见。",
     "p": "Tā shuōle yìdiǎnr yìjiàn.",
     "t": {
      "en": "He gave a few comments.",
      "ko": "그는 의견을 조금 말했어요.",
      "es": "Dio algunas opiniones.",
      "ja": "彼は少し意見を言いました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-335",
   "level": "beginner",
   "formula": "[Verb] + 得 + 太 + [Adj] + 了",
   "pinyin": "[Verb] + de tài + [Adj] + le",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Adj",
    "es": "Rellena el hueco con tus palabras: Verb、Adj",
    "ja": "空欄に自分の言葉を入れる：Verb、Adj"
   },
   "nuance": {
    "en": "Do something too ...",
    "ko": "너무 ~하게 하다고 말해요.",
    "es": "Hacer algo demasiado...",
    "ja": "〜しすぎる。"
   },
   "ex": [
    {
     "h": "你吃得太多了。",
     "p": "Nǐ chī de tài duō le.",
     "t": {
      "en": "You're eating too much.",
      "ko": "너무 많이 먹었어요.",
      "es": "Estás comiendo demasiado.",
      "ja": "食べすぎです。"
     }
    },
    {
     "h": "他走得太快了。",
     "p": "Tā zǒu de tài kuài le.",
     "t": {
      "en": "He walks too fast.",
      "ko": "그는 너무 빨리 걸어요.",
      "es": "Camina demasiado rápido.",
      "ja": "彼は歩くのが速すぎます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-336",
   "level": "beginner",
   "formula": "[Noun] + 比 + [Noun] + 便宜",
   "pinyin": "[Noun] + bǐ + [Noun] + piányi",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Noun",
    "es": "Rellena el hueco con tus palabras: Noun、Noun",
    "ja": "空欄に自分の言葉を入れる：Noun、Noun"
   },
   "nuance": {
    "en": "Compare cheapness.",
    "ko": "~보다 싸다고 비교해요.",
    "es": "Comparar lo barato que es.",
    "ja": "〜より安いと比べる。"
   },
   "ex": [
    {
     "h": "网上比店里便宜。",
     "p": "Wǎngshàng bǐ diànlǐ piányi.",
     "t": {
      "en": "Online is cheaper than in the shop.",
      "ko": "인터넷이 매장보다 싸요.",
      "es": "En internet es más barato que en la tienda.",
      "ja": "ネットのほうが店より安いです。"
     }
    },
    {
     "h": "这家超市的水果比别家便宜。",
     "p": "Zhè jiā chāoshì de shuǐguǒ bǐ biéjiā piányi.",
     "t": {
      "en": "This supermarket's fruit is cheaper than elsewhere.",
      "ko": "이 마트 과일은 다른 곳보다 싸요.",
      "es": "La fruta de este supermercado es más barata que en otros.",
      "ja": "このスーパーの果物は他より安いです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-337",
   "level": "beginner",
   "formula": "[Noun] + 比 + [Noun] + 好吃",
   "pinyin": "[Noun] + bǐ + [Noun] + hǎochī",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Noun",
    "es": "Rellena el hueco con tus palabras: Noun、Noun",
    "ja": "空欄に自分の言葉を入れる：Noun、Noun"
   },
   "nuance": {
    "en": "Compare taste.",
    "ko": "~보다 맛있다고 비교해요.",
    "es": "Comparar el sabor.",
    "ja": "〜よりおいしいと比べる。"
   },
   "ex": [
    {
     "h": "这家的面比那家好吃。",
     "p": "Zhè jiā de miàn bǐ nà jiā hǎochī.",
     "t": {
      "en": "This shop's noodles taste better than that one's.",
      "ko": "이 집 국수가 저 집보다 맛있어요.",
      "es": "Los fideos de aquí son más ricos que los de allí.",
      "ja": "ここの麺はあそこのよりおいしいです。"
     }
    },
    {
     "h": "自己做的饭比外面的好吃。",
     "p": "Zìjǐ zuò de fàn bǐ wàimiàn de hǎochī.",
     "t": {
      "en": "Home cooking tastes better than eating out.",
      "ko": "직접 만든 밥이 밖에서 사 먹는 것보다 맛있어요.",
      "es": "La comida casera sabe mejor que la de fuera.",
      "ja": "自分で作ったご飯は外で食べるよりおいしいです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-338",
   "level": "beginner",
   "formula": "[Noun] + 比 + [Noun] + 快",
   "pinyin": "[Noun] + bǐ + [Noun] + kuài",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Noun",
    "es": "Rellena el hueco con tus palabras: Noun、Noun",
    "ja": "空欄に自分の言葉を入れる：Noun、Noun"
   },
   "nuance": {
    "en": "Compare speed.",
    "ko": "~보다 빠르다고 비교해요.",
    "es": "Comparar la velocidad.",
    "ja": "〜より速いと比べる。"
   },
   "ex": [
    {
     "h": "高铁比飞机快吗？",
     "p": "Gāotiě bǐ fēijī kuài ma?",
     "t": {
      "en": "Is the high-speed train faster than a plane?",
      "ko": "고속열차가 비행기보다 빨라요?",
      "es": "¿El tren de alta velocidad es más rápido que el avión?",
      "ja": "高速列車は飛行機より速いですか。"
     }
    },
    {
     "h": "网上买比去店里买快。",
     "p": "Wǎngshàng mǎi bǐ qù diànlǐ mǎi kuài.",
     "t": {
      "en": "Buying online is quicker than going to the shop.",
      "ko": "인터넷 구매가 매장 구매보다 빨라요.",
      "es": "Comprar por internet es más rápido que ir a la tienda.",
      "ja": "ネット購入は店へ行くより早いです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-339",
   "level": "beginner",
   "formula": "不是 + [Noun] + 吗？",
   "pinyin": "bú shì + [Noun] + ma?",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Isn't it ...? (confirm what you believe).",
    "ko": "~아닌가요? 확인 질문.",
    "es": "¿No es...?",
    "ja": "〜ではないですか、と確認する。"
   },
   "ex": [
    {
     "h": "你不是学生吗？",
     "p": "Nǐ bú shì xuésheng ma?",
     "t": {
      "en": "Aren't you a student?",
      "ko": "학생 아니에요?",
      "es": "¿No eres estudiante?",
      "ja": "あなたは学生ではないですか。"
     }
    },
    {
     "h": "这不是你的钥匙吗？",
     "p": "Zhè bú shì nǐ de yàoshi ma?",
     "t": {
      "en": "Isn't this your key?",
      "ko": "이거 당신 열쇠 아니에요?",
      "es": "¿No es esta tu llave?",
      "ja": "これはあなたの鍵ではないですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-b-340",
   "level": "beginner",
   "formula": "不 + [Verb] + 吗？",
   "pinyin": "bù + [Verb] + ma?",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Ask a negative question.",
    "ko": "~하지 않나요? 부정 의문문.",
    "es": "¿No ...?",
    "ja": "〜しないのですか、と尋ねる。"
   },
   "ex": [
    {
     "h": "你不去吗？",
     "p": "Nǐ bú qù ma?",
     "t": {
      "en": "Aren't you going?",
      "ko": "안 가요?",
      "es": "¿No vas?",
      "ja": "行かないのですか。"
     }
    },
    {
     "h": "你不喜欢吃甜的吗？",
     "p": "Nǐ bù xǐhuan chī tián de ma?",
     "t": {
      "en": "Don't you like sweet food?",
      "ko": "단 음식 안 좋아해요?",
      "es": "¿No te gusta lo dulce?",
      "ja": "甘いものは好きではないですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-201",
   "level": "travel",
   "formula": "[Place] + 附近有 + [Noun] + 吗？",
   "pinyin": "[Place] + fùjìn yǒu + [Noun] + ma?",
   "slot": {
    "en": "Fill the slot with your own words: Place、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place、Noun",
    "es": "Rellena el hueco con tus palabras: Place、Noun",
    "ja": "空欄に自分の言葉を入れる：Place、Noun"
   },
   "nuance": {
    "en": "Ask whether there's something near a place.",
    "ko": "~근처에 ~이 있는지 물어요.",
    "es": "Preguntar si hay algo cerca de un lugar.",
    "ja": "〜の近くに〜があるか尋ねる。"
   },
   "ex": [
    {
     "h": "车站附近有酒店吗？",
     "p": "Chēzhàn fùjìn yǒu jiǔdiàn ma?",
     "t": {
      "en": "Is there a hotel near the station?",
      "ko": "역 근처에 호텔이 있어요?",
      "es": "¿Hay un hotel cerca de la estación?",
      "ja": "駅の近くにホテルはありますか。"
     }
    },
    {
     "h": "医院附近有药店吗？",
     "p": "Yīyuàn fùjìn yǒu yàodiàn ma?",
     "t": {
      "en": "Is there a pharmacy near the hospital?",
      "ko": "병원 근처에 약국이 있어요?",
      "es": "¿Hay una farmacia cerca del hospital?",
      "ja": "病院の近くに薬局はありますか。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-202",
   "level": "travel",
   "formula": "从 + [Place] + 到 + [Place] + 怎么走？",
   "pinyin": "Cóng + [Place] + dào + [Place] + zěnme zǒu?",
   "slot": {
    "en": "Fill the slot with your own words: Place、Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place、Place",
    "es": "Rellena el hueco con tus palabras: Place、Place",
    "ja": "空欄に自分の言葉を入れる：Place、Place"
   },
   "nuance": {
    "en": "Ask the way between two places.",
    "ko": "두 장소 사이 길을 물어요.",
    "es": "Preguntar cómo ir de un lugar a otro.",
    "ja": "二地点間の行き方を尋ねる。"
   },
   "ex": [
    {
     "h": "从这里到西湖怎么走？",
     "p": "Cóng zhèlǐ dào Xīhú zěnme zǒu?",
     "t": {
      "en": "How do I get from here to West Lake?",
      "ko": "여기서 서호까지 어떻게 가요?",
      "es": "¿Cómo se va de aquí al Lago del Oeste?",
      "ja": "ここから西湖へはどう行きますか。"
     }
    },
    {
     "h": "从机场到酒店怎么走？",
     "p": "Cóng jīchǎng dào jiǔdiàn zěnme zǒu?",
     "t": {
      "en": "How do I get from the airport to the hotel?",
      "ko": "공항에서 호텔까지 어떻게 가요?",
      "es": "¿Cómo se va del aeropuerto al hotel?",
      "ja": "空港からホテルへはどう行きますか。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-203",
   "level": "travel",
   "formula": "打车到 + [Place] + 要多少钱？",
   "pinyin": "dǎchē dào + [Place] + yào duōshao qián?",
   "slot": {
    "en": "Fill the slot with your own words: Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place",
    "es": "Rellena el hueco con tus palabras: Place",
    "ja": "空欄に自分の言葉を入れる：Place"
   },
   "nuance": {
    "en": "Ask the taxi fare to a place.",
    "ko": "택시로 ~까지 얼마인지 물어요.",
    "es": "Preguntar cuánto cuesta el taxi a un lugar.",
    "ja": "タクシーで〜までいくらか尋ねる。"
   },
   "ex": [
    {
     "h": "打车到火车站要多少钱？",
     "p": "Dǎchē dào huǒchēzhàn yào duōshao qián?",
     "t": {
      "en": "How much is a taxi to the train station?",
      "ko": "기차역까지 택시비 얼마예요?",
      "es": "¿Cuánto cuesta el taxi a la estación?",
      "ja": "駅までタクシーでいくらですか。"
     }
    },
    {
     "h": "打车到市中心要多少钱？",
     "p": "Dǎchē dào shìzhōngxīn yào duōshao qián?",
     "t": {
      "en": "How much is a taxi to downtown?",
      "ko": "시내 중심까지 택시비 얼마예요?",
      "es": "¿Cuánto cuesta el taxi al centro?",
      "ja": "都心までタクシーでいくらですか。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-204",
   "level": "travel",
   "formula": "这张票可以改签吗？",
   "pinyin": "Zhè zhāng piào kěyǐ gǎiqiān ma?",
   "slot": {
    "en": "Fill the slot with your own words: 这张票可以改签吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 这张票可以改签吗？",
    "es": "Rellena el hueco con tus palabras: 这张票可以改签吗？",
    "ja": "空欄に自分の言葉を入れる：这张票可以改签吗？"
   },
   "nuance": {
    "en": "Ask if a ticket can be rebooked.",
    "ko": "이 표를 변경할 수 있는지 물어요.",
    "es": "Preguntar si el billete se puede cambiar.",
    "ja": "この切符を変更できるか尋ねる。"
   },
   "ex": [
    {
     "h": "这张票可以改签吗？",
     "p": "Zhè zhāng piào kěyǐ gǎiqiān ma?",
     "t": {
      "en": "Can this ticket be rebooked?",
      "ko": "이 표 변경할 수 있어요?",
      "es": "¿Se puede cambiar este billete?",
      "ja": "この切符は変更できますか。"
     }
    },
    {
     "h": "飞机票可以改签吗？",
     "p": "Fēijīpiào kěyǐ gǎiqiān ma?",
     "t": {
      "en": "Can a plane ticket be rebooked?",
      "ko": "비행기 표 변경할 수 있어요?",
      "es": "¿Se puede cambiar el billete de avión?",
      "ja": "航空券は変更できますか。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-205",
   "level": "travel",
   "formula": "我想改签 + [Noun]",
   "pinyin": "Wǒ xiǎng gǎiqiān + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Say you want to rebook something.",
    "ko": "무언가를 변경하고 싶다고 말해요.",
    "es": "Quiero cambiar la fecha de algo.",
    "ja": "〜を変更したいと言う。"
   },
   "ex": [
    {
     "h": "我想改签明天的车票。",
     "p": "Wǒ xiǎng gǎiqiān míngtiān de chēpiào.",
     "t": {
      "en": "I'd like to rebook the ticket for tomorrow.",
      "ko": "내일 차표로 변경하고 싶어요.",
      "es": "Quiero cambiar el billete para mañana.",
      "ja": "明日の切符に変更したいです。"
     }
    },
    {
     "h": "我想改签下一班。",
     "p": "Wǒ xiǎng gǎiqiān xià yì bān.",
     "t": {
      "en": "I'd like to move to the next departure.",
      "ko": "다음 편으로 변경하고 싶어요.",
      "es": "Quiero cambiarlo al siguiente.",
      "ja": "次の便に変更したいです。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-206",
   "level": "travel",
   "formula": "可以带 + [Noun] + 上飞机吗？",
   "pinyin": "Kěyǐ dài + [Noun] + shàng fēijī ma?",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Ask if something is allowed on the plane.",
    "ko": "무언가를 비행기에 가지고 탈 수 있는지 물어요.",
    "es": "Preguntar si se puede subir algo al avión.",
    "ja": "〜を飛行機に持ち込めるか尋ねる。"
   },
   "ex": [
    {
     "h": "可以带充电宝上飞机吗？",
     "p": "Kěyǐ dài chōngdiànbǎo shàng fēijī ma?",
     "t": {
      "en": "Can I bring a power bank on the plane?",
      "ko": "보조배터리를 비행기에 가지고 탈 수 있어요?",
      "es": "¿Se puede llevar una batería portátil al avión?",
      "ja": "モバイルバッテリーは機内に持ち込めますか。"
     }
    },
    {
     "h": "可以带水果上飞机吗？",
     "p": "Kěyǐ dài shuǐguǒ shàng fēijī ma?",
     "t": {
      "en": "Can I bring fruit on the plane?",
      "ko": "과일을 비행기에 가지고 탈 수 있어요?",
      "es": "¿Se puede llevar fruta al avión?",
      "ja": "果物は機内に持ち込めますか。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-207",
   "level": "travel",
   "formula": "行李 + 超重了吗？",
   "pinyin": "Xíngli + chāozhòng le ma?",
   "slot": {
    "en": "Fill the slot with your own words: 行李 + 超重了吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 行李 + 超重了吗？",
    "es": "Rellena el hueco con tus palabras: 行李 + 超重了吗？",
    "ja": "空欄に自分の言葉を入れる：行李 + 超重了吗？"
   },
   "nuance": {
    "en": "Ask if your luggage is overweight.",
    "ko": "수하물이 초과했는지 물어요.",
    "es": "Preguntar si el equipaje pasa de peso.",
    "ja": "荷物が重量オーバーか尋ねる。"
   },
   "ex": [
    {
     "h": "我的行李超重了吗？",
     "p": "Wǒ de xíngli chāozhòng le ma?",
     "t": {
      "en": "Is my luggage overweight?",
      "ko": "제 짐이 무게 초과예요?",
      "es": "¿Mi equipaje pasa de peso?",
      "ja": "私の荷物は重量オーバーですか。"
     }
    },
    {
     "h": "这个行李超重了吗？",
     "p": "Zhège xíngli chāozhòng le ma?",
     "t": {
      "en": "Is this piece of luggage overweight?",
      "ko": "이 짐은 무게 초과예요?",
      "es": "¿Esta maleta pasa de peso?",
      "ja": "この荷物は重量オーバーですか。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-208",
   "level": "travel",
   "formula": "我要靠窗 / 靠过道的座位",
   "pinyin": "Wǒ yào kào chuāng / kào guòdào de zuòwèi",
   "slot": {
    "en": "Fill the slot with your own words: 我要靠窗 / 靠过道的座位",
    "ko": "빈칸에 알맞은 말을 넣으세요: 我要靠窗 / 靠过道的座位",
    "es": "Rellena el hueco con tus palabras: 我要靠窗 / 靠过道的座位",
    "ja": "空欄に自分の言葉を入れる：我要靠窗 / 靠过道的座位"
   },
   "nuance": {
    "en": "Ask for a window or aisle seat.",
    "ko": "창가·통로 쪽 자리를 달라고 해요.",
    "es": "Pide ventana o pasillo.",
    "ja": "窓側・通路側の席を頼む。"
   },
   "ex": [
    {
     "h": "请给我一个靠窗的座位。",
     "p": "Wǒ yào kào chuāng de zuòwèi.",
     "t": {
      "en": "I'd like a window seat.",
      "ko": "창가 자리로 주세요.",
      "es": "Quisiera un asiento de ventanilla.",
      "ja": "窓側の席をお願いします。"
     }
    },
    {
     "h": "请给我一个靠过道的座位。",
     "p": "Wǒ yào kào guòdào de zuòwèi.",
     "t": {
      "en": "I'd like an aisle seat.",
      "ko": "통로 쪽 자리로 주세요.",
      "es": "Quisiera un asiento de pasillo.",
      "ja": "通路側の席をお願いします。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-209",
   "level": "travel",
   "formula": "这趟 + [Vehicle] + 有餐车吗？",
   "pinyin": "Zhè tàng + [Vehicle] + yǒu cānchē ma?",
   "slot": {
    "en": "Fill the slot with your own words: Vehicle",
    "ko": "빈칸에 알맞은 말을 넣으세요: Vehicle",
    "es": "Rellena el hueco con tus palabras: Vehicle",
    "ja": "空欄に自分の言葉を入れる：Vehicle"
   },
   "nuance": {
    "en": "Ask if this train/flight has a dining car.",
    "ko": "이 ~에 식당차가 있는지 물어요.",
    "es": "Preguntar si este tren tiene vagón restaurante.",
    "ja": "この〜に食堂車があるか尋ねる。"
   },
   "ex": [
    {
     "h": "这趟高铁有餐车吗？",
     "p": "Zhè tàng gāotiě yǒu cānchē ma?",
     "t": {
      "en": "Does this high-speed train have a dining car?",
      "ko": "이 고속열차에 식당차가 있어요?",
      "es": "¿Este tren de alta velocidad tiene vagón restaurante?",
      "ja": "この高速列車に食堂車はありますか。"
     }
    },
    {
     "h": "这趟火车有餐车吗？",
     "p": "Zhè tàng huǒchē yǒu cānchē ma?",
     "t": {
      "en": "Does this train have a dining car?",
      "ko": "이 기차에 식당차가 있어요?",
      "es": "¿Este tren tiene vagón restaurante?",
      "ja": "この列車に食堂車はありますか。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-210",
   "level": "travel",
   "formula": "到 + [Place] + 需要转车吗？",
   "pinyin": "Dào + [Place] + xūyào zhuǎnchē ma?",
   "slot": {
    "en": "Fill the slot with your own words: Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place",
    "es": "Rellena el hueco con tus palabras: Place",
    "ja": "空欄に自分の言葉を入れる：Place"
   },
   "nuance": {
    "en": "Ask whether a transfer is needed.",
    "ko": "~까지 갈아타야 하는지 물어요.",
    "es": "Preguntar si hay que hacer transbordo.",
    "ja": "〜まで乗り換えが要るか尋ねる。"
   },
   "ex": [
    {
     "h": "到长城需要转车吗？",
     "p": "Dào Chángchéng xūyào zhuǎnchē ma?",
     "t": {
      "en": "Do I need to transfer to get to the Great Wall?",
      "ko": "만리장성까지 갈아타야 해요?",
      "es": "¿Hay que hacer transbordo para ir a la Gran Muralla?",
      "ja": "万里の長城まで乗り換えが要りますか。"
     }
    },
    {
     "h": "到机场需要转车吗？",
     "p": "Dào jīchǎng xūyào zhuǎnchē ma?",
     "t": {
      "en": "Do I need to transfer to get to the airport?",
      "ko": "공항까지 갈아타야 해요?",
      "es": "¿Hay que hacer transbordo al aeropuerto?",
      "ja": "空港まで乗り換えが要りますか。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-211",
   "level": "travel",
   "formula": "在 + [Place] + 怎么换乘？",
   "pinyin": "Zài + [Place] + zěnme huànchéng?",
   "slot": {
    "en": "Fill the slot with your own words: Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place",
    "es": "Rellena el hueco con tus palabras: Place",
    "ja": "空欄に自分の言葉を入れる：Place"
   },
   "nuance": {
    "en": "Ask how to transfer at a station.",
    "ko": "~에서 어떻게 갈아타는지 물어요.",
    "es": "Preguntar cómo hacer transbordo en un lugar.",
    "ja": "〜でどう乗り換えるか尋ねる。"
   },
   "ex": [
    {
     "h": "在地铁站怎么换乘？",
     "p": "Zài dìtiězhàn zěnme huànchéng?",
     "t": {
      "en": "How do I transfer at the metro station?",
      "ko": "지하철역에서 어떻게 갈아타요?",
      "es": "¿Cómo se hace transbordo en el metro?",
      "ja": "地下鉄駅でどう乗り換えますか。"
     }
    },
    {
     "h": "在东站怎么换乘？",
     "p": "Zài Dōngzhàn zěnme huànchéng?",
     "t": {
      "en": "How do I transfer at East Station?",
      "ko": "동역에서 어떻게 갈아타요?",
      "es": "¿Cómo se hace transbordo en la estación Este?",
      "ja": "東駅でどう乗り換えますか。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-212",
   "level": "travel",
   "formula": "坐反方向了",
   "pinyin": "zuò fǎn fāngxiàng le",
   "slot": {
    "en": "Fill the slot with your own words: 坐反方向了",
    "ko": "빈칸에 알맞은 말을 넣으세요: 坐反方向了",
    "es": "Rellena el hueco con tus palabras: 坐反方向了",
    "ja": "空欄に自分の言葉を入れる：坐反方向了"
   },
   "nuance": {
    "en": "Say you went the wrong direction.",
    "ko": "반대 방향으로 탔을 때 말해요.",
    "es": "Te has ido en dirección contraria.",
    "ja": "逆方向に乗ってしまったと言う。"
   },
   "ex": [
    {
     "h": "对不起，我坐反方向了。",
     "p": "Duìbuqǐ, wǒ zuò fǎn fāngxiàng le.",
     "t": {
      "en": "Sorry, I went the wrong way.",
      "ko": "죄송해요, 반대 방향으로 탔어요.",
      "es": "Perdón, me fui en dirección contraria.",
      "ja": "すみません、逆方向に乗ってしまいました。"
     }
    },
    {
     "h": "我可能坐反方向了。",
     "p": "Wǒ kěnéng zuò fǎn fāngxiàng le.",
     "t": {
      "en": "I may have gone the wrong way.",
      "ko": "제가 반대 방향으로 탄 것 같아요.",
      "es": "Puede que me haya ido en dirección contraria.",
      "ja": "逆方向に乗ったかもしれません。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-213",
   "level": "travel",
   "formula": "请到 + [Place] + 提醒我下车",
   "pinyin": "Qǐng dào + [Place] + tíxǐng wǒ xiàchē",
   "slot": {
    "en": "Fill the slot with your own words: Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place",
    "es": "Rellena el hueco con tus palabras: Place",
    "ja": "空欄に自分の言葉を入れる：Place"
   },
   "nuance": {
    "en": "Ask the driver to remind you to get off.",
    "ko": "~에 도착하면 내리라고 알려 달라고 해요.",
    "es": "Pide que te avisen para bajarte.",
    "ja": "〜に着いたら降りるよう知らせてと頼む。"
   },
   "ex": [
    {
     "h": "到了请提醒我下车。",
     "p": "Dàole qǐng tíxǐng wǒ xiàchē.",
     "t": {
      "en": "Please remind me to get off when we arrive.",
      "ko": "도착하면 내리라고 알려 주세요.",
      "es": "Avíseme cuando lleguemos, por favor.",
      "ja": "着いたら降りるよう知らせてください。"
     }
    },
    {
     "h": "到站请提醒我下车。",
     "p": "Dàozhàn qǐng tíxǐng wǒ xiàchē.",
     "t": {
      "en": "Please remind me to get off at the stop.",
      "ko": "역에 도착하면 내리라고 알려 주세요.",
      "es": "Avíseme cuando llegue a la parada.",
      "ja": "駅に着いたら降りるよう教えてください。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-214",
   "level": "travel",
   "formula": "我要在 + [Place] + 下车",
   "pinyin": "Wǒ yào zài + [Place] + xiàchē",
   "slot": {
    "en": "Fill the slot with your own words: Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place",
    "es": "Rellena el hueco con tus palabras: Place",
    "ja": "空欄に自分の言葉を入れる：Place"
   },
   "nuance": {
    "en": "Say where you want to get off.",
    "ko": "어디에서 내릴지 말해요.",
    "es": "Di dónde quieres bajarte.",
    "ja": "どこで降りるか言う。"
   },
   "ex": [
    {
     "h": "我要在人民广场下车。",
     "p": "Wǒ yào zài Rénmín Guǎngchǎng xiàchē.",
     "t": {
      "en": "I want to get off at People's Square.",
      "ko": "런민광장에서 내릴게요.",
      "es": "Quiero bajarme en la Plaza del Pueblo.",
      "ja": "人民広場で降ります。"
     }
    },
    {
     "h": "我要在终点下车。",
     "p": "Wǒ yào zài zhōngdiǎn xiàchē.",
     "t": {
      "en": "I want to get off at the last stop.",
      "ko": "종점에서 내릴게요.",
      "es": "Quiero bajarme en la última parada.",
      "ja": "終点で降ります。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-t-215",
   "level": "travel",
   "formula": "[Place] + 是哪一个方向？",
   "pinyin": "[Place] + shì nǎ yí ge fāngxiàng?",
   "slot": {
    "en": "Fill the slot with your own words: Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place",
    "es": "Rellena el hueco con tus palabras: Place",
    "ja": "空欄に自分の言葉を入れる：Place"
   },
   "nuance": {
    "en": "Ask which direction a place is in.",
    "ko": "~이 어느 방향인지 물어요.",
    "es": "Preguntar en qué dirección está.",
    "ja": "〜がどの方向か尋ねる。"
   },
   "ex": [
    {
     "h": "地铁站是哪一个方向？",
     "p": "Dìtiězhàn shì nǎ yí ge fāngxiàng?",
     "t": {
      "en": "Which direction is the metro station?",
      "ko": "지하철역이 어느 방향이에요?",
      "es": "¿En qué dirección está el metro?",
      "ja": "地下鉄駅はどの方向ですか。"
     }
    },
    {
     "h": "出口是哪一个方向？",
     "p": "Chūkǒu shì nǎ yí ge fāngxiàng?",
     "t": {
      "en": "Which direction is the exit?",
      "ko": "출구가 어느 방향이에요?",
      "es": "¿En qué dirección está la salida?",
      "ja": "出口はどの方向ですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-216",
   "level": "travel",
   "formula": "地铁 + 几号线 + 到 + [Place]？",
   "pinyin": "Dìtiě + jǐ hào xiàn + dào + [Place]?",
   "slot": {
    "en": "Fill the slot with your own words: Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place",
    "es": "Rellena el hueco con tus palabras: Place",
    "ja": "空欄に自分の言葉を入れる：Place"
   },
   "nuance": {
    "en": "Ask which metro line goes to a place.",
    "ko": "몇 호선이 ~에 가는지 물어요.",
    "es": "Preguntar qué línea de metro va a un lugar.",
    "ja": "何号線が〜へ行くか尋ねる。"
   },
   "ex": [
    {
     "h": "地铁几号线到机场？",
     "p": "Dìtiě jǐ hào xiàn dào jīchǎng?",
     "t": {
      "en": "Which metro line goes to the airport?",
      "ko": "지하철 몇 호선이 공항에 가요?",
      "es": "¿Qué línea de metro va al aeropuerto?",
      "ja": "地下鉄何号線が空港へ行きますか。"
     }
    },
    {
     "h": "地铁几号线到火车站？",
     "p": "Dìtiě jǐ hào xiàn dào huǒchēzhàn?",
     "t": {
      "en": "Which metro line goes to the train station?",
      "ko": "지하철 몇 호선이 기차역에 가요?",
      "es": "¿Qué línea de metro va a la estación?",
      "ja": "地下鉄何号線が駅へ行きますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-217",
   "level": "travel",
   "formula": "出站以后怎么走？",
   "pinyin": "Chūzhàn yǐhòu zěnme zǒu?",
   "slot": {
    "en": "Fill the slot with your own words: 出站以后怎么走？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 出站以后怎么走？",
    "es": "Rellena el hueco con tus palabras: 出站以后怎么走？",
    "ja": "空欄に自分の言葉を入れる：出站以后怎么走？"
   },
   "nuance": {
    "en": "Ask where to go after leaving the station.",
    "ko": "역에서 나온 뒤 어떻게 가는지 물어요.",
    "es": "Preguntar cómo seguir tras salir de la estación.",
    "ja": "駅を出てからどう行くか尋ねる。"
   },
   "ex": [
    {
     "h": "出站以后怎么走？",
     "p": "Chūzhàn yǐhòu zěnme zǒu?",
     "t": {
      "en": "How do I get there after leaving the station?",
      "ko": "역에서 나와서 어떻게 가요?",
      "es": "¿Cómo sigo después de salir de la estación?",
      "ja": "改札を出てからどう行きますか。"
     }
    },
    {
     "h": "出站以后往哪边走？",
     "p": "Chūzhàn yǐhòu wǎng nǎbiān zǒu?",
     "t": {
      "en": "Which way after leaving the station?",
      "ko": "역에서 나와서 어느 쪽으로 가요?",
      "es": "¿Hacia dónde se va tras salir?",
      "ja": "改札を出てからどちらへ行きますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-218",
   "level": "travel",
   "formula": "找 + [Noun] + 的入口",
   "pinyin": "zhǎo + [Noun] + de rùkǒu",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Ask where the entrance to something is.",
    "ko": "~입구를 찾는다고 말해요.",
    "es": "Buscar la entrada de algo.",
    "ja": "〜の入り口を探す。"
   },
   "ex": [
    {
     "h": "我找地铁站的入口。",
     "p": "Wǒ zhǎo dìtiězhàn de rùkǒu.",
     "t": {
      "en": "I'm looking for the metro entrance.",
      "ko": "지하철역 입구를 찾고 있어요.",
      "es": "Busco la entrada del metro.",
      "ja": "地下鉄の入り口を探しています。"
     }
    },
    {
     "h": "我找博物馆的入口。",
     "p": "Wǒ zhǎo bówùguǎn de rùkǒu.",
     "t": {
      "en": "I'm looking for the museum entrance.",
      "ko": "박물관 입구를 찾고 있어요.",
      "es": "Busco la entrada del museo.",
      "ja": "博物館の入り口を探しています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-219",
   "level": "travel",
   "formula": "出租车 + 在哪儿打？",
   "pinyin": "Chūzūchē + zài nǎr dǎ?",
   "slot": {
    "en": "Fill the slot with your own words: 出租车 + 在哪儿打？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 出租车 + 在哪儿打？",
    "es": "Rellena el hueco con tus palabras: 出租车 + 在哪儿打？",
    "ja": "空欄に自分の言葉を入れる：出租车 + 在哪儿打？"
   },
   "nuance": {
    "en": "Ask where to get a taxi.",
    "ko": "택시를 어디서 잡는지 물어요.",
    "es": "Preguntar dónde coger un taxi.",
    "ja": "タクシーをどこで拾うか尋ねる。"
   },
   "ex": [
    {
     "h": "出租车在哪儿打？",
     "p": "Chūzūchē zài nǎr dǎ?",
     "t": {
      "en": "Where can I get a taxi?",
      "ko": "택시는 어디서 타요?",
      "es": "¿Dónde se toma un taxi?",
      "ja": "タクシーはどこで拾えますか。"
     }
    },
    {
     "h": "这附近出租车在哪儿打？",
     "p": "Zhè fùjìn chūzūchē zài nǎr dǎ?",
     "t": {
      "en": "Where's the nearest taxi stand?",
      "ko": "이 근처에서 택시 어디서 타요?",
      "es": "¿Dónde se coge un taxi por aquí?",
      "ja": "この近くでタクシーはどこで拾えますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-220",
   "level": "travel",
   "formula": "可以停在 + [Place] + 吗？",
   "pinyin": "Kěyǐ tíng zài + [Place] + ma?",
   "slot": {
    "en": "Fill the slot with your own words: Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place",
    "es": "Rellena el hueco con tus palabras: Place",
    "ja": "空欄に自分の言葉を入れる：Place"
   },
   "nuance": {
    "en": "Ask if the driver can stop at a place.",
    "ko": "~에 세울 수 있는지 물어요.",
    "es": "Preguntar si puede parar en un lugar.",
    "ja": "〜で停められるか尋ねる。"
   },
   "ex": [
    {
     "h": "可以停在前面吗？",
     "p": "Kěyǐ tíng zài qiánmiàn ma?",
     "t": {
      "en": "Can you stop up ahead?",
      "ko": "앞에 세워 주실 수 있어요?",
      "es": "¿Puede parar más adelante?",
      "ja": "前で止めてもらえますか。"
     }
    },
    {
     "h": "可以停在酒店门口吗？",
     "p": "Kěyǐ tíng zài jiǔdiàn ménkǒu ma?",
     "t": {
      "en": "Can you stop at the hotel entrance?",
      "ko": "호텔 입구에 세워 주실 수 있어요?",
      "es": "¿Puede parar en la entrada del hotel?",
      "ja": "ホテルの入り口で止めてもらえますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-221",
   "level": "travel",
   "formula": "到 + [Place] + 大概多久？",
   "pinyin": "Dào + [Place] + dàgài duōjiǔ?",
   "slot": {
    "en": "Fill the slot with your own words: Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place",
    "es": "Rellena el hueco con tus palabras: Place",
    "ja": "空欄に自分の言葉を入れる：Place"
   },
   "nuance": {
    "en": "Ask roughly how long it takes to get somewhere.",
    "ko": "~까지 대략 얼마나 걸리는지 물어요.",
    "es": "Preguntar más o menos cuánto se tarda.",
    "ja": "〜までだいたいどれくらいかかるか尋ねる。"
   },
   "ex": [
    {
     "h": "到天安门大概多久？",
     "p": "Dào Tiān'ānmén dàgài duōjiǔ?",
     "t": {
      "en": "Roughly how long to Tiananmen?",
      "ko": "톈안먼까지 대략 얼마나 걸려요?",
      "es": "¿Más o menos cuánto se tarda a Tiananmen?",
      "ja": "天安門までだいたいどのくらいですか。"
     }
    },
    {
     "h": "到机场大概多久？",
     "p": "Dào jīchǎng dàgài duōjiǔ?",
     "t": {
      "en": "Roughly how long to the airport?",
      "ko": "공항까지 대략 얼마나 걸려요?",
      "es": "¿Más o menos cuánto se tarda al aeropuerto?",
      "ja": "空港までだいたいどのくらいですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-222",
   "level": "travel",
   "formula": "这里堵车吗？",
   "pinyin": "Zhèlǐ dǔchē ma?",
   "slot": {
    "en": "Fill the slot with your own words: 这里堵车吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 这里堵车吗？",
    "es": "Rellena el hueco con tus palabras: 这里堵车吗？",
    "ja": "空欄に自分の言葉を入れる：这里堵车吗？"
   },
   "nuance": {
    "en": "Ask if there's traffic here.",
    "ko": "여기 막히는지 물어요.",
    "es": "Preguntar si hay atasco aquí.",
    "ja": "ここは渋滞しますか。"
   },
   "ex": [
    {
     "h": "现在是高峰期，这里堵车吗？",
     "p": "Xiànzài shì gāofēngqī, zhèlǐ dǔchē ma?",
     "t": {
      "en": "It's rush hour — is it jammed here?",
      "ko": "지금 퇴근 시간인데 여기 막혀요?",
      "es": "Es hora punta, ¿hay atasco aquí?",
      "ja": "今はラッシュ時、ここは渋滞しますか。"
     }
    },
    {
     "h": "前面堵车吗？",
     "p": "Qiánmiàn dǔchē ma?",
     "t": {
      "en": "Is there traffic up ahead?",
      "ko": "앞이 막혀요?",
      "es": "¿Hay atasco más adelante?",
      "ja": "前は渋滞していますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-223",
   "level": "travel",
   "formula": "走高速还是走地面？",
   "pinyin": "Zǒu gāosù háishi zǒu dìmiàn?",
   "slot": {
    "en": "Fill the slot with your own words: 走高速还是走地面？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 走高速还是走地面？",
    "es": "Rellena el hueco con tus palabras: 走高速还是走地面？",
    "ja": "空欄に自分の言葉を入れる：走高速还是走地面？"
   },
   "nuance": {
    "en": "Ask whether the driver takes the highway or local roads.",
    "ko": "고속도로로 갈지 일반 도로로 갈지 물어요.",
    "es": "Preguntar si va por autopista o por calles.",
    "ja": "高速か一般道か尋ねる。"
   },
   "ex": [
    {
     "h": "师傅，走高速还是走地面？",
     "p": "Shīfu, zǒu gāosù háishi zǒu dìmiàn?",
     "t": {
      "en": "Driver, highway or local roads?",
      "ko": "기사님, 고속도로로 가요, 일반 도로로 가요?",
      "es": "Conductor, ¿autopista o calles?",
      "ja": "運転手さん、高速ですか一般道ですか。"
     }
    },
    {
     "h": "堵车了，走高速还是走地面？",
     "p": "Dǔchē le, zǒu gāosù háishi zǒu dìmiàn?",
     "t": {
      "en": "There's traffic — highway or local streets?",
      "ko": "막히네요, 고속도로로 가요, 일반 도로로 가요?",
      "es": "Hay atasco, ¿autopista o calles?",
      "ja": "渋滞している、高速か一般道か。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-224",
   "level": "travel",
   "formula": "请开慢一点",
   "pinyin": "Qǐng kāi màn yìdiǎn",
   "slot": {
    "en": "Fill the slot with your own words: 请开慢一点",
    "ko": "빈칸에 알맞은 말을 넣으세요: 请开慢一点",
    "es": "Rellena el hueco con tus palabras: 请开慢一点",
    "ja": "空欄に自分の言葉を入れる：请开慢一点"
   },
   "nuance": {
    "en": "Ask the driver to go slower.",
    "ko": "조금 천천히 가 달라고 해요.",
    "es": "Pida al conductor que vaya más despacio.",
    "ja": "もう少しゆっくり走ってと頼む。"
   },
   "ex": [
    {
     "h": "我有点晕车，请开慢一点。",
     "p": "Wǒ yǒudiǎn yùnchē, qǐng kāi màn yìdiǎn.",
     "t": {
      "en": "I get a bit carsick — please drive slower.",
      "ko": "차 멀미가 좀 나서 천천히 가 주세요.",
      "es": "Me mareo un poco, conduzca más despacio.",
      "ja": "少し車酔いするので、ゆっくり走ってください。"
     }
    },
    {
     "h": "孩子在车上，请开慢一点。",
     "p": "Háizi zài chē shàng, qǐng kāi màn yìdiǎn.",
     "t": {
      "en": "The child is in the car, please go slower.",
      "ko": "아이가 차에 있으니 천천히 가 주세요.",
      "es": "Hay un niño en el coche, vaya más despacio.",
      "ja": "子どもが乗っているので、ゆっくり走ってください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-225",
   "level": "travel",
   "formula": "我有 + [Noun] + 要托运",
   "pinyin": "Wǒ yǒu + [Noun] + yào tuōyùn",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Say you have something to check in.",
    "ko": "체크인할 ~이 있다고 말해요.",
    "es": "Tengo algo para facturar.",
    "ja": "預け入れたい〜があると言う。"
   },
   "ex": [
    {
     "h": "我有一个箱子要托运。",
     "p": "Wǒ yǒu yí ge xiāngzi yào tuōyùn.",
     "t": {
      "en": "I have a suitcase to check in.",
      "ko": "체크인할 캐리어가 하나 있어요.",
      "es": "Tengo una maleta para facturar.",
      "ja": "預け入れたいスーツケースが一つあります。"
     }
    },
    {
     "h": "我有两个包要托运。",
     "p": "Wǒ yǒu liǎng ge bāo yào tuōyùn.",
     "t": {
      "en": "I have two bags to check in.",
      "ko": "체크인할 가방이 두 개 있어요.",
      "es": "Tengo dos bolsas para facturar.",
      "ja": "預け入れたいバッグが二つあります。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-226",
   "level": "travel",
   "formula": "这个可以带上飞机吗？",
   "pinyin": "Zhège kěyǐ dài shàng fēijī ma?",
   "slot": {
    "en": "Fill the slot with your own words: 这个可以带上飞机吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 这个可以带上飞机吗？",
    "es": "Rellena el hueco con tus palabras: 这个可以带上飞机吗？",
    "ja": "空欄に自分の言葉を入れる：这个可以带上飞机吗？"
   },
   "nuance": {
    "en": "Ask if this item is allowed on board.",
    "ko": "이것을 비행기에 가지고 탈 수 있는지 물어요.",
    "es": "¿Se puede subir esto al avión?",
    "ja": "これは機内に持ち込めますか。"
   },
   "ex": [
    {
     "h": "这个可以带上飞机吗？",
     "p": "Zhège kěyǐ dài shàng fēijī ma?",
     "t": {
      "en": "Can I take this on the plane?",
      "ko": "이거 비행기에 들고 탈 수 있어요?",
      "es": "¿Puedo subir esto al avión?",
      "ja": "これは機内に持ち込めますか。"
     }
    },
    {
     "h": "这瓶酒可以带上飞机吗？",
     "p": "Zhè píng jiǔ kěyǐ dài shàng fēijī ma?",
     "t": {
      "en": "Can I bring this bottle of wine on the plane?",
      "ko": "이 술 한 병 비행기에 가지고 탈 수 있어요?",
      "es": "¿Puedo llevar esta botella de vino al avión?",
      "ja": "このお酒は機内に持ち込めますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-227",
   "level": "travel",
   "formula": "登机口在哪儿？",
   "pinyin": "Dēngjīkǒu zài nǎr?",
   "slot": {
    "en": "Fill the slot with your own words: 登机口在哪儿？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 登机口在哪儿？",
    "es": "Rellena el hueco con tus palabras: 登机口在哪儿？",
    "ja": "空欄に自分の言葉を入れる：登机口在哪儿？"
   },
   "nuance": {
    "en": "Ask where the boarding gate is.",
    "ko": "탑승구가 어디인지 물어요.",
    "es": "¿Dónde está la puerta de embarque?",
    "ja": "搭乗口はどこか尋ねる。"
   },
   "ex": [
    {
     "h": "请问登机口在哪儿？",
     "p": "Qǐngwèn dēngjīkǒu zài nǎr?",
     "t": {
      "en": "Excuse me, where is the boarding gate?",
      "ko": "탑승구가 어디예요?",
      "es": "Disculpe, ¿dónde está la puerta de embarque?",
      "ja": "すみません、搭乗口はどこですか。"
     }
    },
    {
     "h": "登机口在几楼？",
     "p": "Dēngjīkǒu zài jǐ lóu?",
     "t": {
      "en": "Which floor is the boarding gate on?",
      "ko": "탑승구가 몇 층에 있어요?",
      "es": "¿En qué piso está la puerta de embarque?",
      "ja": "搭乗口は何階ですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-228",
   "level": "travel",
   "formula": "几点开始检票？",
   "pinyin": "Jǐ diǎn kāishǐ jiǎnpiào?",
   "slot": {
    "en": "Fill the slot with your own words: 几点开始检票？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 几点开始检票？",
    "es": "Rellena el hueco con tus palabras: 几点开始检票？",
    "ja": "空欄に自分の言葉を入れる：几点开始检票？"
   },
   "nuance": {
    "en": "Ask when boarding/check-in starts.",
    "ko": "몇 시에 검표를 시작하는지 물어요.",
    "es": "¿A qué hora empieza el control?",
    "ja": "何時から改札が始まるか尋ねる。"
   },
   "ex": [
    {
     "h": "这个航班几点开始检票？",
     "p": "Zhège hángbān jǐ diǎn kāishǐ jiǎnpiào?",
     "t": {
      "en": "When does boarding start for this flight?",
      "ko": "이 항공편 몇 시에 탑승 시작해요?",
      "es": "¿A qué hora empieza el embarque de este vuelo?",
      "ja": "この便は何時から搭乗が始まりますか。"
     }
    },
    {
     "h": "高铁几点开始检票？",
     "p": "Gāotiě jǐ diǎn kāishǐ jiǎnpiào?",
     "t": {
      "en": "When does ticket checking start for the train?",
      "ko": "고속열차는 몇 시에 검표해요?",
      "es": "¿A qué hora empieza el control del tren?",
      "ja": "高速列車は何時から改札ですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-229",
   "level": "travel",
   "formula": "航班 + 延误了多久？",
   "pinyin": "Hángbān + yánwù le duōjiǔ?",
   "slot": {
    "en": "Fill the slot with your own words: 航班 + 延误了多久？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 航班 + 延误了多久？",
    "es": "Rellena el hueco con tus palabras: 航班 + 延误了多久？",
    "ja": "空欄に自分の言葉を入れる：航班 + 延误了多久？"
   },
   "nuance": {
    "en": "Ask how long a flight is delayed.",
    "ko": "항공편이 얼마나 지연됐는지 물어요.",
    "es": "¿Cuánto se retrasa el vuelo?",
    "ja": "便がどのくらい遅れているか尋ねる。"
   },
   "ex": [
    {
     "h": "这个航班延误了多久？",
     "p": "Zhège hángbān yánwù le duōjiǔ?",
     "t": {
      "en": "How long is this flight delayed?",
      "ko": "이 항공편 얼마나 지연됐어요?",
      "es": "¿Cuánto se ha retrasado este vuelo?",
      "ja": "この便はどのくらい遅れていますか。"
     }
    },
    {
     "h": "航班延误了三个小时。",
     "p": "Hángbān yánwù le sān ge xiǎoshí.",
     "t": {
      "en": "The flight was delayed three hours.",
      "ko": "항공편이 세 시간 지연됐어요.",
      "es": "El vuelo se retrasó tres horas.",
      "ja": "便は三時間遅れました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-230",
   "level": "travel",
   "formula": "行李转盘在哪儿？",
   "pinyin": "Xíngli zhuànpán zài nǎr?",
   "slot": {
    "en": "Fill the slot with your own words: 行李转盘在哪儿？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 行李转盘在哪儿？",
    "es": "Rellena el hueco con tus palabras: 行李转盘在哪儿？",
    "ja": "空欄に自分の言葉を入れる：行李转盘在哪儿？"
   },
   "nuance": {
    "en": "Ask where the baggage carousel is.",
    "ko": "수하물 회전 벨트가 어디인지 물어요.",
    "es": "¿Dónde está la cinta de equipajes?",
    "ja": "手荷物ベルトはどこか尋ねる。"
   },
   "ex": [
    {
     "h": "请问行李转盘在哪儿？",
     "p": "Qǐngwèn xíngli zhuànpán zài nǎr?",
     "t": {
      "en": "Where is the baggage carousel?",
      "ko": "수하물 회전 벨트가 어디예요?",
      "es": "¿Dónde está la cinta de equipajes?",
      "ja": "手荷物ベルトはどこですか。"
     }
    },
    {
     "h": "我的行李转盘是几号？",
     "p": "Wǒ de xíngli zhuànpán shì jǐ hào?",
     "t": {
      "en": "Which carousel is my luggage on?",
      "ko": "제 수하물 벨트는 몇 번이에요?",
      "es": "¿En qué cinta está mi equipaje?",
      "ja": "私の手荷物は何番のベルトですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-231",
   "level": "travel",
   "formula": "我找不到 + [Noun]",
   "pinyin": "Wǒ zhǎo bù dào + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Say you can't find something.",
    "ko": "무언가를 못 찾겠다고 말해요.",
    "es": "No encuentro algo.",
    "ja": "〜が見つからないと言う。"
   },
   "ex": [
    {
     "h": "我找不到出口了。",
     "p": "Wǒ zhǎo bù dào chūkǒu le.",
     "t": {
      "en": "I can't find the exit.",
      "ko": "출구를 못 찾겠어요.",
      "es": "No encuentro la salida.",
      "ja": "出口が見つかりません。"
     }
    },
    {
     "h": "我找不到我的行李了。",
     "p": "Wǒ zhǎo bù dào wǒ de xíngli le.",
     "t": {
      "en": "I can't find my luggage.",
      "ko": "제 짐을 못 찾겠어요.",
      "es": "No encuentro mi equipaje.",
      "ja": "自分の荷物が見つかりません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-232",
   "level": "travel",
   "formula": "可以帮我看一下地图吗？",
   "pinyin": "Kěyǐ bāng wǒ kàn yíxià dìtú ma?",
   "slot": {
    "en": "Fill the slot with your own words: 可以帮我看一下地图吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 可以帮我看一下地图吗？",
    "es": "Rellena el hueco con tus palabras: 可以帮我看一下地图吗？",
    "ja": "空欄に自分の言葉を入れる：可以帮我看一下地图吗？"
   },
   "nuance": {
    "en": "Ask someone to look at the map for you.",
    "ko": "지도를 좀 봐 달라고 부탁해요.",
    "es": "¿Puede mirar el mapa conmigo?",
    "ja": "地図を見てほしいと頼む。"
   },
   "ex": [
    {
     "h": "可以帮我看一下地图吗？",
     "p": "Kěyǐ bāng wǒ kàn yíxià dìtú ma?",
     "t": {
      "en": "Could you help me look at the map?",
      "ko": "지도 좀 봐 주실 수 있어요?",
      "es": "¿Puede ayudarme a mirar el mapa?",
      "ja": "地図を見ていただけますか。"
     }
    },
    {
     "h": "可以帮我在手机上看看地图吗？",
     "p": "Kěyǐ bāng wǒ zài shǒujī shàng kànkan dìtú ma?",
     "t": {
      "en": "Could you check the map on my phone?",
      "ko": "휴대폰으로 지도 좀 봐 주시겠어요?",
      "es": "¿Puede mirar el mapa en mi móvil?",
      "ja": "スマホの地図を見てもらえますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-233",
   "level": "travel",
   "formula": "这是 + [Place] + 吗？",
   "pinyin": "Zhè shì + [Place] + ma?",
   "slot": {
    "en": "Fill the slot with your own words: Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place",
    "es": "Rellena el hueco con tus palabras: Place",
    "ja": "空欄に自分の言葉を入れる：Place"
   },
   "nuance": {
    "en": "Confirm whether this is a place.",
    "ko": "여기가 ~인지 확인해요.",
    "es": "¿Es este tal lugar?",
    "ja": "ここが〜か確認する。"
   },
   "ex": [
    {
     "h": "这是地铁站吗？",
     "p": "Zhè shì dìtiězhàn ma?",
     "t": {
      "en": "Is this the metro station?",
      "ko": "여기가 지하철역이에요?",
      "es": "¿Es esta la estación de metro?",
      "ja": "ここは地下鉄駅ですか。"
     }
    },
    {
     "h": "这是去机场的大巴吗？",
     "p": "Zhè shì qù jīchǎng de dàbā ma?",
     "t": {
      "en": "Is this the bus to the airport?",
      "ko": "이거 공항 가는 버스예요?",
      "es": "¿Es este el autobús al aeropuerto?",
      "ja": "これは空港行きのバスですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-234",
   "level": "travel",
   "formula": "麻烦你 + 开一下门",
   "pinyin": "Máfan nǐ + kāi yíxià mén",
   "slot": {
    "en": "Fill the slot with your own words: 麻烦你 + 开一下门",
    "ko": "빈칸에 알맞은 말을 넣으세요: 麻烦你 + 开一下门",
    "es": "Rellena el hueco con tus palabras: 麻烦你 + 开一下门",
    "ja": "空欄に自分の言葉を入れる：麻烦你 + 开一下门"
   },
   "nuance": {
    "en": "Ask someone to open the door.",
    "ko": "문 좀 열어 달라고 해요.",
    "es": "Pida que abran la puerta.",
    "ja": "ドアを開けてと頼む。"
   },
   "ex": [
    {
     "h": "麻烦你开一下门。",
     "p": "Máfan nǐ kāi yíxià mén.",
     "t": {
      "en": "Could you open the door, please?",
      "ko": "문 좀 열어 주세요.",
      "es": "¿Me abre la puerta, por favor?",
      "ja": "ドアを開けてもらえますか。"
     }
    },
    {
     "h": "师傅，麻烦你开一下前门。",
     "p": "Shīfu, máfan nǐ kāi yíxià qiánmén.",
     "t": {
      "en": "Driver, please open the front door.",
      "ko": "기사님, 앞문 좀 열어 주세요.",
      "es": "Conductor, abra la puerta delantera, por favor.",
      "ja": "運転手さん、前のドアを開けてください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-235",
   "level": "travel",
   "formula": "下站 + 下车吗？",
   "pinyin": "Xià zhàn + xià chē ma?",
   "slot": {
    "en": "Fill the slot with your own words: 下站 + 下车吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 下站 + 下车吗？",
    "es": "Rellena el hueco con tus palabras: 下站 + 下车吗？",
    "ja": "空欄に自分の言葉を入れる：下站 + 下车吗？"
   },
   "nuance": {
    "en": "Ask whether someone gets off at the next stop.",
    "ko": "다음 역에서 내리는지 물어요.",
    "es": "¿Se baja en la próxima?",
    "ja": "次の駅で降りるか尋ねる。"
   },
   "ex": [
    {
     "h": "您下站下车吗？",
     "p": "Nín xià zhàn xià chē ma?",
     "t": {
      "en": "Are you getting off at the next stop?",
      "ko": "다음 역에서 내리세요?",
      "es": "¿Se baja en la próxima parada?",
      "ja": "次の駅で降りますか。"
     }
    },
    {
     "h": "前面一站下车吗？",
     "p": "Qiánmiàn yí zhàn xià chē ma?",
     "t": {
      "en": "Getting off one stop ahead?",
      "ko": "앞 역에서 내려요?",
      "es": "¿Se baja en la parada anterior?",
      "ja": "一つ前の駅で降りますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-236",
   "level": "travel",
   "formula": "我坐过站了怎么办？",
   "pinyin": "Wǒ zuò guò zhàn le zěnme bàn?",
   "slot": {
    "en": "Fill the slot with your own words: 我坐过站了怎么办？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 我坐过站了怎么办？",
    "es": "Rellena el hueco con tus palabras: 我坐过站了怎么办？",
    "ja": "空欄に自分の言葉を入れる：我坐过站了怎么办？"
   },
   "nuance": {
    "en": "Ask what to do after missing your stop.",
    "ko": "역을 지나쳤을 때 어떻게 하는지 물어요.",
    "es": "¿Qué hago si me pasé de parada?",
    "ja": "乗り過ごしたらどうするか尋ねる。"
   },
   "ex": [
    {
     "h": "我坐过站了怎么办？",
     "p": "Wǒ zuò guò zhàn le zěnme bàn?",
     "t": {
      "en": "I missed my stop — what should I do?",
      "ko": "역을 지나쳤는데 어떡하죠?",
      "es": "Me pasé de parada, ¿qué hago?",
      "ja": "乗り過ごしました、どうすればいいですか。"
     }
    },
    {
     "h": "我好像坐过站了，怎么办？",
     "p": "Wǒ hǎoxiàng zuò guò zhàn le, zěnme bàn?",
     "t": {
      "en": "I think I missed my stop, what now?",
      "ko": "역을 지나친 것 같은데 어떡하죠?",
      "es": "Creo que me pasé de parada, ¿qué hago?",
      "ja": "乗り過ごしたようです、どうしましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-237",
   "level": "travel",
   "formula": "可以补票吗？",
   "pinyin": "Kěyǐ bǔpiào ma?",
   "slot": {
    "en": "Fill the slot with your own words: 可以补票吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 可以补票吗？",
    "es": "Rellena el hueco con tus palabras: 可以补票吗？",
    "ja": "空欄に自分の言葉を入れる：可以补票吗？"
   },
   "nuance": {
    "en": "Ask if you can pay the fare difference.",
    "ko": "차비를 추가로 낼 수 있는지 물어요.",
    "es": "¿Se puede pagar la diferencia?",
    "ja": "差額を払えるか尋ねる。"
   },
   "ex": [
    {
     "h": "我坐过站了，可以补票吗？",
     "p": "Wǒ zuò guò zhàn le, kěyǐ bǔpiào ma?",
     "t": {
      "en": "I missed my stop — can I pay the extra fare?",
      "ko": "역을 지나쳤는데 추가 요금을 낼 수 있어요?",
      "es": "Me pasé de parada, ¿puedo pagar la diferencia?",
      "ja": "乗り過ごしました、差額を払えますか。"
     }
    },
    {
     "h": "车票丢了，可以补票吗？",
     "p": "Chēpiào diū le, kěyǐ bǔpiào ma?",
     "t": {
      "en": "I lost my ticket — can I buy a replacement?",
      "ko": "차표를 잃어버렸는데 다시 살 수 있어요?",
      "es": "Perdí el billete, ¿puedo sacar otro?",
      "ja": "切符をなくしました、再発行できますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-238",
   "level": "travel",
   "formula": "站票也行",
   "pinyin": "Zhànpiào yě xíng",
   "slot": {
    "en": "Fill the slot with your own words: 站票也行",
    "ko": "빈칸에 알맞은 말을 넣으세요: 站票也行",
    "es": "Rellena el hueco con tus palabras: 站票也行",
    "ja": "空欄に自分の言葉を入れる：站票也行"
   },
   "nuance": {
    "en": "Say a standing ticket is fine too.",
    "ko": "입석표도 괜찮다고 말해요.",
    "es": "Un billete de pie también sirve.",
    "ja": "立席でもいいと言う。"
   },
   "ex": [
    {
     "h": "没有座位，站票也行。",
     "p": "Méiyǒu zuòwèi, zhànpiào yě xíng.",
     "t": {
      "en": "No seats? A standing ticket is fine too.",
      "ko": "좌석이 없으면 입석표도 괜찮아요.",
      "es": "¿No hay asientos? Un billete de pie sirve.",
      "ja": "席がなければ立席でもいいです。"
     }
    },
    {
     "h": "站票也行，只要今天能走。",
     "p": "Zhànpiào yě xíng, zhǐyào jīntiān néng zǒu.",
     "t": {
      "en": "Standing is fine, as long as I can leave today.",
      "ko": "입석도 괜찮아요, 오늘만 갈 수 있으면 돼요.",
      "es": "De pie está bien, si puedo ir hoy.",
      "ja": "立席でもいいので、今日行ければ大丈夫です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-239",
   "level": "travel",
   "formula": "要一张 + [Type] + 票",
   "pinyin": "Yào yì zhāng + [Type] + piào",
   "slot": {
    "en": "Fill the slot with your own words: Type",
    "ko": "빈칸에 알맞은 말을 넣으세요: Type",
    "es": "Rellena el hueco con tus palabras: Type",
    "ja": "空欄に自分の言葉を入れる：Type"
   },
   "nuance": {
    "en": "Buy one ticket of a certain type.",
    "ko": "~표 한 장 달라고 해요.",
    "es": "Pide un billete de cierto tipo.",
    "ja": "〜の切符を一枚頼む。"
   },
   "ex": [
    {
     "h": "要一张去北京的高铁票。",
     "p": "Yào yì zhāng qù Běijīng de gāotiěpiào.",
     "t": {
      "en": "One high-speed ticket to Beijing, please.",
      "ko": "베이징행 고속열차 표 한 장 주세요.",
      "es": "Un billete de tren a Pekín, por favor.",
      "ja": "北京行きの高速列車の切符を一枚ください。"
     }
    },
    {
     "h": "要一张往返票。",
     "p": "Yào yì zhāng wǎngfǎnpiào.",
     "t": {
      "en": "One round-trip ticket, please.",
      "ko": "왕복표 한 장 주세요.",
      "es": "Un billete de ida y vuelta, por favor.",
      "ja": "往復切符を一枚ください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-240",
   "level": "travel",
   "formula": "儿童票 + 多少钱？",
   "pinyin": "Értóngpiào + duōshao qián?",
   "slot": {
    "en": "Fill the slot with your own words: 儿童票 + 多少钱？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 儿童票 + 多少钱？",
    "es": "Rellena el hueco con tus palabras: 儿童票 + 多少钱？",
    "ja": "空欄に自分の言葉を入れる：儿童票 + 多少钱？"
   },
   "nuance": {
    "en": "Ask the child ticket price.",
    "ko": "어린이 표가 얼마인지 물어요.",
    "es": "¿Cuánto cuesta el billete infantil?",
    "ja": "子ども料金はいくらか尋ねる。"
   },
   "ex": [
    {
     "h": "儿童票多少钱？",
     "p": "Értóngpiào duōshao qián?",
     "t": {
      "en": "How much is a child ticket?",
      "ko": "어린이 표는 얼마예요?",
      "es": "¿Cuánto cuesta el billete infantil?",
      "ja": "子ども切符はいくらですか。"
     }
    },
    {
     "h": "一米二的儿童票多少钱？",
     "p": "Yì mǐ èr de értóngpiào duōshao qián?",
     "t": {
      "en": "How much is a child ticket for a 1.2m child?",
      "ko": "1.2미터 어린이 표는 얼마예요?",
      "es": "¿Cuánto cuesta el billete infantil para 1,2 m?",
      "ja": "1.2メートルの子ども切符はいくらですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-241",
   "level": "travel",
   "formula": "学生证 + 有优惠吗？",
   "pinyin": "Xuéshengzhèng + yǒu yōuhuì ma?",
   "slot": {
    "en": "Fill the slot with your own words: 学生证 + 有优惠吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 学生证 + 有优惠吗？",
    "es": "Rellena el hueco con tus palabras: 学生证 + 有优惠吗？",
    "ja": "空欄に自分の言葉を入れる：学生证 + 有优惠吗？"
   },
   "nuance": {
    "en": "Ask if a student card gets a discount.",
    "ko": "학생증 할인이 있는지 물어요.",
    "es": "¿Hay descuento con carné de estudiante?",
    "ja": "学生証で割引があるか尋ねる。"
   },
   "ex": [
    {
     "h": "学生证有优惠吗？",
     "p": "Xuéshengzhèng yǒu yōuhuì ma?",
     "t": {
      "en": "Is there a student discount?",
      "ko": "학생증 할인 있어요?",
      "es": "¿Hay descuento de estudiante?",
      "ja": "学生証で割引はありますか。"
     }
    },
    {
     "h": "门票用学生证有优惠吗？",
     "p": "Ménpiào yòng xuéshengzhèng yǒu yōuhuì ma?",
     "t": {
      "en": "Is there a student discount on tickets?",
      "ko": "입장권에 학생증 할인 있어요?",
      "es": "¿Hay descuento de estudiante en las entradas?",
      "ja": "入場券は学生証で割引になりますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-242",
   "level": "travel",
   "formula": "这张票 + 包含 + [Noun] + 吗？",
   "pinyin": "Zhè zhāng piào + bāohán + [Noun] + ma?",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Ask whether a ticket includes something.",
    "ko": "이 표에 ~이 포함되는지 물어요.",
    "es": "¿Este billete incluye algo?",
    "ja": "この切符に〜が含まれるか尋ねる。"
   },
   "ex": [
    {
     "h": "这张票包含早餐吗？",
     "p": "Zhè zhāng piào bāohán zǎocān ma?",
     "t": {
      "en": "Does this ticket include breakfast?",
      "ko": "이 표에 조식이 포함돼요?",
      "es": "¿Este billete incluye desayuno?",
      "ja": "この切符に朝食は含まれますか。"
     }
    },
    {
     "h": "这张票包含导游吗？",
     "p": "Zhè zhāng piào bāohán dǎoyóu ma?",
     "t": {
      "en": "Does this ticket include a guide?",
      "ko": "이 표에 가이드가 포함돼요?",
      "es": "¿Este billete incluye guía?",
      "ja": "この切符にガイドは含まれますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-243",
   "level": "travel",
   "formula": "改签要手续费吗？",
   "pinyin": "Tuìpiào yào shǒuxùfèi ma?",
   "slot": {
    "en": "Fill the slot with your own words: 退票要手续费吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 退票要手续费吗？",
    "es": "Rellena el hueco con tus palabras: 退票要手续费吗？",
    "ja": "空欄に自分の言葉を入れる：退票要手续费吗？"
   },
   "nuance": {
    "en": "Ask whether refunding costs a fee.",
    "ko": "환불 수수료가 있는지 물어요.",
    "es": "¿Cobran comisión por devolverlo?",
    "ja": "払い戻しに手数料が要るか尋ねる。"
   },
   "ex": [
    {
     "h": "改签要手续费吗？",
     "p": "Tuìpiào yào shǒuxùfèi ma?",
     "t": {
      "en": "Is there a fee to refund the ticket?",
      "ko": "환불할 때 수수료가 붙어요?",
      "es": "¿Hay comisión por devolver el billete?",
      "ja": "払い戻しに手数料はかかりますか。"
     }
    },
    {
     "h": "退这张票要手续费吗？",
     "p": "Xiànzài tuìpiào yào shǒuxùfèi ma?",
     "t": {
      "en": "Is there a fee to refund it now?",
      "ko": "지금 환불하면 수수료가 있어요?",
      "es": "¿Cobran comisión por devolverlo ahora?",
      "ja": "今払い戻すと手数料はかかりますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-244",
   "level": "travel",
   "formula": "我去 + [Place] + 的站台",
   "pinyin": "Wǒ qù + [Place] + de zhàntái",
   "slot": {
    "en": "Fill the slot with your own words: Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place",
    "es": "Rellena el hueco con tus palabras: Place",
    "ja": "空欄に自分の言葉を入れる：Place"
   },
   "nuance": {
    "en": "Say you're heading to the platform for a destination.",
    "ko": "~행 승강장에 간다고 말해요.",
    "es": "Voy al andén de tal destino.",
    "ja": "〜行きのホームへ行くと言う。"
   },
   "ex": [
    {
     "h": "我去上海的车在几号站台？",
     "p": "Wǒ qù Shànghǎi de chē zài jǐ hào zhàntái?",
     "t": {
      "en": "Which platform is the train to Shanghai?",
      "ko": "상하이 가는 차는 몇 번 승강장이에요?",
      "es": "¿En qué andén está el tren a Shanghái?",
      "ja": "上海行きの列車は何番ホームですか。"
     }
    },
    {
     "h": "我去北京的站台在哪边？",
     "p": "Wǒ qù Běijīng de zhàntái zài nǎbiān?",
     "t": {
      "en": "Which side is the platform for Beijing?",
      "ko": "베이징 가는 승강장은 어느 쪽이에요?",
      "es": "¿De qué lado está el andén para Pekín?",
      "ja": "北京行きのホームはどちらですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-245",
   "level": "travel",
   "formula": "车 + 到了吗？",
   "pinyin": "Chē + dào le ma?",
   "slot": {
    "en": "Fill the slot with your own words: 车 + 到了吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 车 + 到了吗？",
    "es": "Rellena el hueco con tus palabras: 车 + 到了吗？",
    "ja": "空欄に自分の言葉を入れる：车 + 到了吗？"
   },
   "nuance": {
    "en": "Ask if the bus/train has arrived.",
    "ko": "차가 도착했는지 물어요.",
    "es": "¿Ya llegó el vehículo?",
    "ja": "車が来たか尋ねる。"
   },
   "ex": [
    {
     "h": "车到了吗？",
     "p": "Chē dào le ma?",
     "t": {
      "en": "Has the bus arrived?",
      "ko": "차 왔어요?",
      "es": "¿Ya llegó el autobús?",
      "ja": "車は来ましたか。"
     }
    },
    {
     "h": "去机场的车到了吗？",
     "p": "Qù jīchǎng de chē dào le ma?",
     "t": {
      "en": "Has the airport bus arrived?",
      "ko": "공항 가는 차 왔어요?",
      "es": "¿Llegó el autobús al aeropuerto?",
      "ja": "空港行きのバスは来ましたか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-246",
   "level": "travel",
   "formula": "下一趟 + 是几点？",
   "pinyin": "Xià yí tàng + shì jǐ diǎn?",
   "slot": {
    "en": "Fill the slot with your own words: 下一趟 + 是几点？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 下一趟 + 是几点？",
    "es": "Rellena el hueco con tus palabras: 下一趟 + 是几点？",
    "ja": "空欄に自分の言葉を入れる：下一趟 + 是几点？"
   },
   "nuance": {
    "en": "Ask when the next departure is.",
    "ko": "다음 편이 몇 시인지 물어요.",
    "es": "¿A qué hora es el siguiente?",
    "ja": "次の便は何時か尋ねる。"
   },
   "ex": [
    {
     "h": "下一趟是几点？",
     "p": "Xià yí tàng shì jǐ diǎn?",
     "t": {
      "en": "What time is the next one?",
      "ko": "다음 편은 몇 시예요?",
      "es": "¿A qué hora sale el siguiente?",
      "ja": "次の便は何時ですか。"
     }
    },
    {
     "h": "下一趟大巴是几点？",
     "p": "Xià yí tàng dàbā shì jǐ diǎn?",
     "t": {
      "en": "What time is the next coach?",
      "ko": "다음 버스는 몇 시예요?",
      "es": "¿A qué hora es el siguiente autocar?",
      "ja": "次のバスは何時ですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-247",
   "level": "travel",
   "formula": "我赶不上 + [Noun] + 了",
   "pinyin": "Wǒ gǎn bù shàng + [Noun] + le",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Say you won't make something in time.",
    "ko": "시간에 못 맞춘다고 말해요.",
    "es": "No llegaré a tiempo a algo.",
    "ja": "〜に間に合わないと言う。"
   },
   "ex": [
    {
     "h": "我赶不上这班车了。",
     "p": "Wǒ gǎn bù shàng zhè bān chē le.",
     "t": {
      "en": "I won't make this bus.",
      "ko": "이 버스 못 타겠어요.",
      "es": "No alcanzaré este autobús.",
      "ja": "このバスに間に合いません。"
     }
    },
    {
     "h": "我赶不上飞机了。",
     "p": "Wǒ gǎn bù shàng fēijī le.",
     "t": {
      "en": "I'm going to miss my flight.",
      "ko": "비행기 못 타겠어요.",
      "es": "Voy a perder el avión.",
      "ja": "飛行機に間に合いません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-248",
   "level": "travel",
   "formula": "能快点吗？我赶时间",
   "pinyin": "Néng kuài diǎn ma? Wǒ gǎn shíjiān",
   "slot": {
    "en": "Fill the slot with your own words: 能快点吗？我赶时间",
    "ko": "빈칸에 알맞은 말을 넣으세요: 能快点吗？我赶时间",
    "es": "Rellena el hueco con tus palabras: 能快点吗？我赶时间",
    "ja": "空欄に自分の言葉を入れる：能快点吗？我赶时间"
   },
   "nuance": {
    "en": "Ask to hurry because you're pressed for time.",
    "ko": "급하니 좀 빨리 해 달라고 해요.",
    "es": "¿Puede ir más rápido? Tengo prisa.",
    "ja": "急いでいるので早くしてと頼む。"
   },
   "ex": [
    {
     "h": "能快点吗？我赶时间。",
     "p": "Néng kuài diǎn ma? Wǒ gǎn shíjiān.",
     "t": {
      "en": "Could you go a bit faster? I'm in a hurry.",
      "ko": "좀 빨리 갈 수 있어요? 시간이 없어요.",
      "es": "¿Puede ir más rápido? Tengo prisa.",
      "ja": "もう少し速くできますか？急いでいます。"
     }
    },
    {
     "h": "师傅能快点吗？我赶时间。",
     "p": "Shīfu néng kuài diǎn ma? Wǒ gǎn shíjiān.",
     "t": {
      "en": "Driver, could you hurry? I'm pressed for time.",
      "ko": "기사님 좀 빨리요, 시간이 없어요.",
      "es": "Conductor, ¿puede darse prisa? Tengo prisa.",
      "ja": "運転手さん、早くできますか？急いでいます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-249",
   "level": "travel",
   "formula": "到了 + [Place] + 请告诉我",
   "pinyin": "Dào le + [Place] + qǐng gàosu wǒ",
   "slot": {
    "en": "Fill the slot with your own words: Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place",
    "es": "Rellena el hueco con tus palabras: Place",
    "ja": "空欄に自分の言葉を入れる：Place"
   },
   "nuance": {
    "en": "Ask to be told when you reach a place.",
    "ko": "~에 도착하면 알려 달라고 해요.",
    "es": "Avíseme al llegar a tal lugar.",
    "ja": "〜に着いたら教えてと頼む。"
   },
   "ex": [
    {
     "h": "到了西湖请告诉我。",
     "p": "Dàole Xīhú qǐng gàosu wǒ.",
     "t": {
      "en": "Please tell me when we reach West Lake.",
      "ko": "서호에 도착하면 알려 주세요.",
      "es": "Avíseme al llegar al Lago del Oeste.",
      "ja": "西湖に着いたら教えてください。"
     }
    },
    {
     "h": "到了酒店请告诉我。",
     "p": "Dàole jiǔdiàn qǐng gàosu wǒ.",
     "t": {
      "en": "Please tell me when we reach the hotel.",
      "ko": "호텔에 도착하면 알려 주세요.",
      "es": "Avíseme al llegar al hotel.",
      "ja": "ホテルに着いたら教えてください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-250",
   "level": "travel",
   "formula": "车费 + 一共多少？",
   "pinyin": "Chēfèi + yígòng duōshao?",
   "slot": {
    "en": "Fill the slot with your own words: 车费 + 一共多少？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 车费 + 一共多少？",
    "es": "Rellena el hueco con tus palabras: 车费 + 一共多少？",
    "ja": "空欄に自分の言葉を入れる：车费 + 一共多少？"
   },
   "nuance": {
    "en": "Ask the total fare.",
    "ko": "차비가 모두 얼마인지 물어요.",
    "es": "¿Cuánto es el total del trayecto?",
    "ja": "運賃の合計を尋ねる。"
   },
   "ex": [
    {
     "h": "车费一共多少？",
     "p": "Chēfèi yígòng duōshao?",
     "t": {
      "en": "What's the total fare?",
      "ko": "차비 모두 얼마예요?",
      "es": "¿Cuánto es el total?",
      "ja": "運賃は全部でいくらですか。"
     }
    },
    {
     "h": "两位车费一共多少？",
     "p": "Liǎng wèi chēfèi yígòng duōshao?",
     "t": {
      "en": "What's the total fare for two?",
      "ko": "두 명 차비 모두 얼마예요?",
      "es": "¿Cuánto es el total para dos?",
      "ja": "お二人分の運賃は全部でいくらですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-251",
   "level": "travel",
   "formula": "我想住 + [Number] + 晚",
   "pinyin": "Wǒ xiǎng zhù + [Number] + wǎn",
   "slot": {
    "en": "Fill the slot with your own words: Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: Number",
    "es": "Rellena el hueco con tus palabras: Number",
    "ja": "空欄に自分の言葉を入れる：Number"
   },
   "nuance": {
    "en": "Say how many nights you want to stay.",
    "ko": "몇 박 묵고 싶다고 말해요.",
    "es": "Quiero quedarme tantas noches.",
    "ja": "何泊泊まりたいと言う。"
   },
   "ex": [
    {
     "h": "我想住两晚。",
     "p": "Wǒ xiǎng zhù liǎng wǎn.",
     "t": {
      "en": "I'd like to stay two nights.",
      "ko": "이틀 묵고 싶어요.",
      "es": "Quisiera quedarme dos noches.",
      "ja": "二泊したいです。"
     }
    },
    {
     "h": "我想住三晚，有房间吗？",
     "p": "Wǒ xiǎng zhù sān wǎn, yǒu fángjiān ma?",
     "t": {
      "en": "I'd like to stay three nights — do you have rooms?",
      "ko": "3박 묵고 싶은데 방 있어요?",
      "es": "Quisiera quedarme tres noches, ¿tienen habitación?",
      "ja": "三泊したいのですが、部屋はありますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-252",
   "level": "travel",
   "formula": "有没有 + [Adj] + 的房间？",
   "pinyin": "Yǒu méiyǒu + [Adj] + de fángjiān?",
   "slot": {
    "en": "Fill the slot with your own words: Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Adj",
    "es": "Rellena el hueco con tus palabras: Adj",
    "ja": "空欄に自分の言葉を入れる：Adj"
   },
   "nuance": {
    "en": "Ask for a room with a certain quality.",
    "ko": "~한 방이 있는지 물어요.",
    "es": "¿Tiene una habitación con esa característica?",
    "ja": "〜な部屋があるか尋ねる。"
   },
   "ex": [
    {
     "h": "有没有安静的房间？",
     "p": "Yǒu méiyǒu ānjìng de fángjiān?",
     "t": {
      "en": "Do you have a quiet room?",
      "ko": "조용한 방 있어요?",
      "es": "¿Tiene una habitación tranquila?",
      "ja": "静かな部屋はありますか。"
     }
    },
    {
     "h": "有没有大一点的房间？",
     "p": "Yǒu méiyǒu dà yìdiǎn de fángjiān?",
     "t": {
      "en": "Do you have a bigger room?",
      "ko": "좀 더 큰 방 있어요?",
      "es": "¿Tiene una habitación más grande?",
      "ja": "もう少し大きい部屋はありますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-253",
   "level": "travel",
   "formula": "我可以看一下房间吗？",
   "pinyin": "Wǒ kěyǐ kàn yíxià fángjiān ma?",
   "slot": {
    "en": "Fill the slot with your own words: 我可以看一下房间吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 我可以看一下房间吗？",
    "es": "Rellena el hueco con tus palabras: 我可以看一下房间吗？",
    "ja": "空欄に自分の言葉を入れる：我可以看一下房间吗？"
   },
   "nuance": {
    "en": "Ask to see the room.",
    "ko": "방을 좀 볼 수 있는지 물어요.",
    "es": "¿Puedo ver la habitación?",
    "ja": "部屋を見せてもらえるか尋ねる。"
   },
   "ex": [
    {
     "h": "我可以看一下房间吗？",
     "p": "Wǒ kěyǐ kàn yíxià fángjiān ma?",
     "t": {
      "en": "May I see the room?",
      "ko": "방 좀 볼 수 있어요?",
      "es": "¿Puedo ver la habitación?",
      "ja": "部屋を見せてもらえますか。"
     }
    },
    {
     "h": "可以先看一下房间再订吗？",
     "p": "Kěyǐ xiān kàn yíxià fángjiān zài dìng ma?",
     "t": {
      "en": "Can I see the room before booking?",
      "ko": "방을 먼저 보고 예약할 수 있어요?",
      "es": "¿Puedo ver la habitación antes de reservar?",
      "ja": "部屋を見てから予約できますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-254",
   "level": "travel",
   "formula": "房间 + 可以 + [Verb] + 吗？",
   "pinyin": "Fángjiān + kěyǐ + [Verb] + ma?",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Ask whether the room can do something.",
    "ko": "객실에서 ~할 수 있는지 물어요.",
    "es": "¿Se puede hacer algo en la habitación?",
    "ja": "部屋で〜できるか尋ねる。"
   },
   "ex": [
    {
     "h": "房间可以加床吗？",
     "p": "Fángjiān kěyǐ jiāchuáng ma?",
     "t": {
      "en": "Can we add an extra bed in the room?",
      "ko": "방에 엑스트라 베드를 추가할 수 있어요?",
      "es": "¿Se puede poner una cama extra en la habitación?",
      "ja": "部屋にエキストラベッドを入れられますか。"
     }
    },
    {
     "h": "房间可以吸烟吗？",
     "p": "Fángjiān kěyǐ xīyān ma?",
     "t": {
      "en": "Is smoking allowed in the room?",
      "ko": "방에서 흡연할 수 있어요?",
      "es": "¿Se puede fumar en la habitación?",
      "ja": "部屋で喫煙できますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-255",
   "level": "travel",
   "formula": "可以 + [Time] + 退房吗？",
   "pinyin": "Kěyǐ + [Time] + tuìfáng ma?",
   "slot": {
    "en": "Fill the slot with your own words: Time",
    "ko": "빈칸에 알맞은 말을 넣으세요: Time",
    "es": "Rellena el hueco con tus palabras: Time",
    "ja": "空欄に自分の言葉を入れる：Time"
   },
   "nuance": {
    "en": "Ask if you can check out at a time.",
    "ko": "~시에 체크아웃할 수 있는지 물어요.",
    "es": "¿Se puede hacer el check-out a esa hora?",
    "ja": "〜時にチェックアウトできるか尋ねる。"
   },
   "ex": [
    {
     "h": "可以两点退房吗？",
     "p": "Kěyǐ liǎng diǎn tuìfáng ma?",
     "t": {
      "en": "Can I check out at two?",
      "ko": "두 시에 체크아웃할 수 있어요?",
      "es": "¿Puedo hacer el check-out a las dos?",
      "ja": "二時にチェックアウトできますか。"
     }
    },
    {
     "h": "可以下午退房吗？",
     "p": "Kěyǐ xiàwǔ tuìfáng ma?",
     "t": {
      "en": "Can I check out in the afternoon?",
      "ko": "오후에 체크아웃할 수 있어요?",
      "es": "¿Puedo hacer el check-out por la tarde?",
      "ja": "午後にチェックアウトできますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-256",
   "level": "travel",
   "formula": "退房 + 在几点以前？",
   "pinyin": "Tuìfáng + zài jǐ diǎn yǐqián?",
   "slot": {
    "en": "Fill the slot with your own words: 退房 + 在几点以前？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 退房 + 在几点以前？",
    "es": "Rellena el hueco con tus palabras: 退房 + 在几点以前？",
    "ja": "空欄に自分の言葉を入れる：退房 + 在几点以前？"
   },
   "nuance": {
    "en": "Ask the check-out deadline.",
    "ko": "체크아웃은 몇 시 전까지인지 물어요.",
    "es": "¿Antes de qué hora es el check-out?",
    "ja": "チェックアウトは何時までか尋ねる。"
   },
   "ex": [
    {
     "h": "退房在几点以前？",
     "p": "Tuìfáng zài jǐ diǎn yǐqián?",
     "t": {
      "en": "By what time is check-out?",
      "ko": "체크아웃은 몇 시 전까지예요?",
      "es": "¿Hasta qué hora es el check-out?",
      "ja": "チェックアウトは何時までですか。"
     }
    },
    {
     "h": "明天退房在几点以前？",
     "p": "Míngtiān tuìfáng zài jǐ diǎn yǐqián?",
     "t": {
      "en": "By what time is check-out tomorrow?",
      "ko": "내일 체크아웃은 몇 시 전까지예요?",
      "es": "¿Hasta qué hora es el check-out mañana?",
      "ja": "明日のチェックアウトは何時までですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-257",
   "level": "travel",
   "formula": "可以寄存 + [Noun] + 吗？",
   "pinyin": "Kěyǐ jìcún + [Noun] + ma?",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Ask if something can be stored.",
    "ko": "~을 맡길 수 있는지 물어요.",
    "es": "¿Se puede guardar algo?",
    "ja": "〜を預かってもらえるか尋ねる。"
   },
   "ex": [
    {
     "h": "可以寄存行李吗？",
     "p": "Kěyǐ jìcún xíngli ma?",
     "t": {
      "en": "Can I store my luggage?",
      "ko": "짐을 맡길 수 있어요?",
      "es": "¿Puedo dejar el equipaje?",
      "ja": "荷物を預かってもらえますか。"
     }
    },
    {
     "h": "可以寄存这几个包吗？",
     "p": "Kěyǐ jìcún zhè jǐ ge bāo ma?",
     "t": {
      "en": "Can I store these bags?",
      "ko": "이 가방들 맡길 수 있어요?",
      "es": "¿Puedo dejar estas bolsas?",
      "ja": "これらのバッグを預かってもらえますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-258",
   "level": "travel",
   "formula": "请帮我送 + [Noun] + 到房间",
   "pinyin": "Qǐng bāng wǒ sòng + [Noun] + dào fángjiān",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Ask for something to be sent to your room.",
    "ko": "~을 방으로 보내 달라고 해요.",
    "es": "Pida que envíen algo a la habitación.",
    "ja": "〜を部屋へ届けてと頼む。"
   },
   "ex": [
    {
     "h": "请帮我送一条毛巾到房间。",
     "p": "Qǐng bāng wǒ sòng yì tiáo máojīn dào fángjiān.",
     "t": {
      "en": "Please send a towel to my room.",
      "ko": "수건 한 장 방으로 보내 주세요.",
      "es": "Envíen una toalla a mi habitación, por favor.",
      "ja": "タオルを部屋へ届けてください。"
     }
    },
    {
     "h": "请帮我送两份早餐到房间。",
     "p": "Qǐng bāng wǒ sòng liǎng fèn zǎocān dào fángjiān.",
     "t": {
      "en": "Please send two breakfasts to my room.",
      "ko": "조식 두 개를 방으로 보내 주세요.",
      "es": "Envíen dos desayunos a mi habitación.",
      "ja": "朝食を二つ部屋へ届けてください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-259",
   "level": "travel",
   "formula": "房间里 + 没有 + [Noun]",
   "pinyin": "Fángjiān lǐ + méiyǒu + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Say the room is missing something.",
    "ko": "방에 ~이 없다고 말해요.",
    "es": "En la habitación falta algo.",
    "ja": "部屋に〜がないと言う。"
   },
   "ex": [
    {
     "h": "房间里没有热水。",
     "p": "Fángjiān lǐ méiyǒu rèshuǐ.",
     "t": {
      "en": "There's no hot water in the room.",
      "ko": "방에 온수가 없어요.",
      "es": "No hay agua caliente en la habitación.",
      "ja": "部屋にお湯がありません。"
     }
    },
    {
     "h": "房间里没有毛巾。",
     "p": "Fángjiān lǐ méiyǒu máojīn.",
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
   "id": "pt-t-260",
   "level": "travel",
   "formula": "我不需要 + [Noun] + 了",
   "pinyin": "Wǒ bù xūyào + [Noun] + le",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Say you don't need something anymore.",
    "ko": "이제 ~이 필요 없다고 말해요.",
    "es": "Ya no necesito algo.",
    "ja": "もう〜は要らないと言う。"
   },
   "ex": [
    {
     "h": "我不需要打扫了。",
     "p": "Wǒ bù xūyào dǎsǎo le.",
     "t": {
      "en": "I don't need the room cleaned.",
      "ko": "청소는 필요 없어요.",
      "es": "Ya no necesito la limpieza.",
      "ja": "掃除はもう要りません。"
     }
    },
    {
     "h": "我不需要加床了。",
     "p": "Wǒ bù xūyào jiāchuáng le.",
     "t": {
      "en": "I don't need an extra bed after all.",
      "ko": "엑스트라 베드는 필요 없어요.",
      "es": "Ya no necesito cama extra.",
      "ja": "エキストラベッドはもう要りません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-261",
   "level": "travel",
   "formula": "再过 + [Number] + 分钟，请来打扫",
   "pinyin": "Zài guò + [Number] + fēnzhōng, qǐng lái dǎsǎo",
   "slot": {
    "en": "Fill the slot with your own words: Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: Number",
    "es": "Rellena el hueco con tus palabras: Number",
    "ja": "空欄に自分の言葉を入れる：Number"
   },
   "nuance": {
    "en": "Ask cleaning to come after some minutes.",
    "ko": "몇 분 뒤에 청소해 달라고 해요.",
    "es": "Pida que limpien dentro de unos minutos.",
    "ja": "〜分後に掃除に来てと頼む。"
   },
   "ex": [
    {
     "h": "再过十分钟，请来打扫。",
     "p": "Zài guò shí fēnzhōng, qǐng lái dǎsǎo.",
     "t": {
      "en": "Please come to clean in ten minutes.",
      "ko": "10분 뒤에 청소하러 와 주세요.",
      "es": "Vengan a limpiar en diez minutos.",
      "ja": "十分後に掃除に来てください。"
     }
    },
    {
     "h": "再过半小时，请来打扫。",
     "p": "Zài guò bàn xiǎoshí, qǐng lái dǎsǎo.",
     "t": {
      "en": "Please clean in half an hour.",
      "ko": "30분 뒤에 청소하러 와 주세요.",
      "es": "Vengan a limpiar en media hora.",
      "ja": "三十分後に掃除に来てください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-262",
   "level": "travel",
   "formula": "请给我 + [Number] + 张 + [Noun]",
   "pinyin": "Qǐng gěi wǒ + [Number] + zhāng + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Number、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Number、Noun",
    "es": "Rellena el hueco con tus palabras: Number、Noun",
    "ja": "空欄に自分の言葉を入れる：Number、Noun"
   },
   "nuance": {
    "en": "Ask for a number of flat things.",
    "ko": "~을 몇 장 달라고 해요.",
    "es": "Pida varias unidades planas.",
    "ja": "〜を〜枚ください。"
   },
   "ex": [
    {
     "h": "请给我两张纸巾。",
     "p": "Qǐng gěi wǒ liǎng zhāng zhǐjīn.",
     "t": {
      "en": "Please give me two tissues.",
      "ko": "휴지 두 장 주세요.",
      "es": "Deme dos pañuelos, por favor.",
      "ja": "ティッシュを二枚ください。"
     }
    },
    {
     "h": "请给我三张票。",
     "p": "Qǐng gěi wǒ sān zhāng piào.",
     "t": {
      "en": "Please give me three tickets.",
      "ko": "표 세 장 주세요.",
      "es": "Deme tres entradas, por favor.",
      "ja": "切符を三枚ください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-263",
   "level": "travel",
   "formula": "这个 + 有没有 + [Adj] + 的？",
   "pinyin": "Zhège + yǒu méiyǒu + [Adj] + de?",
   "slot": {
    "en": "Fill the slot with your own words: Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Adj",
    "es": "Rellena el hueco con tus palabras: Adj",
    "ja": "空欄に自分の言葉を入れる：Adj"
   },
   "nuance": {
    "en": "Ask for another variant of this item.",
    "ko": "이것의 다른 색·크기를 물어요.",
    "es": "¿Hay otro con otra característica?",
    "ja": "この他の〜のものはあるか尋ねる。"
   },
   "ex": [
    {
     "h": "这个有没有红色的？",
     "p": "Zhège yǒu méiyǒu hóngsè de?",
     "t": {
      "en": "Do you have this in red?",
      "ko": "이거 빨간색도 있어요?",
      "es": "¿Tiene esto en rojo?",
      "ja": "これの赤いのはありますか。"
     }
    },
    {
     "h": "这个有没有小一点的？",
     "p": "Zhège yǒu méiyǒu xiǎo yìdiǎn de?",
     "t": {
      "en": "Do you have a smaller one of these?",
      "ko": "이거 좀 작은 것도 있어요?",
      "es": "¿Tiene uno más pequeño de esto?",
      "ja": "これの小さいのはありますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-264",
   "level": "travel",
   "formula": "我可以试一下 + [Noun] + 吗？",
   "pinyin": "Wǒ kěyǐ shì yíxià + [Noun] + ma?",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Ask to try something out.",
    "ko": "한번 써·입어 봐도 되는지 물어요.",
    "es": "¿Puedo probar algo?",
    "ja": "試してみてもいいか尋ねる。"
   },
   "ex": [
    {
     "h": "我可以试一下这双鞋吗？",
     "p": "Wǒ kěyǐ shì yíxià zhè shuāng xié ma?",
     "t": {
      "en": "Can I try on these shoes?",
      "ko": "이 신발 신어 봐도 돼요?",
      "es": "¿Puedo probarme estos zapatos?",
      "ja": "この靴を試し履きできますか。"
     }
    },
    {
     "h": "我可以试一下那辆车吗？",
     "p": "Wǒ kěyǐ shì yíxià nà liàng chē ma?",
     "t": {
      "en": "Can I test-drive that car?",
      "ko": "저 차 한번 타 봐도 돼요?",
      "es": "¿Puedo probar ese coche?",
      "ja": "あの車を試乗できますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-265",
   "level": "travel",
   "formula": "这件 + 好看吗？",
   "pinyin": "Zhè jiàn + hǎokàn ma?",
   "slot": {
    "en": "Fill the slot with your own words: 这件 + 好看吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 这件 + 好看吗？",
    "es": "Rellena el hueco con tus palabras: 这件 + 好看吗？",
    "ja": "空欄に自分の言葉を入れる：这件 + 好看吗？"
   },
   "nuance": {
    "en": "Ask if this piece looks good.",
    "ko": "이 옷이 예쁜지 물어요.",
    "es": "¿Queda bonita esta prenda?",
    "ja": "これは似合うか尋ねる。"
   },
   "ex": [
    {
     "h": "这件外套好看吗？",
     "p": "Zhè jiàn wàitào hǎokàn ma?",
     "t": {
      "en": "Does this coat look good?",
      "ko": "이 코트 예뻐요?",
      "es": "¿Queda bien este abrigo?",
      "ja": "このコート、似合いますか。"
     }
    },
    {
     "h": "这件裙子好看吗？",
     "p": "Zhè jiàn qúnzi hǎokàn ma?",
     "t": {
      "en": "Does this dress look nice?",
      "ko": "이 치마 예뻐요?",
      "es": "¿Queda bonito este vestido?",
      "ja": "このワンピース、似合いますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-266",
   "level": "travel",
   "formula": "这个 + 合身吗？",
   "pinyin": "Zhège + héshēn ma?",
   "slot": {
    "en": "Fill the slot with your own words: 这个 + 合身吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 这个 + 合身吗？",
    "es": "Rellena el hueco con tus palabras: 这个 + 合身吗？",
    "ja": "空欄に自分の言葉を入れる：这个 + 合身吗？"
   },
   "nuance": {
    "en": "Ask if this fits.",
    "ko": "이게 잘 맞는지 물어요.",
    "es": "¿Queda bien de talla?",
    "ja": "サイズが合うか尋ねる。"
   },
   "ex": [
    {
     "h": "这个尺码合身吗？",
     "p": "Zhège chǐmǎ héshēn ma?",
     "t": {
      "en": "Does this size fit?",
      "ko": "이 사이즈 잘 맞아요?",
      "es": "¿Esta talla queda bien?",
      "ja": "このサイズは合いますか。"
     }
    },
    {
     "h": "这件衬衫合身吗？",
     "p": "Zhè jiàn chènshān héshēn ma?",
     "t": {
      "en": "Does this shirt fit properly?",
      "ko": "이 셔츠 잘 맞아요?",
      "es": "¿Esta camisa sienta bien?",
      "ja": "このシャツは合いますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-267",
   "level": "travel",
   "formula": "有没有别的 + [Color]？",
   "pinyin": "Yǒu méiyǒu biéde + [Color]?",
   "slot": {
    "en": "Fill the slot with your own words: Color",
    "ko": "빈칸에 알맞은 말을 넣으세요: Color",
    "es": "Rellena el hueco con tus palabras: Color",
    "ja": "空欄に自分の言葉を入れる：Color"
   },
   "nuance": {
    "en": "Ask for another color.",
    "ko": "다른 색이 있는지 물어요.",
    "es": "¿Tiene otro color?",
    "ja": "別の色があるか尋ねる。"
   },
   "ex": [
    {
     "h": "有没有别的颜色？",
     "p": "Yǒu méiyǒu biéde yánsè?",
     "t": {
      "en": "Do you have other colors?",
      "ko": "다른 색 있어요?",
      "es": "¿Tiene otros colores?",
      "ja": "別の色はありますか。"
     }
    },
    {
     "h": "有没有别的蓝色的？",
     "p": "Yǒu méiyǒu biéde lánsè de?",
     "t": {
      "en": "Do you have another blue one?",
      "ko": "다른 파란색 있어요?",
      "es": "¿Tiene otro azul?",
      "ja": "別の青いのはありますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-268",
   "level": "travel",
   "formula": "我穿 + [Size] + 号",
   "pinyin": "Wǒ chuān + [Size] + hào",
   "slot": {
    "en": "Fill the slot with your own words: Size",
    "ko": "빈칸에 알맞은 말을 넣으세요: Size",
    "es": "Rellena el hueco con tus palabras: Size",
    "ja": "空欄に自分の言葉を入れる：Size"
   },
   "nuance": {
    "en": "Say your clothing size.",
    "ko": "~호·~사이즈를 입는다고 말해요.",
    "es": "Uso la talla...",
    "ja": "〜号・サイズを着ると言う。"
   },
   "ex": [
    {
     "h": "我穿中号。",
     "p": "Wǒ chuān zhōng hào.",
     "t": {
      "en": "I wear medium.",
      "ko": "저는 미디엄(중간) 사이즈를 입어요.",
      "es": "Uso la talla mediana.",
      "ja": "私はMサイズです。"
     }
    },
    {
     "h": "我穿三十八号。",
     "p": "Wǒ chuān sānshíbā hào.",
     "t": {
      "en": "I wear size 38.",
      "ko": "저는 38호를 입어요.",
      "es": "Uso la talla 38.",
      "ja": "38号を着ます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-269",
   "level": "travel",
   "formula": "有没有大一号 / 小一号的？",
   "pinyin": "Yǒu méiyǒu dà yí hào / xiǎo yí hào de?",
   "slot": {
    "en": "Fill the slot with your own words: 有没有大一号 / 小一号的？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 有没有大一号 / 小一号的？",
    "es": "Rellena el hueco con tus palabras: 有没有大一号 / 小一号的？",
    "ja": "空欄に自分の言葉を入れる：有没有大一号 / 小一号的？"
   },
   "nuance": {
    "en": "Ask for one size up or down.",
    "ko": "한 사이즈 크거나 작은 게 있는지 물어요.",
    "es": "¿Tiene una talla más o menos?",
    "ja": "ワンサイズ上・下があるか尋ねる。"
   },
   "ex": [
    {
     "h": "有没有大一号的鞋子？",
     "p": "Yǒu méiyǒu dà yí hào de?",
     "t": {
      "en": "Do you have one size bigger?",
      "ko": "한 사이즈 큰 거 있어요?",
      "es": "¿Tiene una talla más grande?",
      "ja": "ワンサイズ上はありますか。"
     }
    },
    {
     "h": "有没有小一号的？",
     "p": "Yǒu méiyǒu xiǎo yí hào de?",
     "t": {
      "en": "Do you have one size smaller?",
      "ko": "한 사이즈 작은 거 있어요?",
      "es": "¿Tiene una talla más pequeña?",
      "ja": "ワンサイズ下はありますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-270",
   "level": "travel",
   "formula": "就这个吧",
   "pinyin": "Jiù zhège ba",
   "slot": {
    "en": "Fill the slot with your own words: 就这个吧",
    "ko": "빈칸에 알맞은 말을 넣으세요: 就这个吧",
    "es": "Rellena el hueco con tus palabras: 就这个吧",
    "ja": "空欄に自分の言葉を入れる：就这个吧"
   },
   "nuance": {
    "en": "Decide: I'll take this one.",
    "ko": "이걸로 정했다고 말해요.",
    "es": "Me quedo con este.",
    "ja": "これにしようと言う。"
   },
   "ex": [
    {
     "h": "就这个吧，多少钱？",
     "p": "Jiù zhège ba, duōshao qián?",
     "t": {
      "en": "I'll take this one — how much?",
      "ko": "이걸로 할게요, 얼마예요?",
      "es": "Me quedo con este, ¿cuánto es?",
      "ja": "これにします、いくらですか。"
     }
    },
    {
     "h": "颜色不错，就这个吧。",
     "p": "Yánsè búcuò, jiù zhège ba.",
     "t": {
      "en": "Nice color — I'll take this one.",
      "ko": "색 괜찮네요, 이걸로 할게요.",
      "es": "Buen color, me quedo con este.",
      "ja": "色がいいですね、これにします。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-271",
   "level": "travel",
   "formula": "我要 + [Number] + 斤",
   "pinyin": "Wǒ yào + [Number] + jīn",
   "slot": {
    "en": "Fill the slot with your own words: Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: Number",
    "es": "Rellena el hueco con tus palabras: Number",
    "ja": "空欄に自分の言葉を入れる：Number"
   },
   "nuance": {
    "en": "Buy a certain number of jin (500g each).",
    "ko": "~근(500g) 달라고 해요.",
    "es": "Quiero tantos jin (500 g).",
    "ja": "〜斤（500g）ください。"
   },
   "ex": [
    {
     "h": "我要两斤苹果。",
     "p": "Wǒ yào liǎng jīn píngguǒ.",
     "t": {
      "en": "I'd like two jin of apples.",
      "ko": "사과 두 근 주세요.",
      "es": "Quiero dos jin de manzanas.",
      "ja": "りんごを二斤ください。"
     }
    },
    {
     "h": "我要一斤牛肉。",
     "p": "Wǒ yào yì jīn niúròu.",
     "t": {
      "en": "I'd like one jin of beef.",
      "ko": "소고기 한 근 주세요.",
      "es": "Quiero un jin de ternera.",
      "ja": "牛肉を一斤ください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-272",
   "level": "travel",
   "formula": "帮我 + 分开 + 装",
   "pinyin": "Bāng wǒ + fēnkāi + zhuāng",
   "slot": {
    "en": "Fill the slot with your own words: 帮我 + 分开 + 装",
    "ko": "빈칸에 알맞은 말을 넣으세요: 帮我 + 分开 + 装",
    "es": "Rellena el hueco con tus palabras: 帮我 + 分开 + 装",
    "ja": "空欄に自分の言葉を入れる：帮我 + 分开 + 装"
   },
   "nuance": {
    "en": "Ask to pack things separately.",
    "ko": "따로따로 담아 달라고 해요.",
    "es": "Pida que lo empaquen por separado.",
    "ja": "別々に袋に入れてと頼む。"
   },
   "ex": [
    {
     "h": "帮我分开装，谢谢。",
     "p": "Bāng wǒ fēnkāi zhuāng, xièxie.",
     "t": {
      "en": "Please pack them separately, thanks.",
      "ko": "따로따로 담아 주세요, 감사합니다.",
      "es": "Empaquételo por separado, gracias.",
      "ja": "別々に袋に入れてください、ありがとう。"
     }
    },
    {
     "h": "这三个苹果帮我分开装。",
     "p": "Zhè sān ge píngguǒ bāng wǒ fēnkāi zhuāng.",
     "t": {
      "en": "Please bag these three apples separately.",
      "ko": "이 사과 세 개 따로따로 담아 주세요.",
      "es": "Empaqueteme estas tres manzanas por separado.",
      "ja": "このりんご三つを別々に入れてください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-273",
   "level": "travel",
   "formula": "能帮我切一下吗？",
   "pinyin": "Néng bāng wǒ qiē yíxià ma?",
   "slot": {
    "en": "Fill the slot with your own words: 能帮我切一下吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 能帮我切一下吗？",
    "es": "Rellena el hueco con tus palabras: 能帮我切一下吗？",
    "ja": "空欄に自分の言葉を入れる：能帮我切一下吗？"
   },
   "nuance": {
    "en": "Ask for something to be cut.",
    "ko": "좀 잘라 달라고 부탁해요.",
    "es": "¿Me lo puede cortar?",
    "ja": "切ってもらえるか頼む。"
   },
   "ex": [
    {
     "h": "这个西瓜能帮我切一下吗？",
     "p": "Zhège xīguā néng bāng wǒ qiē yíxià ma?",
     "t": {
      "en": "Could you cut this watermelon for me?",
      "ko": "이 수박 좀 잘라 주실 수 있어요?",
      "es": "¿Me puede cortar esta sandía?",
      "ja": "このスイカを切ってもらえますか。"
     }
    },
    {
     "h": "这只烤鸡能帮我切一下吗？",
     "p": "Zhè zhī kǎojī néng bāng wǒ qiē yíxià ma?",
     "t": {
      "en": "Could you cut up this roast chicken?",
      "ko": "이 통닭 좀 잘라 주실 수 있어요?",
      "es": "¿Me puede cortar este pollo asado?",
      "ja": "このローストチキンを切ってもらえますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-274",
   "level": "travel",
   "formula": "这个 + 怎么吃？",
   "pinyin": "Zhège + zěnme chī?",
   "slot": {
    "en": "Fill the slot with your own words: 这个 + 怎么吃？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 这个 + 怎么吃？",
    "es": "Rellena el hueco con tus palabras: 这个 + 怎么吃？",
    "ja": "空欄に自分の言葉を入れる：这个 + 怎么吃？"
   },
   "nuance": {
    "en": "Ask how to eat something.",
    "ko": "이것을 어떻게 먹는지 물어요.",
    "es": "¿Cómo se come esto?",
    "ja": "これはどう食べるか尋ねる。"
   },
   "ex": [
    {
     "h": "这个怎么吃？要剥皮吗？",
     "p": "Zhège zěnme chī? Yào bāopí ma?",
     "t": {
      "en": "How do you eat this? Do you peel it?",
      "ko": "이거 어떻게 먹어요? 껍질을 벗겨야 해요?",
      "es": "¿Cómo se come? ¿Hay que pelarlo?",
      "ja": "これはどう食べますか？皮をむきますか。"
     }
    },
    {
     "h": "这个怎么吃？要加热吗？",
     "p": "Zhège zěnme chī? Yào jiārè ma?",
     "t": {
      "en": "How do you eat this? Does it need heating?",
      "ko": "이거 어떻게 먹어요? 데워야 해요?",
      "es": "¿Cómo se come? ¿Hay que calentarlo?",
      "ja": "これはどう食べますか？温めますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-275",
   "level": "travel",
   "formula": "这里 + 有什么推荐的吗？",
   "pinyin": "Zhèlǐ + yǒu shénme tuījiàn de ma?",
   "slot": {
    "en": "Fill the slot with your own words: 这里 + 有什么推荐的吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 这里 + 有什么推荐的吗？",
    "es": "Rellena el hueco con tus palabras: 这里 + 有什么推荐的吗？",
    "ja": "空欄に自分の言葉を入れる：这里 + 有什么推荐的吗？"
   },
   "nuance": {
    "en": "Ask what's recommended here.",
    "ko": "여기 추천 메뉴가 있는지 물어요.",
    "es": "¿Qué recomienda aquí?",
    "ja": "ここのおすすめを尋ねる。"
   },
   "ex": [
    {
     "h": "这里有什么推荐的吗？",
     "p": "Zhèlǐ yǒu shénme tuījiàn de ma?",
     "t": {
      "en": "What do you recommend here?",
      "ko": "여기 추천할 만한 거 있어요?",
      "es": "¿Qué recomienda de aquí?",
      "ja": "ここは何がおすすめですか。"
     }
    },
    {
     "h": "这里有什么好吃的推荐的吗？",
     "p": "Zhèlǐ yǒu shénme hǎochī de tuījiàn de ma?",
     "t": {
      "en": "What tasty dish do you recommend here?",
      "ko": "여기 맛있는 거 추천해 주세요.",
      "es": "¿Qué rico recomienda aquí?",
      "ja": "ここでおいしいおすすめは何ですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-276",
   "level": "travel",
   "formula": "要不辣的",
   "pinyin": "Yào bú là de",
   "slot": {
    "en": "Fill the slot with your own words: 要不辣的",
    "ko": "빈칸에 알맞은 말을 넣으세요: 要不辣的",
    "es": "Rellena el hueco con tus palabras: 要不辣的",
    "ja": "空欄に自分の言葉を入れる：要不辣的"
   },
   "nuance": {
    "en": "Ask for the non-spicy version.",
    "ko": "안 매운 걸로 달라고 해요.",
    "es": "Pida la versión sin picante.",
    "ja": "辛くないものにしてと頼む。"
   },
   "ex": [
    {
     "h": "我不吃辣，要不辣的。",
     "p": "Wǒ bù chī là, yào bú là de.",
     "t": {
      "en": "I don't eat spicy — non-spicy, please.",
      "ko": "저는 매운 거 못 먹어서 안 매운 걸로 주세요.",
      "es": "No como picante, sin picante por favor.",
      "ja": "辛いのは苦手なので、辛くないものにしてください。"
     }
    },
    {
     "h": "小朋友吃，要不辣的。",
     "p": "Xiǎopéngyou chī, yào bú là de.",
     "t": {
      "en": "For the kids, non-spicy please.",
      "ko": "아이가 먹을 거라 안 매운 걸로 주세요.",
      "es": "Para los niños, sin picante.",
      "ja": "子どもが食べるので、辛くないものにしてください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-277",
   "level": "travel",
   "formula": "不要 + [Ingredient]",
   "pinyin": "Búyào + [Ingredient]",
   "slot": {
    "en": "Fill the slot with your own words: Ingredient",
    "ko": "빈칸에 알맞은 말을 넣으세요: Ingredient",
    "es": "Rellena el hueco con tus palabras: Ingredient",
    "ja": "空欄に自分の言葉を入れる：Ingredient"
   },
   "nuance": {
    "en": "Ask to leave out an ingredient.",
    "ko": "~을 빼 달라고 해요.",
    "es": "Pida que no pongan cierto ingrediente.",
    "ja": "〜を入れないでと頼む。"
   },
   "ex": [
    {
     "h": "不要香菜。",
     "p": "Búyào xiāngcài.",
     "t": {
      "en": "No cilantro, please.",
      "ko": "고수는 빼 주세요.",
      "es": "Sin cilantro, por favor.",
      "ja": "パクチーは入れないでください。"
     }
    },
    {
     "h": "不要葱。",
     "p": "Búyào cōng.",
     "t": {
      "en": "No green onion, please.",
      "ko": "파는 빼 주세요.",
      "es": "Sin cebolleta, por favor.",
      "ja": "ねぎは入れないでください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-278",
   "level": "travel",
   "formula": "请再 + [Number] + 一份",
   "pinyin": "Qǐng zài + [Number] + yí fèn",
   "slot": {
    "en": "Fill the slot with your own words: Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: Number",
    "es": "Rellena el hueco con tus palabras: Number",
    "ja": "空欄に自分の言葉を入れる：Number"
   },
   "nuance": {
    "en": "Ask for another portion.",
    "ko": "~인분 더 달라고 해요.",
    "es": "Pida otra ración.",
    "ja": "もう〜人前ください。"
   },
   "ex": [
    {
     "h": "请再来一份。",
     "p": "Qǐng zài lái yí fèn.",
     "t": {
      "en": "One more portion, please.",
      "ko": "한 분 더 주세요.",
      "es": "Otra ración, por favor.",
      "ja": "もう一人前ください。"
     }
    },
    {
     "h": "请再要一份米饭。",
     "p": "Qǐng zài yào yí fèn mǐfàn.",
     "t": {
      "en": "Please bring another bowl of rice.",
      "ko": "공기밥 한 그릇 더 주세요.",
      "es": "Otra ración de arroz, por favor.",
      "ja": "ご飯をもう一杯ください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-279",
   "level": "travel",
   "formula": "可以换个 + [Noun] + 吗？",
   "pinyin": "Kěyǐ huàn ge + [Noun] + ma?",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Ask to swap something.",
    "ko": "~을 바꿔 달라고 해요.",
    "es": "Pida cambiar algo.",
    "ja": "〜を替えてと頼む。"
   },
   "ex": [
    {
     "h": "可以换个位置吗？",
     "p": "Kěyǐ huàn ge wèizhi ma?",
     "t": {
      "en": "Could we change seats?",
      "ko": "자리 좀 바꿀 수 있어요?",
      "es": "¿Podemos cambiar de sitio?",
      "ja": "席を替わってもらえますか。"
     }
    },
    {
     "h": "可以换个杯子吗？",
     "p": "Kěyǐ huàn ge bēizi ma?",
     "t": {
      "en": "Could I have another cup?",
      "ko": "컵 좀 바꿔 주실 수 있어요?",
      "es": "¿Me cambia la taza?",
      "ja": "コップを替えてもらえますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-280",
   "level": "travel",
   "formula": "菜 + 上齐了吗？",
   "pinyin": "Cài + shàng qí le ma?",
   "slot": {
    "en": "Fill the slot with your own words: 菜 + 上齐了吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 菜 + 上齐了吗？",
    "es": "Rellena el hueco con tus palabras: 菜 + 上齐了吗？",
    "ja": "空欄に自分の言葉を入れる：菜 + 上齐了吗？"
   },
   "nuance": {
    "en": "Ask if all dishes have arrived.",
    "ko": "음식이 다 나왔는지 물어요.",
    "es": "¿Ya están todos los platos?",
    "ja": "料理が全部来たか尋ねる。"
   },
   "ex": [
    {
     "h": "菜上齐了吗？",
     "p": "Cài shàng qí le ma?",
     "t": {
      "en": "Have all the dishes arrived?",
      "ko": "음식 다 나왔어요?",
      "es": "¿Ya están todos los platos?",
      "ja": "料理は全部そろいましたか。"
     }
    },
    {
     "h": "我们点的菜上齐了吗？",
     "p": "Wǒmen diǎn de cài shàng qí le ma?",
     "t": {
      "en": "Have all the dishes we ordered arrived?",
      "ko": "우리가 주문한 음식 다 나왔어요?",
      "es": "¿Ya están todos los platos que pedimos?",
      "ja": "注文した料理は全部来ましたか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-281",
   "level": "travel",
   "formula": "我们 + 还没上 + [Noun]",
   "pinyin": "Wǒmen + hái méi shàng + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Say something hasn't arrived yet.",
    "ko": "아직 ~이 안 나왔다고 말해요.",
    "es": "Aún no ha llegado algo.",
    "ja": "まだ〜が来ていないと言う。"
   },
   "ex": [
    {
     "h": "我们还没上米饭。",
     "p": "Wǒmen hái méi shàng mǐfàn.",
     "t": {
      "en": "Our rice hasn't arrived yet.",
      "ko": "우리는 아직 밥이 안 나왔어요.",
      "es": "Nuestro arroz aún no ha llegado.",
      "ja": "ご飯がまだ来ていません。"
     }
    },
    {
     "h": "我们还没上汤。",
     "p": "Wǒmen hái méi shàng tāng.",
     "t": {
      "en": "Our soup hasn't arrived yet.",
      "ko": "우리는 아직 국이 안 나왔어요.",
      "es": "Nuestra sopa aún no ha llegado.",
      "ja": "スープがまだ来ていません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-282",
   "level": "travel",
   "formula": "可以 + 分开 + 结账吗？",
   "pinyin": "Kěyǐ + fēnkāi + jiézhàng ma?",
   "slot": {
    "en": "Fill the slot with your own words: 可以 + 分开 + 结账吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 可以 + 分开 + 结账吗？",
    "es": "Rellena el hueco con tus palabras: 可以 + 分开 + 结账吗？",
    "ja": "空欄に自分の言葉を入れる：可以 + 分开 + 结账吗？"
   },
   "nuance": {
    "en": "Ask to split the bill.",
    "ko": "따로따로 계산할 수 있는지 물어요.",
    "es": "¿Podemos pagar por separado?",
    "ja": "別々に払えるか尋ねる。"
   },
   "ex": [
    {
     "h": "可以分开结账吗？",
     "p": "Kěyǐ fēnkāi jiézhàng ma?",
     "t": {
      "en": "Can we split the bill?",
      "ko": "따로따로 계산할 수 있어요?",
      "es": "¿Podemos pagar por separado?",
      "ja": "別々に会計できますか。"
     }
    },
    {
     "h": "我们想分开结账，可以吗？",
     "p": "Wǒmen xiǎng fēnkāi jiézhàng, kěyǐ ma?",
     "t": {
      "en": "We'd like to split the bill, is that okay?",
      "ko": "우리 따로 계산하고 싶은데 괜찮아요?",
      "es": "Queremos pagar por separado, ¿vale?",
      "ja": "別々に払いたいのですが、いいですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-283",
   "level": "travel",
   "formula": "请给我 + 发票",
   "pinyin": "Qǐng gěi wǒ + fāpiào",
   "slot": {
    "en": "Fill the slot with your own words: 请给我 + 发票",
    "ko": "빈칸에 알맞은 말을 넣으세요: 请给我 + 发票",
    "es": "Rellena el hueco con tus palabras: 请给我 + 发票",
    "ja": "空欄に自分の言葉を入れる：请给我 + 发票"
   },
   "nuance": {
    "en": "Ask for an invoice/receipt.",
    "ko": "영수증·계산서를 달라고 해요.",
    "es": "Pida la factura.",
    "ja": "領収書をくださいと頼む。"
   },
   "ex": [
    {
     "h": "请给我发票。",
     "p": "Qǐng gěi wǒ fāpiào.",
     "t": {
      "en": "Please give me the invoice.",
      "ko": "영수증(계산서) 주세요.",
      "es": "La factura, por favor.",
      "ja": "領収書をください。"
     }
    },
    {
     "h": "请给我开一张发票。",
     "p": "Qǐng gěi wǒ kāi yì zhāng fāpiào.",
     "t": {
      "en": "Please issue me an invoice.",
      "ko": "계산서 한 장 발급해 주세요.",
      "es": "Emítame una factura, por favor.",
      "ja": "領収書を一枚発行してください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-284",
   "level": "travel",
   "formula": "可以用 + [Card] + 吗？",
   "pinyin": "Kěyǐ yòng + [Card] + ma?",
   "slot": {
    "en": "Fill the slot with your own words: Card",
    "ko": "빈칸에 알맞은 말을 넣으세요: Card",
    "es": "Rellena el hueco con tus palabras: Card",
    "ja": "空欄に自分の言葉を入れる：Card"
   },
   "nuance": {
    "en": "Ask if a card is accepted.",
    "ko": "~카드를 쓸 수 있는지 물어요.",
    "es": "¿Se puede usar cierta tarjeta?",
    "ja": "〜カードが使えるか尋ねる。"
   },
   "ex": [
    {
     "h": "可以用信用卡吗？",
     "p": "Kěyǐ yòng xìnyòngkǎ ma?",
     "t": {
      "en": "Can I use a credit card?",
      "ko": "신용카드 쓸 수 있어요?",
      "es": "¿Se puede usar tarjeta de crédito?",
      "ja": "クレジットカードは使えますか。"
     }
    },
    {
     "h": "可以用礼品卡吗？",
     "p": "Kěyǐ yòng lǐpǐnkǎ ma?",
     "t": {
      "en": "Can I use a gift card?",
      "ko": "상품권 쓸 수 있어요?",
      "es": "¿Se puede usar una tarjeta regalo?",
      "ja": "ギフトカードは使えますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-285",
   "level": "travel",
   "formula": "这里 + 能 + 刷卡吗？",
   "pinyin": "Zhèlǐ + néng + shuākǎ ma?",
   "slot": {
    "en": "Fill the slot with your own words: 这里 + 能 + 刷卡吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 这里 + 能 + 刷卡吗？",
    "es": "Rellena el hueco con tus palabras: 这里 + 能 + 刷卡吗？",
    "ja": "空欄に自分の言葉を入れる：这里 + 能 + 刷卡吗？"
   },
   "nuance": {
    "en": "Ask if you can pay by card here.",
    "ko": "여기서 카드 결제가 되는지 물어요.",
    "es": "¿Se puede pagar con tarjeta aquí?",
    "ja": "ここでカードが使えるか尋ねる。"
   },
   "ex": [
    {
     "h": "这里能刷卡吗？",
     "p": "Zhèlǐ néng shuākǎ ma?",
     "t": {
      "en": "Can I pay by card here?",
      "ko": "여기서 카드 되나요?",
      "es": "¿Se puede pagar con tarjeta aquí?",
      "ja": "ここでカードは使えますか。"
     }
    },
    {
     "h": "这里能刷银联卡吗？",
     "p": "Zhèlǐ néng shuā Yínliánkǎ ma?",
     "t": {
      "en": "Can I use a UnionPay card here?",
      "ko": "여기서 은련카드 되나요?",
      "es": "¿Se puede usar tarjeta UnionPay aquí?",
      "ja": "ここで銀聯カードは使えますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-286",
   "level": "travel",
   "formula": "找零 / 不用找",
   "pinyin": "zhǎo líng / búyòng zhǎo",
   "slot": {
    "en": "Fill the slot with your own words: 找零 / 不用找",
    "ko": "빈칸에 알맞은 말을 넣으세요: 找零 / 不用找",
    "es": "Rellena el hueco con tus palabras: 找零 / 不用找",
    "ja": "空欄に自分の言葉を入れる：找零 / 不用找"
   },
   "nuance": {
    "en": "Give change / keep the change.",
    "ko": "거스름돈 / 거스름돈은 됐다고 해요.",
    "es": "El cambio / quédese el cambio.",
    "ja": "おつり / おつりは要らない。"
   },
   "ex": [
    {
     "h": "找零，谢谢。",
     "p": "Zhǎo líng, xièxie.",
     "t": {
      "en": "Change, please.",
      "ko": "거스름돈 주세요, 감사합니다.",
      "es": "El cambio, gracias.",
      "ja": "おつりをください、ありがとう。"
     }
    },
    {
     "h": "零钱不用找了。",
     "p": "Búyòng zhǎo le.",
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
   "id": "pt-t-287",
   "level": "travel",
   "formula": "可以 + 打包 + [Noun] + 吗？",
   "pinyin": "Kěyǐ + dǎbāo + [Noun] + ma?",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Ask to pack food to go.",
    "ko": "~을 포장할 수 있는지 물어요.",
    "es": "¿Se puede empaquetar algo para llevar?",
    "ja": "〜を持ち帰りできるか尋ねる。"
   },
   "ex": [
    {
     "h": "可以打包剩下的菜吗？",
     "p": "Kěyǐ dǎbāo shèngxià de cài ma?",
     "t": {
      "en": "Can I pack up the leftover food?",
      "ko": "남은 음식 포장할 수 있어요?",
      "es": "¿Puedo empaquetar lo que sobró?",
      "ja": "残った料理を持ち帰れますか。"
     }
    },
    {
     "h": "可以打包一份牛肉面吗？",
     "p": "Kěyǐ dǎbāo yí fèn niúròumiàn ma?",
     "t": {
      "en": "Can I get a beef noodle to go?",
      "ko": "소고기 국수 하나 포장할 수 있어요?",
      "es": "¿Puedo pedir unos fideos con ternera para llevar?",
      "ja": "牛肉麺を一人前持ち帰りできますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-288",
   "level": "travel",
   "formula": "有没有 + 袋子？",
   "pinyin": "Yǒu méiyǒu + dàizi?",
   "slot": {
    "en": "Fill the slot with your own words: 有没有 + 袋子？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 有没有 + 袋子？",
    "es": "Rellena el hueco con tus palabras: 有没有 + 袋子？",
    "ja": "空欄に自分の言葉を入れる：有没有 + 袋子？"
   },
   "nuance": {
    "en": "Ask for a bag.",
    "ko": "봉투가 있는지 물어요.",
    "es": "¿Tiene bolsa?",
    "ja": "袋はあるか尋ねる。"
   },
   "ex": [
    {
     "h": "有没有袋子？",
     "p": "Yǒu méiyǒu dàizi?",
     "t": {
      "en": "Do you have a bag?",
      "ko": "봉투 있어요?",
      "es": "¿Tiene bolsa?",
      "ja": "袋はありますか。"
     }
    },
    {
     "h": "有没有大一点的袋子？",
     "p": "Yǒu méiyǒu dà yìdiǎn de dàizi?",
     "t": {
      "en": "Do you have a bigger bag?",
      "ko": "좀 큰 봉투 있어요?",
      "es": "¿Tiene una bolsa más grande?",
      "ja": "もう少し大きい袋はありますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-289",
   "level": "travel",
   "formula": "可以送到 + [Place] + 吗？",
   "pinyin": "Kěyǐ sòng dào + [Place] + ma?",
   "slot": {
    "en": "Fill the slot with your own words: Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place",
    "es": "Rellena el hueco con tus palabras: Place",
    "ja": "空欄に自分の言葉を入れる：Place"
   },
   "nuance": {
    "en": "Ask if delivery goes to a place.",
    "ko": "~까지 배달되는지 물어요.",
    "es": "¿Hacen envío a tal lugar?",
    "ja": "〜まで届けてもらえるか尋ねる。"
   },
   "ex": [
    {
     "h": "可以送到酒店吗？",
     "p": "Kěyǐ sòng dào jiǔdiàn ma?",
     "t": {
      "en": "Can you deliver to the hotel?",
      "ko": "호텔까지 배달돼요?",
      "es": "¿Pueden enviarlo al hotel?",
      "ja": "ホテルまで届けてもらえますか。"
     }
    },
    {
     "h": "可以送到房间里吗？",
     "p": "Kěyǐ sòng dào fángjiān lǐ ma?",
     "t": {
      "en": "Can you deliver it to the room?",
      "ko": "방 안까지 배달돼요?",
      "es": "¿Pueden llevarlo a la habitación?",
      "ja": "部屋まで届けてもらえますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-290",
   "level": "travel",
   "formula": "外卖 + 要 + [Number] + 分钟？",
   "pinyin": "Wàimài + yào + [Number] + fēnzhōng?",
   "slot": {
    "en": "Fill the slot with your own words: Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: Number",
    "es": "Rellena el hueco con tus palabras: Number",
    "ja": "空欄に自分の言葉を入れる：Number"
   },
   "nuance": {
    "en": "Ask how long delivery takes.",
    "ko": "배달에 몇 분 걸리는지 물어요.",
    "es": "¿Cuántos minutos tarda el reparto?",
    "ja": "出前に何分かかるか尋ねる。"
   },
   "ex": [
    {
     "h": "外卖要二十分钟吗？",
     "p": "Wàimài yào èrshí fēnzhōng ma?",
     "t": {
      "en": "Does delivery take twenty minutes?",
      "ko": "배달 20분 걸려요?",
      "es": "¿El reparto tarda veinte minutos?",
      "ja": "出前は二十分かかりますか。"
     }
    },
    {
     "h": "外卖要多久？",
     "p": "Wàimài yào duōjiǔ?",
     "t": {
      "en": "How long does delivery take?",
      "ko": "배달 얼마나 걸려요?",
      "es": "¿Cuánto tarda el reparto?",
      "ja": "出前はどのくらいかかりますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-291",
   "level": "travel",
   "formula": "我想 + 退货",
   "pinyin": "Wǒ xiǎng + tuìhuò",
   "slot": {
    "en": "Fill the slot with your own words: 我想 + 退货",
    "ko": "빈칸에 알맞은 말을 넣으세요: 我想 + 退货",
    "es": "Rellena el hueco con tus palabras: 我想 + 退货",
    "ja": "空欄に自分の言葉を入れる：我想 + 退货"
   },
   "nuance": {
    "en": "Say you want to return the item.",
    "ko": "반품하고 싶다고 말해요.",
    "es": "Quiero devolver la mercancía.",
    "ja": "返品したいと言う。"
   },
   "ex": [
    {
     "h": "我想退货，可以吗？",
     "p": "Wǒ xiǎng tuìhuò, kěyǐ ma?",
     "t": {
      "en": "I'd like to return this, is that possible?",
      "ko": "반품하고 싶은데 돼요?",
      "es": "Quiero devolver esto, ¿se puede?",
      "ja": "返品したいのですが、いいですか。"
     }
    },
    {
     "h": "这个不合身，我想退货。",
     "p": "Zhège bù héshēn, wǒ xiǎng tuìhuò.",
     "t": {
      "en": "This doesn't fit — I'd like to return it.",
      "ko": "이게 안 맞아서 반품하고 싶어요.",
      "es": "No me queda bien, quiero devolverlo.",
      "ja": "これが合わないので返品したいです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-292",
   "level": "travel",
   "formula": "这个 + 坏了，能换吗？",
   "pinyin": "Zhège + huài le, néng huàn ma?",
   "slot": {
    "en": "Fill the slot with your own words: 这个 + 坏了，能换吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 这个 + 坏了，能换吗？",
    "es": "Rellena el hueco con tus palabras: 这个 + 坏了，能换吗？",
    "ja": "空欄に自分の言葉を入れる：这个 + 坏了，能换吗？"
   },
   "nuance": {
    "en": "Say the item is broken and ask to swap it.",
    "ko": "이게 고장 났으니 바꿀 수 있는지 물어요.",
    "es": "Esto está roto, ¿se puede cambiar?",
    "ja": "これは壊れているので替えてもらえるか尋ねる。"
   },
   "ex": [
    {
     "h": "这个坏了，能换吗？",
     "p": "Zhège huài le, néng huàn ma?",
     "t": {
      "en": "This is broken — can I exchange it?",
      "ko": "이거 고장 났는데 바꿀 수 있어요?",
      "es": "Esto está roto, ¿lo puede cambiar?",
      "ja": "これ壊れているのですが、替えてもらえますか。"
     }
    },
    {
     "h": "插头坏了，能换吗？",
     "p": "Chātóu huài le, néng huàn ma?",
     "t": {
      "en": "The plug is broken — can I swap it?",
      "ko": "플러그가 고장 났는데 바꿀 수 있어요?",
      "es": "El enchufe está roto, ¿puedo cambiarlo?",
      "ja": "プラグが壊れています、替えてもらえますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-293",
   "level": "travel",
   "formula": "我想找一个 + [Noun]",
   "pinyin": "Wǒ xiǎng zhǎo yí ge + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Say you're looking for something.",
    "ko": "~을 찾고 있다고 말해요.",
    "es": "Busco algo.",
    "ja": "〜を探していると言う。"
   },
   "ex": [
    {
     "h": "我想找一个理发店。",
     "p": "Wǒ xiǎng zhǎo yí ge lǐfàdiàn.",
     "t": {
      "en": "I'm looking for a barbershop.",
      "ko": "미용실을 찾고 있어요.",
      "es": "Busco una peluquería.",
      "ja": "理髪店を探しています。"
     }
    },
    {
     "h": "我想找一个能换钱的地方。",
     "p": "Wǒ xiǎng zhǎo yí ge néng huànqián de dìfang.",
     "t": {
      "en": "I'm looking for a place to change money.",
      "ko": "환전할 수 있는 곳을 찾고 있어요.",
      "es": "Busco un sitio para cambiar dinero.",
      "ja": "両替できる場所を探しています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-294",
   "level": "travel",
   "formula": "请问 + [Place] + 在哪一层？",
   "pinyin": "Qǐngwèn + [Place] + zài nǎ yì céng?",
   "slot": {
    "en": "Fill the slot with your own words: Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place",
    "es": "Rellena el hueco con tus palabras: Place",
    "ja": "空欄に自分の言葉を入れる：Place"
   },
   "nuance": {
    "en": "Ask which floor a place is on.",
    "ko": "~이 몇 층인지 물어요.",
    "es": "¿En qué planta está tal lugar?",
    "ja": "〜が何階か尋ねる。"
   },
   "ex": [
    {
     "h": "请问餐厅在哪一层？",
     "p": "Qǐngwèn cāntīng zài nǎ yì céng?",
     "t": {
      "en": "Which floor is the restaurant on?",
      "ko": "식당이 몇 층이에요?",
      "es": "¿En qué piso está el restaurante?",
      "ja": "レストランは何階ですか。"
     }
    },
    {
     "h": "请问免税店在哪一层？",
     "p": "Qǐngwèn miǎnshuìdiàn zài nǎ yì céng?",
     "t": {
      "en": "Which floor are the tax-free shops on?",
      "ko": "면세점이 몇 층이에요?",
      "es": "¿En qué piso está la tienda libre de impuestos?",
      "ja": "免税店は何階ですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-295",
   "level": "travel",
   "formula": "这里 + 几点 + 关门？",
   "pinyin": "Zhèlǐ + jǐ diǎn + guānmén?",
   "slot": {
    "en": "Fill the slot with your own words: 这里 + 几点 + 关门？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 这里 + 几点 + 关门？",
    "es": "Rellena el hueco con tus palabras: 这里 + 几点 + 关门？",
    "ja": "空欄に自分の言葉を入れる：这里 + 几点 + 关门？"
   },
   "nuance": {
    "en": "Ask what time a place closes.",
    "ko": "여기 몇 시에 닫는지 물어요.",
    "es": "¿A qué hora cierra?",
    "ja": "ここは何時に閉まるか尋ねる。"
   },
   "ex": [
    {
     "h": "这里几点关门？",
     "p": "Zhèlǐ jǐ diǎn guānmén?",
     "t": {
      "en": "What time does this place close?",
      "ko": "여기 몇 시에 닫아요?",
      "es": "¿A qué hora cierra esto?",
      "ja": "ここは何時に閉まりますか。"
     }
    },
    {
     "h": "商场几点关门？",
     "p": "Shāngchǎng jǐ diǎn guānmén?",
     "t": {
      "en": "What time does the mall close?",
      "ko": "상가는 몇 시에 닫아요?",
      "es": "¿A qué hora cierra el centro comercial?",
      "ja": "モールは何時に閉まりますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-296",
   "level": "travel",
   "formula": "明天 + 开门吗？",
   "pinyin": "Míngtiān + kāimén ma?",
   "slot": {
    "en": "Fill the slot with your own words: 明天 + 开门吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 明天 + 开门吗？",
    "es": "Rellena el hueco con tus palabras: 明天 + 开门吗？",
    "ja": "空欄に自分の言葉を入れる：明天 + 开门吗？"
   },
   "nuance": {
    "en": "Ask if a place opens tomorrow.",
    "ko": "내일 문을 여는지 물어요.",
    "es": "¿Abre mañana?",
    "ja": "明日開いているか尋ねる。"
   },
   "ex": [
    {
     "h": "明天开门吗？",
     "p": "Míngtiān kāimén ma?",
     "t": {
      "en": "Are you open tomorrow?",
      "ko": "내일 문 열어요?",
      "es": "¿Abre mañana?",
      "ja": "明日は開いていますか。"
     }
    },
    {
     "h": "明天上午开门吗？",
     "p": "Míngtiān shàngwǔ kāimén ma?",
     "t": {
      "en": "Are you open tomorrow morning?",
      "ko": "내일 오전에 문 열어요?",
      "es": "¿Abre mañana por la mañana?",
      "ja": "明日の午前は開いていますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-297",
   "level": "travel",
   "formula": "可以帮我拍照吗？",
   "pinyin": "Kěyǐ bāng wǒ pāizhào ma?",
   "slot": {
    "en": "Fill the slot with your own words: 可以帮我拍照吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 可以帮我拍照吗？",
    "es": "Rellena el hueco con tus palabras: 可以帮我拍照吗？",
    "ja": "空欄に自分の言葉を入れる：可以帮我拍照吗？"
   },
   "nuance": {
    "en": "Ask someone to take a photo of you.",
    "ko": "사진 좀 찍어 달라고 부탁해요.",
    "es": "¿Me hace una foto?",
    "ja": "写真を撮ってと頼む。"
   },
   "ex": [
    {
     "h": "可以帮我拍照吗？",
     "p": "Kěyǐ bāng wǒ pāizhào ma?",
     "t": {
      "en": "Could you take a photo for me?",
      "ko": "사진 좀 찍어 주실 수 있어요?",
      "es": "¿Me puede hacer una foto?",
      "ja": "写真を撮ってもらえますか。"
     }
    },
    {
     "h": "可以帮我在这里拍一张吗？",
     "p": "Kěyǐ bāng wǒ zài zhèlǐ pāi yì zhāng ma?",
     "t": {
      "en": "Could you take one here for me?",
      "ko": "여기서 한 장 찍어 주실 수 있어요?",
      "es": "¿Me hace una aquí?",
      "ja": "ここで一枚撮ってもらえますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-298",
   "level": "travel",
   "formula": "这个菜用中文怎么说？",
   "pinyin": "Zhège yòng Zhōngwén zěnme shuō?",
   "slot": {
    "en": "Fill the slot with your own words: 这个用中文怎么说？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 这个用中文怎么说？",
    "es": "Rellena el hueco con tus palabras: 这个用中文怎么说？",
    "ja": "空欄に自分の言葉を入れる：这个用中文怎么说？"
   },
   "nuance": {
    "en": "Ask how to say something in Chinese.",
    "ko": "이것을 중국어로 어떻게 말하는지 물어요.",
    "es": "¿Cómo se dice esto en chino?",
    "ja": "これは中国語で何と言うか尋ねる。"
   },
   "ex": [
    {
     "h": "这个菜用中文怎么说？",
     "p": "Zhège yòng Zhōngwén zěnme shuō?",
     "t": {
      "en": "How do you say this in Chinese?",
      "ko": "이거 중국어로 뭐라고 해요?",
      "es": "¿Cómo se dice esto en chino?",
      "ja": "これは中国語で何と言いますか。"
     }
    },
    {
     "h": "这个菜名用中文怎么说？",
     "p": "Zhège càimíng yòng Zhōngwén zěnme shuō?",
     "t": {
      "en": "How do you say this dish's name in Chinese?",
      "ko": "이 음식 이름을 중국어로 뭐라고 해요?",
      "es": "¿Cómo se dice el nombre de este plato en chino?",
      "ja": "この料理名は中国語で何と言いますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-299",
   "level": "travel",
   "formula": "请帮我叫一辆出租车",
   "pinyin": "Qǐng bāng wǒ jiào yí liàng chūzūchē",
   "slot": {
    "en": "Fill the slot with your own words: 请帮我叫一辆出租车",
    "ko": "빈칸에 알맞은 말을 넣으세요: 请帮我叫一辆出租车",
    "es": "Rellena el hueco con tus palabras: 请帮我叫一辆出租车",
    "ja": "空欄に自分の言葉を入れる：请帮我叫一辆出租车"
   },
   "nuance": {
    "en": "Ask someone to call a taxi for you.",
    "ko": "택시 한 대 불러 달라고 해요.",
    "es": "Pida que llamen un taxi.",
    "ja": "タクシーを一台呼んでと頼む。"
   },
   "ex": [
    {
     "h": "请帮我叫一辆出租车。",
     "p": "Qǐng bāng wǒ jiào yí liàng chūzūchē.",
     "t": {
      "en": "Please call me a taxi.",
      "ko": "택시 한 대 불러 주세요.",
      "es": "Llámeme un taxi, por favor.",
      "ja": "タクシーを一台呼んでください。"
     }
    },
    {
     "h": "请帮我叫一辆出租车到机场。",
     "p": "Qǐng bāng wǒ jiào yí liàng chūzūchē dào jīchǎng.",
     "t": {
      "en": "Please call me a taxi to the airport.",
      "ko": "공항까지 가는 택시 한 대 불러 주세요.",
      "es": "Llámeme un taxi al aeropuerto, por favor.",
      "ja": "空港までのタクシーを一台呼んでください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-300",
   "level": "travel",
   "formula": "这个 + 需要 + 预约吗？",
   "pinyin": "Zhège + xūyào + yùyuē ma?",
   "slot": {
    "en": "Fill the slot with your own words: 这个 + 需要 + 预约吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 这个 + 需要 + 预约吗？",
    "es": "Rellena el hueco con tus palabras: 这个 + 需要 + 预约吗？",
    "ja": "空欄に自分の言葉を入れる：这个 + 需要 + 预约吗？"
   },
   "nuance": {
    "en": "Ask if something needs a reservation.",
    "ko": "예약이 필요한지 물어요.",
    "es": "¿Hace falta reservar?",
    "ja": "予約が要るか尋ねる。"
   },
   "ex": [
    {
     "h": "这个需要预约吗？",
     "p": "Zhège xūyào yùyuē ma?",
     "t": {
      "en": "Does this need a reservation?",
      "ko": "이거 예약해야 해요?",
      "es": "¿Esto hace falta reservarlo?",
      "ja": "これは予約が必要ですか。"
     }
    },
    {
     "h": "这家餐厅需要预约吗？",
     "p": "Zhè jiā cāntīng xūyào yùyuē ma?",
     "t": {
      "en": "Does this restaurant need a reservation?",
      "ko": "이 식당은 예약해야 해요?",
      "es": "¿Este restaurante necesita reserva?",
      "ja": "このレストランは予約が必要ですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-301",
   "level": "travel",
   "formula": "我 + [Symptom] + 好几天了",
   "pinyin": "Wǒ + [Symptom] + hǎo jǐ tiān le",
   "slot": {
    "en": "Fill the slot with your own words: Symptom",
    "ko": "빈칸에 알맞은 말을 넣으세요: Symptom",
    "es": "Rellena el hueco con tus palabras: Symptom",
    "ja": "空欄に自分の言葉を入れる：Symptom"
   },
   "nuance": {
    "en": "Say a symptom has lasted several days.",
    "ko": "증상이 며칠째 계속된다고 말해요.",
    "es": "Digo que un síntoma dura varios días.",
    "ja": "症状が何日も続いていると言う。"
   },
   "ex": [
    {
     "h": "我咳嗽好几天了。",
     "p": "Wǒ késou hǎo jǐ tiān le.",
     "t": {
      "en": "I've been coughing for several days.",
      "ko": "며칠째 기침하고 있어요.",
      "es": "Llevo varios días tosiendo.",
      "ja": "何日も咳が続いています。"
     }
    },
    {
     "h": "我头疼好几天了。",
     "p": "Wǒ tóuténg hǎo jǐ tiān le.",
     "t": {
      "en": "I've had a headache for several days.",
      "ko": "며칠째 머리가 아파요.",
      "es": "Me duele la cabeza desde hace días.",
      "ja": "何日も頭痛がしています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-302",
   "level": "travel",
   "formula": "需要 + 打针吗？",
   "pinyin": "Xūyào + dǎzhēn ma?",
   "slot": {
    "en": "Fill the slot with your own words: 需要 + 打针吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 需要 + 打针吗？",
    "es": "Rellena el hueco con tus palabras: 需要 + 打针吗？",
    "ja": "空欄に自分の言葉を入れる：需要 + 打针吗？"
   },
   "nuance": {
    "en": "Ask if an injection is needed.",
    "ko": "주사 맞아야 하는지 물어요.",
    "es": "¿Hace falta poner una inyección?",
    "ja": "注射が要るか尋ねる。"
   },
   "ex": [
    {
     "h": "医生，需要打针吗？",
     "p": "Yīshēng, xūyào dǎzhēn ma?",
     "t": {
      "en": "Doctor, do I need an injection?",
      "ko": "의사 선생님, 주사 맞아야 해요?",
      "es": "Doctor, ¿hace falta inyección?",
      "ja": "先生、注射は必要ですか。"
     }
    },
    {
     "h": "吃药就行，还是需要打针吗？",
     "p": "Chīyào jiù xíng, háishì xūyào dǎzhēn ma?",
     "t": {
      "en": "Are pills enough, or do I need an injection?",
      "ko": "약만 먹으면 돼요, 주사 맞아야 해요?",
      "es": "¿Bastan las pastillas o hace falta inyección?",
      "ja": "薬だけでいいですか、注射が要りますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-303",
   "level": "travel",
   "formula": "这个药 + 怎么吃？",
   "pinyin": "Zhège yào + zěnme chī?",
   "slot": {
    "en": "Fill the slot with your own words: 这个药 + 怎么吃？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 这个药 + 怎么吃？",
    "es": "Rellena el hueco con tus palabras: 这个药 + 怎么吃？",
    "ja": "空欄に自分の言葉を入れる：这个药 + 怎么吃？"
   },
   "nuance": {
    "en": "Ask how to take this medicine.",
    "ko": "이 약을 어떻게 먹는지 물어요.",
    "es": "¿Cómo se toma esta medicina?",
    "ja": "この薬の飲み方を尋ねる。"
   },
   "ex": [
    {
     "h": "这个药怎么吃？饭前还是饭后？",
     "p": "Zhège yào zěnme chī? Fànqián háishì fànhòu?",
     "t": {
      "en": "How do I take this? Before or after meals?",
      "ko": "이 약 어떻게 먹어요? 식전이에요, 식후예요?",
      "es": "¿Cómo se toma? ¿Antes o después de comer?",
      "ja": "この薬はどう飲みますか？食前ですか食後ですか。"
     }
    },
    {
     "h": "这个药怎么吃？一天几次？",
     "p": "Zhège yào zěnme chī? Yì tiān jǐ cì?",
     "t": {
      "en": "How do I take this? How many times a day?",
      "ko": "이 약 어떻게 먹어요? 하루에 몇 번이에요?",
      "es": "¿Cómo se toma? ¿Cuántas veces al día?",
      "ja": "この薬はどう飲みますか？一日何回ですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-304",
   "level": "travel",
   "formula": "一天 + 吃几次？",
   "pinyin": "Yì tiān + chī jǐ cì?",
   "slot": {
    "en": "Fill the slot with your own words: 一天 + 吃几次？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 一天 + 吃几次？",
    "es": "Rellena el hueco con tus palabras: 一天 + 吃几次？",
    "ja": "空欄に自分の言葉を入れる：一天 + 吃几次？"
   },
   "nuance": {
    "en": "Ask how many times a day to take it.",
    "ko": "하루에 몇 번 먹는지 물어요.",
    "es": "¿Cuántas veces al día se toma?",
    "ja": "一日何回飲むか尋ねる。"
   },
   "ex": [
    {
     "h": "这个药一天吃几次？",
     "p": "Zhège yào yì tiān chī jǐ cì?",
     "t": {
      "en": "How many times a day do I take this?",
      "ko": "이 약은 하루에 몇 번 먹어요?",
      "es": "¿Cuántas veces al día se toma esto?",
      "ja": "この薬は一日何回飲みますか。"
     }
    },
    {
     "h": "一天吃几次，一次几片？",
     "p": "Yì tiān chī jǐ cì, yí cì jǐ piàn?",
     "t": {
      "en": "How many times a day, and how many pills each time?",
      "ko": "하루에 몇 번, 한 번에 몇 알이에요?",
      "es": "¿Cuántas veces al día y cuántas pastillas cada vez?",
      "ja": "一日何回、一回何錠ですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-305",
   "level": "travel",
   "formula": "我对 + [Medicine] + 过敏",
   "pinyin": "Wǒ duì + [Medicine] + guòmǐn",
   "slot": {
    "en": "Fill the slot with your own words: Medicine",
    "ko": "빈칸에 알맞은 말을 넣으세요: Medicine",
    "es": "Rellena el hueco con tus palabras: Medicine",
    "ja": "空欄に自分の言葉を入れる：Medicine"
   },
   "nuance": {
    "en": "Say you're allergic to a medicine.",
    "ko": "~에 알레르기가 있다고 말해요.",
    "es": "Soy alérgico a algo.",
    "ja": "〜にアレルギーがあると言う。"
   },
   "ex": [
    {
     "h": "我对青霉素过敏。",
     "p": "Wǒ duì qīngméisù guòmǐn.",
     "t": {
      "en": "I'm allergic to penicillin.",
      "ko": "저는 페니실린에 알레르기가 있어요.",
      "es": "Soy alérgico a la penicilina.",
      "ja": "ペニシリンにアレルギーがあります。"
     }
    },
    {
     "h": "我对止痛药过敏。",
     "p": "Wǒ duì zhǐtòngyào guòmǐn.",
     "t": {
      "en": "I'm allergic to painkillers.",
      "ko": "저는 진통제에 알레르기가 있어요.",
      "es": "Soy alérgico a los analgésicos.",
      "ja": "鎮痛剤にアレルギーがあります。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-306",
   "level": "travel",
   "formula": "可以去 + [Place] + 打针吗？",
   "pinyin": "Kěyǐ qù + [Place] + dǎzhēn ma?",
   "slot": {
    "en": "Fill the slot with your own words: Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place",
    "es": "Rellena el hueco con tus palabras: Place",
    "ja": "空欄に自分の言葉を入れる：Place"
   },
   "nuance": {
    "en": "Ask if you can get an injection somewhere.",
    "ko": "~에 가서 주사 맞을 수 있는지 물어요.",
    "es": "¿Puedo ponerme una inyección en tal lugar?",
    "ja": "〜で注射を打てるか尋ねる。"
   },
   "ex": [
    {
     "h": "可以去社区医院打针吗？",
     "p": "Kěyǐ qù shèqū yīyuàn dǎzhēn ma?",
     "t": {
      "en": "Can I get an injection at the community clinic?",
      "ko": "동네 병원에 가서 주사 맞을 수 있어요?",
      "es": "¿Puedo ponerme la inyección en el centro de salud?",
      "ja": "地域の診療所で注射を打てますか。"
     }
    },
    {
     "h": "可以去诊所打针吗？",
     "p": "Kěyǐ qù zhěnsuǒ dǎzhēn ma?",
     "t": {
      "en": "Can I get the injection at the clinic?",
      "ko": "진료소에 가서 주사 맞을 수 있어요?",
      "es": "¿Puedo ponerme la inyección en la clínica?",
      "ja": "診療所で注射を打てますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-307",
   "level": "travel",
   "formula": "保险 + 能用吗？",
   "pinyin": "Bǎoxiǎn + néng yòng ma?",
   "slot": {
    "en": "Fill the slot with your own words: 保险 + 能用吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 保险 + 能用吗？",
    "es": "Rellena el hueco con tus palabras: 保险 + 能用吗？",
    "ja": "空欄に自分の言葉を入れる：保险 + 能用吗？"
   },
   "nuance": {
    "en": "Ask if insurance can be used.",
    "ko": "보험이 되는지 물어요.",
    "es": "¿Se puede usar el seguro?",
    "ja": "保険が使えるか尋ねる。"
   },
   "ex": [
    {
     "h": "我的保险在这里能用吗？",
     "p": "Wǒ de bǎoxiǎn zài zhèlǐ néng yòng ma?",
     "t": {
      "en": "Can I use my insurance here?",
      "ko": "제 보험이 여기서 되나요?",
      "es": "¿Puedo usar mi seguro aquí?",
      "ja": "私の保険はここで使えますか。"
     }
    },
    {
     "h": "旅游保险能报销吗？",
     "p": "Lǚyóu bǎoxiǎn néng bàoxiāo ma?",
     "t": {
      "en": "Can travel insurance cover this?",
      "ko": "여행자 보험으로 청구할 수 있어요?",
      "es": "¿El seguro de viaje cubre esto?",
      "ja": "旅行保険は適用されますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-308",
   "level": "travel",
   "formula": "可以 + 开 + 证明 + 吗？",
   "pinyin": "Kěyǐ + kāi + zhèngmíng + ma?",
   "slot": {
    "en": "Fill the slot with your own words: 可以 + 开 + 证明 + 吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 可以 + 开 + 证明 + 吗？",
    "es": "Rellena el hueco con tus palabras: 可以 + 开 + 证明 + 吗？",
    "ja": "空欄に自分の言葉を入れる：可以 + 开 + 证明 + 吗？"
   },
   "nuance": {
    "en": "Ask for a medical certificate.",
    "ko": "진단서를 발급해 달라고 해요.",
    "es": "Pida un justificante médico.",
    "ja": "診断書を出してもらえるか尋ねる。"
   },
   "ex": [
    {
     "h": "可以开诊断证明吗？",
     "p": "Kěyǐ kāi zhěnduàn zhèngmíng ma?",
     "t": {
      "en": "Could I get a medical certificate?",
      "ko": "진단서 발급해 주실 수 있어요?",
      "es": "¿Me puede dar un justificante médico?",
      "ja": "診断書を発行してもらえますか。"
     }
    },
    {
     "h": "可以开一份生病证明吗？",
     "p": "Kěyǐ kāi yí fèn shēngbìng zhèngmíng ma?",
     "t": {
      "en": "Could I get a sick note?",
      "ko": "병가 증명서를 발급해 주실 수 있어요?",
      "es": "¿Me puede dar un justificante de enfermedad?",
      "ja": "病気の証明書をいただけますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-309",
   "level": "travel",
   "formula": "我的 + [Noun] + 丢了",
   "pinyin": "Wǒ de + [Noun] + diū le",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Say something of yours was lost.",
    "ko": "제 ~을 잃어버렸다고 말해요.",
    "es": "Se me ha perdido algo.",
    "ja": "〜をなくしたと言う。"
   },
   "ex": [
    {
     "h": "我的护照丢了。",
     "p": "Wǒ de hùzhào diū le.",
     "t": {
      "en": "I lost my passport.",
      "ko": "여권을 잃어버렸어요.",
      "es": "He perdido mi pasaporte.",
      "ja": "パスポートをなくしました。"
     }
    },
    {
     "h": "我的手机丢了。",
     "p": "Wǒ de shǒujī diū le.",
     "t": {
      "en": "I lost my phone.",
      "ko": "휴대폰을 잃어버렸어요.",
      "es": "He perdido el móvil.",
      "ja": "スマホをなくしました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-310",
   "level": "travel",
   "formula": "我的 + [Noun] + 被偷了",
   "pinyin": "Wǒ de + [Noun] + bèi tōu le",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Say something of yours was stolen.",
    "ko": "제 ~을 도둑맞았다고 말해요.",
    "es": "Me han robado algo.",
    "ja": "〜を盗まれたと言う。"
   },
   "ex": [
    {
     "h": "我的钱包被偷了。",
     "p": "Wǒ de qiánbāo bèi tōu le.",
     "t": {
      "en": "My wallet was stolen.",
      "ko": "지갑을 도둑맞았어요.",
      "es": "Me han robado la cartera.",
      "ja": "財布を盗まれました。"
     }
    },
    {
     "h": "我的自行车被偷了。",
     "p": "Wǒ de zìxíngchē bèi tōu le.",
     "t": {
      "en": "My bicycle was stolen.",
      "ko": "자전거를 도둑맞았어요.",
      "es": "Me han robado la bicicleta.",
      "ja": "自転車を盗まれました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-311",
   "level": "travel",
   "formula": "我找不到 + [Noun] + 了",
   "pinyin": "Wǒ zhǎo bù dào + [Noun] + le",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Say you can't find something anymore.",
    "ko": "~을 못 찾겠다고 말해요.",
    "es": "Ya no encuentro algo.",
    "ja": "〜が見つからないと言う。"
   },
   "ex": [
    {
     "h": "我找不到我的护照了。",
     "p": "Wǒ zhǎo bù dào wǒ de xíngli le.",
     "t": {
      "en": "I can't find my luggage anymore.",
      "ko": "제 짐을 못 찾겠어요.",
      "es": "Ya no encuentro mi equipaje.",
      "ja": "荷物が見つかりません。"
     }
    },
    {
     "h": "我找不到回酒店的路了。",
     "p": "Wǒ zhǎo bù dào huí jiǔdiàn de lù le.",
     "t": {
      "en": "I can't find the way back to the hotel.",
      "ko": "호텔로 돌아가는 길을 못 찾겠어요.",
      "es": "No encuentro el camino de vuelta al hotel.",
      "ja": "ホテルへ戻る道が分からなくなりました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-312",
   "level": "travel",
   "formula": "可以帮我 + 报警 + 吗？",
   "pinyin": "Kěyǐ bāng wǒ + bàojǐng + ma?",
   "slot": {
    "en": "Fill the slot with your own words: 可以帮我 + 报警 + 吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 可以帮我 + 报警 + 吗？",
    "es": "Rellena el hueco con tus palabras: 可以帮我 + 报警 + 吗？",
    "ja": "空欄に自分の言葉を入れる：可以帮我 + 报警 + 吗？"
   },
   "nuance": {
    "en": "Ask someone to call the police.",
    "ko": "경찰에 신고해 달라고 부탁해요.",
    "es": "Pida que llamen a la policía.",
    "ja": "警察に通報してと頼む。"
   },
   "ex": [
    {
     "h": "可以帮我报警吗？",
     "p": "Kěyǐ bāng wǒ bàojǐng ma?",
     "t": {
      "en": "Could you call the police for me?",
      "ko": "경찰에 신고해 주실 수 있어요?",
      "es": "¿Puede llamar a la policía por mí?",
      "ja": "警察に通報してもらえますか。"
     }
    },
    {
     "h": "我的包被偷了，可以帮我报警吗？",
     "p": "Wǒ de bāo bèi tōu le, kěyǐ bāng wǒ bàojǐng ma?",
     "t": {
      "en": "My bag was stolen — could you call the police?",
      "ko": "가방을 도둑맞았는데 경찰에 신고해 주시겠어요?",
      "es": "Me robaron el bolso, ¿puede llamar a la policía?",
      "ja": "バッグを盗まれました、警察に通報してもらえますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-313",
   "level": "travel",
   "formula": "请帮我联系 + [Place]",
   "pinyin": "Qǐng bāng wǒ liánxì + [Place]",
   "slot": {
    "en": "Fill the slot with your own words: Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Place",
    "es": "Rellena el hueco con tus palabras: Place",
    "ja": "空欄に自分の言葉を入れる：Place"
   },
   "nuance": {
    "en": "Ask someone to contact a place for you.",
    "ko": "~에 연락해 달라고 부탁해요.",
    "es": "Pida que contacten con un lugar.",
    "ja": "〜に連絡してと頼む。"
   },
   "ex": [
    {
     "h": "请帮我联系中国大使馆。",
     "p": "Qǐng bāng wǒ liánxì Zhōngguó dàshǐguǎn.",
     "t": {
      "en": "Please help me contact the Chinese embassy.",
      "ko": "중국 대사관에 연락해 주세요.",
      "es": "Por favor, contácteme con la embajada china.",
      "ja": "中国大使館に連絡してください。"
     }
    },
    {
     "h": "请帮我联系我的酒店。",
     "p": "Qǐng bāng wǒ liánxì wǒ de jiǔdiàn.",
     "t": {
      "en": "Please help me contact my hotel.",
      "ko": "제 호텔에 연락해 주세요.",
      "es": "Por favor, contacte con mi hotel.",
      "ja": "私のホテルに連絡してください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-314",
   "level": "travel",
   "formula": "这是 + 紧急情况",
   "pinyin": "Zhè shì + jǐnjí qíngkuàng",
   "slot": {
    "en": "Fill the slot with your own words: 这是 + 紧急情况",
    "ko": "빈칸에 알맞은 말을 넣으세요: 这是 + 紧急情况",
    "es": "Rellena el hueco con tus palabras: 这是 + 紧急情况",
    "ja": "空欄に自分の言葉を入れる：这是 + 紧急情况"
   },
   "nuance": {
    "en": "Say it's an emergency.",
    "ko": "긴급 상황이라고 말해요.",
    "es": "Es una emergencia.",
    "ja": "緊急事態だと言う。"
   },
   "ex": [
    {
     "h": "这是紧急情况，请马上帮忙。",
     "p": "Zhè shì jǐnjí qíngkuàng, qǐng mǎshàng bāngmáng.",
     "t": {
      "en": "This is an emergency — please help at once.",
      "ko": "긴급 상황이니 당장 도와주세요.",
      "es": "Es una emergencia, ayúdeme enseguida.",
      "ja": "緊急事態です、すぐに助けてください。"
     }
    },
    {
     "h": "这是紧急情况，请快点。",
     "p": "Zhè shì jǐnjí qíngkuàng, qǐng kuài diǎn.",
     "t": {
      "en": "This is an emergency — please hurry.",
      "ko": "긴급 상황이니 서둘러 주세요.",
      "es": "Es una emergencia, dese prisa.",
      "ja": "緊急事態です、急いでください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-315",
   "level": "travel",
   "formula": "我 + 迷路了",
   "pinyin": "Wǒ + mílù le",
   "slot": {
    "en": "Fill the slot with your own words: 我 + 迷路了",
    "ko": "빈칸에 알맞은 말을 넣으세요: 我 + 迷路了",
    "es": "Rellena el hueco con tus palabras: 我 + 迷路了",
    "ja": "空欄に自分の言葉を入れる：我 + 迷路了"
   },
   "nuance": {
    "en": "Say you're lost.",
    "ko": "길을 잃었다고 말해요.",
    "es": "Me he perdido.",
    "ja": "道に迷ったと言う。"
   },
   "ex": [
    {
     "h": "我迷路了，能帮帮我吗？",
     "p": "Wǒ mílù le, néng bāngbang wǒ ma?",
     "t": {
      "en": "I'm lost — can you help me?",
      "ko": "길을 잃었는데 도와주실 수 있어요?",
      "es": "Me he perdido, ¿puede ayudarme?",
      "ja": "道に迷いました、助けてもらえますか。"
     }
    },
    {
     "h": "不好意思，我迷路了。",
     "p": "Bù hǎoyìsi, wǒ mílù le.",
     "t": {
      "en": "Sorry, I'm lost.",
      "ko": "죄송해요, 길을 잃었어요.",
      "es": "Perdón, me he perdido.",
      "ja": "すみません、道に迷いました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-316",
   "level": "travel",
   "formula": "可以借我 + [Noun] + 用一下吗？",
   "pinyin": "Kěyǐ jiè wǒ + [Noun] + yòng yíxià ma?",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Ask to borrow something briefly.",
    "ko": "~을 잠깐 빌려도 되는지 물어요.",
    "es": "¿Me presta algo un momento?",
    "ja": "〜をちょっと借りられるか尋ねる。"
   },
   "ex": [
    {
     "h": "可以借我手机用一下吗？",
     "p": "Kěyǐ jiè wǒ shǒujī yòng yíxià ma?",
     "t": {
      "en": "Could I borrow your phone for a moment?",
      "ko": "휴대폰 좀 빌릴 수 있어요?",
      "es": "¿Me presta el móvil un momento?",
      "ja": "スマホをちょっと借りられますか。"
     }
    },
    {
     "h": "可以借我充电器用一下吗？",
     "p": "Kěyǐ jiè wǒ chōngdiànqì yòng yíxià ma?",
     "t": {
      "en": "Could I borrow your charger for a moment?",
      "ko": "충전기 좀 빌릴 수 있어요?",
      "es": "¿Me presta el cargador un momento?",
      "ja": "充電器をちょっと借りられますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-317",
   "level": "travel",
   "formula": "我的电话 + 没电了",
   "pinyin": "Wǒ de diànhuà + méi diàn le",
   "slot": {
    "en": "Fill the slot with your own words: 我的电话 + 没电了",
    "ko": "빈칸에 알맞은 말을 넣으세요: 我的电话 + 没电了",
    "es": "Rellena el hueco con tus palabras: 我的电话 + 没电了",
    "ja": "空欄に自分の言葉を入れる：我的电话 + 没电了"
   },
   "nuance": {
    "en": "Say your phone is out of battery.",
    "ko": "휴대폰 배터리가 다 됐다고 말해요.",
    "es": "Me quedé sin batería.",
    "ja": "携帯の電池が切れたと言う。"
   },
   "ex": [
    {
     "h": "我的电话没电了，能充电吗？",
     "p": "Wǒ de diànhuà méi diàn le, néng chōngdiàn ma?",
     "t": {
      "en": "My phone is dead — can I charge it?",
      "ko": "휴대폰 배터리가 다 됐는데 충전할 수 있어요?",
      "es": "Me quedé sin batería, ¿puedo cargarlo?",
      "ja": "携帯の電池が切れました、充電できますか。"
     }
    },
    {
     "h": "不好意思，我的电话没电了。",
     "p": "Bù hǎoyìsi, wǒ de diànhuà méi diàn le.",
     "t": {
      "en": "Sorry, my phone is out of battery.",
      "ko": "죄송해요, 휴대폰 배터리가 다 됐어요.",
      "es": "Perdón, me quedé sin batería.",
      "ja": "すみません、携帯の電池が切れました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-318",
   "level": "travel",
   "formula": "这里有 + 充电 + 的地方吗？",
   "pinyin": "Zhèlǐ yǒu + chōngdiàn + de dìfang ma?",
   "slot": {
    "en": "Fill the slot with your own words: 这里有 + 充电 + 的地方吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 这里有 + 充电 + 的地方吗？",
    "es": "Rellena el hueco con tus palabras: 这里有 + 充电 + 的地方吗？",
    "ja": "空欄に自分の言葉を入れる：这里有 + 充电 + 的地方吗？"
   },
   "nuance": {
    "en": "Ask where you can charge something.",
    "ko": "여기 충전할 곳이 있는지 물어요.",
    "es": "¿Hay dónde cargar aquí?",
    "ja": "ここで充電できる場所があるか尋ねる。"
   },
   "ex": [
    {
     "h": "这里有充电的地方吗？",
     "p": "Zhèlǐ yǒu chōngdiàn de dìfang ma?",
     "t": {
      "en": "Is there somewhere to charge here?",
      "ko": "여기 충전할 곳 있어요?",
      "es": "¿Hay algún sitio para cargar aquí?",
      "ja": "ここに充電できる場所はありますか。"
     }
    },
    {
     "h": "附近有充电的地方吗？",
     "p": "Fùjìn yǒu chōngdiàn de dìfang ma?",
     "t": {
      "en": "Is there somewhere nearby to charge?",
      "ko": "근처에 충전할 곳 있어요?",
      "es": "¿Hay algún sitio cerca para cargar?",
      "ja": "近くに充電できる場所はありますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-319",
   "level": "travel",
   "formula": "我 + 把 + [Noun] + 忘在 + [Place] + 了",
   "pinyin": "Wǒ + bǎ + [Noun] + wàng zài + [Place] + le",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Place",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Place",
    "es": "Rellena el hueco con tus palabras: Noun、Place",
    "ja": "空欄に自分の言葉を入れる：Noun、Place"
   },
   "nuance": {
    "en": "Say you left something at a place.",
    "ko": "~을 ~에 두고 왔다고 말해요.",
    "es": "Dejé algo en un lugar.",
    "ja": "〜を〜に忘れたと言う。"
   },
   "ex": [
    {
     "h": "我把手机忘在出租车上了。",
     "p": "Wǒ bǎ shǒujī wàng zài chūzūchē shàng le.",
     "t": {
      "en": "I left my phone in the taxi.",
      "ko": "휴대폰을 택시에 두고 내렸어요.",
      "es": "Dejé el móvil en el taxi.",
      "ja": "スマホをタクシーに忘れました。"
     }
    },
    {
     "h": "我把伞忘在餐厅了。",
     "p": "Wǒ bǎ sǎn wàng zài cāntīng le.",
     "t": {
      "en": "I left my umbrella at the restaurant.",
      "ko": "우산을 식당에 두고 왔어요.",
      "es": "Dejé el paraguas en el restaurante.",
      "ja": "傘をレストランに忘れました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-320",
   "level": "travel",
   "formula": "请帮我打个电话",
   "pinyin": "Qǐng bāng wǒ dǎ ge diànhuà",
   "slot": {
    "en": "Fill the slot with your own words: 请帮我打个电话",
    "ko": "빈칸에 알맞은 말을 넣으세요: 请帮我打个电话",
    "es": "Rellena el hueco con tus palabras: 请帮我打个电话",
    "ja": "空欄に自分の言葉を入れる：请帮我打个电话"
   },
   "nuance": {
    "en": "Ask someone to make a call for you.",
    "ko": "전화 한 통 걸어 달라고 해요.",
    "es": "Pida que hagan una llamada.",
    "ja": "電話をかけてもらう。"
   },
   "ex": [
    {
     "h": "请帮我打个电话给酒店。",
     "p": "Qǐng bāng wǒ dǎ ge diànhuà gěi jiǔdiàn.",
     "t": {
      "en": "Please call the hotel for me.",
      "ko": "호텔에 전화 한 통 걸어 주세요.",
      "es": "Llame al hotel por mí, por favor.",
      "ja": "ホテルに電話をかけてもらえますか。"
     }
    },
    {
     "h": "请帮我打个急救电话。",
     "p": "Qǐng bāng wǒ dǎ ge jíjiù diànhuà.",
     "t": {
      "en": "Please call the emergency number for me.",
      "ko": "구급 전화 한 통 걸어 주세요.",
      "es": "Llame al número de emergencias por mí.",
      "ja": "救急電話をかけてもらえますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-321",
   "level": "travel",
   "formula": "需要 + 多少钱 + 押金？",
   "pinyin": "Xūyào + duōshao qián + yājīn?",
   "slot": {
    "en": "Fill the slot with your own words: 需要 + 多少钱 + 押金？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 需要 + 多少钱 + 押金？",
    "es": "Rellena el hueco con tus palabras: 需要 + 多少钱 + 押金？",
    "ja": "空欄に自分の言葉を入れる：需要 + 多少钱 + 押金？"
   },
   "nuance": {
    "en": "Ask how much deposit is required.",
    "ko": "보증금이 얼마인지 물어요.",
    "es": "¿Cuánto es la fianza?",
    "ja": "保証金はいくらか尋ねる。"
   },
   "ex": [
    {
     "h": "需要多少钱押金？",
     "p": "Xūyào duōshao qián yājīn?",
     "t": {
      "en": "How much deposit is needed?",
      "ko": "보증금 얼마나 필요해요?",
      "es": "¿Cuánta fianza hace falta?",
      "ja": "保証金はいくら要りますか。"
     }
    },
    {
     "h": "租车需要多少钱押金？",
     "p": "Zūchē xūyào duōshao qián yājīn?",
     "t": {
      "en": "How much deposit does renting a car need?",
      "ko": "렌터카 보증금은 얼마예요?",
      "es": "¿Cuánta fianza piden al alquilar un coche?",
      "ja": "レンタカーは保証金がいくら要りますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-322",
   "level": "travel",
   "formula": "能 + 开发票吗？",
   "pinyin": "Néng + kāi fāpiào ma?",
   "slot": {
    "en": "Fill the slot with your own words: 能 + 开发票吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 能 + 开发票吗？",
    "es": "Rellena el hueco con tus palabras: 能 + 开发票吗？",
    "ja": "空欄に自分の言葉を入れる：能 + 开发票吗？"
   },
   "nuance": {
    "en": "Ask if an invoice can be issued.",
    "ko": "계산서 발급이 되는지 물어요.",
    "es": "¿Pueden emitir factura?",
    "ja": "領収書をもらえるか尋ねる。"
   },
   "ex": [
    {
     "h": "能开发票吗？",
     "p": "Néng kāi fāpiào ma?",
     "t": {
      "en": "Can you issue an invoice?",
      "ko": "계산서 발급돼요?",
      "es": "¿Pueden emitir factura?",
      "ja": "領収書はもらえますか。"
     }
    },
    {
     "h": "住宿能开发票吗？",
     "p": "Zhùsù néng kāi fāpiào ma?",
     "t": {
      "en": "Can I get an invoice for the stay?",
      "ko": "숙박 계산서 발급돼요?",
      "es": "¿Pueden dar factura por la estancia?",
      "ja": "宿泊の領収書はもらえますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-323",
   "level": "travel",
   "formula": "这个问题 + 怎么解决？",
   "pinyin": "Zhège wèntí + zěnme jiějué?",
   "slot": {
    "en": "Fill the slot with your own words: 这个问题 + 怎么解决？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 这个问题 + 怎么解决？",
    "es": "Rellena el hueco con tus palabras: 这个问题 + 怎么解决？",
    "ja": "空欄に自分の言葉を入れる：这个问题 + 怎么解决？"
   },
   "nuance": {
    "en": "Ask how to solve this problem.",
    "ko": "이 문제를 어떻게 해결하는지 물어요.",
    "es": "¿Cómo se resuelve este problema?",
    "ja": "この問題をどう解決するか尋ねる。"
   },
   "ex": [
    {
     "h": "这个问题怎么解决？",
     "p": "Zhège wèntí zěnme jiějué?",
     "t": {
      "en": "How do we solve this problem?",
      "ko": "이 문제 어떻게 해결해요?",
      "es": "¿Cómo se soluciona este problema?",
      "ja": "この問題はどう解決しますか。"
     }
    },
    {
     "h": "这个问题怎么解决好？",
     "p": "Zhège wèntí zěnme jiějué hǎo?",
     "t": {
      "en": "What's the best way to solve this?",
      "ko": "이 문제 어떻게 해결하는 게 좋아요?",
      "es": "¿Cuál es la mejor forma de resolverlo?",
      "ja": "この問題はどう解決するのがいいですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-324",
   "level": "travel",
   "formula": "我要 + 投诉 + [Noun]",
   "pinyin": "Wǒ yào + tóusù + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Say you want to complain about something.",
    "ko": "~을 항의하겠다고 말해요.",
    "es": "Quiero presentar una queja por algo.",
    "ja": "〜について苦情を言うと言う。"
   },
   "ex": [
    {
     "h": "我要投诉这家酒店。",
     "p": "Wǒ yào tóusù zhè jiā jiǔdiàn.",
     "t": {
      "en": "I want to complain about this hotel.",
      "ko": "이 호텔에 항의할게요.",
      "es": "Quiero presentar una queja sobre este hotel.",
      "ja": "このホテルに苦情を申し立てます。"
     }
    },
    {
     "h": "我要投诉这个服务员。",
     "p": "Wǒ yào tóusù zhège fúwùyuán.",
     "t": {
      "en": "I want to complain about this waiter.",
      "ko": "이 종업원에 항의할게요.",
      "es": "Quiero quejarme de este camarero.",
      "ja": "この店員に苦情を言います。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-325",
   "level": "travel",
   "formula": "可以 + 调 + 一下 + [Noun] + 吗？",
   "pinyin": "Kěyǐ + tiáo + yíxià + [Noun] + ma?",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Ask to adjust something.",
    "ko": "~을 조절해 달라고 해요.",
    "es": "Pida ajustar algo.",
    "ja": "〜を調節してと頼む。"
   },
   "ex": [
    {
     "h": "可以调一下空调吗？",
     "p": "Kěyǐ tiáo yíxià kōngtiáo ma?",
     "t": {
      "en": "Can you adjust the air conditioner?",
      "ko": "에어컨 좀 조절해 주실 수 있어요?",
      "es": "¿Puede ajustar el aire acondicionado?",
      "ja": "エアコンを調節してもらえますか。"
     }
    },
    {
     "h": "可以调一下水温吗？",
     "p": "Kěyǐ tiáo yíxià shuǐwēn ma?",
     "t": {
      "en": "Can you adjust the water temperature?",
      "ko": "물 온도 좀 조절해 주실 수 있어요?",
      "es": "¿Puede ajustar la temperatura del agua?",
      "ja": "水温を調節してもらえますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-326",
   "level": "travel",
   "formula": "请稍等一下，我 + [Verb]",
   "pinyin": "Qǐng shāo děng yíxià, wǒ + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Ask them to wait while you do something.",
    "ko": "잠깐만 기다려 달라고 하며 ~하겠다고 해요.",
    "es": "Pida que esperen mientras haces algo.",
    "ja": "少し待ってと伝え、〜すると言う。"
   },
   "ex": [
    {
     "h": "请稍等一下，我查一下。",
     "p": "Qǐng shāo děng yíxià, wǒ chá yíxià.",
     "t": {
      "en": "One moment, let me check.",
      "ko": "잠깐만요, 제가 확인해 볼게요.",
      "es": "Un momento, déjeme mirar.",
      "ja": "少々お待ちください、確認します。"
     }
    },
    {
     "h": "请稍等一下，我打个电话。",
     "p": "Qǐng shāo děng yíxià, wǒ dǎ ge diànhuà.",
     "t": {
      "en": "One moment, let me make a call.",
      "ko": "잠깐만요, 전화 한 통 할게요.",
      "es": "Un momento, voy a llamar.",
      "ja": "少々お待ちください、電話します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-327",
   "level": "travel",
   "formula": "有没有 + 其他 + 办法？",
   "pinyin": "Yǒu méiyǒu + qítā + bànfǎ?",
   "slot": {
    "en": "Fill the slot with your own words: 有没有 + 其他 + 办法？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 有没有 + 其他 + 办法？",
    "es": "Rellena el hueco con tus palabras: 有没有 + 其他 + 办法？",
    "ja": "空欄に自分の言葉を入れる：有没有 + 其他 + 办法？"
   },
   "nuance": {
    "en": "Ask if there's another way.",
    "ko": "다른 방법이 있는지 물어요.",
    "es": "¿Hay otra solución?",
    "ja": "他の方法があるか尋ねる。"
   },
   "ex": [
    {
     "h": "有没有其他办法？",
     "p": "Yǒu méiyǒu qítā bànfǎ?",
     "t": {
      "en": "Is there another way?",
      "ko": "다른 방법 있어요?",
      "es": "¿Hay otra solución?",
      "ja": "他の方法はありますか。"
     }
    },
    {
     "h": "今天来不及了，有没有其他办法？",
     "p": "Jīntiān láibují le, yǒu méiyǒu qítā bànfǎ?",
     "t": {
      "en": "Today is too late — is there another way?",
      "ko": "오늘은 안 되는데 다른 방법 있어요?",
      "es": "Hoy ya no llego, ¿hay otra solución?",
      "ja": "今日は間に合わない、他の方法はありますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-328",
   "level": "travel",
   "formula": "我先问 + 一下 + [Person]",
   "pinyin": "Wǒ xiān wèn + yíxià + [Person]",
   "slot": {
    "en": "Fill the slot with your own words: Person",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person",
    "es": "Rellena el hueco con tus palabras: Person",
    "ja": "空欄に自分の言葉を入れる：Person"
   },
   "nuance": {
    "en": "Say you'll ask someone first.",
    "ko": "먼저 ~에게 물어보겠다고 말해요.",
    "es": "Voy a preguntar a alguien primero.",
    "ja": "まず〜に聞いてみると言う。"
   },
   "ex": [
    {
     "h": "我先问一下我朋友。",
     "p": "Wǒ xiān wèn yíxià wǒ péngyou.",
     "t": {
      "en": "Let me ask my friend first.",
      "ko": "친구에게 먼저 물어볼게요.",
      "es": "Preguntaré a mi amigo primero.",
      "ja": "まず友達に聞いてみます。"
     }
    },
    {
     "h": "我先问一下导游。",
     "p": "Wǒ xiān wèn yíxià dǎoyóu.",
     "t": {
      "en": "Let me ask the guide first.",
      "ko": "가이드에게 먼저 물어볼게요.",
      "es": "Preguntaré al guía primero.",
      "ja": "まずガイドに聞いてみます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-329",
   "level": "travel",
   "formula": "太 + 麻烦 + 你了",
   "pinyin": "Tài + máfan + nǐ le",
   "slot": {
    "en": "Fill the slot with your own words: 太 + 麻烦 + 你了",
    "ko": "빈칸에 알맞은 말을 넣으세요: 太 + 麻烦 + 你了",
    "es": "Rellena el hueco con tus palabras: 太 + 麻烦 + 你了",
    "ja": "空欄に自分の言葉を入れる：太 + 麻烦 + 你了"
   },
   "nuance": {
    "en": "Say sorry for troubling someone.",
    "ko": "너무 수고 끼쳤다고 말해요.",
    "es": "Perdona por molestarte.",
    "ja": "面倒をかけてごめんと言う。"
   },
   "ex": [
    {
     "h": "太麻烦你了，谢谢。",
     "p": "Tài máfan nǐ le, xièxie.",
     "t": {
      "en": "Sorry to trouble you so much — thanks.",
      "ko": "너무 수고 끼쳤어요, 감사합니다.",
      "es": "Perdona tanta molestia, gracias.",
      "ja": "とてもお手数をおかけしました、ありがとう。"
     }
    },
    {
     "h": "太麻烦你了，真不好意思。",
     "p": "Tài máfan nǐ le, zhēn bù hǎoyìsi.",
     "t": {
      "en": "Sorry for putting you to so much trouble.",
      "ko": "너무 번거롭게 해서 정말 죄송해요.",
      "es": "Perdona por la molestia, de verdad.",
      "ja": "お手数をおかけして申し訳ありません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-t-330",
   "level": "travel",
   "formula": "谢谢 + 你的 + 帮助",
   "pinyin": "Xièxie + nǐ de + bāngzhù",
   "slot": {
    "en": "Fill the slot with your own words: 谢谢 + 你的 + 帮助",
    "ko": "빈칸에 알맞은 말을 넣으세요: 谢谢 + 你的 + 帮助",
    "es": "Rellena el hueco con tus palabras: 谢谢 + 你的 + 帮助",
    "ja": "空欄に自分の言葉を入れる：谢谢 + 你的 + 帮助"
   },
   "nuance": {
    "en": "Thank someone for their help.",
    "ko": "도와줘서 고맙다고 말해요.",
    "es": "Gracias por tu ayuda.",
    "ja": "助けてくれてありがとうと言う。"
   },
   "ex": [
    {
     "h": "谢谢你的帮助。",
     "p": "Xièxie nǐ de bāngzhù.",
     "t": {
      "en": "Thank you for your help.",
      "ko": "도와주셔서 감사합니다.",
      "es": "Gracias por su ayuda.",
      "ja": "ご協力ありがとうございます。"
     }
    },
    {
     "h": "真的谢谢你的帮助。",
     "p": "Zhēn de xièxie nǐ de bāngzhù.",
     "t": {
      "en": "Thank you so much for your help.",
      "ko": "정말 도와주셔서 감사합니다.",
      "es": "De verdad, gracias por su ayuda.",
      "ja": "本当に助かりました、ありがとうございます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-201",
   "level": "daily",
   "formula": "[Verb] + 不 + [Verb]，就 + [Verb]",
   "pinyin": "[Verb] + bù + [Verb], jiù + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Verb、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Verb、Verb",
    "es": "Rellena el hueco con tus palabras: Verb、Verb、Verb",
    "ja": "空欄に自分の言葉を入れる：Verb、Verb、Verb"
   },
   "nuance": {
    "en": "Whether or not you do it, (still)...",
    "ko": "~하든 안 하든 ~해요.",
    "es": "Hazlo o no, igualmente...",
    "ja": "〜してもしなくても〜だ。"
   },
   "ex": [
    {
     "h": "信不信，就随你吧。",
     "p": "Xìn bú xìn, jiù suí nǐ ba.",
     "t": {
      "en": "Believe it or not, it's up to you.",
      "ko": "믿든 말든 네 마음이야.",
      "es": "Créelo o no, como quieras.",
      "ja": "信じるかどうかはあなた次第です。"
     }
    },
    {
     "h": "去不去，就看你有没有时间。",
     "p": "Qù bú qù, jiù kàn nǐ yǒu méiyǒu shíjiān.",
     "t": {
      "en": "Whether you go depends on whether you have time.",
      "ko": "갈지 말지는 시간이 있느냐에 달렸어요.",
      "es": "Ir o no depende de si tienes tiempo.",
      "ja": "行くかどうかは時間があるか次第です。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-202",
   "level": "daily",
   "formula": "[Verb] + 是 + [Verb]，可是…",
   "pinyin": "[Verb] + shì + [Verb], kěshì…",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Verb",
    "es": "Rellena el hueco con tus palabras: Verb、Verb",
    "ja": "空欄に自分の言葉を入れる：Verb、Verb"
   },
   "nuance": {
    "en": "Admit something, then add a 'but'.",
    "ko": "~하기는 해요, 그런데….",
    "es": "Reconocer algo y añadir un pero.",
    "ja": "〜するのはするが、でも…"
   },
   "ex": [
    {
     "h": "东西好吃是好吃，可是有点贵。",
     "p": "Dōngxi hǎochī shì hǎochī, kěshì yǒudiǎn guì.",
     "t": {
      "en": "It tastes good, all right, but it's a bit pricey.",
      "ko": "맛있기는 한데 좀 비싸요.",
      "es": "Está rico, sí, pero es algo caro.",
      "ja": "おいしいのはおいしいが、少し高いです。"
     }
    },
    {
     "h": "房子大是大，可是有点旧。",
     "p": "Fángzi dà shì dà, kěshì yǒudiǎn jiù.",
     "t": {
      "en": "The flat is big, but it's a bit old.",
      "ko": "집이 크기는 한데 좀 낡았어요.",
      "es": "El piso es grande, pero algo viejo.",
      "ja": "部屋は広いことは広いが、少し古いです。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-203",
   "level": "daily",
   "formula": "[Sentence] + 倒是 + [Sentence]",
   "pinyin": "[Sentence] + dàoshi + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence、Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence、Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence、Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence、Sentence"
   },
   "nuance": {
    "en": "On the other hand, though...",
    "ko": "한편으로는 ~한데요.",
    "es": "Por otro lado, eso sí...",
    "ja": "その一方では〜だが。"
   },
   "ex": [
    {
     "h": "东西不错，倒是有点贵。",
     "p": "Dōngxi búcuò, dàoshi yǒudiǎn guì.",
     "t": {
      "en": "The stuff is nice — though a bit expensive.",
      "ko": "물건은 괜찮은데 값이 좀 비싸네요.",
      "es": "El producto está bien, aunque algo caro.",
      "ja": "品物はいいが、少し高いね。"
     }
    },
    {
     "h": "他说得来，倒是没做到。",
     "p": "Tā shuō de lái, dàoshi méi zuòdào.",
     "t": {
      "en": "He talks the talk, though he didn't do it.",
      "ko": "그는 말은 잘하는데 실행은 안 했어요.",
      "es": "Habla bien, aunque no lo hizo.",
      "ja": "彼は口では言えるが、実行しなかった。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-204",
   "level": "daily",
   "formula": "[Sentence] + 就是了",
   "pinyin": "[Sentence] + jiùshì le",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Just do that and that's all.",
    "ko": "그냥 ~하면 그만이에요.",
    "es": "Simplemente hazlo y ya está.",
    "ja": "ただ〜すればいいだけ。"
   },
   "ex": [
    {
     "h": "你想去就去就是了。",
     "p": "Nǐ xiǎng qù jiù qù jiùshì le.",
     "t": {
      "en": "If you want to go, just go.",
      "ko": "가고 싶으면 그냥 가세요.",
      "es": "Si quieres ir, ve.",
      "ja": "行きたいなら行けばいいだけです。"
     }
    },
    {
     "h": "按我说的做就是了。",
     "p": "Àn wǒ shuō de zuò jiùshì le.",
     "t": {
      "en": "Just do as I say.",
      "ko": "제가 말한 대로 하면 돼요.",
      "es": "Haz lo que digo y ya está.",
      "ja": "私の言う通りにすればいいだけです。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-205",
   "level": "daily",
   "formula": "并 + 不 + [Verb/Adj]",
   "pinyin": "bìng + bù + [Verb/Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Verb/Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb/Adj",
    "es": "Rellena el hueco con tus palabras: Verb/Adj",
    "ja": "空欄に自分の言葉を入れる：Verb/Adj"
   },
   "nuance": {
    "en": "Not ... at all (stronger denial).",
    "ko": "결코 ~하지 않아요.",
    "es": "No es nada...",
    "ja": "決して〜ではない。"
   },
   "ex": [
    {
     "h": "这件事并不难。",
     "p": "Zhè jiàn shì bìng bù nán.",
     "t": {
      "en": "This isn't hard at all.",
      "ko": "이 일은 결코 어렵지 않아요.",
      "es": "Esto no es nada difícil.",
      "ja": "この件は決して難しくありません。"
     }
    },
    {
     "h": "他并不喜欢喝咖啡。",
     "p": "Tā bìng bù xǐhuan hē kāfēi.",
     "t": {
      "en": "He doesn't like coffee at all.",
      "ko": "그는 커피를 별로 좋아하지 않아요.",
      "es": "No le gusta nada el café.",
      "ja": "彼はコーヒーが全然好きではありません。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-206",
   "level": "daily",
   "formula": "却 + [Sentence]",
   "pinyin": "què + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Yet / but (unexpectedly).",
    "ko": "그런데도 ~이다.",
    "es": "Sin embargo...",
    "ja": "なのに〜する。"
   },
   "ex": [
    {
     "h": "我约了他，他却没来。",
     "p": "Wǒ yuēle tā, tā què méi lái.",
     "t": {
      "en": "I invited him, yet he didn't come.",
      "ko": "제가 약속했는데 그는 오지 않았어요.",
      "es": "Lo cité, sin embargo no vino.",
      "ja": "彼を誘ったのに、彼は来なかった。"
     }
    },
    {
     "h": "便宜，却很好吃。",
     "p": "Piányi, què hěn hǎochī.",
     "t": {
      "en": "Cheap, yet really tasty.",
      "ko": "싼데도 아주 맛있어요.",
      "es": "Barato, pero delicioso.",
      "ja": "安いのに、とてもおいしい。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-207",
   "level": "daily",
   "formula": "反而 + [Sentence]",
   "pinyin": "fǎn'ér + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "On the contrary, instead...",
    "ko": "오히려 ~했다.",
    "es": "Al contrario...",
    "ja": "かえって〜した。"
   },
   "ex": [
    {
     "h": "我越睡越累，反而更困了。",
     "p": "Wǒ yuè shuì yuè lèi, fǎn'ér gèng kùn le.",
     "t": {
      "en": "The more I sleep the more tired I get — I actually feel sleepier.",
      "ko": "자는 만큼 더 피곤해서 오히려 더 졸려요.",
      "es": "Cuanto más duermo, más cansado estoy; encima tengo más sueño.",
      "ja": "寝るほど疲れ、かえって眠くなった。"
     }
    },
    {
     "h": "吃药以后反而更难受了。",
     "p": "Chī yào yǐhòu fǎn'ér gèng nánshòu le.",
     "t": {
      "en": "After the medicine I actually felt worse.",
      "ko": "약 먹고 오히려 더 힘들어졌어요.",
      "es": "Después de la medicina me sentí peor.",
      "ja": "薬を飲んでかえってつらくなった。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-208",
   "level": "daily",
   "formula": "难怪 + [Sentence]",
   "pinyin": "nánguài + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "No wonder...",
    "ko": "어쩐지 ~하더라.",
    "es": "No es de extrañar que...",
    "ja": "どうりで〜だ。"
   },
   "ex": [
    {
     "h": "难怪他今天这么高兴。",
     "p": "Nánguài tā jīntiān zhème gāoxìng.",
     "t": {
      "en": "No wonder he's so happy today.",
      "ko": "어쩐지 그가 오늘 이렇게 기뻐하더라.",
      "es": "Con razón está tan contento hoy.",
      "ja": "どうりで今日はこんなにうれしそうだ。"
     }
    },
    {
     "h": "难怪找不到，原来在这儿。",
     "p": "Nánguài zhǎo bú dào, yuánlái zài zhèr.",
     "t": {
      "en": "No wonder I couldn't find it — it's here.",
      "ko": "어쩐지 못 찾더니 여기 있었군요.",
      "es": "Con razón no lo encontraba, está aquí.",
      "ja": "見つからないはずだ、ここにあった。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-209",
   "level": "daily",
   "formula": "明明 + [Sentence]，为什么 + [Sentence]？",
   "pinyin": "míngmíng + [Sentence], wèishénme + [Sentence]?",
   "slot": {
    "en": "Fill the slot with your own words: Sentence、Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence、Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence、Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence、Sentence"
   },
   "nuance": {
    "en": "It's clearly... so why...?",
    "ko": "분명 ~인데 왜 ~해요?",
    "es": "Está claro que... ¿por qué...?",
    "ja": "明らかに〜なのに、なぜ〜？"
   },
   "ex": [
    {
     "h": "明明知道，为什么不说？",
     "p": "Míngmíng zhīdào, wèishénme bù shuō?",
     "t": {
      "en": "You clearly knew — why didn't you say?",
      "ko": "알고 있으면서 왜 말 안 했어요?",
      "es": "Lo sabías claramente, ¿por qué no lo dijiste?",
      "ja": "分かっていたのに、なぜ言わなかったの。"
     }
    },
    {
     "h": "明明是晴天，为什么带伞？",
     "p": "Míngmíng shì qíngtiān, wèishénme dài sǎn?",
     "t": {
      "en": "It's clearly sunny — why bring an umbrella?",
      "ko": "분명 맑은 날인데 왜 우산을 챙겨요?",
      "es": "Hace un día despejado, ¿por qué traes paraguas?",
      "ja": "晴れなのに、なぜ傘を持ってくるの。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-210",
   "level": "daily",
   "formula": "偏偏 + [Sentence]",
   "pinyin": "piānpiān + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Of all things, it just had to...",
    "ko": "하필 ~이다.",
    "es": "Precisamente...",
    "ja": "よりによって〜する。"
   },
   "ex": [
    {
     "h": "偏偏今天下雨了。",
     "p": "Piānpiān jīntiān xiàyǔ le.",
     "t": {
      "en": "Of all days, it rained today.",
      "ko": "하필 오늘 비가 왔어요.",
      "es": "Precisamente hoy llovió.",
      "ja": "よりによって今日は雨が降った。"
     }
    },
    {
     "h": "偏偏我没带钱。",
     "p": "Piānpiān wǒ méi dài qián.",
     "t": {
      "en": "Of all times, I left my money at home.",
      "ko": "하필 돈을 안 가져왔어요.",
      "es": "Precisamente no traje dinero.",
      "ja": "よりによってお金を持っていなかった。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-211",
   "level": "daily",
   "formula": "简直 + [Sentence]",
   "pinyin": "jiǎnzhí + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Simply / absolutely...",
    "ko": "정말 ~하다.",
    "es": "Simplemente...",
    "ja": "まさに〜だ。"
   },
   "ex": [
    {
     "h": "这家店简直太棒了。",
     "p": "Zhè jiā diàn jiǎnzhí tài bàng le.",
     "t": {
      "en": "This shop is simply amazing.",
      "ko": "이 가게 정말 최고예요.",
      "es": "Esta tienda es simplemente genial.",
      "ja": "この店はまさに最高だ。"
     }
    },
    {
     "h": "我简直不敢相信。",
     "p": "Wǒ jiǎnzhí bù gǎn xiāngxìn.",
     "t": {
      "en": "I simply can't believe it.",
      "ko": "정말 믿기지 않아요.",
      "es": "Simplemente no lo puedo creer.",
      "ja": "まったく信じられない。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-212",
   "level": "daily",
   "formula": "几乎 + [Sentence]",
   "pinyin": "jīhū + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Almost...",
    "ko": "거의 ~하다.",
    "es": "Casi...",
    "ja": "ほとんど〜した。"
   },
   "ex": [
    {
     "h": "这里几乎全是人。",
     "p": "Zhèlǐ jīhū quán shì rén.",
     "t": {
      "en": "There are almost nothing but people here.",
      "ko": "여기는 거의 사람뿐이에요.",
      "es": "Aquí casi todo es gente.",
      "ja": "ここはほとんど人ばかりだ。"
     }
    },
    {
     "h": "我几乎每天都喝咖啡。",
     "p": "Wǒ jīhū měitiān dōu hē kāfēi.",
     "t": {
      "en": "I drink coffee almost every day.",
      "ko": "저는 거의 매일 커피를 마셔요.",
      "es": "Tomo café casi todos los días.",
      "ja": "私はほとんど毎日コーヒーを飲みます。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-213",
   "level": "daily",
   "formula": "差点儿 + [Verb]",
   "pinyin": "chàdiǎnr + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Almost did something (that didn't happen).",
    "ko": "하마터면 ~할 뻔했다.",
    "es": "Por poco...",
    "ja": "もう少しで〜するところだった。"
   },
   "ex": [
    {
     "h": "我差点儿迟到了。",
     "p": "Wǒ chàdiǎnr chídào le.",
     "t": {
      "en": "I almost was late.",
      "ko": "하마터면 지각할 뻔했어요.",
      "es": "Por poco llego tarde.",
      "ja": "もう少しで遅刻するところだった。"
     }
    },
    {
     "h": "他差点儿摔倒。",
     "p": "Tā chàdiǎnr shuāidǎo.",
     "t": {
      "en": "He almost fell.",
      "ko": "그는 하마터면 넘어질 뻔했어요.",
      "es": "Casi se cae.",
      "ja": "彼はもう少しで転ぶところだった。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-214",
   "level": "daily",
   "formula": "幸好 + [Sentence]",
   "pinyin": "xìnghǎo + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Luckily...",
    "ko": "다행히 ~했다.",
    "es": "Por suerte...",
    "ja": "幸い〜した。"
   },
   "ex": [
    {
     "h": "幸好我们带了伞。",
     "p": "Xìnghǎo wǒmen dàile sǎn.",
     "t": {
      "en": "Luckily we brought umbrellas.",
      "ko": "다행히 우산을 가져왔어요.",
      "es": "Por suerte trajimos paraguas.",
      "ja": "幸い傘を持ってきていた。"
     }
    },
    {
     "h": "幸好赶上了最后一班车。",
     "p": "Xìnghǎo gǎnshàngle zuìhòu yì bān chē.",
     "t": {
      "en": "Luckily we caught the last bus.",
      "ko": "다행히 막차를 탔어요.",
      "es": "Por suerte cogimos el último autobús.",
      "ja": "幸い最終バスに間に合った。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-d-215",
   "level": "daily",
   "formula": "好在 + [Sentence]",
   "pinyin": "hǎozài + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Fortunately (more spoken).",
    "ko": "다행스럽게도 ~이다.",
    "es": "Afortunadamente...",
    "ja": "おかげで〜だった。"
   },
   "ex": [
    {
     "h": "好在离得很近。",
     "p": "Hǎozài lí de hěn jìn.",
     "t": {
      "en": "Fortunately it's very close.",
      "ko": "다행히 아주 가까워요.",
      "es": "Afortunadamente está muy cerca.",
      "ja": "幸いとても近い。"
     }
    },
    {
     "h": "好在有朋友帮忙。",
     "p": "Hǎozài yǒu péngyou bāngmáng.",
     "t": {
      "en": "Luckily a friend helped.",
      "ko": "다행히 친구가 도와줬어요.",
      "es": "Por suerte un amigo ayudó.",
      "ja": "幸い友達が手伝ってくれた。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-216",
   "level": "daily",
   "formula": "可惜 + [Sentence]",
   "pinyin": "kěxī + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "What a pity...",
    "ko": "아쉽게도 ~이다.",
    "es": "Es una pena que...",
    "ja": "残念ながら〜だ。"
   },
   "ex": [
    {
     "h": "可惜今天下雨了。",
     "p": "Kěxī jīntiān xiàyǔ le.",
     "t": {
      "en": "Unfortunately it's raining today.",
      "ko": "아쉽게도 오늘 비가 와요.",
      "es": "Es una pena que hoy llueva.",
      "ja": "残念ながら今日は雨だ。"
     }
    },
    {
     "h": "可惜票已经卖完了。",
     "p": "Kěxī piào yǐjīng màiwán le.",
     "t": {
      "en": "It's a shame the tickets are already sold out.",
      "ko": "아쉽게도 표가 이미 매진됐어요.",
      "es": "Lástima que las entradas ya se agotaron.",
      "ja": "残念ながら切符は売り切れだ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-217",
   "level": "daily",
   "formula": "遗憾 + [Sentence]",
   "pinyin": "yíhàn + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Regrettably...",
    "ko": "유감스럽게도 ~이다.",
    "es": "Lamentablemente...",
    "ja": "残念だ。"
   },
   "ex": [
    {
     "h": "很遗憾这次不能去。",
     "p": "Hěn yíhàn zhè cì bù néng qù.",
     "t": {
      "en": "Unfortunately I can't go this time.",
      "ko": "이번에는 갈 수 없어서 아쉬워요.",
      "es": "Lamento no poder ir esta vez.",
      "ja": "残念ですが今回は行けません。"
     }
    },
    {
     "h": "遗憾没能见到你。",
     "p": "Yíhàn méi néng jiàndào nǐ.",
     "t": {
      "en": "Sorry I couldn't see you.",
      "ko": "당신을 못 뵈어 아쉬워요.",
      "es": "Lamento no haber podido verte.",
      "ja": "お会いできず残念です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-218",
   "level": "daily",
   "formula": "何必 + [Verb] + 呢？",
   "pinyin": "hébì + [Verb] + ne?",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Why bother doing...?",
    "ko": "굳이 ~할 필요가 있나요?",
    "es": "¿Para qué...?",
    "ja": "わざわざ〜する必要があるの？"
   },
   "ex": [
    {
     "h": "何必这么麻烦呢？",
     "p": "Hébì zhème máfan ne?",
     "t": {
      "en": "Why go to all this trouble?",
      "ko": "굳이 이렇게 번거롭게 할 필요가 있나요?",
      "es": "¿Para qué tanta molestia?",
      "ja": "何でわざわざこんなに面倒なの。"
     }
    },
    {
     "h": "何必生气呢？",
     "p": "Hébì shēngqì ne?",
     "t": {
      "en": "Why get angry?",
      "ko": "뭐 하러 화내요?",
      "es": "¿Para qué enfadarse?",
      "ja": "何で怒るの。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-219",
   "level": "daily",
   "formula": "何必呢",
   "pinyin": "hébì ne",
   "slot": {
    "en": "Fill the slot with your own words: 何必呢",
    "ko": "빈칸에 알맞은 말을 넣으세요: 何必呢",
    "es": "Rellena el hueco con tus palabras: 何必呢",
    "ja": "空欄に自分の言葉を入れる：何必呢"
   },
   "nuance": {
    "en": "Why bother? (stand-alone)",
    "ko": "굳이 그럴 필요 없잖아요.",
    "es": "¿Para qué molestarse?",
    "ja": "そこまでする必要ないでしょう。"
   },
   "ex": [
    {
     "h": "这么点小事，何必呢？",
     "p": "Zhème diǎn xiǎoshì, hébì ne?",
     "t": {
      "en": "Such a small thing — why bother?",
      "ko": "이런 사소한 일로 뭐 하러 그래요?",
      "es": "Es tan poca cosa, ¿para qué molestarse?",
      "ja": "こんな小さなこと、そこまでしなくていい。"
     }
    },
    {
     "h": "都已经这样了，何必呢？",
     "p": "Dōu yǐjīng zhèyàng le, hébì ne?",
     "t": {
      "en": "It's already like this — why bother?",
      "ko": "이미 이렇게 됐는데 뭐 하러 그래요?",
      "es": "Ya está así, ¿para qué molestarse?",
      "ja": "もうこうなったから、もういいでしょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-220",
   "level": "daily",
   "formula": "不如 + [Verb]",
   "pinyin": "[Verb] + bùrú + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "It would be better to...",
    "ko": "차라리 ~하는 게 낫다.",
    "es": "Es mejor...",
    "ja": "〜したほうがましだ。"
   },
   "ex": [
    {
     "h": "不如我们打车吧。",
     "p": "Bùrú wǒmen dǎchē ba.",
     "t": {
      "en": "Why don't we take a taxi instead?",
      "ko": "차라리 택시 타요.",
      "es": "Mejor tomamos un taxi.",
      "ja": "むしろタクシーに乗りましょう。"
     }
    },
    {
     "h": "不如换个时间再聊。",
     "p": "Bùrú huàn ge shíjiān zài liáo.",
     "t": {
      "en": "Better to talk another time.",
      "ko": "다른 시간에 이야기하는 게 나아요.",
      "es": "Mejor hablamos otro día.",
      "ja": "別の時間に話しましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-221",
   "level": "daily",
   "formula": "还不如 + [Verb]",
   "pinyin": "hái bùrú + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Would be even better to...",
    "ko": "오히려 ~하는 게 낫다.",
    "es": "Mejor todavía...",
    "ja": "むしろ〜したほうがいい。"
   },
   "ex": [
    {
     "h": "这么贵，还不如自己做饭。",
     "p": "Zhème guì, hái bùrú zìjǐ zuòfàn.",
     "t": {
      "en": "So expensive — better to cook myself.",
      "ko": "이렇게 비싸면 차라리 직접 요리해요.",
      "es": "Tan caro, mejor cocinar yo mismo.",
      "ja": "こんなに高いなら、自分で料理したほうがいい。"
     }
    },
    {
     "h": "等这么久，还不如坐地铁。",
     "p": "Děng zhème jiǔ, hái bùrú zuò dìtiě.",
     "t": {
      "en": "Waiting so long — better to take the metro.",
      "ko": "이렇게 오래 기다리느니 지하철을 타요.",
      "es": "Esperar tanto, mejor ir en metro.",
      "ja": "こんなに長く待つなら地下鉄のほうがいい。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-222",
   "level": "daily",
   "formula": "不妨 + [Verb] + 试试",
   "pinyin": "bùfáng + [Verb] + shìshi",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Why not give it a try.",
    "ko": "한번 ~해 보는 게 어때요.",
    "es": "Por qué no probar a...",
    "ja": "試しに〜してみたら。"
   },
   "ex": [
    {
     "h": "不妨试试这个方法。",
     "p": "Bùfáng shìshi zhège fāngfǎ.",
     "t": {
      "en": "Why not try this method?",
      "ko": "이 방법 한번 써 보세요.",
      "es": "Por qué no probar este método.",
      "ja": "この方法を試してみては。"
     }
    },
    {
     "h": "不妨打电话问问。",
     "p": "Bùfáng dǎ diànhuà wènwen.",
     "t": {
      "en": "Why not call and ask?",
      "ko": "전화로 한번 물어보세요.",
      "es": "Por qué no llamar y preguntar.",
      "ja": "電話で聞いてみては。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-223",
   "level": "daily",
   "formula": "毕竟 + [Sentence]",
   "pinyin": "bìjìng + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "After all...",
    "ko": "어쨌든 ~이니까요.",
    "es": "Después de todo...",
    "ja": "何しろ〜だから。"
   },
   "ex": [
    {
     "h": "毕竟是第一次，紧张很正常。",
     "p": "Bìjìng shì dì-yī cì, jǐnzhāng hěn zhèngcháng.",
     "t": {
      "en": "After all it's the first time — being nervous is normal.",
      "ko": "어쨌든 첫 경험이라 긴장하는 게 당연해요.",
      "es": "Después de todo es la primera vez, es normal estar nervioso.",
      "ja": "何しろ初めてだから、緊張して当然です。"
     }
    },
    {
     "h": "毕竟是孩子，别太严格。",
     "p": "Bìjìng shì háizi, bié tài yángé.",
     "t": {
      "en": "After all he's a child — don't be too strict.",
      "ko": "어쨌든 아이니 너무 엄격하게 하지 마세요.",
      "es": "Es un niño, después de todo; no seas tan estricto.",
      "ja": "何しろ子どもだから、厳しくしすぎないで。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-224",
   "level": "daily",
   "formula": "究竟 + [Question]",
   "pinyin": "jiūjìng + [Question]",
   "slot": {
    "en": "Fill the slot with your own words: Question",
    "ko": "빈칸에 알맞은 말을 넣으세요: Question",
    "es": "Rellena el hueco con tus palabras: Question",
    "ja": "空欄に自分の言葉を入れる：Question"
   },
   "nuance": {
    "en": "Exactly / on earth (question).",
    "ko": "도대체 ~인가요?",
    "es": "¿A ver exactamente...?",
    "ja": "いったい〜なのか。"
   },
   "ex": [
    {
     "h": "这究竟是怎么回事？",
     "p": "Zhè jiūjìng shì zěnme huí shì?",
     "t": {
      "en": "What on earth is going on here?",
      "ko": "도대체 이게 무슨 일이에요?",
      "es": "¿Qué está pasando exactamente aquí?",
      "ja": "いったいどういうことですか。"
     }
    },
    {
     "h": "你究竟想去哪儿？",
     "p": "Nǐ jiūjìng xiǎng qù nǎr?",
     "t": {
      "en": "Where on earth do you want to go?",
      "ko": "도대체 어디에 가고 싶은 거예요?",
      "es": "¿A dónde quieres ir exactamente?",
      "ja": "いったいどこへ行きたいのですか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-225",
   "level": "daily",
   "formula": "终究 + [Sentence]",
   "pinyin": "zhōngjiū + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "In the end, after all.",
    "ko": "결국에는 ~이다.",
    "es": "Al fin y al cabo...",
    "ja": "結局〜だ。"
   },
   "ex": [
    {
     "h": "事情终究会解决的。",
     "p": "Shìqing zhōngjiū huì jiějué de.",
     "t": {
      "en": "Things will be solved in the end.",
      "ko": "일은 결국 해결될 거예요.",
      "es": "Las cosas se resolverán al final.",
      "ja": "ことは結局解決するでしょう。"
     }
    },
    {
     "h": "他终究还是来了。",
     "p": "Tā zhōngjiū háishì lái le.",
     "t": {
      "en": "He came in the end after all.",
      "ko": "그는 결국 왔어요.",
      "es": "Al final vino.",
      "ja": "彼は結局来た。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-226",
   "level": "daily",
   "formula": "本来 + [Sentence]",
   "pinyin": "běnlái + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Originally / actually should have...",
    "ko": "원래 ~였다.",
    "es": "En principio...",
    "ja": "もともと〜だった。"
   },
   "ex": [
    {
     "h": "我本来想去的，后来有事。",
     "p": "Wǒ běnlái xiǎng qù de, hòulái yǒushì.",
     "t": {
      "en": "I originally wanted to go, but then something came up.",
      "ko": "원래 가려고 했는데 일이 생겼어요.",
      "es": "En principio quería ir, pero surgió algo.",
      "ja": "もともと行くつもりだったが、用事ができた。"
     }
    },
    {
     "h": "本来今天应该休息的。",
     "p": "Běnlái jīntiān yīnggāi xiūxi de.",
     "t": {
      "en": "I was supposed to rest today.",
      "ko": "원래 오늘은 쉬어야 했어요.",
      "es": "En principio hoy tocaba descansar.",
      "ja": "本来なら今日は休むはずだった。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-227",
   "level": "daily",
   "formula": "原本 + [Sentence]",
   "pinyin": "yuánběn + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Originally (more formal).",
    "ko": "원래는 ~이었다.",
    "es": "Originalmente...",
    "ja": "元々は〜だった。"
   },
   "ex": [
    {
     "h": "这里原本是一片农田。",
     "p": "Zhèlǐ yuánběn shì yí piàn nóngtián.",
     "t": {
      "en": "This place was originally farmland.",
      "ko": "여기는 원래 농지였어요.",
      "es": "Esto originalmente era tierra de cultivo.",
      "ja": "ここは元々農地だった。"
     }
    },
    {
     "h": "我原本打算坐火车去。",
     "p": "Wǒ yuánběn dǎsuàn zuò huǒchē qù.",
     "t": {
      "en": "I originally planned to go by train.",
      "ko": "원래 기차로 가려고 했어요.",
      "es": "Originalmente pensaba ir en tren.",
      "ja": "元々は列車で行くつもりだった。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-228",
   "level": "daily",
   "formula": "按说 + [Sentence]",
   "pinyin": "ànshuō + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "By rights / normally should...",
    "ko": "원래대로라면 ~다.",
    "es": "En teoría...",
    "ja": "本来なら〜のはずだ。"
   },
   "ex": [
    {
     "h": "按说现在应该到了。",
     "p": "Ànshuō xiànzài yīnggāi dào le.",
     "t": {
      "en": "By rights we should be there by now.",
      "ko": "이론상 지금쯤 도착했어야 해요.",
      "es": "En teoría ya deberíamos haber llegado.",
      "ja": "本来ならもう着いているはずだ。"
     }
    },
    {
     "h": "按说不应该这么贵。",
     "p": "Ànshuō bù yīnggāi zhème guì.",
     "t": {
      "en": "Normally it shouldn't be this expensive.",
      "ko": "원래 이렇게 비싸면 안 돼요.",
      "es": "En teoría no debería ser tan caro.",
      "ja": "本来ならこんなに高くないはずだ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-229",
   "level": "daily",
   "formula": "按理说 + [Sentence]",
   "pinyin": "ànlǐshuō + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Logically speaking...",
    "ko": "이치상으로는 ~다.",
    "es": "Por lógica...",
    "ja": "道理から言えば〜だ。"
   },
   "ex": [
    {
     "h": "按理说应该先通知一声。",
     "p": "Ànlǐshuō yīnggāi xiān tōngzhī yì shēng.",
     "t": {
      "en": "Logically you should notify first.",
      "ko": "이치상 먼저 알려야 해요.",
      "es": "Por lógica habría que avisar antes.",
      "ja": "道理から言えば先に一言知らせるべきだ。"
     }
    },
    {
     "h": "按理说他不会这么做的。",
     "p": "Ànlǐshuō tā bú huì zhème zuò de.",
     "t": {
      "en": "Logically he wouldn't do that.",
      "ko": "이치상 그는 그렇게 안 할 거예요.",
      "es": "Por lógica él no haría eso.",
      "ja": "道理から言えば彼はそんなことをしないはずだ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-230",
   "level": "daily",
   "formula": "看样子 + [Sentence]",
   "pinyin": "kàn yàngzi + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "It looks like...",
    "ko": "보아하니 ~인 것 같다.",
    "es": "Por la pinta...",
    "ja": "どうやら〜のようだ。"
   },
   "ex": [
    {
     "h": "看样子要下雨了。",
     "p": "Kàn yàngzi yào xiàyǔ le.",
     "t": {
      "en": "It looks like it's going to rain.",
      "ko": "보아하니 비가 올 것 같아요.",
      "es": "Parece que va a llover.",
      "ja": "どうやら雨が降りそうだ。"
     }
    },
    {
     "h": "看样子他不太高兴。",
     "p": "Kàn yàngzi tā bú tài gāoxìng.",
     "t": {
      "en": "It looks like he's not very happy.",
      "ko": "보아하니 그는 별로 기쁘지 않아 보여요.",
      "es": "Parece que no está muy contento.",
      "ja": "どうやら彼はあまりうれしくなさそうだ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-231",
   "level": "daily",
   "formula": "听你说 + [Sentence]",
   "pinyin": "tīng nǐ shuō + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "From what you say...",
    "ko": "당신 말을 들으니 ~네요.",
    "es": "Según lo que dices...",
    "ja": "あなたの話を聞くと〜だ。"
   },
   "ex": [
    {
     "h": "听你说这家店不错，我们去试试吧。",
     "p": "Tīng nǐ shuō zhè jiā diàn búcuò, wǒmen qù shìshi ba.",
     "t": {
      "en": "You say this shop is good — let's try it.",
      "ko": "이 가게 괜찮다고 하니 한번 가 봐요.",
      "es": "Dices que esta tienda es buena, vamos a probarla.",
      "ja": "この店がいいと聞いたから行ってみよう。"
     }
    },
    {
     "h": "听你说得很简单，其实很难。",
     "p": "Tīng nǐ shuō de hěn jiǎndān, qíshí hěn nán.",
     "t": {
      "en": "You make it sound easy, but it's actually hard.",
      "ko": "말로는 쉬워 보이는데 사실은 어려워요.",
      "es": "Dices que es fácil, pero en realidad es difícil.",
      "ja": "簡単そうに言うが、実は難しい。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-232",
   "level": "daily",
   "formula": "这么说 + [Sentence]",
   "pinyin": "zhème shuō + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "If you put it that way...",
    "ko": "그렇게 말하니 ~이군요.",
    "es": "Si lo dices así...",
    "ja": "そういうことなら〜だ。"
   },
   "ex": [
    {
     "h": "这么说，你同意喽？",
     "p": "Zhème shuō, nǐ tóngyì lou?",
     "t": {
      "en": "So you agree, then?",
      "ko": "그렇게 말하니 동의하는 거네요?",
      "es": "Entonces, ¿estás de acuerdo?",
      "ja": "そういうことなら、同意ってこと？"
     }
    },
    {
     "h": "这么说，今天不用去了？",
     "p": "Zhème shuō, jīntiān búyòng qù le?",
     "t": {
      "en": "So we don't need to go today?",
      "ko": "그렇다면 오늘은 안 가도 돼요?",
      "es": "¿Entonces hoy no hace falta ir?",
      "ja": "そういうことなら、今日は行かなくていいの？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-233",
   "level": "daily",
   "formula": "换句话说 + [Sentence]",
   "pinyin": "huàn jù huà shuō + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "In other words...",
    "ko": "다시 말해 ~이다.",
    "es": "En otras palabras...",
    "ja": "言い換えれば〜だ。"
   },
   "ex": [
    {
     "h": "换句话说，就是太贵了。",
     "p": "Huàn jù huà shuō, jiùshì tài guì le.",
     "t": {
      "en": "In other words, it's just too expensive.",
      "ko": "다시 말해, 너무 비싸다는 거예요.",
      "es": "En otras palabras, es demasiado caro.",
      "ja": "言い換えれば、高すぎるということだ。"
     }
    },
    {
     "h": "换句话说，明天再来。",
     "p": "Huàn jù huà shuō, míngtiān zài lái.",
     "t": {
      "en": "In other words, come back tomorrow.",
      "ko": "바꿔 말하면 내일 다시 오세요.",
      "es": "En otras palabras, ven mañana.",
      "ja": "言い換えれば、明日また来てください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-234",
   "level": "daily",
   "formula": "简单地说 + [Sentence]",
   "pinyin": "jiǎndān de shuō + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Simply put...",
    "ko": "간단히 말하면 ~이다.",
    "es": "En pocas palabras...",
    "ja": "簡単に言えば〜だ。"
   },
   "ex": [
    {
     "h": "简单地说，就是价格太高。",
     "p": "Jiǎndān de shuō, jiùshì jiàgé tài gāo.",
     "t": {
      "en": "Simply put, the price is too high.",
      "ko": "간단히 말해 가격이 너무 높아요.",
      "es": "En pocas palabras, el precio es demasiado alto.",
      "ja": "簡単に言えば、価格が高すぎる。"
     }
    },
    {
     "h": "简单地说，这个方案不行。",
     "p": "Jiǎndān de shuō, zhège fāng'àn bù xíng.",
     "t": {
      "en": "Put simply, this plan won't work.",
      "ko": "간단히 말해 이 방안은 안 돼요.",
      "es": "En pocas palabras, este plan no sirve.",
      "ja": "簡単に言えば、この案はだめだ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-235",
   "level": "daily",
   "formula": "首先 + [Sentence]",
   "pinyin": "shǒuxiān + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "First of all...",
    "ko": "우선 ~이다.",
    "es": "En primer lugar...",
    "ja": "まず〜だ。"
   },
   "ex": [
    {
     "h": "首先，我要说声谢谢。",
     "p": "Shǒuxiān, wǒ yào shuō shēng xièxie.",
     "t": {
      "en": "First of all, I want to say thanks.",
      "ko": "우선 감사 인사를 드려요.",
      "es": "En primer lugar, quiero dar las gracias.",
      "ja": "まず、お礼を言います。"
     }
    },
    {
     "h": "首先，我们要确定时间。",
     "p": "Shǒuxiān, wǒmen yào quèdìng shíjiān.",
     "t": {
      "en": "First, we need to set the time.",
      "ko": "우선 시간을 정해야 해요.",
      "es": "Primero, hay que fijar la hora.",
      "ja": "まず、時間を決める必要がある。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-236",
   "level": "daily",
   "formula": "其次 + [Sentence]",
   "pinyin": "qícì + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Secondly...",
    "ko": "다음으로 ~이다.",
    "es": "En segundo lugar...",
    "ja": "次に〜だ。"
   },
   "ex": [
    {
     "h": "其次，要考虑成本。",
     "p": "Qícì, yào kǎolǜ chéngběn.",
     "t": {
      "en": "Secondly, consider the cost.",
      "ko": "다음으로 비용을 고려해야 해요.",
      "es": "En segundo lugar, hay que considerar el coste.",
      "ja": "次に、コストを考える必要がある。"
     }
    },
    {
     "h": "其次，要注意安全。",
     "p": "Qícì, yào zhùyì ānquán.",
     "t": {
      "en": "Second, pay attention to safety.",
      "ko": "다음으로 안전에 유의하세요.",
      "es": "Segundo, cuida la seguridad.",
      "ja": "次に、安全に気をつける。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-237",
   "level": "daily",
   "formula": "最后 + [Sentence]",
   "pinyin": "zuìhòu + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Finally...",
    "ko": "마지막으로 ~이다.",
    "es": "Por último...",
    "ja": "最後に〜だ。"
   },
   "ex": [
    {
     "h": "最后，祝大家玩得开心。",
     "p": "Zuìhòu, zhù dàjiā wán de kāixīn.",
     "t": {
      "en": "Finally, have a great time, everyone.",
      "ko": "마지막으로 다들 즐겁게 보내세요.",
      "es": "Por último, que os divirtáis.",
      "ja": "最後に、みなさん楽しんでください。"
     }
    },
    {
     "h": "最后，请确认一下名单。",
     "p": "Zuìhòu, qǐng quèrèn yíxià míngdān.",
     "t": {
      "en": "Finally, please check the list.",
      "ko": "마지막으로 명단을 확인해 주세요.",
      "es": "Por último, revise la lista.",
      "ja": "最後に、名簿を確認してください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-238",
   "level": "daily",
   "formula": "总的来说 + [Sentence]",
   "pinyin": "zǒng de lái shuō + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Overall...",
    "ko": "전체적으로 보면 ~이다.",
    "es": "En general...",
    "ja": "全体として言えば〜だ。"
   },
   "ex": [
    {
     "h": "总的来说，这次很成功。",
     "p": "Zǒng de lái shuō, zhè cì hěn chénggōng.",
     "t": {
      "en": "Overall, this time was a success.",
      "ko": "전체적으로 이번 건은 아주 성공적이었어요.",
      "es": "En general, fue un éxito.",
      "ja": "全体として、今回は大成功だった。"
     }
    },
    {
     "h": "总的来说，价格还可以。",
     "p": "Zǒng de lái shuō, jiàgé hái kěyǐ.",
     "t": {
      "en": "Overall, the price is acceptable.",
      "ko": "전체적으로 가격은 괜찮아요.",
      "es": "En general, el precio está bien.",
      "ja": "全体として、価格はまあまあだ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-239",
   "level": "daily",
   "formula": "举个例子 + [Sentence]",
   "pinyin": "jǔ ge lìzi + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "For example...",
    "ko": "예를 들면 ~이다.",
    "es": "Por ejemplo...",
    "ja": "例を挙げると〜だ。"
   },
   "ex": [
    {
     "h": "举个例子，就像这家店。",
     "p": "Jǔ ge lìzi, jiù xiàng zhè jiā diàn.",
     "t": {
      "en": "For example, like this shop.",
      "ko": "예를 들면 이 가게처럼요.",
      "es": "Por ejemplo, como esta tienda.",
      "ja": "例えば、この店のように。"
     }
    },
    {
     "h": "举个例子，上周就发生过。",
     "p": "Jǔ ge lìzi, shàng zhōu jiù fāshēngguo.",
     "t": {
      "en": "For example, it happened last week.",
      "ko": "예를 들면 지난주에도 있었어요.",
      "es": "Por ejemplo, pasó la semana pasada.",
      "ja": "例えば、先週も起きた。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-240",
   "level": "daily",
   "formula": "也就是说 + [Sentence]",
   "pinyin": "yě jiùshì shuō + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "That is to say...",
    "ko": "즉 ~라는 뜻이다.",
    "es": "Es decir...",
    "ja": "つまり〜ということだ。"
   },
   "ex": [
    {
     "h": "也就是说，你不去了？",
     "p": "Yě jiùshì shuō, nǐ bú qù le?",
     "t": {
      "en": "That is to say, you're not going?",
      "ko": "즉, 안 간다는 거예요?",
      "es": "Es decir, ¿no vas?",
      "ja": "つまり、行かないということ？"
     }
    },
    {
     "h": "也就是说，明天要加班。",
     "p": "Yě jiùshì shuō, míngtiān yào jiābān.",
     "t": {
      "en": "In other words, we work overtime tomorrow.",
      "ko": "즉, 내일 야근이에요.",
      "es": "Es decir, mañana hay horas extra.",
      "ja": "つまり、明日は残業だ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-241",
   "level": "daily",
   "formula": "由此看来 + [Sentence]",
   "pinyin": "yóu cǐ kànlái + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "From this it seems...",
    "ko": "이로 보아 ~이다.",
    "es": "De esto se ve que...",
    "ja": "これから見ると〜だ。"
   },
   "ex": [
    {
     "h": "由此看来，他是不同意的。",
     "p": "Yóu cǐ kànlái, tā shì bù tóngyì de.",
     "t": {
      "en": "From this it seems he disagrees.",
      "ko": "이로 보아 그는 동의하지 않는 것 같아요.",
      "es": "Por esto parece que no está de acuerdo.",
      "ja": "これから見ると、彼は同意していない。"
     }
    },
    {
     "h": "由此看来，计划要改。",
     "p": "Yóu cǐ kànlái, jìhuà yào gǎi.",
     "t": {
      "en": "It seems the plan needs changing.",
      "ko": "이로 보아 계획을 고쳐야 해요.",
      "es": "Parece que hay que cambiar el plan.",
      "ja": "これから見ると、計画を変える必要がある。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-242",
   "level": "daily",
   "formula": "这样一来 + [Sentence]",
   "pinyin": "zhèyàng yì lái + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "If so / by doing this...",
    "ko": "이렇게 되면 ~이다.",
    "es": "Así las cosas...",
    "ja": "こうなると〜だ。"
   },
   "ex": [
    {
     "h": "这样一来，大家都方便。",
     "p": "Zhèyàng yì lái, dàjiā dōu fāngbiàn.",
     "t": {
      "en": "This way it's convenient for everyone.",
      "ko": "이렇게 되면 모두 편해요.",
      "es": "Así es cómodo para todos.",
      "ja": "こうなるとみんな楽だ。"
     }
    },
    {
     "h": "这样一来，时间就够了。",
     "p": "Zhèyàng yì lái, shíjiān jiù gòu le.",
     "t": {
      "en": "This way there's enough time.",
      "ko": "이렇게 하면 시간이 충분해요.",
      "es": "Así habrá tiempo suficiente.",
      "ja": "こうすれば時間が足りる。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-243",
   "level": "daily",
   "formula": "不然 + [Sentence]",
   "pinyin": "bùrán + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Otherwise...",
    "ko": "그렇지 않으면 ~이다.",
    "es": "Si no...",
    "ja": "さもないと〜だ。"
   },
   "ex": [
    {
     "h": "快点走吧，不然要迟到了。",
     "p": "Kuài diǎn zǒu ba, bùrán yào chídào le.",
     "t": {
      "en": "Let's hurry, or we'll be late.",
      "ko": "빨리 가요, 안 그러면 지각해요.",
      "es": "Vamos rápido o llegaremos tarde.",
      "ja": "早く行こう、でないと遅れる。"
     }
    },
    {
     "h": "多穿点，不然会冷。",
     "p": "Duō chuān diǎn, bùrán huì lěng.",
     "t": {
      "en": "Put on more clothes, or you'll be cold.",
      "ko": "옷 더 입어요, 안 그러면 추워요.",
      "es": "Abrígate más o pasarás frío.",
      "ja": "もっと着なさい、でないと寒い。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-244",
   "level": "daily",
   "formula": "否则 + [Sentence]",
   "pinyin": "fǒuzé + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Otherwise (written style).",
    "ko": "그렇지 않으면 ~다.",
    "es": "De lo contrario...",
    "ja": "そうでなければ〜だ。"
   },
   "ex": [
    {
     "h": "请准时到，否则会错过。",
     "p": "Qǐng zhǔnshí dào, fǒuzé huì cuòguò.",
     "t": {
      "en": "Please arrive on time, or you'll miss it.",
      "ko": "제시간에 오세요, 그렇지 않으면 놓쳐요.",
      "es": "Llegue puntual, de lo contrario lo perderá.",
      "ja": "時間通りに来てください、そうでないと逃します。"
     }
    },
    {
     "h": "需要提前预约，否则没有位置。",
     "p": "Xūyào tíqián yùyuē, fǒuzé méiyǒu wèizhi.",
     "t": {
      "en": "You need to book ahead, otherwise no seats.",
      "ko": "미리 예약해야 해요, 안 그러면 자리가 없어요.",
      "es": "Hay que reservar antes; si no, no hay sitio.",
      "ja": "事前予約が必要です、そうでないと席がない。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-245",
   "level": "daily",
   "formula": "要不 + [Suggestion]",
   "pinyin": "yàobù + [Suggestion]",
   "slot": {
    "en": "Fill the slot with your own words: Suggestion",
    "ko": "빈칸에 알맞은 말을 넣으세요: Suggestion",
    "es": "Rellena el hueco con tus palabras: Suggestion",
    "ja": "空欄に自分の言葉を入れる：Suggestion"
   },
   "nuance": {
    "en": "How about... (casual alternative).",
    "ko": "아니면 ~하는 게 어때요?",
    "es": "O si no, ¿qué tal...?",
    "ja": "それとも〜しませんか。"
   },
   "ex": [
    {
     "h": "要不我们明天再去吧。",
     "p": "Yàobù wǒmen míngtiān zài qù ba.",
     "t": {
      "en": "How about we go tomorrow instead?",
      "ko": "아니면 우리 내일 다시 가요.",
      "es": "O si no, vamos mañana.",
      "ja": "それとも明日にしませんか。"
     }
    },
    {
     "h": "要不先吃饭再走？",
     "p": "Yàobù xiān chīfàn zài zǒu?",
     "t": {
      "en": "How about eating first, then leaving?",
      "ko": "아니면 먼저 밥 먹고 갈까요?",
      "es": "¿Comemos primero y luego salimos?",
      "ja": "先にご飯を食べてからにしませんか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-246",
   "level": "daily",
   "formula": "再说 + [Sentence]",
   "pinyin": "zàishuō + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Besides / later.",
    "ko": "게다가 ~이다.",
    "es": "Además...",
    "ja": "そのうえ〜だ。"
   },
   "ex": [
    {
     "h": "今天太晚了，再说也来不及。",
     "p": "Jīntiān tài wǎn le, zàishuō yě láibují.",
     "t": {
      "en": "It's too late today — besides, there's no time.",
      "ko": "오늘은 너무 늦었고 게다가 시간도 없어요.",
      "es": "Hoy es muy tarde; además ya no da tiempo.",
      "ja": "今日は遅すぎるし、そのうえ間に合わない。"
     }
    },
    {
     "h": "再说，他也不一定同意。",
     "p": "Zàishuō, tā yě bù yídìng tóngyì.",
     "t": {
      "en": "Besides, he might not agree anyway.",
      "ko": "게다가 그도 동의할지 모르겠어요.",
      "es": "Además, puede que no esté de acuerdo.",
      "ja": "そのうえ、彼が同意するとも限らない。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-247",
   "level": "daily",
   "formula": "况且 + [Sentence]",
   "pinyin": "kuàngqiě + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Moreover / besides.",
    "ko": "더구나 ~이다.",
    "es": "Aún más...",
    "ja": "しかも〜だ。"
   },
   "ex": [
    {
     "h": "现在下雨，况且路又远。",
     "p": "Xiànzài xiàyǔ, kuàngqiě lù yòu yuǎn.",
     "t": {
      "en": "It's raining, and moreover the road is far.",
      "ko": "지금 비가 오고 더구나 길도 멀어요.",
      "es": "Está lloviendo y además el camino es largo.",
      "ja": "今は雨だし、しかも道も遠い。"
     }
    },
    {
     "h": "他很有经验，况且又肯学。",
     "p": "Tā hěn yǒu jīngyàn, kuàngqiě yòu kěn xué.",
     "t": {
      "en": "He's experienced, and moreover willing to learn.",
      "ko": "그는 경험도 많고 더구나 배우려 해요.",
      "es": "Tiene experiencia y además quiere aprender.",
      "ja": "彼は経験もあり、しかも学ぶ意欲もある。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-248",
   "level": "daily",
   "formula": "何况 + [Sentence]",
   "pinyin": "hékuàng + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Let alone / much less.",
    "ko": "하물며 ~이다.",
    "es": "Y menos...",
    "ja": "まして〜はなおさらだ。"
   },
   "ex": [
    {
     "h": "大人都不行，何况孩子。",
     "p": "Dàrén dōu bù xíng, hékuàng háizi.",
     "t": {
      "en": "Adults can't do it, let alone children.",
      "ko": "어른도 안 되는데 하물며 아이는요.",
      "es": "Los adultos no pueden, y menos los niños.",
      "ja": "大人でもだめで、まして子どもはなおさらだ。"
     }
    },
    {
     "h": "这么贵的东西，何况买两个。",
     "p": "Zhème guì de dōngxi, hékuàng mǎi liǎng ge.",
     "t": {
      "en": "Such expensive things, let alone buying two.",
      "ko": "이렇게 비싼데 하물며 두 개는요.",
      "es": "Cosas tan caras, y menos comprar dos.",
      "ja": "こんなに高い物、まして二つはなおさらだ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-249",
   "level": "daily",
   "formula": "不仅 + [A]，还 + [B]",
   "pinyin": "bùjǐn + [A], hái + [B]",
   "slot": {
    "en": "Fill the slot with your own words: A、B",
    "ko": "빈칸에 알맞은 말을 넣으세요: A、B",
    "es": "Rellena el hueco con tus palabras: A、B",
    "ja": "空欄に自分の言葉を入れる：A、B"
   },
   "nuance": {
    "en": "Not only A, but also B.",
    "ko": "~뿐만 아니라 ~도 해요.",
    "es": "No solo A, sino también B.",
    "ja": "〜だけでなく、さらに〜も。"
   },
   "ex": [
    {
     "h": "他不仅会说中文，还会说日语。",
     "p": "Tā bùjǐn huì shuō Zhōngwén, hái huì shuō Rìyǔ.",
     "t": {
      "en": "He not only speaks Chinese but also Japanese.",
      "ko": "그는 중국어뿐만 아니라 일본어도 해요.",
      "es": "No solo habla chino, también japonés.",
      "ja": "彼は中国語だけでなく日本語も話せます。"
     }
    },
    {
     "h": "这家店不仅便宜，还好吃。",
     "p": "Zhè jiā diàn bùjǐn piányi, hái hǎochī.",
     "t": {
      "en": "This shop is not only cheap but also tasty.",
      "ko": "이 가게는 쌀 뿐만 아니라 맛있어요.",
      "es": "Esta tienda no solo es barata sino deliciosa.",
      "ja": "この店は安いだけでなく、おいしい。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-250",
   "level": "daily",
   "formula": "既不 + [A]，也不 + [B]",
   "pinyin": "jì bù + [A], yě bù + [B]",
   "slot": {
    "en": "Fill the slot with your own words: A、B",
    "ko": "빈칸에 알맞은 말을 넣으세요: A、B",
    "es": "Rellena el hueco con tus palabras: A、B",
    "ja": "空欄に自分の言葉を入れる：A、B"
   },
   "nuance": {
    "en": "Neither A nor B.",
    "ko": "~도 아니고 ~도 아니에요.",
    "es": "Ni A ni B.",
    "ja": "〜でもなく〜でもない。"
   },
   "ex": [
    {
     "h": "他既不喝酒，也不抽烟。",
     "p": "Tā jì bù hējiǔ, yě bù chōuyān.",
     "t": {
      "en": "He neither drinks nor smokes.",
      "ko": "그는 술도 안 마시고 담배도 안 피워요.",
      "es": "Ni bebe ni fuma.",
      "ja": "彼は酒も飲まず、たばこも吸わない。"
     }
    },
    {
     "h": "这件衣服既不贵，也不难看。",
     "p": "Zhè jiàn yīfu jì bú guì, yě bù nánkàn.",
     "t": {
      "en": "This piece of clothing is neither expensive nor ugly.",
      "ko": "이 옷은 비싸지도 않고 못생기지도 않았어요.",
      "es": "Esta prenda ni es cara ni fea.",
      "ja": "この服は高くもなく、みっともなくもない。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-251",
   "level": "daily",
   "formula": "[Verb] + 得起 / 不起",
   "pinyin": "[Verb] + de qǐ / bù qǐ",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Can / can't afford to do something.",
    "ko": "~할 수 있다/없다(형편).",
    "es": "Poder / no poder costear algo.",
    "ja": "〜できる・できない（経済的に）。"
   },
   "ex": [
    {
     "h": "这个包太贵了，我买不起。",
     "p": "Zhège bāo tài guì le, wǒ mǎi bù qǐ.",
     "t": {
      "en": "This bag is too expensive — I can't afford it.",
      "ko": "이 가방은 너무 비싸서 못 사요.",
      "es": "Este bolso es muy caro, no puedo pagarlo.",
      "ja": "このバッグは高すぎて買えない。"
     }
    },
    {
     "h": "这种餐厅我们吃得起。",
     "p": "Zhè zhǒng cāntīng wǒmen chī de qǐ.",
     "t": {
      "en": "We can afford to eat at this kind of restaurant.",
      "ko": "이런 식당은 우리도 먹을 수 있어요.",
      "es": "Podemos permitirnos comer en este tipo de restaurante.",
      "ja": "この手のレストランなら私たちも払える。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-252",
   "level": "daily",
   "formula": "[Verb] + 得下 / 不下",
   "pinyin": "[Verb] + de xià / bù xià",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Can / can't fit something in.",
    "ko": "자리가 있어 넣을 수 있다/없다.",
    "es": "Cabe / no cabe.",
    "ja": "入る・入らない。"
   },
   "ex": [
    {
     "h": "冰箱里放得下吗？",
     "p": "Bīngxiāng lǐ fàng de xià ma?",
     "t": {
      "en": "Will it fit in the fridge?",
      "ko": "냉장고에 넣을 수 있어요?",
      "es": "¿Cabe en la nevera?",
      "ja": "冷蔵庫に入りますか。"
     }
    },
    {
     "h": "这么多菜，桌子放不下。",
     "p": "Zhème duō cài, zhuōzi fàng bù xià.",
     "t": {
      "en": "So many dishes — they won't fit on the table.",
      "ko": "음식이 너무 많아 탁자에 다 안 올라가요.",
      "es": "Hay demasiados platos, no caben en la mesa.",
      "ja": "こんなに多くて、テーブルに載りきらない。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-253",
   "level": "daily",
   "formula": "[Verb] + 得开 / 不开",
   "pinyin": "[Verb] + de kāi / bù kāi",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Can / can't spread or open something.",
    "ko": "펼 수 있다/없다.",
    "es": "Se puede abrir / extender.",
    "ja": "開く・広げられるか。"
   },
   "ex": [
    {
     "h": "这个箱子装得开吗？",
     "p": "Zhège xiāngzi zhuāng de kāi ma?",
     "t": {
      "en": "Will everything fit in this box?",
      "ko": "이 상자에 다 들어가요?",
      "es": "¿Cabe todo en esta caja?",
      "ja": "この箱に入れきれますか。"
     }
    },
    {
     "h": "桌子太小，坐不开这么多人。",
     "p": "Zhuōzi tài xiǎo, zuò bù kāi zhème duō rén.",
     "t": {
      "en": "The table is too small to seat so many people.",
      "ko": "탁자가 너무 작아서 이렇게 많은 사람이 못 앉아요.",
      "es": "La mesa es pequeña, no caben tantas personas.",
      "ja": "テーブルが小さくて、こんなに大勢は座れない。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-254",
   "level": "daily",
   "formula": "[Verb] + 得住 / 不住",
   "pinyin": "[Verb] + de zhù / bù zhù",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Can / can't hold or endure something.",
    "ko": "버틸 수 있다/없다.",
    "es": "Poder sostener o aguantar.",
    "ja": "支えられる・耐えられるか。"
   },
   "ex": [
    {
     "h": "这件衣服很结实，穿得住。",
     "p": "Zhè jiàn yīfu hěn jiēshi, chuān de zhù.",
     "t": {
      "en": "This piece of clothing is sturdy and will last.",
      "ko": "이 옷은 튼튼해서 오래 입어요.",
      "es": "Esta prenda es resistente y durará.",
      "ja": "この服は丈夫で長持ちする。"
     }
    },
    {
     "h": "这么热的房间，我住不住。",
     "p": "Zhème rè de fángjiān, wǒ zhù bù zhù.",
     "t": {
      "en": "I can't stand such a hot room.",
      "ko": "이렇게 더운 방에는 못 있겠어요.",
      "es": "No aguanto una habitación tan caliente.",
      "ja": "こんなに暑い部屋には耐えられない。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-255",
   "level": "daily",
   "formula": "[Verb] + 得动 / 不动",
   "pinyin": "[Verb] + de dòng / bù dòng",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Can / can't move something.",
    "ko": "움직일 수 있다/없다.",
    "es": "Se puede mover / no se puede.",
    "ja": "動かせる・動かせない。"
   },
   "ex": [
    {
     "h": "这个箱子太重了，搬不动。",
     "p": "Zhège xiāngzi tài zhòng le, bān bù dòng.",
     "t": {
      "en": "This box is too heavy to move.",
      "ko": "이 상자는 너무 무거워서 못 옮겨요.",
      "es": "Esta caja pesa demasiado, no se puede mover.",
      "ja": "この箱は重すぎて動かせない。"
     }
    },
    {
     "h": "两个人的话推得动。",
     "p": "Liǎng ge rén de huà tuī de dòng.",
     "t": {
      "en": "With two people we can push it.",
      "ko": "두 명이면 밀 수 있어요.",
      "es": "Entre dos se puede empujar.",
      "ja": "二人なら押せる。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-256",
   "level": "daily",
   "formula": "[Verb] + 得出来",
   "pinyin": "[Verb] + de chūlái",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Can figure / produce something.",
    "ko": "알아낼·해낼 수 있다.",
    "es": "Poder averiguar o producir algo.",
    "ja": "見つけ出せる・作り出せる。"
   },
   "ex": [
    {
     "h": "你猜得出来吗？",
     "p": "Nǐ cāi de chūlái ma?",
     "t": {
      "en": "Can you guess?",
      "ko": "맞힐 수 있어요?",
      "es": "¿Puedes adivinarlo?",
      "ja": "当てられますか。"
     }
    },
    {
     "h": "这个办法我想不出来。",
     "p": "Zhège bànfǎ wǒ xiǎng bù chūlái.",
     "t": {
      "en": "I can't think of a way.",
      "ko": "이 방법이 생각나지 않아요.",
      "es": "No se me ocurre una solución.",
      "ja": "この方法が思いつかない。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-257",
   "level": "daily",
   "formula": "[Verb] + 到 + [Noun] + 了",
   "pinyin": "[Verb] + dào + [Noun] + le",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Noun",
    "es": "Rellena el hueco con tus palabras: Verb、Noun",
    "ja": "空欄に自分の言葉を入れる：Verb、Noun"
   },
   "nuance": {
    "en": "Managed to get/reach something.",
    "ko": "~을 (드디어) 얻다.",
    "es": "Logré llegar a algo.",
    "ja": "〜にたどり着いた。"
   },
   "ex": [
    {
     "h": "我终于买到票了。",
     "p": "Wǒ zhōngyú mǎi dào piào le.",
     "t": {
      "en": "I finally managed to buy tickets.",
      "ko": "드디어 표를 샀어요.",
      "es": "Por fin conseguí comprar las entradas.",
      "ja": "やっと切符が買えました。"
     }
    },
    {
     "h": "我找到了你的钱包。",
     "p": "Wǒ zhǎodào le nǐ de qiánbāo.",
     "t": {
      "en": "I found your wallet.",
      "ko": "당신 지갑을 찾았어요.",
      "es": "Encontré tu cartera.",
      "ja": "あなたの財布を見つけました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-258",
   "level": "daily",
   "formula": "把 + [Noun] + [Verb] + 了",
   "pinyin": "bǎ + [Noun] + [Verb] + le",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Verb",
    "es": "Rellena el hueco con tus palabras: Noun、Verb",
    "ja": "空欄に自分の言葉を入れる：Noun、Verb"
   },
   "nuance": {
    "en": "Do something to an object (完成).",
    "ko": "무엇을 ~해 버렸다.",
    "es": "Hacer algo a un objeto.",
    "ja": "〜を〜してしまった。"
   },
   "ex": [
    {
     "h": "我把钥匙弄丢了。",
     "p": "Wǒ bǎ yàoshi nòngdiū le.",
     "t": {
      "en": "I lost the keys.",
      "ko": "열쇠를 잃어버렸어요.",
      "es": "He perdido las llaves.",
      "ja": "鍵をなくしてしまいました。"
     }
    },
    {
     "h": "他把杯子打破了。",
     "p": "Tā bǎ bēizi dǎpò le.",
     "t": {
      "en": "He broke the cup.",
      "ko": "그는 컵을 깼어요.",
      "es": "Rompió el vaso.",
      "ja": "彼はコップを割ってしまった。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-259",
   "level": "daily",
   "formula": "[Noun] + 被 + [Verb] + 了",
   "pinyin": "[Noun] + bèi + [Verb] + le",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Verb",
    "es": "Rellena el hueco con tus palabras: Noun、Verb",
    "ja": "空欄に自分の言葉を入れる：Noun、Verb"
   },
   "nuance": {
    "en": "Something got done (passive).",
    "ko": "무언가가 ~됐다.",
    "es": "Algo fue... (pasiva).",
    "ja": "〜されてしまった。"
   },
   "ex": [
    {
     "h": "车被开走了。",
     "p": "Chē bèi kāizǒu le.",
     "t": {
      "en": "The car was driven away.",
      "ko": "차가 끌려갔어요.",
      "es": "Se llevaron el coche.",
      "ja": "車が持っていかれた。"
     }
    },
    {
     "h": "门被关上了。",
     "p": "Mén bèi guānshàng le.",
     "t": {
      "en": "The door was closed.",
      "ko": "문이 닫혔어요.",
      "es": "La puerta se cerró.",
      "ja": "ドアが閉められた。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-260",
   "level": "daily",
   "formula": "给 + [Person] + [Verb] + 了",
   "pinyin": "gěi + [Person] + [Verb] + le",
   "slot": {
    "en": "Fill the slot with your own words: Person、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Person、Verb",
    "es": "Rellena el hueco con tus palabras: Person、Verb",
    "ja": "空欄に自分の言葉を入れる：Person、Verb"
   },
   "nuance": {
    "en": "Did something to someone.",
    "ko": "누구에게 ~해 줬다.",
    "es": "Hacer algo a alguien.",
    "ja": "〜に〜してあげた。"
   },
   "ex": [
    {
     "h": "他给我打了个电话。",
     "p": "Tā gěi wǒ dǎle ge diànhuà.",
     "t": {
      "en": "He gave me a call.",
      "ko": "그가 저에게 전화를 한 통 했어요.",
      "es": "Me hizo una llamada.",
      "ja": "彼が私に電話をかけてくれた。"
     }
    },
    {
     "h": "我给妈妈买了礼物。",
     "p": "Wǒ gěi māma mǎile lǐwù.",
     "t": {
      "en": "I bought a gift for Mom.",
      "ko": "엄마께 선물을 샀어요.",
      "es": "Compré un regalo para mamá.",
      "ja": "母にプレゼントを買いました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-261",
   "level": "daily",
   "formula": "[Verb] + 了 + [Number] + 次",
   "pinyin": "[Verb] + le + [Number] + cì",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Number",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Number",
    "es": "Rellena el hueco con tus palabras: Verb、Number",
    "ja": "空欄に自分の言葉を入れる：Verb、Number"
   },
   "nuance": {
    "en": "Did something that many times.",
    "ko": "~을 몇 번 했다.",
    "es": "Lo hice tantas veces.",
    "ja": "〜回した。"
   },
   "ex": [
    {
     "h": "我去过两次北京。",
     "p": "Wǒ qùguo liǎng cì Běijīng.",
     "t": {
      "en": "I've been to Beijing twice.",
      "ko": "베이징에 두 번 가 봤어요.",
      "es": "He ido a Pekín dos veces.",
      "ja": "北京に二回行ったことがあります。"
     }
    },
    {
     "h": "这个电影我看了三次。",
     "p": "Zhège diànyǐng wǒ kànle sān cì.",
     "t": {
      "en": "I've seen this film three times.",
      "ko": "이 영화 세 번 봤어요.",
      "es": "He visto esta película tres veces.",
      "ja": "この映画を三回見ました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-262",
   "level": "daily",
   "formula": "一次 + 也 + 没 + [Verb] + 过",
   "pinyin": "yí cì + yě + méi + [Verb] + guò",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Never once have I done something.",
    "ko": "한 번도 ~해 본 적 없다.",
    "es": "Ni una sola vez he...",
    "ja": "一度も〜したことがない。"
   },
   "ex": [
    {
     "h": "我一次也没去过游泳池。",
     "p": "Wǒ yí cì yě méi qùguo yóuyǒngchí.",
     "t": {
      "en": "I've never once been to the pool.",
      "ko": "수영장에 한 번도 가 본 적 없어요.",
      "es": "Nunca he ido a la piscina ni una vez.",
      "ja": "プールには一度も行ったことがありません。"
     }
    },
    {
     "h": "这种菜我一次也没吃过。",
     "p": "Zhè zhǒng cài wǒ yí cì yě méi chīguo.",
     "t": {
      "en": "I've never once tried this kind of dish.",
      "ko": "이런 음식은 한 번도 먹어 본 적 없어요.",
      "es": "Nunca he probado este plato ni una vez.",
      "ja": "こんな料理は一度も食べたことがありません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-263",
   "level": "daily",
   "formula": "从来 + 没 + [Verb] + 过",
   "pinyin": "cónglái + méi + [Verb] + guò",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Have never done something.",
    "ko": "지금까지 ~해 본 적 없다.",
    "es": "Nunca he...",
    "ja": "これまで一度も〜したことがない。"
   },
   "ex": [
    {
     "h": "他从来没迟到过。",
     "p": "Tā cónglái méi chídàoguo.",
     "t": {
      "en": "He has never been late.",
      "ko": "그는 한 번도 지각한 적 없어요.",
      "es": "Nunca ha llegado tarde.",
      "ja": "彼は一度も遅刻したことがない。"
     }
    },
    {
     "h": "我从来没吃过这么辣的菜。",
     "p": "Wǒ cónglái méi chīguo zhème là de cài.",
     "t": {
      "en": "I've never eaten such spicy food.",
      "ko": "이렇게 매운 음식은 한 번도 못 먹어 봤어요.",
      "es": "Nunca he comido algo tan picante.",
      "ja": "こんなに辛い料理は一度も食べたことがない。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-264",
   "level": "daily",
   "formula": "从 + [Time] + 起",
   "pinyin": "cóng + [Time] + qǐ",
   "slot": {
    "en": "Fill the slot with your own words: Time",
    "ko": "빈칸에 알맞은 말을 넣으세요: Time",
    "es": "Rellena el hueco con tus palabras: Time",
    "ja": "空欄に自分の言葉を入れる：Time"
   },
   "nuance": {
    "en": "From a time onward.",
    "ko": "~부터.",
    "es": "A partir de...",
    "ja": "〜から。"
   },
   "ex": [
    {
     "h": "从明天起开始早起。",
     "p": "Cóng míngtiān qǐ kāishǐ zǎoqǐ.",
     "t": {
      "en": "Starting tomorrow I'll get up early.",
      "ko": "내일부터 일찍 일어나요.",
      "es": "A partir de mañana me levantaré temprano.",
      "ja": "明日から早起きを始めます。"
     }
    },
    {
     "h": "从九月起我们换课了。",
     "p": "Cóng jiǔ yuè qǐ wǒmen huàn kè le.",
     "t": {
      "en": "From September we changed classes.",
      "ko": "9월부터 수업이 바뀌었어요.",
      "es": "Desde septiembre cambiamos las clases.",
      "ja": "9月から授業が変わりました。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-265",
   "level": "daily",
   "formula": "到 + [Time] + 为止",
   "pinyin": "dào + [Time] + wéizhǐ",
   "slot": {
    "en": "Fill the slot with your own words: Time",
    "ko": "빈칸에 알맞은 말을 넣으세요: Time",
    "es": "Rellena el hueco con tus palabras: Time",
    "ja": "空欄に自分の言葉を入れる：Time"
   },
   "nuance": {
    "en": "Until / up to a time.",
    "ko": "~까지.",
    "es": "Hasta...",
    "ja": "〜まで。"
   },
   "ex": [
    {
     "h": "报名到周五为止。",
     "p": "Bàomíng dào zhōuwǔ wéizhǐ.",
     "t": {
      "en": "Registration runs until Friday.",
      "ko": "신청은 금요일까지예요.",
      "es": "Las inscripciones van hasta el viernes.",
      "ja": "申し込みは金曜日までです。"
     }
    },
    {
     "h": "到今天为止，已经下了三天雨。",
     "p": "Dào jīntiān wéizhǐ, yǐjīng xiàle sān tiān yǔ.",
     "t": {
      "en": "Up to today it has rained for three days.",
      "ko": "오늘까지 사흘째 비가 내려요.",
      "es": "Hasta hoy ha llovido tres días.",
      "ja": "今日までで三日も雨が降っています。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-266",
   "level": "daily",
   "formula": "在 + [Time] + 之前 / 之后",
   "pinyin": "zài + [Time] + zhīqián / zhīhòu",
   "slot": {
    "en": "Fill the slot with your own words: Time",
    "ko": "빈칸에 알맞은 말을 넣으세요: Time",
    "es": "Rellena el hueco con tus palabras: Time",
    "ja": "空欄に自分の言葉を入れる：Time"
   },
   "nuance": {
    "en": "Before / after a time.",
    "ko": "~전/후에.",
    "es": "Antes / después de...",
    "ja": "〜の前・後。"
   },
   "ex": [
    {
     "h": "在八点之前到公司。",
     "p": "Zài bā diǎn zhīqián dào gōngsī.",
     "t": {
      "en": "Arrive at the office before eight.",
      "ko": "8시 전에 회사에 도착해요.",
      "es": "Llegue a la oficina antes de las ocho.",
      "ja": "8時前に会社に着きます。"
     }
    },
    {
     "h": "在吃饭之后吃药。",
     "p": "Zài chīfàn zhīhòu chī yào.",
     "t": {
      "en": "Take the medicine after eating.",
      "ko": "밥 먹은 후에 약을 먹어요.",
      "es": "Tome la medicina después de comer.",
      "ja": "食事の後に薬を飲みます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-267",
   "level": "daily",
   "formula": "自从 + [Sentence]",
   "pinyin": "zìcóng + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Ever since...",
    "ko": "~한 이래로.",
    "es": "Desde que...",
    "ja": "〜して以来。"
   },
   "ex": [
    {
     "h": "自从搬到上海，他就爱吃甜的了。",
     "p": "Zìcóng bān dào Shànghǎi, tā jiù ài chī tián de le.",
     "t": {
      "en": "Ever since moving to Shanghai he's loved sweet food.",
      "ko": "상하이로 이사한 이래 단 걸 좋아해요.",
      "es": "Desde que se mudó a Shanghái le gusta lo dulce.",
      "ja": "上海へ引っ越して以来、甘いものが好きになった。"
     }
    },
    {
     "h": "自从买了车，他天天开车上班。",
     "p": "Zìcóng mǎile chē, tā tiāntiān kāichē shàngbān.",
     "t": {
      "en": "Ever since buying a car he drives to work daily.",
      "ko": "차를 산 이래 매일 운전해 출근해요.",
      "es": "Desde que compró coche va en coche a trabajar.",
      "ja": "車を買って以来、毎日車通勤している。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-268",
   "level": "daily",
   "formula": "[Verb] + 着 + [Verb]",
   "pinyin": "[Verb] + zhe + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Verb",
    "es": "Rellena el hueco con tus palabras: Verb、Verb",
    "ja": "空欄に自分の言葉を入れる：Verb、Verb"
   },
   "nuance": {
    "en": "Do two actions at the same time.",
    "ko": "~한 채로 ~해요.",
    "es": "Hacer algo mientras se mantiene otro estado.",
    "ja": "〜したまま〜する。"
   },
   "ex": [
    {
     "h": "他躺着看手机。",
     "p": "Tā tǎngzhe kàn shǒujī.",
     "t": {
      "en": "He lies down and looks at his phone.",
      "ko": "그는 누워서 휴대폰을 봐요.",
      "es": "Está tumbado mirando el móvil.",
      "ja": "彼は横になりながらスマホを見ている。"
     }
    },
    {
     "h": "她笑着跟我们打招呼。",
     "p": "Tā xiàozhe gēn wǒmen dǎ zhāohu.",
     "t": {
      "en": "She greeted us with a smile.",
      "ko": "그녀는 웃으며 우리에게 인사했어요.",
      "es": "Nos saludó sonriendo.",
      "ja": "彼女は笑顔で私たちに挨拶した。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-269",
   "level": "daily",
   "formula": "[Noun] + 里 + 的 + [Noun]",
   "pinyin": "[Noun] + lǐ + de + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Noun",
    "es": "Rellena el hueco con tus palabras: Noun、Noun",
    "ja": "空欄に自分の言葉を入れる：Noun、Noun"
   },
   "nuance": {
    "en": "The ... inside something.",
    "ko": "~안의 ~.",
    "es": "El ... dentro de...",
    "ja": "〜の中の〜。"
   },
   "ex": [
    {
     "h": "包里的手机响了。",
     "p": "Bāo lǐ de shǒujī xiǎng le.",
     "t": {
      "en": "The phone inside the bag rang.",
      "ko": "가방 안의 휴대폰이 울렸어요.",
      "es": "El móvil dentro del bolso sonó.",
      "ja": "かばんの中のスマホが鳴った。"
     }
    },
    {
     "h": "冰箱里的牛奶过期了。",
     "p": "Bīngxiāng lǐ de niúnǎi guòqī le.",
     "t": {
      "en": "The milk in the fridge has expired.",
      "ko": "냉장고 안의 우유가 상했어요.",
      "es": "La leche de la nevera caducó.",
      "ja": "冷蔵庫の中の牛乳は期限切れだ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-270",
   "level": "daily",
   "formula": "最 + [Verb] + 的 + 是 + [X]",
   "pinyin": "zuì + [Verb] + de + shì + [X]",
   "slot": {
    "en": "Fill the slot with your own words: Verb、X",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、X",
    "es": "Rellena el hueco con tus palabras: Verb、X",
    "ja": "空欄に自分の言葉を入れる：Verb、X"
   },
   "nuance": {
    "en": "What I like/believe most is...",
    "ko": "가장 ~한 것은 ~이다.",
    "es": "Lo que más ... es...",
    "ja": "一番〜なのは〜だ。"
   },
   "ex": [
    {
     "h": "我最喜欢的是成都的火锅。",
     "p": "Wǒ zuì xǐhuan de shì Chéngdū de huǒguō.",
     "t": {
      "en": "What I like most is Chengdu hot pot.",
      "ko": "제가 제일 좋아하는 건 청두 훠궈예요.",
      "es": "Lo que más me gusta es la olla caliente de Chengdu.",
      "ja": "私が一番好きなのは成都の火鍋だ。"
     }
    },
    {
     "h": "最担心的是天气。",
     "p": "Zuì dānxīn de shì tiānqì.",
     "t": {
      "en": "What I'm most worried about is the weather.",
      "ko": "가장 걱정되는 건 날씨예요.",
      "es": "Lo que más me preocupa es el tiempo.",
      "ja": "一番心配なのは天気だ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-271",
   "level": "daily",
   "formula": "[Verb] + 来 + [Verb] + 去",
   "pinyin": "[Verb] + lái + [Verb] + qù",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Verb",
    "es": "Rellena el hueco con tus palabras: Verb、Verb",
    "ja": "空欄に自分の言葉を入れる：Verb、Verb"
   },
   "nuance": {
    "en": "Do something back and forth/over and over.",
    "ko": "이리저리 ~하다.",
    "es": "Ir y venir haciendo algo.",
    "ja": "あちこち〜したり来たりする。"
   },
   "ex": [
    {
     "h": "他在房间里走来走去。",
     "p": "Tā zài fángjiān lǐ zǒulái zǒuqù.",
     "t": {
      "en": "He walks up and down the room.",
      "ko": "그는 방 안을 왔다 갔다 걸어요.",
      "es": "Camina de un lado a otro de la habitación.",
      "ja": "彼は部屋の中を行ったり来たりしている。"
     }
    },
    {
     "h": "我想来想去，还是不去了。",
     "p": "Wǒ xiǎnglái xiǎngqù, háishì bú qù le.",
     "t": {
      "en": "After thinking it over and over, I decided not to go.",
      "ko": "이리저리 생각해 봤는데 안 가기로 했어요.",
      "es": "Después de pensarlo mucho, decidí no ir.",
      "ja": "あれこれ考えたが、やはり行かないことにした。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-272",
   "level": "daily",
   "formula": "东 + [Verb] + 西 + [Verb]",
   "pinyin": "[Verb] + dōng + [Verb] + xī + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Verb",
    "es": "Rellena el hueco con tus palabras: Verb、Verb",
    "ja": "空欄に自分の言葉を入れる：Verb、Verb"
   },
   "nuance": {
    "en": "Do something all over the place.",
    "ko": "이곳저곳 ~하다.",
    "es": "Hacer algo por todas partes.",
    "ja": "あちこち〜する。"
   },
   "ex": [
    {
     "h": "他在商场里东看看西看看。",
     "p": "Tā zài shāngchǎng lǐ dōngkànkan xīkànkan.",
     "t": {
      "en": "He browses all over the mall.",
      "ko": "그는 백화점에서 이곳저곳 구경해요.",
      "es": "Mira por todas partes en el centro comercial.",
      "ja": "彼はモールであちこち見て回っている。"
     }
    },
    {
     "h": "小狗东闻闻西闻闻。",
     "p": "Xiǎogǒu dōng wénwen xī wénwen.",
     "t": {
      "en": "The puppy sniffs here and there.",
      "ko": "강아지가 이곳저곳 냄새를 맡아요.",
      "es": "El perrito olfatea por todas partes.",
      "ja": "子犬があちこち匂いを嗅いでいる。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-273",
   "level": "daily",
   "formula": "一 + [Measure] + 比 + 一 + [Measure]",
   "pinyin": "yì + [Measure] + bǐ + yì + [Measure]",
   "slot": {
    "en": "Fill the slot with your own words: Measure、Measure",
    "ko": "빈칸에 알맞은 말을 넣으세요: Measure、Measure",
    "es": "Rellena el hueco con tus palabras: Measure、Measure",
    "ja": "空欄に自分の言葉を入れる：Measure、Measure"
   },
   "nuance": {
    "en": "Each one is more ... than the last.",
    "ko": "하나하나 갈수록 더 ~하다.",
    "es": "Cada uno más... que el anterior.",
    "ja": "一つ一つがますます〜だ。"
   },
   "ex": [
    {
     "h": "这里的风景一个比一个美。",
     "p": "Zhèlǐ de fēngjǐng yí ge bǐ yí ge měi.",
     "t": {
      "en": "The views here are prettier one after another.",
      "ko": "여기 풍경은 하나같이 아름다워요.",
      "es": "Los paisajes de aquí son cada vez más bonitos.",
      "ja": "ここの景色はどれもこれも美しい。"
     }
    },
    {
     "h": "这座城市一年比一年漂亮。",
     "p": "Zhè zuò chéngshì yì nián bǐ yì nián piàoliang.",
     "t": {
      "en": "This city gets prettier year after year.",
      "ko": "이 도시는 해마다 더 예뻐져요.",
      "es": "Esta ciudad es más bonita año tras año.",
      "ja": "この街は年々美しくなっている。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-274",
   "level": "daily",
   "formula": "越来越 + [Verb]",
   "pinyin": "[Verb] + yuèláiyuè + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "More and more doing something.",
    "ko": "점점 더 ~하다.",
    "es": "Cada vez ... más.",
    "ja": "だんだん〜する。"
   },
   "ex": [
    {
     "h": "天气越来越冷了。",
     "p": "Tiānqì yuèláiyuè lěng le.",
     "t": {
      "en": "It's getting colder and colder.",
      "ko": "날씨가 점점 더 추워져요.",
      "es": "Hace cada vez más frío.",
      "ja": "天気がだんだん寒くなってきた。"
     }
    },
    {
     "h": "他越来越喜欢学中文了。",
     "p": "Tā yuèláiyuè xǐhuan xué Zhōngwén le.",
     "t": {
      "en": "He likes learning Chinese more and more.",
      "ko": "그는 점점 중국어 배우기를 좋아해요.",
      "es": "Le gusta cada vez más aprender chino.",
      "ja": "彼はだんだん中国語を学ぶのが好きになっている。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-275",
   "level": "daily",
   "formula": "[Verb] + 着 + 就 + [Verb] + 了",
   "pinyin": "[Verb] + zhe + jiù + [Verb] + le",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Verb",
    "es": "Rellena el hueco con tus palabras: Verb、Verb",
    "ja": "空欄に自分の言葉を入れる：Verb、Verb"
   },
   "nuance": {
    "en": "Kept doing and then... (result).",
    "ko": "~하다가 ~해 버렸다.",
    "es": "Al seguir haciendo, ...",
    "ja": "〜しているうちに〜した。"
   },
   "ex": [
    {
     "h": "他听着听着就睡着了。",
     "p": "Tā tīngzhe tīngzhe jiù shuìzháo le.",
     "t": {
      "en": "He kept listening and fell asleep.",
      "ko": "듣다 보니 잠들었어요.",
      "es": "Escuchaba y se quedó dormido.",
      "ja": "聞いているうちに眠ってしまった。"
     }
    },
    {
     "h": "我们走着走着就迷路了。",
     "p": "Wǒmen zǒuzhe zǒuzhe jiù mílù le.",
     "t": {
      "en": "We kept walking and got lost.",
      "ko": "걷다 보니 길을 잃었어요.",
      "es": "Caminando y caminando nos perdimos.",
      "ja": "歩いているうちに道に迷った。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-276",
   "level": "daily",
   "formula": "越 + [Verb] + 越 + [Adj]",
   "pinyin": "[Verb] + yuè + [Verb] + yuè + [Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Adj",
    "es": "Rellena el hueco con tus palabras: Verb、Adj",
    "ja": "空欄に自分の言葉を入れる：Verb、Adj"
   },
   "nuance": {
    "en": "The more you..., the more...",
    "ko": "~할수록 더 ~하다.",
    "es": "Cuanto más..., más...",
    "ja": "〜するほど〜だ。"
   },
   "ex": [
    {
     "h": "越想越生气。",
     "p": "Yuè chī yuè xiǎng chī.",
     "t": {
      "en": "The more you eat, the more you want.",
      "ko": "먹을수록 더 먹고 싶어요.",
      "es": "Cuanto más comes, más quieres.",
      "ja": "食べるほど、もっと食べたくなる。"
     }
    },
    {
     "h": "这本书越看越有意思。",
     "p": "Zhè běn shū yuè kàn yuè yǒu yìsi.",
     "t": {
      "en": "The more you read this book, the more interesting it gets.",
      "ko": "이 책은 볼수록 재미있어요.",
      "es": "Cuanto más lees este libro, más interesante es.",
      "ja": "この本は読むほど面白くなる。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-277",
   "level": "daily",
   "formula": "越 + [Verb] + 越 + [Verb]",
   "pinyin": "[Verb] + yuè + [Verb] + yuè + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Verb",
    "es": "Rellena el hueco con tus palabras: Verb、Verb",
    "ja": "空欄に自分の言葉を入れる：Verb、Verb"
   },
   "nuance": {
    "en": "The more you do it, the more you do it.",
    "ko": "~할수록 더 ~하다.",
    "es": "Cuanto más..., más...",
    "ja": "〜するほど、ますます〜する。"
   },
   "ex": [
    {
     "h": "他越说越激动。",
     "p": "Tā yuè shuō yuè jīdòng.",
     "t": {
      "en": "The more he talks, the more agitated he gets.",
      "ko": "그는 말할수록 더 흥분해요.",
      "es": "Cuanto más habla, más se acalora.",
      "ja": "彼は話すほど興奮してくる。"
     }
    },
    {
     "h": "雨越下越大。",
     "p": "Yǔ yuè xià yuè dà.",
     "t": {
      "en": "The rain gets heavier and heavier.",
      "ko": "비가 점점 더 세게 와요.",
      "es": "La lluvia arrecia cada vez más.",
      "ja": "雨がどんどん強くなってきた。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-278",
   "level": "daily",
   "formula": "[Adj] + 是 + [Adj]，就是 + [Adj]",
   "pinyin": "[Adj] + shì + [Adj], jiùshì + [Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Adj、Adj、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Adj、Adj、Adj",
    "es": "Rellena el hueco con tus palabras: Adj、Adj、Adj",
    "ja": "空欄に自分の言葉を入れる：Adj、Adj、Adj"
   },
   "nuance": {
    "en": "It's ... yes, but just a bit too ...",
    "ko": "~하기는 한데 그냥 좀 ~하다.",
    "es": "Es..., sí, pero está demasiado...",
    "ja": "〜なのは〜だが、ただ〜すぎる。"
   },
   "ex": [
    {
     "h": "这个好吃是好吃，就是有点咸。",
     "p": "Zhège hǎochī shì hǎochī, jiùshì yǒudiǎn xián.",
     "t": {
      "en": "It's tasty, yes, just a bit too salty.",
      "ko": "이거 맛있기는 한데 좀 짜요.",
      "es": "Está rico, sí, pero está algo salado.",
      "ja": "おいしいのはおいしいが、少し塩辛い。"
     }
    },
    {
     "h": "这件漂亮是漂亮，就是有点贵。",
     "p": "Zhè jiàn piàoliang shì piàoliang, jiùshì yǒudiǎn guì.",
     "t": {
      "en": "It's pretty, yes, just a bit expensive.",
      "ko": "이거 예쁘기는 한데 좀 비싸요.",
      "es": "Es bonito, sí, pero algo caro.",
      "ja": "きれいなのはきれいだが、少し高い。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-279",
   "level": "daily",
   "formula": "[Adj] + 倒是 + [Adj]，可是 + [Sentence]",
   "pinyin": "[Adj] + dàoshi + [Adj], kěshì + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Adj、Adj、Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Adj、Adj、Sentence",
    "es": "Rellena el hueco con tus palabras: Adj、Adj、Sentence",
    "ja": "空欄に自分の言葉を入れる：Adj、Adj、Sentence"
   },
   "nuance": {
    "en": "It is ..., though...",
    "ko": "~기는 해요, 그런데….",
    "es": "Es..., sin duda, pero...",
    "ja": "〜なのは確かだが、でも…"
   },
   "ex": [
    {
     "h": "东西便宜倒是便宜，可是质量一般。",
     "p": "Dōngxi piányi dàoshi piányi, kěshì zhìliàng yìbān.",
     "t": {
      "en": "It's cheap, indeed, but the quality is average.",
      "ko": "물건은 싸긴 한데 품질이 보통이에요.",
      "es": "Es barato, sí, pero la calidad es normal.",
      "ja": "安いことは安いが、品質は普通だ。"
     }
    },
    {
     "h": "房间大倒是大，可是有点旧。",
     "p": "Fángjiān dà dàoshi dà, kěshì yǒudiǎn jiù.",
     "t": {
      "en": "The room is big, true, but a bit old.",
      "ko": "방은 크긴 한데 좀 낡았어요.",
      "es": "La habitación es grande, sí, pero algo vieja.",
      "ja": "部屋は広いことは広いが、少し古い。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-280",
   "level": "daily",
   "formula": "[Noun] + 是 + 有的，就是 + [Sentence]",
   "pinyin": "[Noun] + shì yǒu de, jiùshì + [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Sentence",
    "es": "Rellena el hueco con tus palabras: Noun、Sentence",
    "ja": "空欄に自分の言葉を入れる：Noun、Sentence"
   },
   "nuance": {
    "en": "There is ..., just that...",
    "ko": "~은 있는데 그냥 ~하다.",
    "es": "Sí hay..., solo que...",
    "ja": "〜はある、ただ〜だけだ。"
   },
   "ex": [
    {
     "h": "票是有的，就是有点贵。",
     "p": "Piào shì yǒu de, jiùshì yǒudiǎn guì.",
     "t": {
      "en": "There are tickets, only they're a bit pricey.",
      "ko": "표는 있는데 좀 비싸요.",
      "es": "Entradas sí hay, solo que son algo caras.",
      "ja": "切符はある、ただ少し高い。"
     }
    },
    {
     "h": "位置是有的，就是有点远。",
     "p": "Wèizhi shì yǒu de, jiùshì yǒudiǎn yuǎn.",
     "t": {
      "en": "There are seats, just a bit far.",
      "ko": "자리는 있는데 좀 멀어요.",
      "es": "Hay asientos, solo que están algo lejos.",
      "ja": "席はある、ただ少し遠い。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-281",
   "level": "daily",
   "formula": "说 + [Verb] + 就 + [Verb]",
   "pinyin": "shuō + [Verb] + jiù + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Verb",
    "es": "Rellena el hueco con tus palabras: Verb、Verb",
    "ja": "空欄に自分の言葉を入れる：Verb、Verb"
   },
   "nuance": {
    "en": "No sooner said than done.",
    "ko": "말하자마자 ~했다.",
    "es": "Dicho y hecho.",
    "ja": "言うとすぐ〜した。"
   },
   "ex": [
    {
     "h": "他说走就走。",
     "p": "Tā shuō zǒu jiù zǒu.",
     "t": {
      "en": "He left right after saying so.",
      "ko": "그는 가겠다고 하더니 바로 갔어요.",
      "es": "Dijo que se iba y se fue.",
      "ja": "彼は行くと言うとすぐ行ってしまった。"
     }
    },
    {
     "h": "说买就买，他真买了一个。",
     "p": "Shuō mǎi jiù mǎi, tā zhēn mǎile yí ge.",
     "t": {
      "en": "No sooner said than done — he really bought one.",
      "ko": "사겠다고 하더니 정말 하나 샀어요.",
      "es": "Dijo que lo compraba y de verdad lo compró.",
      "ja": "買うと言ったらすぐ買う、本当に一つ買った。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-282",
   "level": "daily",
   "formula": "想 + [Verb] + 就 + [Verb] + 吧",
   "pinyin": "xiǎng + [Verb] + jiù + [Verb] + ba",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Verb",
    "es": "Rellena el hueco con tus palabras: Verb、Verb",
    "ja": "空欄に自分の言葉を入れる：Verb、Verb"
   },
   "nuance": {
    "en": "Go ahead and do it if you feel like it.",
    "ko": "하고 싶으면 그냥 ~해요.",
    "es": "Si quieres, hazlo.",
    "ja": "したければすればいい。"
   },
   "ex": [
    {
     "h": "想吃就吃吧。",
     "p": "Xiǎng chī jiù chī ba.",
     "t": {
      "en": "If you want to eat, go ahead.",
      "ko": "먹고 싶으면 먹어요.",
      "es": "Si quieres comer, come.",
      "ja": "食べたければ食べなさい。"
     }
    },
    {
     "h": "想去就去吧，不用问我。",
     "p": "Xiǎng qù jiù qù ba, búyòng wèn wǒ.",
     "t": {
      "en": "If you want to go, go — no need to ask me.",
      "ko": "가고 싶으면 가세요, 저한테 묻지 마시고요.",
      "es": "Si quieres ir, ve, no hace falta preguntarme.",
      "ja": "行きたければ行きなさい、聞かなくていい。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-283",
   "level": "daily",
   "formula": "爱 + [Verb] + 就 + [Verb]",
   "pinyin": "ài + [Verb] + jiù + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Verb",
    "es": "Rellena el hueco con tus palabras: Verb、Verb",
    "ja": "空欄に自分の言葉を入れる：Verb、Verb"
   },
   "nuance": {
    "en": "Do whatever you like.",
    "ko": "하고 싶은 대로 ~해요.",
    "es": "Haz lo que quieras.",
    "ja": "好きなだけ〜しなさい。"
   },
   "ex": [
    {
     "h": "爱吃就多吃点。",
     "p": "Ài chī jiù duō chī diǎn.",
     "t": {
      "en": "If you like it, eat more.",
      "ko": "좋아하면 많이 먹어요.",
      "es": "Si te gusta, come más.",
      "ja": "好きならたくさん食べなさい。"
     }
    },
    {
     "h": "爱信不信。",
     "p": "Ài xìn bú xìn.",
     "t": {
      "en": "Believe it or not.",
      "ko": "믿든 말든.",
      "es": "Créelo o no.",
      "ja": "信じるかどうかは自由だ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-284",
   "level": "daily",
   "formula": "只要 + [Noun] + 就行",
   "pinyin": "zhǐyào + [Noun] + jiù xíng",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "As long as you have... it's fine.",
    "ko": "~만 있으면 돼요.",
    "es": "Solo con... ya vale.",
    "ja": "〜さえあればいい。"
   },
   "ex": [
    {
     "h": "只要身份证就行。",
     "p": "Zhǐyào shēnfènzhèng jiù xíng.",
     "t": {
      "en": "An ID card is all you need.",
      "ko": "신분증만 있으면 돼요.",
      "es": "Con el carné de identidad basta.",
      "ja": "身分証さえあればいい。"
     }
    },
    {
     "h": "只要有网络就行。",
     "p": "Zhǐyào yǒu wǎngluò jiù xíng.",
     "t": {
      "en": "Just an internet connection is enough.",
      "ko": "인터넷만 있으면 돼요.",
      "es": "Solo hace falta conexión a internet.",
      "ja": "ネットさえあれば大丈夫。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-285",
   "level": "daily",
   "formula": "[Verb] + 个 + [Noun] + 就行",
   "pinyin": "[Verb] + ge + [Noun] + jiù xíng",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Noun",
    "es": "Rellena el hueco con tus palabras: Verb、Noun",
    "ja": "空欄に自分の言葉を入れる：Verb、Noun"
   },
   "nuance": {
    "en": "Just do a quick ...",
    "ko": "~ 하나만 하면 돼요.",
    "es": "Con solo... ya basta.",
    "ja": "〜を一つすればいい。"
   },
   "ex": [
    {
     "h": "打个电话就行。",
     "p": "Dǎ ge diànhuà jiù xíng.",
     "t": {
      "en": "A quick phone call is all it takes.",
      "ko": "전화 한 통만 하면 돼요.",
      "es": "Con una llamada basta.",
      "ja": "電話を一本すればいい。"
     }
    },
    {
     "h": "填个表就行。",
     "p": "Tián ge biǎo jiù xíng.",
     "t": {
      "en": "Just fill in a form.",
      "ko": "표 한 장만 쓰면 돼요.",
      "es": "Basta con rellenar un formulario.",
      "ja": "用紙を一枚記入すればいい。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-286",
   "level": "daily",
   "formula": "随便 + [Verb] + 都行",
   "pinyin": "suíbiàn + [Verb] + dōu xíng",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Whatever you choose is fine.",
    "ko": "아무거나 ~해도 돼요.",
    "es": "Cualquier opción sirve.",
    "ja": "何でも〜して大丈夫。"
   },
   "ex": [
    {
     "h": "随便吃什么都行。",
     "p": "Suíbiàn chī shénme dōu xíng.",
     "t": {
      "en": "Whatever we eat is fine.",
      "ko": "아무거나 먹어도 돼요.",
      "es": "Comer lo que sea está bien.",
      "ja": "何を食べても大丈夫。"
     }
    },
    {
     "h": "随便坐哪个位置都行。",
     "p": "Suíbiàn zuò nǎ ge wèizhi dōu xíng.",
     "t": {
      "en": "Any seat is fine.",
      "ko": "아무 자리나 앉아도 돼요.",
      "es": "Cualquier asiento sirve.",
      "ja": "どの席に座っても大丈夫。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-287",
   "level": "daily",
   "formula": "什么 + [Noun] + 都行",
   "pinyin": "shénme + [Noun] + dōu xíng",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Any ... will do.",
    "ko": "아무 ~나 괜찮아요.",
    "es": "Cualquier... vale.",
    "ja": "どんな〜でもいい。"
   },
   "ex": [
    {
     "h": "什么颜色都行。",
     "p": "Shénme yánsè dōu xíng.",
     "t": {
      "en": "Any color is fine.",
      "ko": "아무 색이나 괜찮아요.",
      "es": "Cualquier color vale.",
      "ja": "どんな色でもいい。"
     }
    },
    {
     "h": "什么时间都行。",
     "p": "Shénme shíjiān dōu xíng.",
     "t": {
      "en": "Any time works.",
      "ko": "아무 시간이나 괜찮아요.",
      "es": "Cualquier hora sirve.",
      "ja": "どんな時間でもいい。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-288",
   "level": "daily",
   "formula": "怎么 + [Verb] + 都行",
   "pinyin": "zěnme + [Verb] + dōu xíng",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Any way of doing it works.",
    "ko": "어떻게 ~해도 돼요.",
    "es": "De cualquier manera vale.",
    "ja": "どう〜してもいい。"
   },
   "ex": [
    {
     "h": "怎么做都行，你决定。",
     "p": "Zěnme zuò dōu xíng, nǐ juédìng.",
     "t": {
      "en": "Do it however you like, you decide.",
      "ko": "어떻게 해도 돼요, 당신이 정하세요.",
      "es": "Hazlo como quieras, tú decides.",
      "ja": "どうやってもいい、あなたが決めて。"
     }
    },
    {
     "h": "怎么切都行。",
     "p": "Zěnme qiē dōu xíng.",
     "t": {
      "en": "Cut it however you like.",
      "ko": "어떻게 썰어도 돼요.",
      "es": "Córtalo como quieras.",
      "ja": "どう切ってもいい。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-289",
   "level": "daily",
   "formula": "哪儿 + 都 + 行",
   "pinyin": "nǎr + dōu + xíng",
   "slot": {
    "en": "Fill the slot with your own words: 哪儿 + 都 + 行",
    "ko": "빈칸에 알맞은 말을 넣으세요: 哪儿 + 都 + 行",
    "es": "Rellena el hueco con tus palabras: 哪儿 + 都 + 行",
    "ja": "空欄に自分の言葉を入れる：哪儿 + 都 + 行"
   },
   "nuance": {
    "en": "Anywhere is fine.",
    "ko": "어디든 괜찮아요.",
    "es": "Cualquier sitio vale.",
    "ja": "どこでもいい。"
   },
   "ex": [
    {
     "h": "去哪儿都行。",
     "p": "Qù nǎr dōu xíng.",
     "t": {
      "en": "Anywhere is fine.",
      "ko": "어디든 괜찮아요.",
      "es": "A cualquier sitio vale.",
      "ja": "どこでもいい。"
     }
    },
    {
     "h": "坐哪儿都行。",
     "p": "Zuò nǎr dōu xíng.",
     "t": {
      "en": "We can sit anywhere.",
      "ko": "어디에 앉아도 돼요.",
      "es": "Podemos sentarnos donde sea.",
      "ja": "どこに座ってもいい。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-290",
   "level": "daily",
   "formula": "什么时候 + 都 + 行",
   "pinyin": "shénme shíhou + dōu + xíng",
   "slot": {
    "en": "Fill the slot with your own words: 什么时候 + 都 + 行",
    "ko": "빈칸에 알맞은 말을 넣으세요: 什么时候 + 都 + 行",
    "es": "Rellena el hueco con tus palabras: 什么时候 + 都 + 行",
    "ja": "空欄に自分の言葉を入れる：什么时候 + 都 + 行"
   },
   "nuance": {
    "en": "Anytime works.",
    "ko": "언제든 괜찮아요.",
    "es": "Cualquier hora vale.",
    "ja": "いつでもいい。"
   },
   "ex": [
    {
     "h": "什么时候都行，你定。",
     "p": "Shénme shíhou dōu xíng, nǐ dìng.",
     "t": {
      "en": "Anytime works — you decide.",
      "ko": "언제든 괜찮아요, 당신이 정하세요.",
      "es": "Cualquier hora sirve, tú decides.",
      "ja": "いつでもいい、あなたが決めて。"
     }
    },
    {
     "h": "你什么时候来都行。",
     "p": "Nǐ shénme shíhou lái dōu xíng.",
     "t": {
      "en": "You can come anytime.",
      "ko": "언제 오셔도 돼요.",
      "es": "Puedes venir cuando quieras.",
      "ja": "いつ来てもいい。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-291",
   "level": "daily",
   "formula": "[Verb] + 不完 + 了",
   "pinyin": "[Verb] + bù wán + le",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "There are too many to finish.",
    "ko": "다 못 ~겠다.",
    "es": "No se puede terminar.",
    "ja": "〜しきれない。"
   },
   "ex": [
    {
     "h": "东西太多，吃不完 了。",
     "p": "Dōngxi tài duō, chī bù wán le.",
     "t": {
      "en": "There's too much food — we can't finish it.",
      "ko": "음식이 너무 많아 다 못 먹어요.",
      "es": "Hay demasiada comida, no podemos acabarla.",
      "ja": "食べ物が多すぎて食べきれない。"
     }
    },
    {
     "h": "工作太多，做不完了。",
     "p": "Gōngzuò tài duō, zuò bù wán le.",
     "t": {
      "en": "There's too much work — I can't finish it.",
      "ko": "일이 너무 많아 다 못 해요.",
      "es": "Hay demasiado trabajo, no puedo acabarlo.",
      "ja": "仕事が多すぎて終わらない。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-292",
   "level": "daily",
   "formula": "太多 + [Noun] + 了",
   "pinyin": "tài duō + [Noun] + le",
   "slot": {
    "en": "Fill the slot with your own words: Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun",
    "es": "Rellena el hueco con tus palabras: Noun",
    "ja": "空欄に自分の言葉を入れる：Noun"
   },
   "nuance": {
    "en": "Too many ...",
    "ko": "~이 너무 많다.",
    "es": "Hay demasiados...",
    "ja": "〜が多すぎる。"
   },
   "ex": [
    {
     "h": "太多人了，我们换个地方吧。",
     "p": "Tài duō rén le, wǒmen huàn ge dìfang ba.",
     "t": {
      "en": "Too many people — let's go somewhere else.",
      "ko": "사람이 너무 많으니 다른 곳으로 가요.",
      "es": "Hay demasiada gente, cambiemos de sitio.",
      "ja": "人が多すぎる、別の場所へ行こう。"
     }
    },
    {
     "h": "太多话了，简单说。",
     "p": "Tài duō huà le, jiǎndān shuō.",
     "t": {
      "en": "Too many words — keep it simple.",
      "ko": "말이 너무 많으니 간단히 해요.",
      "es": "Demasiadas palabras, dilo sencillo.",
      "ja": "言葉が多すぎる、簡単に言って。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-293",
   "level": "daily",
   "formula": "少 + [Verb] + 点",
   "pinyin": "shǎo + [Verb] + diǎn",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Do it a bit less.",
    "ko": "좀 덜 ~해요.",
    "es": "Hazlo un poco menos.",
    "ja": "少し控えめに〜する。"
   },
   "ex": [
    {
     "h": "米饭少给我点。",
     "p": "Mǐfàn shǎo gěi wǒ diǎn.",
     "t": {
      "en": "A little less rice for me, please.",
      "ko": "밥은 조금만 주세요.",
      "es": "Póngame menos arroz.",
      "ja": "ご飯は少なめでお願いします。"
     }
    },
    {
     "h": "你少说两句吧。",
     "p": "Nǐ shǎo shuō liǎng jù ba.",
     "t": {
      "en": "Say less for once.",
      "ko": "말 좀 줄여요.",
      "es": "Habla un poco menos.",
      "ja": "少し黙ってなさい。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-294",
   "level": "daily",
   "formula": "[Verb] + 快 + 点",
   "pinyin": "[Verb] + kuài diǎn",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Do it a bit faster.",
    "ko": "조금 빨리 ~해요.",
    "es": "Hazlo más deprisa.",
    "ja": "もっと速く〜して。"
   },
   "ex": [
    {
     "h": "走快点，要迟到了。",
     "p": "Zǒu kuài diǎn, yào chídào le.",
     "t": {
      "en": "Walk faster, we'll be late.",
      "ko": "빨리 걸어요, 지각하겠어요.",
      "es": "Camina más rápido, llegaremos tarde.",
      "ja": "早く歩いて、遅れるよ。"
     }
    },
    {
     "h": "说快点，我没时间了。",
     "p": "Shuō kuài diǎn, wǒ méi shíjiān le.",
     "t": {
      "en": "Speak faster, I don't have time.",
      "ko": "빨리 말해요, 시간 없어요.",
      "es": "Habla más rápido, no tengo tiempo.",
      "ja": "早く話して、時間がない。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-295",
   "level": "daily",
   "formula": "[Verb] + 慢 + 点",
   "pinyin": "[Verb] + màn diǎn",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Do it a bit slower.",
    "ko": "조금 천천히 ~해요.",
    "es": "Hazlo más despacio.",
    "ja": "もっとゆっくり〜して。"
   },
   "ex": [
    {
     "h": "开车慢点，安全第一。",
     "p": "Kāichē màn diǎn, ānquán dì-yī.",
     "t": {
      "en": "Drive slower, safety first.",
      "ko": "운전 천천히 해요, 안전 제일.",
      "es": "Conduce más despacio, la seguridad es lo primero.",
      "ja": "運転はゆっくり、安全第一。"
     }
    },
    {
     "h": "吃药慢点，别噎着。",
     "p": "Chī yào màn diǎn, bié yēzhe.",
     "t": {
      "en": "Eat slower, don't choke.",
      "ko": "약 천천히 먹어요, 목에 걸리지 않게요.",
      "es": "Come más despacio, no te atragantes.",
      "ja": "薬をゆっくり飲んで、むせないで。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-296",
   "level": "daily",
   "formula": "别 + [Verb] + 那么 + [Adj]",
   "pinyin": "bié + [Verb] + nàme + [Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Adj",
    "es": "Rellena el hueco con tus palabras: Verb、Adj",
    "ja": "空欄に自分の言葉を入れる：Verb、Adj"
   },
   "nuance": {
    "en": "Don't be so ...",
    "ko": "그렇게 ~하지 마세요.",
    "es": "No seas tan...",
    "ja": "そんなに〜しないで。"
   },
   "ex": [
    {
     "h": "别走那么快，我跟不上。",
     "p": "Bié zǒu nàme kuài, wǒ gēn bú shàng.",
     "t": {
      "en": "Don't walk so fast, I can't keep up.",
      "ko": "그렇게 빨리 걷지 마세요, 못 따라가요.",
      "es": "No camines tan rápido, no puedo seguirte.",
      "ja": "そんなに速く歩かないで、ついていけない。"
     }
    },
    {
     "h": "别吃那么急，对胃不好。",
     "p": "Bié chī nàme jí, duì wèi bù hǎo.",
     "t": {
      "en": "Don't eat so fast, it's bad for your stomach.",
      "ko": "그렇게 급하게 먹지 마세요, 위에 안 좋아요.",
      "es": "No comas tan deprisa, es malo para el estómago.",
      "ja": "そんなに急いで食べないで、胃に悪い。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-297",
   "level": "daily",
   "formula": "别 + [Verb] + 太 + [Adj]",
   "pinyin": "bié + [Verb] + tài + [Adj]",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Adj",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Adj",
    "es": "Rellena el hueco con tus palabras: Verb、Adj",
    "ja": "空欄に自分の言葉を入れる：Verb、Adj"
   },
   "nuance": {
    "en": "Don't do it too ...",
    "ko": "너무 ~하지 마세요.",
    "es": "No lo hagas demasiado...",
    "ja": "あまり〜しすぎないで。"
   },
   "ex": [
    {
     "h": "别吃太多，会不舒服。",
     "p": "Bié chī tài duō, huì bù shūfu.",
     "t": {
      "en": "Don't eat too much, you'll feel unwell.",
      "ko": "너무 많이 먹지 마세요, 속이 불편해요.",
      "es": "No comas demasiado, te sentará mal.",
      "ja": "食べすぎないで、具合が悪くなるよ。"
     }
    },
    {
     "h": "别熬夜太晚。",
     "p": "Bié áoyè tài wǎn.",
     "t": {
      "en": "Don't stay up too late.",
      "ko": "너무 늦게까지 깨 있지 마세요.",
      "es": "No te quedes hasta muy tarde despierto.",
      "ja": "あまり遅くまで起きていないで。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-298",
   "level": "daily",
   "formula": "[Verb] + 起来 + 就 + [Verb]",
   "pinyin": "[Verb] + qǐlái + jiù + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb、Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb、Verb",
    "es": "Rellena el hueco con tus palabras: Verb、Verb",
    "ja": "空欄に自分の言葉を入れる：Verb、Verb"
   },
   "nuance": {
    "en": "Once you start doing it, you just...",
    "ko": "~하기 시작하면 그냥 ~해요.",
    "es": "En cuanto empiezas a..., ...",
    "ja": "〜し始めると、すぐ〜する。"
   },
   "ex": [
    {
     "h": "他吃起来就停不下来。",
     "p": "Tā chī qǐlái jiù tíng bù xiàlái.",
     "t": {
      "en": "Once he starts eating he can't stop.",
      "ko": "그는 먹기 시작하면 멈추지 못해요.",
      "es": "Cuando empieza a comer, no para.",
      "ja": "彼は食べ始めると止まらない。"
     }
    },
    {
     "h": "这个手机用起来很方便。",
     "p": "Zhège shǒujī yòng qǐlái jiù fāngbiàn.",
     "t": {
      "en": "This phone is just so easy to use once you start.",
      "ko": "이 휴대폰은 쓰기 시작하면 아주 편해요.",
      "es": "Este móvil es muy fácil de usar.",
      "ja": "このスマホは使い始めるととても便利。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-299",
   "level": "daily",
   "formula": "[Noun] + 是 + [Noun]，[Noun] + 是 + [Noun]",
   "pinyin": "[Noun] + shì + [Noun], [Noun] + shì + [Noun]",
   "slot": {
    "en": "Fill the slot with your own words: Noun、Noun、Noun、Noun",
    "ko": "빈칸에 알맞은 말을 넣으세요: Noun、Noun、Noun、Noun",
    "es": "Rellena el hueco con tus palabras: Noun、Noun、Noun、Noun",
    "ja": "空欄に自分の言葉を入れる：Noun、Noun、Noun、Noun"
   },
   "nuance": {
    "en": "X is X, Y is Y (keep them distinct).",
    "ko": "~은 ~이고, ~은 ~이다.",
    "es": "X es X, Y es Y.",
    "ja": "〜は〜、〜は〜だ。"
   },
   "ex": [
    {
     "h": "工作归工作，生活归生活。",
     "p": "Gōngzuò guī gōngzuò, shēnghuó guī shēnghuó.",
     "t": {
      "en": "Work is work, and life is life.",
      "ko": "일은 일이고 생활은 생활이에요.",
      "es": "El trabajo es el trabajo y la vida es la vida.",
      "ja": "仕事は仕事、生活は生活だ。"
     }
    },
    {
     "h": "你是你，他是他，别混在一起。",
     "p": "Nǐ shì nǐ, tā shì tā, bié hùn zài yìqǐ.",
     "t": {
      "en": "You're you and he's he — don't mix them up.",
      "ko": "너는 너고 그는 그야, 섞지 마.",
      "es": "Tú eres tú y él es él, no los mezcles.",
      "ja": "君は君、彼は彼、混同しないで。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-300",
   "level": "daily",
   "formula": "一半是 + [A]，一半是 + [B]",
   "pinyin": "yíbàn shì + [A], yíbàn shì + [B]",
   "slot": {
    "en": "Fill the slot with your own words: A、B",
    "ko": "빈칸에 알맞은 말을 넣으세요: A、B",
    "es": "Rellena el hueco con tus palabras: A、B",
    "ja": "空欄に自分の言葉を入れる：A、B"
   },
   "nuance": {
    "en": "Half is A, half is B.",
    "ko": "절반은 ~이고 절반은 ~이다.",
    "es": "Mitad A, mitad B.",
    "ja": "半分は〜で、半分は〜だ。"
   },
   "ex": [
    {
     "h": "这个成绩一半是努力，一半是运气。",
     "p": "Zhège chéngjì yíbàn shì nǔlì, yíbàn shì yùnqi.",
     "t": {
      "en": "Half this result is effort, half is luck.",
      "ko": "이 성적은 절반은 노력이고 절반은 운이에요.",
      "es": "Este resultado es mitad esfuerzo, mitad suerte.",
      "ja": "この成績は半分努力、半分運だ。"
     }
    },
    {
     "h": "这道菜一半是甜，一半是辣。",
     "p": "Zhè dào cài yíbàn shì tián, yíbàn shì là.",
     "t": {
      "en": "This dish is half sweet, half spicy.",
      "ko": "이 요리는 절반은 달고 절반은 매워요.",
      "es": "Este plato es mitad dulce, mitad picante.",
      "ja": "この料理は半分甘くて、半分辛い。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-301",
   "level": "daily",
   "formula": "麻烦你了",
   "pinyin": "Máfan nǐ le",
   "slot": {
    "en": "Fill the slot with your own words: 麻烦你了",
    "ko": "빈칸에 알맞은 말을 넣으세요: 麻烦你了",
    "es": "Rellena el hueco con tus palabras: 麻烦你了",
    "ja": "空欄に自分の言葉を入れる：麻烦你了"
   },
   "nuance": {
    "en": "Thanks for the trouble (to a peer).",
    "ko": "수고 끼쳐 고맙다고 해요.",
    "es": "Gracias por la molestia.",
    "ja": "手間をかけてありがとう。"
   },
   "ex": [
    {
     "h": "这件事麻烦你了。",
     "p": "Zhè jiàn shì máfan nǐ le.",
     "t": {
      "en": "Thanks for your help with this.",
      "ko": "이 일 수고 끼쳐 줘서 고마워요.",
      "es": "Gracias por tu ayuda con esto.",
      "ja": "この件、手間をかけさせてしまってありがとう。"
     }
    },
    {
     "h": "帮我拿一下，麻烦你了。",
     "p": "Bāng wǒ ná yíxià, máfan nǐ le.",
     "t": {
      "en": "Please hold this for me — thanks a lot.",
      "ko": "이거 좀 들어 줘, 수고했어.",
      "es": "Sujétame esto, gracias.",
      "ja": "ちょっと持って、ありがとう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-302",
   "level": "daily",
   "formula": "辛苦你了",
   "pinyin": "Xīnkǔ nǐ le",
   "slot": {
    "en": "Fill the slot with your own words: 辛苦你了",
    "ko": "빈칸에 알맞은 말을 넣으세요: 辛苦你了",
    "es": "Rellena el hueco con tus palabras: 辛苦你了",
    "ja": "空欄に自分の言葉を入れる：辛苦你了"
   },
   "nuance": {
    "en": "Thank you for your hard work.",
    "ko": "수고 많았다고 말해요.",
    "es": "Has trabajado duro, gracias.",
    "ja": "お疲れさまです。"
   },
   "ex": [
    {
     "h": "这么晚还来，辛苦你了。",
     "p": "Zhème wǎn hái lái, xīnkǔ nǐ le.",
     "t": {
      "en": "Coming so late — thank you for your hard work.",
      "ko": "이렇게 늦게까지 와 줘서 수고 많았어요.",
      "es": "Gracias por venir tan tarde.",
      "ja": "こんな遅くに来てくれて、お疲れさまです。"
     }
    },
    {
     "h": "跑了一天，辛苦你了。",
     "p": "Pǎole yì tiān, xīnkǔ nǐ le.",
     "t": {
      "en": "Running around all day — thanks for the effort.",
      "ko": "하루 종일 뛰어다니느라 수고 많았어요.",
      "es": "Un día entero de ajetreo, gracias.",
      "ja": "一日走り回ってお疲れさまです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-303",
   "level": "daily",
   "formula": "太客气了吧",
   "pinyin": "Tài kèqi le ba",
   "slot": {
    "en": "Fill the slot with your own words: 太客气了吧",
    "ko": "빈칸에 알맞은 말을 넣으세요: 太客气了吧",
    "es": "Rellena el hueco con tus palabras: 太客气了吧",
    "ja": "空欄に自分の言葉を入れる：太客气了吧"
   },
   "nuance": {
    "en": "You're being too polite!",
    "ko": "너무 겸손하시네요!",
    "es": "¡Qué cortés eres!",
    "ja": "ご丁寧すぎますよ。"
   },
   "ex": [
    {
     "h": "你怎么还带礼物，太客气了吧。",
     "p": "Nǐ zěnme hái dài lǐwù, tài kèqi le ba.",
     "t": {
      "en": "You even brought a gift — you're too kind!",
      "ko": "선물까지 챙겨 오다니, 너무 그러시네요.",
      "es": "Incluso traes regalo, ¡qué cortesía!",
      "ja": "プレゼントまで持ってくるなんて、ご丁寧すぎますよ。"
     }
    },
    {
     "h": "不用送我，太客气了吧。",
     "p": "Búyòng sòng wǒ, tài kèqi le ba.",
     "t": {
      "en": "No need to see me off — you're too kind.",
      "ko": "배웅 안 해도 돼요, 너무 그러시네요.",
      "es": "No hace falta que me acompañes, ¡qué cortesía!",
      "ja": "見送りはいいですよ、ご丁寧すぎます。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-304",
   "level": "daily",
   "formula": "不用谢",
   "pinyin": "Búyòng xiè",
   "slot": {
    "en": "Fill the slot with your own words: 不用谢",
    "ko": "빈칸에 알맞은 말을 넣으세요: 不用谢",
    "es": "Rellena el hueco con tus palabras: 不用谢",
    "ja": "空欄に自分の言葉を入れる：不用谢"
   },
   "nuance": {
    "en": "Don't mention it.",
    "ko": "천만에요.",
    "es": "No hay de qué.",
    "ja": "どういたしまして。"
   },
   "ex": [
    {
     "h": "不用谢，小事一桩。",
     "p": "Búyòng xiè, xiǎoshì yì zhuāng.",
     "t": {
      "en": "No need to thank me — it was nothing.",
      "ko": "천만에요, 별일 아니에요.",
      "es": "No hay de qué, fue un detalle.",
      "ja": "どういたしまして、大したことないです。"
     }
    },
    {
     "h": "不用谢，应该的。",
     "p": "Búyòng xiè, yīnggāi de.",
     "t": {
      "en": "No need to thank me — it's my duty.",
      "ko": "천만에요, 당연한 거죠.",
      "es": "No hay de qué, es lo que toca.",
      "ja": "どういたしまして、当然です。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-305",
   "level": "daily",
   "formula": "不客气",
   "pinyin": "Bú kèqi",
   "slot": {
    "en": "Fill the slot with your own words: 不客气",
    "ko": "빈칸에 알맞은 말을 넣으세요: 不客气",
    "es": "Rellena el hueco con tus palabras: 不客气",
    "ja": "空欄に自分の言葉を入れる：不客气"
   },
   "nuance": {
    "en": "You're welcome.",
    "ko": "사양하지 마세요.",
    "es": "De nada.",
    "ja": "どういたしまして。"
   },
   "ex": [
    {
     "h": "不客气，欢迎下次再来。",
     "p": "Bú kèqi, huānyíng xià cì zài lái.",
     "t": {
      "en": "You're welcome — come again next time.",
      "ko": "천만에요, 다음에 또 오세요.",
      "es": "De nada, vuelva cuando quiera.",
      "ja": "どういたしまして、またどうぞ。"
     }
    },
    {
     "h": "举手之劳，不客气。",
     "p": "Jǔshǒu zhī láo, bú kèqi.",
     "t": {
      "en": "It was a small thing — you're welcome.",
      "ko": "별거 아니에요, 천만에요.",
      "es": "Fue poca cosa, de nada.",
      "ja": "大したことないです、どういたしまして。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-306",
   "level": "daily",
   "formula": "没事儿",
   "pinyin": "Méi shìr",
   "slot": {
    "en": "Fill the slot with your own words: 没事儿",
    "ko": "빈칸에 알맞은 말을 넣으세요: 没事儿",
    "es": "Rellena el hueco con tus palabras: 没事儿",
    "ja": "空欄に自分の言葉を入れる：没事儿"
   },
   "nuance": {
    "en": "It's nothing / no problem.",
    "ko": "별일 아니에요.",
    "es": "No pasa nada.",
    "ja": "大丈夫ですよ。"
   },
   "ex": [
    {
     "h": "不好意思碰到你了。没事儿。",
     "p": "Bù hǎoyìsi pèngdào nǐ le. Méi shìr.",
     "t": {
      "en": "Sorry I bumped into you. No problem.",
      "ko": "부딪혀서 죄송해요. 별일 아니에요.",
      "es": "Perdón por chocar contigo. No pasa nada.",
      "ja": "ぶつかってごめんなさい。大丈夫ですよ。"
     }
    },
    {
     "h": "让你担心了。没事儿。",
     "p": "Ràng nǐ dānxīn le. Méi shìr.",
     "t": {
      "en": "Sorry to worry you. It's nothing.",
      "ko": "걱정 끼쳐서 미안해요. 별일 아니에요.",
      "es": "Perdona la preocupación. No es nada.",
      "ja": "心配かけてごめんなさい。大丈夫ですよ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-307",
   "level": "daily",
   "formula": "没关系",
   "pinyin": "Méi guānxi",
   "slot": {
    "en": "Fill the slot with your own words: 没关系",
    "ko": "빈칸에 알맞은 말을 넣으세요: 没关系",
    "es": "Rellena el hueco con tus palabras: 没关系",
    "ja": "空欄に自分の言葉を入れる：没关系"
   },
   "nuance": {
    "en": "It doesn't matter.",
    "ko": "괜찮아요.",
    "es": "No importa.",
    "ja": "気にしないでください。"
   },
   "ex": [
    {
     "h": "迟到了没关系，别着急。",
     "p": "Chídào le méi guānxi, bié zháojí.",
     "t": {
      "en": "Being late doesn't matter — don't rush.",
      "ko": "늦어도 괜찮아요, 서두르지 마세요.",
      "es": "No pasa nada si llegas tarde, no te agobies.",
      "ja": "遅れても大丈夫、慌てないで。"
     }
    },
    {
     "h": "弄脏了没关系，可以洗。",
     "p": "Nòngzāng le méi guānxi, kěyǐ xǐ.",
     "t": {
      "en": "No pasa nada si se manchó, se puede lavar.",
      "ko": "더러워져도 괜찮아, 빨면 돼.",
      "es": "汚れても大丈夫、洗えばいい。",
      "ja": "汚れても大丈夫、洗えばいいです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-308",
   "level": "daily",
   "formula": "不好意思 + [Verb]",
   "pinyin": "Bù hǎoyìsi + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Sorry to ... (lightly).",
    "ko": "~해서 죄송해요.",
    "es": "Perdón por...",
    "ja": "〜してすみません。"
   },
   "ex": [
    {
     "h": "不好意思，让你久等了。",
     "p": "Bù hǎoyìsi, wǒ lái wǎn le.",
     "t": {
      "en": "Sorry I'm late.",
      "ko": "죄송해요, 늦었어요.",
      "es": "Perdón por llegar tarde.",
      "ja": "すみません、遅れました。"
     }
    },
    {
     "h": "不好意思，我走错门了。",
     "p": "Bù hǎoyìsi, dǎrǎo yíxià.",
     "t": {
      "en": "Excuse me for interrupting.",
      "ko": "죄송하지만 잠깐 실례할게요.",
      "es": "Perdón por interrumpir.",
      "ja": "すみません、少しお邪魔します。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-309",
   "level": "daily",
   "formula": "谢谢你 + [Verb]",
   "pinyin": "Xièxie nǐ + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Thank you for doing....",
    "ko": "~해 줘서 고마워요.",
    "es": "Gracias por...",
    "ja": "〜してくれてありがとう。"
   },
   "ex": [
    {
     "h": "谢谢你帮我。",
     "p": "Xièxie nǐ bāng wǒ.",
     "t": {
      "en": "Thanks for helping me.",
      "ko": "도와줘서 고마워.",
      "es": "Gracias por ayudarme.",
      "ja": "手伝ってくれてありがとう。"
     }
    },
    {
     "h": "谢谢你请我吃饭。",
     "p": "Xièxie nǐ qǐng wǒ chīfàn.",
     "t": {
      "en": "Thanks for treating me to a meal.",
      "ko": "밥 사 줘서 고마워.",
      "es": "Gracias por invitarme a comer.",
      "ja": "ご飯をごちそうしてくれてありがとう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-310",
   "level": "daily",
   "formula": "幸好有你",
   "pinyin": "Xìnghǎo yǒu nǐ",
   "slot": {
    "en": "Fill the slot with your own words: 幸好有你",
    "ko": "빈칸에 알맞은 말을 넣으세요: 幸好有你",
    "es": "Rellena el hueco con tus palabras: 幸好有你",
    "ja": "空欄に自分の言葉を入れる：幸好有你"
   },
   "nuance": {
    "en": "Thank goodness you were there.",
    "ko": "네가 있어서 다행이야.",
    "es": "Menos mal que estabas tú.",
    "ja": "あなたがいてくれてよかった。"
   },
   "ex": [
    {
     "h": "幸好有你帮忙，不然来不及。",
     "p": "Xìnghǎo yǒu nǐ bāngmáng, bùrán láibují.",
     "t": {
      "en": "Thank goodness you helped, or we'd have been too late.",
      "ko": "도와줘서 다행이야, 안 그랬으면 못 했어.",
      "es": "Menos mal que ayudaste, si no, no habría dado tiempo.",
      "ja": "手伝ってくれてよかった、でないと間に合わなかった。"
     }
    },
    {
     "h": "幸好有你在，我才不紧张。",
     "p": "Xìnghǎo yǒu nǐ zài, wǒ cái bù jǐnzhāng.",
     "t": {
      "en": "I wasn't nervous only because you were there.",
      "ko": "네가 있어서 긴장 안 했어.",
      "es": "Solo no me puse nervioso porque estabas tú.",
      "ja": "あなたがいてくれたから緊張しなかった。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-311",
   "level": "daily",
   "formula": "真不好意思",
   "pinyin": "Zhēn bù hǎoyìsi",
   "slot": {
    "en": "Fill the slot with your own words: 真不好意思",
    "ko": "빈칸에 알맞은 말을 넣으세요: 真不好意思",
    "es": "Rellena el hueco con tus palabras: 真不好意思",
    "ja": "空欄に自分の言葉を入れる：真不好意思"
   },
   "nuance": {
    "en": "I'm really sorry.",
    "ko": "정말 죄송해요.",
    "es": "Lo siento de verdad.",
    "ja": "本当に申し訳ありません。"
   },
   "ex": [
    {
     "h": "让你等了这么久，真不好意思。",
     "p": "Ràng nǐ děngle zhème jiǔ, zhēn bù hǎoyìsi.",
     "t": {
      "en": "Sorry to keep you waiting so long.",
      "ko": "이렇게 오래 기다리게 해서 정말 죄송해요.",
      "es": "Perdona por hacerte esperar tanto.",
      "ja": "こんなに待たせてしまい、本当に申し訳ありません。"
     }
    },
    {
     "h": "这次帮不上忙，真不好意思。",
     "p": "Zhè cì bāng bú shàng máng, zhēn bù hǎoyìsi.",
     "t": {
      "en": "Sorry I couldn't be of help this time.",
      "ko": "이번엔 도움이 못 돼서 정말 죄송해요.",
      "es": "Lo siento por no haber podido ayudar.",
      "ja": "今回は手伝えず、本当に申し訳ありません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-312",
   "level": "daily",
   "formula": "抱歉，[Sentence]",
   "pinyin": "Bàoqiàn, [Sentence]",
   "slot": {
    "en": "Fill the slot with your own words: Sentence",
    "ko": "빈칸에 알맞은 말을 넣으세요: Sentence",
    "es": "Rellena el hueco con tus palabras: Sentence",
    "ja": "空欄に自分の言葉を入れる：Sentence"
   },
   "nuance": {
    "en": "Sorry, ...",
    "ko": "죄송합니다, ~.",
    "es": "Lo siento, ...",
    "ja": "申し訳ありません、…"
   },
   "ex": [
    {
     "h": "抱歉，我来晚了。",
     "p": "Bàoqiàn, wǒ lái wǎn le.",
     "t": {
      "en": "Sorry, I'm late.",
      "ko": "죄송합니다, 늦었습니다.",
      "es": "Lo siento, llego tarde.",
      "ja": "申し訳ありません、遅れました。"
     }
    },
    {
     "h": "抱歉，这里不能停车。",
     "p": "Bàoqiàn, zhèlǐ bù néng tíngchē.",
     "t": {
      "en": "Sorry, you can't park here.",
      "ko": "죄송합니다, 여기 주차는 안 됩니다.",
      "es": "Lo siento, aquí no se puede aparcar.",
      "ja": "申し訳ありません、ここは駐車できません。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-313",
   "level": "daily",
   "formula": "请您 + [Verb]",
   "pinyin": "Qǐng nín + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Please do something (formal).",
    "ko": "~해 주십시오.",
    "es": "Por favor, haga...",
    "ja": "〜してください。"
   },
   "ex": [
    {
     "h": "请您稍等一下。",
     "p": "Qǐng nín shāo děng yíxià.",
     "t": {
      "en": "Please wait a moment.",
      "ko": "잠시만 기다려 주십시오.",
      "es": "Espere un momento, por favor.",
      "ja": "少々お待ちください。"
     }
    },
    {
     "h": "请您在这里签字。",
     "p": "Qǐng nín zài zhèlǐ qiānzì.",
     "t": {
      "en": "Please sign here.",
      "ko": "여기에 서명해 주십시오.",
      "es": "Firme aquí, por favor.",
      "ja": "こちらにご署名ください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-314",
   "level": "daily",
   "formula": "劳驾 + [Verb]",
   "pinyin": "Láojià + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Excuse me, could you... (polite).",
    "ko": "수고스럽지만 ~해 주세요.",
    "es": "Haga el favor de...",
    "ja": "お手数ですが〜してください。"
   },
   "ex": [
    {
     "h": "劳驾让一下。",
     "p": "Láojià ràng yíxià.",
     "t": {
      "en": "Excuse me, may I get past?",
      "ko": "실례합니다, 좀 비켜 주세요.",
      "es": "Con permiso, déjeme pasar.",
      "ja": "すみません、通してください。"
     }
    },
    {
     "h": "劳驾帮我拍张照。",
     "p": "Láojià bāng wǒ pāi zhāng zhào.",
     "t": {
      "en": "Would you mind taking a photo for me?",
      "ko": "수고스럽지만 사진 좀 찍어 주세요.",
      "es": "¿Me haría el favor de hacerme una foto?",
      "ja": "お手数ですが写真を撮ってもらえますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-315",
   "level": "daily",
   "formula": "能不能麻烦你 + [Verb]",
   "pinyin": "Néng bù néng máfan nǐ + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Could I trouble you to...",
    "ko": "수고스럽겠지만 ~해 줄 수 있어요?",
    "es": "¿Podría molestarte en...?",
    "ja": "お手数ですが〜してもらえますか。"
   },
   "ex": [
    {
     "h": "能不能麻烦你帮我带一下？",
     "p": "Néng bù néng máfan nǐ bāng wǒ dài yíxià?",
     "t": {
      "en": "Could I trouble you to bring it for me?",
      "ko": "수고스럽지만 좀 맡아 줄 수 있어요?",
      "es": "¿Podría pedirte que me lo traigas?",
      "ja": "お手数ですが持ってきてもらえますか。"
     }
    },
    {
     "h": "能不能麻烦你早一点来？",
     "p": "Néng bù néng máfan nǐ zǎo yìdiǎn lái?",
     "t": {
      "en": "Could I trouble you to come a bit earlier?",
      "ko": "수고스럽지만 좀 일찍 와 줄 수 있어요?",
      "es": "¿Podrías venir un poco antes?",
      "ja": "少し早く来てもらえますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-316",
   "level": "daily",
   "formula": "你有空吗？",
   "pinyin": "Nǐ yǒu kòng ma?",
   "slot": {
    "en": "Fill the slot with your own words: 你有空吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 你有空吗？",
    "es": "Rellena el hueco con tus palabras: 你有空吗？",
    "ja": "空欄に自分の言葉を入れる：你有空吗？"
   },
   "nuance": {
    "en": "Do you have time?",
    "ko": "시간 있어요?",
    "es": "¿Tienes tiempo?",
    "ja": "時間ありますか。"
   },
   "ex": [
    {
     "h": "明天下午你有空吗？",
     "p": "Míngtiān xiàwǔ nǐ yǒu kòng ma?",
     "t": {
      "en": "Do you have time tomorrow afternoon?",
      "ko": "내일 오후에 시간 있어요?",
      "es": "¿Tienes tiempo mañana por la tarde?",
      "ja": "明日の午後は時間がありますか。"
     }
    },
    {
     "h": "周末你有空吗？一起吃饭。",
     "p": "Zhōumò nǐ yǒu kòng ma? Yìqǐ chīfàn.",
     "t": {
      "en": "Do you have time this weekend? Let's eat together.",
      "ko": "주말에 시간 있어요? 같이 밥 먹어요.",
      "es": "¿Tienes tiempo el fin de semana? Comamos juntos.",
      "ja": "週末は空いていますか？一緒にご飯を食べましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-317",
   "level": "daily",
   "formula": "你有时间吗？",
   "pinyin": "Nǐ yǒu shíjiān ma?",
   "slot": {
    "en": "Fill the slot with your own words: 你有时间吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 你有时间吗？",
    "es": "Rellena el hueco con tus palabras: 你有时间吗？",
    "ja": "空欄に自分の言葉を入れる：你有时间吗？"
   },
   "nuance": {
    "en": "Do you have time?",
    "ko": "시간 돼요?",
    "es": "¿Tienes tiempo?",
    "ja": "時間はありますか。"
   },
   "ex": [
    {
     "h": "你今晚有时间吗？",
     "p": "Nǐ jīnwǎn yǒu shíjiān ma?",
     "t": {
      "en": "Do you have time tonight?",
      "ko": "오늘 밤에 시간 있어요?",
      "es": "¿Tienes tiempo esta noche?",
      "ja": "今夜時間はありますか。"
     }
    },
    {
     "h": "你有时间帮我看看吗？",
     "p": "Nǐ yǒu shíjiān bāng wǒ kànkan ma?",
     "t": {
      "en": "Do you have time to take a look for me?",
      "ko": "시간 되면 좀 봐 줄 수 있어요?",
      "es": "¿Tienes tiempo de echarle un vistazo?",
      "ja": "時間があれば見てもらえますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-318",
   "level": "daily",
   "formula": "改天 + [Verb]",
   "pinyin": "Gǎitiān + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Another day...",
    "ko": "다음에 ~해요.",
    "es": "Otro día...",
    "ja": "また今度〜しましょう。"
   },
   "ex": [
    {
     "h": "改天一起吃饭吧。",
     "p": "Gǎitiān yìqǐ chīfàn ba.",
     "t": {
      "en": "Let's have dinner together another day.",
      "ko": "다음에 같이 밥 먹어요.",
      "es": "Comamos juntos otro día.",
      "ja": "また今度一緒にご飯を食べましょう。"
     }
    },
    {
     "h": "改天再聊。",
     "p": "Gǎitiān zài liáo.",
     "t": {
      "en": "Let's talk another day.",
      "ko": "다음에 또 이야기해요.",
      "es": "Lo hablamos otro día.",
      "ja": "また今度お話ししましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-319",
   "level": "daily",
   "formula": "下次 + [Verb]",
   "pinyin": "Xià cì + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Next time...",
    "ko": "다음에 ~해요.",
    "es": "La próxima vez...",
    "ja": "次回〜しましょう。"
   },
   "ex": [
    {
     "h": "下次我请你。",
     "p": "Xià cì wǒ qǐng nǐ.",
     "t": {
      "en": "Next time it's my treat.",
      "ko": "다음에는 제가 살게요.",
      "es": "La próxima vez invito yo.",
      "ja": "次は私がおごります。"
     }
    },
    {
     "h": "下次早点来。",
     "p": "Xià cì zǎo diǎn lái.",
     "t": {
      "en": "Come earlier next time.",
      "ko": "다음에 일찍 와요.",
      "es": "Ven más temprano la próxima vez.",
      "ja": "次は早めに来てください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-320",
   "level": "daily",
   "formula": "有空 + [Verb] + 吧",
   "pinyin": "Yǒu kòng + [Verb] + ba",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Let's do it when you have time.",
    "ko": "시간 될 때 ~해요.",
    "es": "Cuando tengas tiempo, ...",
    "ja": "時間があったら〜しましょう。"
   },
   "ex": [
    {
     "h": "有空来我家坐坐吧。",
     "p": "Yǒu kòng lái wǒ jiā zuòzuo ba.",
     "t": {
      "en": "Come by my place when you have time.",
      "ko": "시간 되면 우리 집에 놀러 와요.",
      "es": "Ven a casa cuando tengas tiempo.",
      "ja": "時間があったら家に遊びに来てください。"
     }
    },
    {
     "h": "有空一起去逛街吧。",
     "p": "Yǒu kòng yìqǐ qù guàngjiē ba.",
     "t": {
      "en": "Let's go shopping together when you have time.",
      "ko": "시간 되면 같이 쇼핑 가요.",
      "es": "Vamos de compras cuando tengas tiempo.",
      "ja": "時間があったら一緒に買い物に行きましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-321",
   "level": "daily",
   "formula": "咱们 + [Verb] + 吧",
   "pinyin": "Zánmen + [Verb] + ba",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Let's ... (including the listener).",
    "ko": "우리 ~해요.",
    "es": "Vamos a... (incluyéndote).",
    "ja": "私たちで〜しましょう。"
   },
   "ex": [
    {
     "h": "咱们走吧。",
     "p": "Zánmen zǒu ba.",
     "t": {
      "en": "Let's go.",
      "ko": "우리 가요.",
      "es": "Vámonos.",
      "ja": "私たちで行きましょう。"
     }
    },
    {
     "h": "咱们一起想办法。",
     "p": "Zánmen yìqǐ xiǎng bànfǎ.",
     "t": {
      "en": "Let's think of a way together.",
      "ko": "우리 같이 방법을 생각해 봐요.",
      "es": "Pensemos una solución juntos.",
      "ja": "私たちで一緒に方法を考えましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-322",
   "level": "daily",
   "formula": "一起 + [Verb] + 吧",
   "pinyin": "Yìqǐ + [Verb] + ba",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Let's do it together.",
    "ko": "함께 ~해요.",
    "es": "Hagámoslo juntos.",
    "ja": "一緒に〜しましょう。"
   },
   "ex": [
    {
     "h": "一起去看电影吧。",
     "p": "Yìqǐ qù kàn diànyǐng ba.",
     "t": {
      "en": "Let's go see a movie together.",
      "ko": "같이 영화 보러 가요.",
      "es": "Vamos juntos al cine.",
      "ja": "一緒に映画を見に行きましょう。"
     }
    },
    {
     "h": "一起拍张照吧。",
     "p": "Yìqǐ pāi zhāng zhào ba.",
     "t": {
      "en": "Let's take a photo together.",
      "ko": "같이 사진 한 장 찍어요.",
      "es": "Hagámonos una foto juntos.",
      "ja": "一緒に写真を撮りましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-323",
   "level": "daily",
   "formula": "你说得对",
   "pinyin": "Nǐ shuō de duì",
   "slot": {
    "en": "Fill the slot with your own words: 你说得对",
    "ko": "빈칸에 알맞은 말을 넣으세요: 你说得对",
    "es": "Rellena el hueco con tus palabras: 你说得对",
    "ja": "空欄に自分の言葉を入れる：你说得对"
   },
   "nuance": {
    "en": "You're right.",
    "ko": "네 말이 맞아요.",
    "es": "Tienes razón.",
    "ja": "あなたの言う通りです。"
   },
   "ex": [
    {
     "h": "你说得对，我没想到。",
     "p": "Nǐ shuō de duì, wǒ méi xiǎngdào.",
     "t": {
      "en": "You're right, I hadn't thought of it.",
      "ko": "네 말이 맞아요, 생각 못 했어요.",
      "es": "Tienes razón, no lo había pensado.",
      "ja": "おっしゃる通りです、思いつきませんでした。"
     }
    },
    {
     "h": "你说得对，我们早点出发。",
     "p": "Nǐ shuō de duì, wǒmen zǎo diǎn chūfā.",
     "t": {
      "en": "You're right — let's set off earlier.",
      "ko": "네 말이 맞아요, 일찍 출발해요.",
      "es": "Tienes razón, salgamos antes.",
      "ja": "その通り、早めに出発しましょう。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-324",
   "level": "daily",
   "formula": "我说得对吗？",
   "pinyin": "Wǒ shuō de duì ma?",
   "slot": {
    "en": "Fill the slot with your own words: 我说得对吗？",
    "ko": "빈칸에 알맞은 말을 넣으세요: 我说得对吗？",
    "es": "Rellena el hueco con tus palabras: 我说得对吗？",
    "ja": "空欄に自分の言葉を入れる：我说得对吗？"
   },
   "nuance": {
    "en": "Am I right?",
    "ko": "제 말이 맞아요?",
    "es": "¿Tengo razón?",
    "ja": "私の言うことは合っていますか。"
   },
   "ex": [
    {
     "h": "我说得对吗？你可以补充。",
     "p": "Wǒ shuō de duì ma? Nǐ kěyǐ bǔchōng.",
     "t": {
      "en": "Am I right? You can add more.",
      "ko": "제 말이 맞나요? 보충해도 돼요.",
      "es": "¿Tengo razón? Puedes añadir.",
      "ja": "私の言うことは合っていますか？補足してください。"
     }
    },
    {
     "h": "我是这么理解的，我说得对吗？",
     "p": "Wǒ shì zhème lǐjiě de, wǒ shuō de duì ma?",
     "t": {
      "en": "That's how I understand it — am I right?",
      "ko": "저는 이렇게 이해했는데, 제 말이 맞나요?",
      "es": "Eso es lo que entiendo, ¿tengo razón?",
      "ja": "そう理解しましたが、合っていますか。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-325",
   "level": "daily",
   "formula": "你看着办吧",
   "pinyin": "Nǐ kànzhe bàn ba",
   "slot": {
    "en": "Fill the slot with your own words: 你看着办吧",
    "ko": "빈칸에 알맞은 말을 넣으세요: 你看着办吧",
    "es": "Rellena el hueco con tus palabras: 你看着办吧",
    "ja": "空欄に自分の言葉を入れる：你看着办吧"
   },
   "nuance": {
    "en": "You decide / do it as you see fit.",
    "ko": "알아서 하세요.",
    "es": "Hazlo como veas.",
    "ja": "あなたの判断でやってください。"
   },
   "ex": [
    {
     "h": "这些事你看着办吧。",
     "p": "Zhèxiē shì nǐ kànzhe bàn ba.",
     "t": {
      "en": "Handle these things as you see fit.",
      "ko": "이 일들은 알아서 처리하세요.",
      "es": "Encárgate de esto como veas.",
      "ja": "この件はあなたの判断で進めてください。"
     }
    },
    {
     "h": "时间你看着办吧。",
     "p": "Shíjiān nǐ kànzhe bàn ba.",
     "t": {
      "en": "You decide on the time.",
      "ko": "시간은 알아서 정하세요.",
      "es": "Tú decides la hora.",
      "ja": "時間はご判断でどうぞ。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-326",
   "level": "daily",
   "formula": "随你 + [Verb] + 吧",
   "pinyin": "Suí nǐ + [Verb] + ba",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Do whatever you like.",
    "ko": "네 마음대로 ~해요.",
    "es": "Haz lo que quieras.",
    "ja": "好きなように〜しなさい。"
   },
   "ex": [
    {
     "h": "随你选吧。",
     "p": "Suí nǐ xuǎn ba.",
     "t": {
      "en": "Choose whichever you like.",
      "ko": "마음대로 골라요.",
      "es": "Elige lo que quieras.",
      "ja": "好きに選びなさい。"
     }
    },
    {
     "h": "随你安排吧。",
     "p": "Suí nǐ ānpái ba.",
     "t": {
      "en": "Arrange it as you like.",
      "ko": "마음대로 정하세요.",
      "es": "好きに決めていいですよ。",
      "ja": "Decídilo como quieras."
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-327",
   "level": "daily",
   "formula": "这顿我请客",
   "pinyin": "Zhè dùn wǒ qǐngkè",
   "slot": {
    "en": "Fill the slot with your own words: 这顿我请客",
    "ko": "빈칸에 알맞은 말을 넣으세요: 这顿我请客",
    "es": "Rellena el hueco con tus palabras: 这顿我请客",
    "ja": "空欄に自分の言葉を入れる：这顿我请客"
   },
   "nuance": {
    "en": "This meal is on me.",
    "ko": "이번 식사는 제가 낼게요.",
    "es": "Esta comida invito yo.",
    "ja": "この食事は私のおごりです。"
   },
   "ex": [
    {
     "h": "好久不见，这顿我请客。",
     "p": "Hǎojiǔ bújiàn, zhè dùn wǒ qǐngkè.",
     "t": {
      "en": "Long time no see — this meal is on me.",
      "ko": "오랜만이니 이번 식사는 제가 살게요.",
      "es": "Cuánto tiempo — esta comida invito yo.",
      "ja": "久しぶりなので、この食事は私がおごります。"
     }
    },
    {
     "h": "今天谢谢你帮忙，这顿我请客。",
     "p": "Jīntiān xièxie nǐ bāngmáng, zhè dùn wǒ qǐngkè.",
     "t": {
      "en": "Thanks for your help today — this meal is on me.",
      "ko": "오늘 도와줘서 고마워요, 이번 끼니는 제가 살게요.",
      "es": "Gracias por tu ayuda hoy, esta comida invito yo.",
      "ja": "今日は手伝ってくれてありがとう、この食事は私のおごりです。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-328",
   "level": "daily",
   "formula": "算我的",
   "pinyin": "Suàn wǒ de",
   "slot": {
    "en": "Fill the slot with your own words: 算我的",
    "ko": "빈칸에 알맞은 말을 넣으세요: 算我的",
    "es": "Rellena el hueco con tus palabras: 算我的",
    "ja": "空欄に自分の言葉を入れる：算我的"
   },
   "nuance": {
    "en": "Put it on my tab / it's on me.",
    "ko": "제가 낼게요.",
    "es": "Cuenta conmigo.",
    "ja": "私の分にしてください。"
   },
   "ex": [
    {
     "h": "这次的钱算我的。",
     "p": "Zhè cì de qián suàn wǒ de.",
     "t": {
      "en": "This time the cost is on me.",
      "ko": "이번 비용은 제가 낼게요.",
      "es": "Esta vez corre de mi cuenta.",
      "ja": "今回の費用は私持ちで。"
     }
    },
    {
     "h": "别争了，算我的。",
     "p": "Bié zhēng le, suàn wǒ de.",
     "t": {
      "en": "Stop arguing, it's on me.",
      "ko": "다투지 말고 제가 낼게요.",
      "es": "言い争わないで、私持ちで。",
      "ja": "No discutáis, corre de mi cuenta."
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-329",
   "level": "daily",
   "formula": "别客气",
   "pinyin": "Bié kèqi",
   "slot": {
    "en": "Fill the slot with your own words: 别客气",
    "ko": "빈칸에 알맞은 말을 넣으세요: 别客气",
    "es": "Rellena el hueco con tus palabras: 别客气",
    "ja": "空欄に自分の言葉を入れる：别客气"
   },
   "nuance": {
    "en": "Don't be shy / make yourself at home.",
    "ko": "사양하지 마세요.",
    "es": "No seas tan cortés.",
    "ja": "遠慮しないでください。"
   },
   "ex": [
    {
     "h": "别客气，多吃点。",
     "p": "Bié kèqi, duō chī diǎn.",
     "t": {
      "en": "Don't be shy — eat more.",
      "ko": "사양하지 말고 많이 드세요.",
      "es": "No seas cortés, come más.",
      "ja": "遠慮せずにたくさん食べてください。"
     }
    },
    {
     "h": "别客气，随便坐。",
     "p": "Bié kèqi, suíbiàn zuò.",
     "t": {
      "en": "Make yourself at home, sit anywhere.",
      "ko": "사양하지 말고 편하게 앉으세요.",
      "es": "No seas cortés, siéntate donde quieras.",
      "ja": "遠慮しないで、どうぞお座りください。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-d-330",
   "level": "daily",
   "formula": "慢慢 + [Verb]",
   "pinyin": "Mànman + [Verb]",
   "slot": {
    "en": "Fill the slot with your own words: Verb",
    "ko": "빈칸에 알맞은 말을 넣으세요: Verb",
    "es": "Rellena el hueco con tus palabras: Verb",
    "ja": "空欄に自分の言葉を入れる：Verb"
   },
   "nuance": {
    "en": "Take your time doing...",
    "ko": "천천히 ~하세요.",
    "es": "Hazlo con calma.",
    "ja": "ゆっくり〜してください。"
   },
   "ex": [
    {
     "h": "慢慢吃，还有很多。",
     "p": "Mànman chī, hái yǒu hěn duō.",
     "t": {
      "en": "Eat slowly, there's plenty more.",
      "ko": "천천히 드세요, 아직 많이 있어요.",
      "es": "Come despacio, hay mucho más.",
      "ja": "ゆっくり食べてください、まだたくさんあります。"
     }
    },
    {
     "h": "慢慢走，注意安全。",
     "p": "Mànman zǒu, zhùyì ānquán.",
     "t": {
      "en": "Walk slowly and stay safe.",
      "ko": "천천히 가세요, 안전에 유의하세요.",
      "es": "Vete despacio y con cuidado.",
      "ja": "ゆっくり歩いて、気をつけて。"
     }
    }
   ],
   "tier": "pro"
  }
 ]
});
