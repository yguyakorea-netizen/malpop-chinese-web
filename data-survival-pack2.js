/* MalPop Chinese — Travel Survival Pack 2 (+120 phrases · +20 per category → 240 total).
   Real traveler moments: hotpot & allergies, DiDi & high-speed rail, Alipay/WeChat Pay edge cases
   & Taobao pickups, hotel deposits & late check-out, milk-tea customisation, pharmacy & police report.
   Modular: window.MALPOP_ZH_SURVIVAL_PACKS is an array — append more packs with the same item shape.
   Fields: id, cat, packId, hanzi (Simplified), pinyin (tone-marked), t{en,ko,es,ja}, tip{en,ko,es,ja}, tier(sample|pro).
   100% original; no textbook text. */
window.MALPOP_ZH_SURVIVAL_PACKS = window.MALPOP_ZH_SURVIVAL_PACKS || [];
window.MALPOP_ZH_SURVIVAL_PACKS.push({
  "packId": "pack2-120",
  "version": 1,
  "counts": {
    "added": 120,
    "sample": 12,
    "pro": 108
  },
  "items": [
    {
      "id": "sv2-food-01",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "我们要鸳鸯锅。",
      "pinyin": "Wǒmen yào yuānyāng guō.",
      "t": {
        "en": "We'll have a split pot.",
        "ko": "매운 것과 안 매운 것 반반으로 주세요.",
        "es": "Queremos una olla dividida (mitad picante, mitad suave).",
        "ja": "半分辛い・半分辛くない「鴛鴦鍋」でお願いします。"
      },
      "tip": {
        "en": "A yuānyāng pot puts spicy broth on one side and mild broth on the other, so everybody at the table is happy.",
        "ko": "鸳鸯锅는 한 냄비에 매운 국물과 순한 국물을 반반 담아요. 같이 먹는 사람 모두에게 좋아요.",
        "es": "La olla yuānyāng lleva caldo picante en una mitad y suave en la otra: todos en la mesa quedan contentos.",
        "ja": "鴛鴦鍋は辛いスープと辛くないスープを半分ずつ入れた鍋。みんなで楽しめます。"
      },
      "tier": "sample"
    },
    {
      "id": "sv2-food-02",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "锅底要微辣的。",
      "pinyin": "Guōdǐ yào wēilà de.",
      "t": {
        "en": "The broth should be mild.",
        "ko": "국물은 덜 맵게 해 주세요.",
        "es": "El caldo, poco picante, por favor.",
        "ja": "スープは少し辛めでお願いします。"
      },
      "tip": {
        "en": "锅底 (guōdǐ) is the hotpot base; 微辣 is “mild” and 特辣 (tèlà) is “extra hot”.",
        "ko": "锅底(guōdǐ)는 냄비 국물. 微辣는 '덜 맵게', 特辣(tèlà)는 '아주 맵게'예요.",
        "es": "锅底 (guōdǐ) es el caldo base; 微辣 es «suave» y 特辣 (tèlà) «muy picante».",
        "ja": "锅底（guōdǐ）は鍋のスープ。微辣は「少し辛い」、特辣（tèlà）は「激辛」です。"
      },
      "tier": "sample"
    },
    {
      "id": "sv2-food-03",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "不要香菜。",
      "pinyin": "Bú yào xiāngcài.",
      "t": {
        "en": "No cilantro, please.",
        "ko": "고수 빼 주세요.",
        "es": "Sin cilantro, por favor.",
        "ja": "香菜（パクチー）を抜いてください。"
      },
      "tip": {
        "en": "Cilantro (香菜) is sprinkled over hotpot dips and noodle soups — say it before the order goes in.",
        "ko": "香菜(고수)는 훠궈 소스나 국수에 자주 뿌려요. 주문할 때 미리 말하세요.",
        "es": "El cilantro (香菜) se espolvorea en salsas de hotpot y sopas; dilo antes de pedir.",
        "ja": "香菜（パクチー）は火鍋のたれや麺類によく乗ります。注文時に先に伝えましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-food-04",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "我对海鲜过敏。",
      "pinyin": "Wǒ duì hǎixiān guòmǐn.",
      "t": {
        "en": "I'm allergic to seafood.",
        "ko": "해산물 알레르기가 있어요.",
        "es": "Soy alérgico/a al marisco.",
        "ja": "魚介類アレルギーがあります。"
      },
      "tip": {
        "en": "Hotpot dipping sauces often hide oyster sauce and dried shrimp — ask for 海鲜酱不要 (no seafood sauce).",
        "ko": "훠궈 소스에는 굴소스·말린 새우가 들어가기도 해요. 海鲜酱不要(해산물 소스 빼 주세요)라고 하세요.",
        "es": "Las salsas de hotpot suelen llevar salsa de ostras y camarón seco: pide que no la pongan.",
        "ja": "火鍋のたれにはオイスターソースや干しエビが入ることも。海鲜酱不要（魚介ソース抜きで）と伝えましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-food-05",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "我对芝麻过敏。",
      "pinyin": "Wǒ duì zhīma guòmǐn.",
      "t": {
        "en": "I'm allergic to sesame.",
        "ko": "참깨 알레르기가 있어요.",
        "es": "Soy alérgico/a al sésamo.",
        "ja": "ごまアレルギーがあります。"
      },
      "tip": {
        "en": "芝麻酱 (sesame paste) is the classic northern hotpot dip — ask for 蒜泥 (garlic) or 醋 (vinegar) instead.",
        "ko": "芝麻酱(참깨 소스)는 북방 훠궈의 기본 소스예요. 대신 蒜泥(마늘)나 醋(식초)를 달라고 하세요.",
        "es": "La 芝麻酱 (pasta de sésamo) es la salsa clásica del norte; pide 蒜泥 (ajo) o 醋 (vinagre).",
        "ja": "芝麻酱（ごまだれ）は北方火鍋の定番。代わりに蒜泥（にんにく）や醋（酢）を頼みましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-food-06",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "有清汤吗？",
      "pinyin": "Yǒu qīngtāng ma?",
      "t": {
        "en": "Do you have a clear broth?",
        "ko": "맑은 국물 있어요?",
        "es": "¿Tienen caldo claro?",
        "ja": "あっさりした清湯はありますか？"
      },
      "tip": {
        "en": "清汤 (qīngtāng) is a plain broth without chili or oil — easier on kids and sensitive stomachs.",
        "ko": "清汤는 고추·기름 없는 맑은 국물이에요. 아이들이나 속이 예민한 사람에게 좋아요.",
        "es": "清汤 (qīngtāng) es un caldo sin guindilla ni aceite: más suave para niños y estómagos sensibles.",
        "ja": "清汤（qīngtāng）は唐辛子も油も入っていない澄んだスープ。子どもや胃が弱い人に安心です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-food-07",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "我不吃葱。",
      "pinyin": "Wǒ bù chī cōng.",
      "t": {
        "en": "I don't eat scallions.",
        "ko": "파는 안 먹어요.",
        "es": "No como cebolleta.",
        "ja": "ねぎは食べません。"
      },
      "tip": {
        "en": "葱 (scallion) shows up in dumplings, noodles and soups — add 不要葱 to your order.",
        "ko": "葱(파)는 만두·국수·탕에 자주 들어가요. 주문할 때 不要葱을 덧붙이세요.",
        "es": "El 葱 (cebolleta) aparece en dumplings, fideos y sopas: añade 不要葱 al pedido.",
        "ja": "葱（ねぎ）は餃子・麺・スープによく入ります。注文に不要葱を添えましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-food-08",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "有素食的锅底吗？",
      "pinyin": "Yǒu sùshí de guōdǐ ma?",
      "t": {
        "en": "Is there a vegetarian broth?",
        "ko": "채식 국물 있어요?",
        "es": "¿Hay caldo vegetariano?",
        "ja": "ベジタリアン用のスープはありますか？"
      },
      "tip": {
        "en": "Even a “vegetable” broth may use chicken stock — ask 是鸡汤吗？ (is it chicken stock?) to be sure.",
        "ko": "채소 국물도 닭 육수로 끓이는 경우가 있어요. 是鸡汤吗?(닭 육수예요?)라고 확인하세요.",
        "es": "Hasta un caldo «de verduras» puede llevar caldo de pollo: pregunta 是鸡汤吗？ (¿es caldo de pollo?).",
        "ja": "「野菜スープ」でも鶏ガラを使うことがあります。是鸡汤吗？（鶏スープですか？）と確認しましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-food-09",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "少放点油。",
      "pinyin": "Shǎo fàng diǎn yóu.",
      "t": {
        "en": "Less oil, please.",
        "ko": "기름은 적게 넣어 주세요.",
        "es": "Menos aceite, por favor.",
        "ja": "油は少なめにしてください。"
      },
      "tip": {
        "en": "In Sichuan restaurants ask for 少油 (shǎo yóu) — many dishes arrive swimming in chili oil.",
        "ko": "쓰촨 식당에서는 少油(기름 적게)라고 하세요. 고추기름이 잔뜩 뜬 요리가 많아요.",
        "es": "En restaurantes de Sichuan pide 少油 (menos aceite): muchos platos llegan nadando en aceite de guindilla.",
        "ja": "四川料理の店では少油（油少なめ）と頼みましょう。唐辛子油たっぷりの料理が多いです。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-food-10",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "不要放味精。",
      "pinyin": "Bú yào fàng wèijīng.",
      "t": {
        "en": "No MSG, please.",
        "ko": "조미료(MSG)는 넣지 마세요.",
        "es": "Sin glutamato (MSG), por favor.",
        "ja": "うま味調味料（MSG）は入れないでください。"
      },
      "tip": {
        "en": "味精 (wèijīng) is MSG — many kitchens will happily leave it out on request.",
        "ko": "味精(wèijīng)는 MSG예요. 요청하면 빼고 만들어 주는 집이 많아요.",
        "es": "El 味精 (wèijīng) es glutamato monosódico; muchas cocinas lo omiten si lo pides.",
        "ja": "味精（wèijīng）はうま味調味料。頼めば抜いてくれる店が多いです。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-food-11",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "我忌口，不吃牛肉。",
      "pinyin": "Wǒ jìkǒu, bù chī niúròu.",
      "t": {
        "en": "I have a dietary restriction — no beef.",
        "ko": "음식 제한이 있어서 소고기는 안 먹어요.",
        "es": "Tengo una restricción alimentaria: no como ternera.",
        "ja": "食事制限があり、牛肉は食べません。"
      },
      "tip": {
        "en": "忌口 (jìkǒu) means “I avoid certain foods” — useful for dietary rules or when you're taking medicine.",
        "ko": "忌口(jìkǒu)는 '가리는 음식이 있다'는 뜻이에요. 식이 제한이나 복약 중일 때 쓰기 좋아요.",
        "es": "忌口 (jìkǒu) significa «evito ciertos alimentos»: útil por dieta o si tomas medicación.",
        "ja": "忌口（jìkǒu）は「食べられないものがある」。食事制限や服薬中に便利です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-food-12",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "这个是什么肉？",
      "pinyin": "Zhège shì shénme ròu?",
      "t": {
        "en": "What meat is this?",
        "ko": "이건 무슨 고기예요?",
        "es": "¿Qué carne es esta?",
        "ja": "これは何の肉ですか？"
      },
      "tip": {
        "en": "肉 (ròu) alone usually means pork; 羊肉 is lamb and 鸭肉 is duck.",
        "ko": "肉는 보통 돼지고기, 羊肉은 양고기, 鸭肉은 오리고기예요.",
        "es": "肉 solo suele ser cerdo; 羊肉 es cordero y 鸭肉 es pato.",
        "ja": "肉だけなら豚肉のことが多いです。羊肉はラム、鸭肉は鴨肉。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-food-13",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "有没有不辣的？",
      "pinyin": "Yǒu méiyǒu bú là de?",
      "t": {
        "en": "Is there anything not spicy?",
        "ko": "안 매운 거 있어요?",
        "es": "¿Hay algo que no pique?",
        "ja": "辛くないものはありますか？"
      },
      "tip": {
        "en": "不辣 (bú là) means no chili at all; 微辣 still has a little heat.",
        "ko": "不辣는 고추를 전혀 안 넣는다는 뜻이고, 微辣는 조금 매워요.",
        "es": "不辣 (bú là) es sin guindilla; 微辣 todavía pica un poco.",
        "ja": "不辣は唐辛子ゼロ、微辣は少し辛いという意味です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-food-14",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "请给我围裙。",
      "pinyin": "Qǐng gěi wǒ wéiqún.",
      "t": {
        "en": "An apron, please.",
        "ko": "앞치마 주세요.",
        "es": "Un delantal, por favor.",
        "ja": "エプロンをください。"
      },
      "tip": {
        "en": "围裙 (wéiqún) keeps hotpot splashes off your clothes; some shops also hand out 袖套 (sleeve covers).",
        "ko": "围裙(앞치마)는 훠궈 국물이 튀지 않게 해 줘요. 袖套(소매 커버)를 주는 곳도 있어요.",
        "es": "El 围裙 (delantal) protege la ropa de las salpicaduras; algunas casas también dan 袖套 (protectores de manga).",
        "ja": "围裙（エプロン）で服を守りましょう。袖套（そでカバー）を配る店もあります。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-food-15",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "请给我一个小碗。",
      "pinyin": "Qǐng gěi wǒ yí ge xiǎowǎn.",
      "t": {
        "en": "A small bowl, please.",
        "ko": "작은 그릇 하나 주세요.",
        "es": "Un cuenco pequeño, por favor.",
        "ja": "小さいお碗をください。"
      },
      "tip": {
        "en": "At hotpot you mix your own dipping sauce in a small 小碗 at the self-serve sauce bar.",
        "ko": "훠궈에서는 셀프 소스 바에서 작은 小碗에 소스를 직접 섞어요.",
        "es": "En el hotpot preparas tu salsa en un 小碗 en la barra de salsas.",
        "ja": "火鍋ではセルフのたれバーで小碗にたれを作ります。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-food-16",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "这是蘸料吗？",
      "pinyin": "Zhè shì zhànliào ma?",
      "t": {
        "en": "Is this for dipping?",
        "ko": "이건 찍어 먹는 소스예요?",
        "es": "¿Esto es para mojar?",
        "ja": "これはつけだれですか？"
      },
      "tip": {
        "en": "蘸料 / 小料 (zhànliào / xiǎoliào) is the dipping sauce — don't drink it like soup.",
        "ko": "蘸料·小料는 찍어 먹는 소스예요. 국물처럼 마시지 마세요.",
        "es": "蘸料 / 小料 es la salsa para mojar; no te la bebas como sopa.",
        "ja": "蘸料・小料はつけだれ。スープのように飲まないでください。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-food-17",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "有儿童座椅吗？",
      "pinyin": "Yǒu értóng zuòyǐ ma?",
      "t": {
        "en": "Do you have a high chair?",
        "ko": "유아용 의자 있어요?",
        "es": "¿Tienen trona?",
        "ja": "子ども用の椅子はありますか？"
      },
      "tip": {
        "en": "儿童座椅 or 宝宝椅 (bǎobǎoyǐ) — bigger restaurants usually keep a few by the door.",
        "ko": "儿童座椅 또는 宝宝椅 — 큰 식당엔 보통 입구 쪽에 몇 개 있어요.",
        "es": "儿童座椅 o 宝宝椅: los restaurantes grandes suelen tener alguna junto a la entrada.",
        "ja": "儿童座椅（子ども用椅子）または宝宝椅。大きい店は入り口付近に用意しています。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-food-18",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "我们等位要多久？",
      "pinyin": "Wǒmen děngwèi yào duōjiǔ?",
      "t": {
        "en": "How long is the wait for a table?",
        "ko": "자리 나오려면 얼마나 기다려야 해요?",
        "es": "¿Cuánto hay que esperar por una mesa?",
        "ja": "席が空くまでどのくらい待ちますか？"
      },
      "tip": {
        "en": "Popular hotpot chains give you a wait number (等位号) — keep it and listen for your number to be called.",
        "ko": "인기 훠궈집은 等位号(대기 번호)를 줘요. 번호를 받아 두고 불릴 때까지 기다리세요.",
        "es": "Las cadenas de hotpot te dan un número (等位号): guárdalo y escucha cuando lo llamen.",
        "ja": "人気の火鍋店では等位号（順番待ち番号）をもらいます。番号を呼ばれるまで待ちましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-food-19",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "可以用手机点菜吗？",
      "pinyin": "Kěyǐ yòng shǒujī diǎncài ma?",
      "t": {
        "en": "Can I order on my phone?",
        "ko": "휴대폰으로 주문해도 돼요?",
        "es": "¿Puedo pedir con el móvil?",
        "ja": "スマホで注文できますか？"
      },
      "tip": {
        "en": "Most restaurants print a QR code on the table — scan it, order and pay in the mini-program.",
        "ko": "요즘 식당은 테이블마다 QR 코드가 있어요. 스캔해서 미니프로그램으로 주문·결제해요.",
        "es": "Casi todos los restaurantes tienen un QR en la mesa: escanéalo, pide y paga en el mini-programa.",
        "ja": "多くの店はテーブルにQRコードがあります。読み取ってミニプログラムで注文・支払いをします。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-food-20",
      "cat": "food",
      "packId": "pack2-120",
      "hanzi": "请把这些涮一下。",
      "pinyin": "Qǐng bǎ zhèxiē shuàn yíxià.",
      "t": {
        "en": "Could you swish these in the pot for me?",
        "ko": "이것 좀 국물에 데쳐 주세요.",
        "es": "¿Podría pasar esto por la olla?",
        "ja": "これを鍋にくぐらせてください。"
      },
      "tip": {
        "en": "涮 (shuàn) means to swish food in the hotpot — thin lamb slices take only 10–15 seconds.",
        "ko": "涮(shuàn)은 훠궈 국물에 음식을 살짝 데치는 것. 얇은 양고기는 10~15초면 익어요.",
        "es": "涮 (shuàn) es pasar la comida por la olla; las lonchas finas de cordero tardan solo 10–15 segundos.",
        "ja": "涮（shuàn）は鍋にさっとくぐらせること。薄切りラムは10〜15秒で食べられます。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-01",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "我用滴滴叫车。",
      "pinyin": "Wǒ yòng Dīdī jiào chē.",
      "t": {
        "en": "I'm calling a car with DiDi.",
        "ko": "디디콜(滴滴)로 차를 부를게요.",
        "es": "Voy a pedir un coche con DiDi.",
        "ja": "DiDi（滴滴）で配車を呼びます。"
      },
      "tip": {
        "en": "DiDi (滴滴) is China's ride-hailing app — the driver's plate number and car colour show on your phone.",
        "ko": "滴滴는 중국의 호출 앱이에요. 기사 차량 번호판과 차 색이 앱에 표시돼요.",
        "es": "DiDi (滴滴) es la app de coches de China: la matrícula y el color del coche aparecen en tu móvil.",
        "ja": "滴滴は中国の配車アプリ。ナンバーと車の色がスマホに表示されます。"
      },
      "tier": "sample"
    },
    {
      "id": "sv2-taxi-02",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "我的车到了吗？",
      "pinyin": "Wǒ de chē dào le ma?",
      "t": {
        "en": "Has my car arrived?",
        "ko": "제 차 벌써 왔어요?",
        "es": "¿Ya ha llegado mi coche?",
        "ja": "私の車はもう来ましたか？"
      },
      "tip": {
        "en": "Drivers often call to confirm the pickup spot; say 我在这里 (I'm here) if the address is hard to hear.",
        "ko": "기사가 픽업 위치를 확인하려고 자주 전화해요. 주소가 잘 안 들리면 我在这里(여기 있어요)라고 하세요.",
        "es": "Los conductores suelen llamar para confirmar el punto de recogida; di 我在这里 (estoy aquí) si no entiendes la dirección.",
        "ja": "運転手は乗車場所の確認によく電話をくれます。住所が聞き取れなければ我在这里（ここにいます）と伝えましょう。"
      },
      "tier": "sample"
    },
    {
      "id": "sv2-taxi-03",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "师傅，我在这个门口。",
      "pinyin": "Shīfu, wǒ zài zhège ménkǒu.",
      "t": {
        "en": "Driver, I'm at this entrance.",
        "ko": "기사님, 저 이 입구에 있어요.",
        "es": "Conductor, estoy en esta entrada.",
        "ja": "運転手さん、この入り口にいます。"
      },
      "tip": {
        "en": "Add a landmark — an exit number or a shop name — so the driver can spot you.",
        "ko": "출구 번호나 가게 이름 같은 지형지물을 덧붙이면 기사님이 찾기 쉬워요.",
        "es": "Añade una referencia: número de salida o nombre de una tienda, para que te vea.",
        "ja": "出口番号や店の名前など目印を添えると見つけてもらいやすいです。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-04",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "尾号是多少？",
      "pinyin": "Wěihào shì duōshao?",
      "t": {
        "en": "What are the last digits?",
        "ko": "휴대폰 끝자리는 뭐예요?",
        "es": "¿Cuáles son los últimos dígitos?",
        "ja": "携帯番号の下4桁は何ですか？"
      },
      "tip": {
        "en": "Drivers often ask for the last four digits of your phone number (手机尾号) to match the ride.",
        "ko": "기사님이 예약 확인을 위해 휴대폰 번호 끝 네 자리(手机尾号)를 물어요.",
        "es": "El conductor suele pedir los cuatro últimos dígitos de tu móvil (手机尾号) para confirmar el viaje.",
        "ja": "運転手は予約確認のため携帯番号の下4桁（手机尾号）を聞いてきます。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-05",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "我要去高铁站。",
      "pinyin": "Wǒ yào qù gāotiězhàn.",
      "t": {
        "en": "I want to go to the high-speed rail station.",
        "ko": "고속철도역으로 가 주세요.",
        "es": "Quiero ir a la estación de tren de alta velocidad.",
        "ja": "高速鉄道の駅へ行きたいです。"
      },
      "tip": {
        "en": "高铁站 is for high-speed trains (G and D trains); 火车站 is the general railway station.",
        "ko": "高铁站은 고속열차(G·D열차) 역이고, 火车站은 일반 기차역이에요.",
        "es": "高铁站 es la estación de alta velocidad (trenes G y D); 火车站 es la estación de tren general.",
        "ja": "高铁站は高速鉄道（G・D列車）の駅、火车站は一般の鉄道駅です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-06",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "我的高铁几点开？",
      "pinyin": "Wǒ de gāotiě jǐ diǎn kāi?",
      "t": {
        "en": "What time does my high-speed train leave?",
        "ko": "제 고속열차는 몇 시에 출발해요?",
        "es": "¿A qué hora sale mi tren de alta velocidad?",
        "ja": "私の高速鉄道は何時に出発しますか？"
      },
      "tip": {
        "en": "Arrive 30–45 minutes early — ticket gates close a few minutes before departure.",
        "ko": "고속철도는 출발 몇 분 전에 탑승구가 닫혀요. 30~45분 일찍 도착하세요.",
        "es": "Llega 30–45 minutos antes: las puertas cierran unos minutos antes de la salida.",
        "ja": "改札は出発の数分前に閉まります。30〜45分前に着きましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-07",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "这趟车是去北京的吗？",
      "pinyin": "Zhè tàng chē shì qù Běijīng de ma?",
      "t": {
        "en": "Is this train bound for Beijing?",
        "ko": "이 열차는 베이징 가는 거예요?",
        "es": "¿Este tren va a Pekín?",
        "ja": "この列車は北京行きですか？"
      },
      "tip": {
        "en": "趟 (tàng) counts train trips; check your train number on the departure board (出发) before boarding.",
        "ko": "趟(tàng)은 열차 편을 세는 단위예요. 타기 전에 출발 안내판(出发)에서 열차 번호를 확인하세요.",
        "es": "趟 (tàng) cuenta viajes de tren; comprueba tu número de tren en el panel de salidas (出发) antes de subir.",
        "ja": "趟（tàng）は列車の便を数える言葉。乗る前に出発案内板（出发）で列車番号を確認しましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-08",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "我在哪个检票口？",
      "pinyin": "Wǒ zài nǎge jiǎnpiàokǒu?",
      "t": {
        "en": "Which ticket gate am I at?",
        "ko": "제 탑승구는 몇 번이에요?",
        "es": "¿En qué control de billetes estoy?",
        "ja": "私はどの改札口ですか？"
      },
      "tip": {
        "en": "Your ticket app shows the gate (检票口 A12 and so on); gates open about 15 minutes before departure.",
        "ko": "표 앱에 检票口(A12 등)가 표시돼요. 출발 약 15분 전에 개찰해요.",
        "es": "Tu app del billete muestra la puerta (检票口 A12…); abren unos 15 minutos antes de la salida.",
        "ja": "チケットアプリに检票口（A12など）が表示されます。出発約15分前に開きます。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-09",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "请帮我取票。",
      "pinyin": "Qǐng bāng wǒ qǔpiào.",
      "t": {
        "en": "Please help me collect the ticket.",
        "ko": "표 좀 뽑아 주세요.",
        "es": "¿Puede ayudarme a sacar el billete?",
        "ja": "切符を発券するのを手伝ってください。"
      },
      "tip": {
        "en": "Most stations use your passport at the gate; if you need a paper ticket, use the 自动取票机 machine.",
        "ko": "대부분 여권으로 바로 개찰해요. 종이 표가 필요하면 自动取票机(자동 발권기)를 쓰세요.",
        "es": "Casi todas las estaciones usan tu pasaporte en el torniquete; si necesitas papel, usa la máquina 自动取票机.",
        "ja": "多くの駅ではパスポートで改札を通れます。紙の切符が必要なら自动取票机（自動発券機）へ。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-10",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "用护照可以进站吗？",
      "pinyin": "Yòng hùzhào kěyǐ jìnzhàn ma?",
      "t": {
        "en": "Can I enter the station with my passport?",
        "ko": "여권으로 개찰할 수 있어요?",
        "es": "¿Puedo entrar con el pasaporte?",
        "ja": "パスポートで改札を通れますか？"
      },
      "tip": {
        "en": "Foreign visitors use their passport as ID; if the e-gate rejects it, find the 人工通道 (manual lane).",
        "ko": "외국인은 여권이 신분증이에요. 자동 개찰이 안 되면 人工通道(수동 통로)를 찾으세요.",
        "es": "Los extranjeros usan el pasaporte como identificación; si el torniquete automático lo rechaza, busca el 人工通道.",
        "ja": "外国人はパスポートが身分証。自動改札が通れないときは人工通道（有人通路）へ。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-11",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "我的座位靠窗。",
      "pinyin": "Wǒ de zuòwèi kào chuāng.",
      "t": {
        "en": "My seat is by the window.",
        "ko": "제 좌석은 창가예요.",
        "es": "Mi asiento está junto a la ventana.",
        "ja": "私の席は窓側です。"
      },
      "tip": {
        "en": "Window is 靠窗 (kàochuāng) and aisle is 靠过道 (kào guòdào); on high-speed trains seats A and F are usually windows.",
        "ko": "창가는 靠窗, 복도는 靠过道예요. 고속열차는 보통 A·F 좌석이 창가예요.",
        "es": "Ventana es 靠窗 y pasillo 靠过道; en los trenes de alta velocidad, A y F suelen ser ventana.",
        "ja": "窓側は靠窗、通路側は靠过道。高速鉄道はA・F席が通常窓側です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-12",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "请问这是几号车厢？",
      "pinyin": "Qǐngwèn zhè shì jǐ hào chēxiāng?",
      "t": {
        "en": "Which carriage is this, please?",
        "ko": "여기 몇 호차예요?",
        "es": "¿Qué vagón es este, por favor?",
        "ja": "これは何号車ですか？"
      },
      "tip": {
        "en": "Carriage numbers (车厢) are marked on the platform floor — 5车厢 means carriage 5.",
        "ko": "승강장 바닥에 차량 번호가 표시돼 있어요. 5车厢은 5호차예요.",
        "es": "Los números de vagón (车厢) están marcados en el suelo del andén: 5车厢 es el vagón 5.",
        "ja": "ホームの床に車両番号（车厢）が表示されています。5车厢は5号車です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-13",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "我要中转，怎么走？",
      "pinyin": "Wǒ yào zhōngzhuǎn, zěnme zǒu?",
      "t": {
        "en": "I have a transfer — how do I go?",
        "ko": "환승해야 하는데 어떻게 가요?",
        "es": "Tengo un transbordo, ¿cómo voy?",
        "ja": "乗り換えがあります。どう行けばいいですか？"
      },
      "tip": {
        "en": "中转 (zhōngzhuǎn) means transfer; follow the 换乘 signs inside the station — no need to exit.",
        "ko": "中转는 환승이에요. 역 안의 换乘 표지를 따라가면 돼요. 밖으로 나갈 필요 없어요.",
        "es": "中转 (zhōngzhuǎn) es transbordo: sigue los carteles de 换乘 dentro de la estación, sin salir.",
        "ja": "中转は乗り換え。駅の中の换乘の表示に従えば、外に出る必要はありません。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-14",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "可以帮我叫辆车吗？",
      "pinyin": "Kěyǐ bāng wǒ jiào liàng chē ma?",
      "t": {
        "en": "Could you call me a car?",
        "ko": "차 좀 불러 주실 수 있어요?",
        "es": "¿Podría llamarme un coche?",
        "ja": "車を呼んでいただけますか？"
      },
      "tip": {
        "en": "Hotel desks can call a taxi or DiDi — tell them your 终点 (destination).",
        "ko": "호텔 프런트에서 택시나 디디를 불러 줘요. 终点(목적지)을 말하세요.",
        "es": "La recepción del hotel puede llamar un taxi o un DiDi: dime tu 终点 (destino).",
        "ja": "ホテルのフロントでタクシーやDiDiを呼んでもらえます。终点（目的地）を伝えましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-15",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "请用导航。",
      "pinyin": "Qǐng yòng dǎoháng.",
      "t": {
        "en": "Please use the navigation.",
        "ko": "내비게이션 켜 주세요.",
        "es": "Use el navegador, por favor.",
        "ja": "ナビを使ってください。"
      },
      "tip": {
        "en": "When a driver asks which route to take, 走最快的一条 (take the fastest one) is all you need to say.",
        "ko": "기사님이 어느 길로 갈지 물으면 走最快的一条(가장 빠른 길로)만 말하면 돼요.",
        "es": "Si el conductor pregunta por la ruta, basta con 走最快的一条 (la más rápida).",
        "ja": "道を聞かれたら走最快的一条（一番速い道）で十分です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-16",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "是按表收费吗？",
      "pinyin": "Shì àn biǎo shōufèi ma?",
      "t": {
        "en": "Do you charge by the meter?",
        "ko": "미터기 요금대로 받는 거죠?",
        "es": "¿Cobran por taxímetro?",
        "ja": "メーター制ですか？"
      },
      "tip": {
        "en": "按表收费 means by the meter; airport rides may add a 过路费 (toll).",
        "ko": "按表收费는 미터기 요금제예요. 공항행은 过路费(통행료)가 추가될 수 있어요.",
        "es": "按表收费 es por taxímetro; los trayectos al aeropuerto pueden añadir un 过路费 (peaje).",
        "ja": "按表收费はメーター制。空港行きは过路费（通行料）が加算されることがあります。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-17",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "请给我发票。",
      "pinyin": "Qǐng gěi wǒ fāpiào.",
      "t": {
        "en": "Please give me a receipt.",
        "ko": "영수증 주세요.",
        "es": "El recibo, por favor.",
        "ja": "領収書をください。"
      },
      "tip": {
        "en": "发票 (fāpiào) is the official tax receipt — in a DiDi ride you can request it in the app after you arrive.",
        "ko": "发票는 공식 세금 영수증이에요. 디디는 도착 후 앱에서 요청할 수 있어요.",
        "es": "发票 (fāpiào) es el recibo fiscal oficial; en DiDi lo pides en la app al llegar.",
        "ja": "发票（fāpiào）は正式な領収書。DiDiでは到着後にアプリで請求できます。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-18",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "我要改一下下车地点。",
      "pinyin": "Wǒ yào gǎi yíxià xiàchē dìdiǎn.",
      "t": {
        "en": "I'd like to change the drop-off point.",
        "ko": "하차 지점을 바꿀게요.",
        "es": "Quiero cambiar el punto de bajada.",
        "ja": "降車場所を変更したいです。"
      },
      "tip": {
        "en": "In the DiDi app you can edit the 终点 (destination) before the ride ends.",
        "ko": "디디 앱에서는 도착 전에 终点(목적지)을 바꿀 수 있어요.",
        "es": "En la app de DiDi puedes editar el 终点 (destino) antes de terminar el viaje.",
        "ja": "DiDiアプリでは到着前に终点（目的地）を変更できます。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-19",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "可以扫码进地铁吗？",
      "pinyin": "Kěyǐ sǎomǎ jìn dìtiě ma?",
      "t": {
        "en": "Can I scan a QR code to enter the metro?",
        "ko": "QR 코드로 지하철 탈 수 있어요?",
        "es": "¿Puedo entrar al metro escaneando un QR?",
        "ja": "QRコードで地下鉄に乗れますか？"
      },
      "tip": {
        "en": "Alipay and WeChat have a 乘车码 (transit code) that works on most mainland metro systems.",
        "ko": "알리페이·위챗에 있는 乘车码(승차 코드)로 본토 대부분 지하철을 탈 수 있어요.",
        "es": "Alipay y WeChat tienen un 乘车码 (código de transporte) que sirve en casi todos los metros de la China continental.",
        "ja": "AlipayやWeChatの乘车码（乗車コード）は、中国本土のほとんどの地下鉄で使えます。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-taxi-20",
      "cat": "taxi",
      "packId": "pack2-120",
      "hanzi": "请问末班车是几点？",
      "pinyin": "Qǐngwèn mòbānchē shì jǐ diǎn?",
      "t": {
        "en": "What time is the last train?",
        "ko": "막차는 몇 시예요?",
        "es": "¿A qué hora es el último tren?",
        "ja": "終電は何時ですか？"
      },
      "tip": {
        "en": "末班车 is the last train — on many lines it's around 22:30–23:30, so check before a late dinner.",
        "ko": "末班车는 막차예요. 대부분 노선이 22:30~23:30쯤이니 늦은 저녁 약속 전에 확인하세요.",
        "es": "末班车 es el último tren: en muchas líneas pasa entre las 22:30 y las 23:30, compruébalo antes de cenar tarde.",
        "ja": "末班车は終電。多くの路線で22:30〜23:30ごろなので、遅い食事の前に確認しましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-01",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "我的支付宝连了外国卡。",
      "pinyin": "Wǒ de Zhīfùbǎo lián le wàiguó kǎ.",
      "t": {
        "en": "My Alipay is linked to a foreign card.",
        "ko": "제 알리페이에는 해외 카드가 연결돼 있어요.",
        "es": "Mi Alipay está vinculado a una tarjeta extranjera.",
        "ja": "Alipayに海外のカードを連携しています。"
      },
      "tip": {
        "en": "Foreign cards work for most payments on Alipay and WeChat Pay, but small stalls may prefer cash.",
        "ko": "해외 카드도 알리페이·위챗페이 결제 대부분에서 돼요. 다만 작은 노점은 현금을 더 좋아해요.",
        "es": "Las tarjetas extranjeras sirven en casi todos los pagos de Alipay y WeChat Pay, pero los puestos pequeños prefieren efectivo.",
        "ja": "海外カードでもAlipay・WeChatペイのほとんどの支払いに使えますが、小さな屋台は現金を好みます。"
      },
      "tier": "sample"
    },
    {
      "id": "sv2-shop-02",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "刷不了我的卡。",
      "pinyin": "Shuā bù liǎo wǒ de kǎ.",
      "t": {
        "en": "My card won't go through.",
        "ko": "제 카드가 결제가 안 돼요.",
        "es": "Mi tarjeta no pasa.",
        "ja": "私のカードが使えません。"
      },
      "tip": {
        "en": "If scanning a seller's code fails, try 你扫我 (you scan my code) instead of 我扫你.",
        "ko": "판매자 코드 스캔이 실패하면 我扫你 대신 你扫我(내 코드를 찍어 달라)로 바꿔 보세요.",
        "es": "Si falla al escanear el código del vendedor, prueba 你扫我 (que escaneen tu código) en vez de 我扫你.",
        "ja": "売り手のコード読み取りが失敗したら、我扫你ではなく你扫我（自分のコードを読んでもらう）にしてみましょう。"
      },
      "tier": "sample"
    },
    {
      "id": "sv2-shop-03",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "我扫你还是你扫我？",
      "pinyin": "Wǒ sǎo nǐ háishì nǐ sǎo wǒ?",
      "t": {
        "en": "Do I scan you, or you scan me?",
        "ko": "제가 찍나요, 아니면 사장님이 찍나요?",
        "es": "¿Te escaneo yo o me escaneas tú?",
        "ja": "私が読み取りますか、それともそちらが読み取りますか？"
      },
      "tip": {
        "en": "Street stalls show a QR code for you to scan (我扫你); big stores have a scanner that reads your code (你扫我).",
        "ko": "노점은 손님이 찍는 QR(我扫你), 큰 가게는 가게 스캐너로 내 코드를 찍어요(你扫我).",
        "es": "Los puestos muestran un QR para que tú escanees (我扫你); las tiendas grandes leen tu código (你扫我).",
        "ja": "屋台は客が読み取るQR（我扫你）、大きい店は店のスキャナーで客のコードを読みます（你扫我）。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-04",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "收款码在哪里？",
      "pinyin": "Shōukuǎn mǎ zài nǎlǐ?",
      "t": {
        "en": "Where is the payment QR code?",
        "ko": "결제 QR 코드가 어디 있어요?",
        "es": "¿Dónde está el código QR de pago?",
        "ja": "支払い用のQRコードはどこですか？"
      },
      "tip": {
        "en": "收款码 is the seller's code — check the counter, the wall or the tip jar.",
        "ko": "收款码는 판매자 코드예요. 카운터·벽·팁함을 살펴보세요.",
        "es": "收款码 es el código del vendedor: mira el mostrador, la pared o la hucha de propinas.",
        "ja": "收款码はお店のコード。カウンターや壁、チップ箱を探しましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-05",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "可以找零钱吗？",
      "pinyin": "Kěyǐ zhǎo língqián ma?",
      "t": {
        "en": "Can you give change?",
        "ko": "잔돈 거슬러 주실 수 있어요?",
        "es": "¿Puede darme el cambio?",
        "ja": "おつりをもらえますか？"
      },
      "tip": {
        "en": "找零 means to give change — keep some small notes, since cash is still accepted everywhere.",
        "ko": "找零는 거스름돈을 주는 거예요. 작은 지폐를 챙겨 두세요. 중국은 현금도 어디서나 통해요.",
        "es": "找零 es dar cambio: lleva billetes pequeños; el efectivo se acepta en todas partes.",
        "ja": "找零はおつりを出すこと。現金はどこでも使えるので小額紙幣を持ち歩きましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-06",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "我只带了现金。",
      "pinyin": "Wǒ zhǐ dài le xiànjīn.",
      "t": {
        "en": "I only have cash with me.",
        "ko": "현금밖에 없어요.",
        "es": "Solo llevo efectivo.",
        "ja": "現金しか持っていません。"
      },
      "tip": {
        "en": "Cash (现金) is legal tender everywhere in China, but small stalls may really have no change.",
        "ko": "중국에서는 현금도 법정화폐라 어디서나 쓸 수 있어요. 다만 작은 노점은 잔돈이 없는 경우가 있어요.",
        "es": "El efectivo (现金) es legal en toda China, pero un puesto pequeño puede no tener cambio.",
        "ja": "現金（现金）は中国のどこでも使える法定通貨。ただ小さな屋台はおつりがないことがあります。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-07",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "老板，便宜点吧！",
      "pinyin": "Lǎobǎn, piányi diǎn ba!",
      "t": {
        "en": "Boss, give me a better price!",
        "ko": "사장님, 좀 깎아 주세요!",
        "es": "¡Jefe, deme un mejor precio!",
        "ja": "店長さん、まけてください！"
      },
      "tip": {
        "en": "老板 (lǎobǎn) is the friendly way to call a market vendor — smiling and walking away slowly is the local bargaining move.",
        "ko": "老板(사장님)은 시장 상인을 부르는 다정한 호칭이에요. 웃으며 천천히 발길을 돌리는 게 현지 흥정 기술이에요.",
        "es": "老板 (lǎobǎn) es la forma amable de llamar a un vendedor: sonreír y alejarse despacio es la técnica local.",
        "ja": "老板（店長さん）は市場の売り手への親しみある呼び方。笑ってゆっくり立ち去るのが現地の値切りのコツです。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-08",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "三件多少钱？",
      "pinyin": "Sān jiàn duōshao qián?",
      "t": {
        "en": "How much for three?",
        "ko": "세 개에 얼마예요?",
        "es": "¿Cuánto por tres?",
        "ja": "3つでいくらですか？"
      },
      "tip": {
        "en": "At street markets, bundles often get a discount — vendors love volume.",
        "ko": "시장에서는 여러 개 살 때 값이 깎이는 경우가 많아요. 상인들은 다량 구매를 좋아해요.",
        "es": "En los mercados callejeros, comprar varios suele tener descuento: a los vendedores les gusta el volumen.",
        "ja": "市場ではまとめ買いで値引きされることが多いです。売り手は数を売るのが好きです。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-09",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "有快递柜吗？",
      "pinyin": "Yǒu kuàidìguì ma?",
      "t": {
        "en": "Is there a parcel locker?",
        "ko": "택배 보관함 있어요?",
        "es": "¿Hay taquillas de paquetes?",
        "ja": "宅配ボックスはありますか？"
      },
      "tip": {
        "en": "Taobao orders often arrive at a 快递柜 or 驿站 (pickup station) with a pickup code sent by SMS.",
        "ko": "타오바오 주문은 快递柜(택배함)이나 驿站(픽업소)로 오는 경우가 많고, 문자로 픽업 번호가 와요.",
        "es": "Los pedidos de Taobao suelen llegar a una 快递柜 o 驿站 con un código enviado por SMS.",
        "ja": "Taobaoの注文は快递柜（宅配ロッカー）や驿站（受取所）に届き、SMSで受取番号が届きます。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-10",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "我来取快递。",
      "pinyin": "Wǒ lái qǔ kuàidì.",
      "t": {
        "en": "I'm here to pick up a parcel.",
        "ko": "택배 받으러 왔어요.",
        "es": "Vengo a recoger un paquete.",
        "ja": "荷物を受け取りに来ました。"
      },
      "tip": {
        "en": "取快递 means collect a delivery — show the 取件码 (pickup code) at the counter.",
        "ko": "取快递는 택배 찾는 거예요. 카운터에서 取件码(픽업 번호)를 보여 주세요.",
        "es": "取快递 es recoger un paquete: muestra el 取件码 (código de recogida) en el mostrador.",
        "ja": "取快递は荷物の受け取り。カウンターで取件码（受取番号）を見せましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-11",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "取件码是多少？",
      "pinyin": "Qǔjiàn mǎ shì duōshao?",
      "t": {
        "en": "What's the pickup code?",
        "ko": "픽업 번호가 뭐예요?",
        "es": "¿Cuál es el código de recogida?",
        "ja": "受取番号は何ですか？"
      },
      "tip": {
        "en": "The 取件码 arrives by SMS or in the Taobao app under 待取件 (waiting for pickup).",
        "ko": "取件码는 문자나 타오바오 앱의 待取件(수령 대기)에 와요.",
        "es": "El 取件码 llega por SMS o en la app de Taobao, en 待取件.",
        "ja": "取件码はSMSかTaobaoアプリの待取件（受取待ち）に届きます。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-12",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "这是我在淘宝买的。",
      "pinyin": "Zhè shì wǒ zài Táobǎo mǎi de.",
      "t": {
        "en": "I bought this on Taobao.",
        "ko": "이건 제가 타오바오에서 산 거예요.",
        "es": "Esto lo compré en Taobao.",
        "ja": "これはTaobaoで買ったものです。"
      },
      "tip": {
        "en": "Show your order number (订单号) if the shop asks — Taobao is China's biggest online marketplace.",
        "ko": "가게에서 물으면 订单号(주문 번호)를 보여 주세요. 타오바오는 중국 최대 온라인 쇼핑몰이에요.",
        "es": "Muestra tu 订单号 (número de pedido) si te lo piden: Taobao es el mayor mercado en línea de China.",
        "ja": "店に聞かれたら订单号（注文番号）を見せましょう。Taobaoは中国最大のオンライン市場です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-13",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "我想退这个包裹。",
      "pinyin": "Wǒ xiǎng tuì zhège bāoguǒ.",
      "t": {
        "en": "I'd like to return this parcel.",
        "ko": "이 택배 반품하고 싶어요.",
        "es": "Quiero devolver este paquete.",
        "ja": "この荷物を返品したいです。"
      },
      "tip": {
        "en": "Returns usually go through the app's 申请退款 button and a courier pickup.",
        "ko": "반품은 보통 앱의 申请退款(환불 신청) 버튼으로 하고, 택배 기사가 수거해 가요.",
        "es": "Las devoluciones suelen hacerse con el botón 申请退款 de la app y una recogida del mensajero.",
        "ja": "返品は通常、アプリの申请退款（返金申請）ボタンから手配し、宅配便が集荷に来ます。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-14",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "可以检查一下吗？",
      "pinyin": "Kěyǐ jiǎnchá yíxià ma?",
      "t": {
        "en": "Can I check it first?",
        "ko": "한번 확인해 봐도 돼요?",
        "es": "¿Puedo revisarlo primero?",
        "ja": "先に確認してもいいですか？"
      },
      "tip": {
        "en": "Check the parcel in front of the courier (快递员) before signing for it.",
        "ko": "택배 기사(快递员) 앞에서 물건을 확인한 뒤 서명하세요.",
        "es": "Revisa el paquete delante del mensajero (快递员) antes de firmar.",
        "ja": "宅配便の人（快递员）の前で中身を確認してからサインしましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-15",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "袋子多少钱？",
      "pinyin": "Dàizi duōshao qián?",
      "t": {
        "en": "How much is a bag?",
        "ko": "봉지 값은 얼마예요?",
        "es": "¿Cuánto cuesta la bolsa?",
        "ja": "袋はいくらですか？"
      },
      "tip": {
        "en": "Since 2021 big stores charge for plastic bags (塑料袋) — bring your own foldable bag.",
        "ko": "2021년부터 큰 가게는 비닐봉지(塑料袋)에 값을 받아요. 접이식 장바구니를 챙기세요.",
        "es": "Desde 2021 las tiendas grandes cobran las bolsas de plástico (塑料袋): lleva tu bolsa plegable.",
        "ja": "2021年から大きい店ではレジ袋（塑料袋）が有料。折りたたみ袋を持参しましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-16",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "可以分开付款吗？",
      "pinyin": "Kěyǐ fēnkāi fùkuǎn ma?",
      "t": {
        "en": "Can we pay separately?",
        "ko": "따로따로 결제해도 돼요?",
        "es": "¿Podemos pagar por separado?",
        "ja": "別々に支払えますか？"
      },
      "tip": {
        "en": "分开付款 means split the bill — friends also do it at dinner, called AA制.",
        "ko": "分开付款는 더치페이예요. 저녁 식사에서도 친구끼리 AA制라고 해요.",
        "es": "分开付款 es dividir la cuenta; entre amigos en una cena también se llama AA制.",
        "ja": "分开付款は割り勘。食事でも友達同士でAA制といいます。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-17",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "红包可以用吗？",
      "pinyin": "Hóngbāo kěyǐ yòng ma?",
      "t": {
        "en": "Can I use this red packet?",
        "ko": "홍바오(잔액) 쓸 수 있어요?",
        "es": "¿Puedo usar este sobre rojo?",
        "ja": "この赤いお年玉（残高）は使えますか？"
      },
      "tip": {
        "en": "红包 is gift credit inside Alipay or WeChat — it often applies automatically at checkout.",
        "ko": "红包는 알리페이·위챗 안의 상품권 같은 잔액이에요. 결제할 때 자동으로 적용되는 경우가 많아요.",
        "es": "红包 es saldo de regalo dentro de Alipay o WeChat; a menudo se aplica solo al pagar.",
        "ja": "红包はAlipayやWeChat内のご祝儀残高。会計時に自動で使われることが多いです。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-18",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "这个小程序有优惠吗？",
      "pinyin": "Zhège xiǎochéngxù yǒu yōuhuì ma?",
      "t": {
        "en": "Is there a discount in this mini-program?",
        "ko": "이 미니프로그램에 할인 있어요?",
        "es": "¿Hay descuento en este mini-programa?",
        "ja": "このミニプログラムに割引はありますか？"
      },
      "tip": {
        "en": "优惠 (discount) and 优惠券 (coupon) are everywhere — scan the store's mini-program before paying.",
        "ko": "优惠(할인)와 优惠券(쿠폰)은 어디에나 있어요. 결제 전에 가게 미니프로그램을 스캔해 보세요.",
        "es": "优惠 (descuento) y 优惠券 (cupón) están por todas partes: escanea el mini-programa de la tienda antes de pagar.",
        "ja": "优惠（割引）や优惠券（クーポン）はどこにでもあります。支払い前に店のミニプログラムをチェックしましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-19",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "优惠券在哪里领？",
      "pinyin": "Yōuhuìquàn zài nǎlǐ lǐng?",
      "t": {
        "en": "Where do I get a coupon?",
        "ko": "쿠폰은 어디서 받아요?",
        "es": "¿Dónde consigo un cupón?",
        "ja": "クーポンはどこでもらえますか？"
      },
      "tip": {
        "en": "Coupons live in the store's mini-program or the Alipay 卡包 (wallet) — look for 领券 before you pay.",
        "ko": "쿠폰은 가게 미니프로그램이나 알리페이 卡包(지갑)에 있어요. 결제 전에 领券(쿠폰 받기)를 찾아보세요.",
        "es": "Los cupones están en el mini-programa de la tienda o en la 卡包 (cartera) de Alipay: busca 领券 antes de pagar.",
        "ja": "クーポンは店のミニプログラムかAlipayの卡包（財布）にあります。支払い前に领券を探しましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-shop-20",
      "cat": "shop",
      "packId": "pack2-120",
      "hanzi": "请帮我开发票。",
      "pinyin": "Qǐng bāng wǒ kāi fāpiào.",
      "t": {
        "en": "Please make out a receipt for me.",
        "ko": "영수증(세금 계산서) 발급해 주세요.",
        "es": "Hágame la factura, por favor.",
        "ja": "領収書を発行してください。"
      },
      "tip": {
        "en": "开发票 takes a minute with the store's 发票二维码 — save your name and tax number in the app first.",
        "ko": "가게의 发票二维码(영수증 QR)만 찍으면 1분이면 돼요. 앱에 이름과 세금 번호를 미리 저장해 두세요.",
        "es": "Hacer la 发票 lleva un minuto con el QR de la tienda: guarda antes tu nombre y número fiscal en la app.",
        "ja": "店の发票二维码（領収書QR）を読めば1分で完了。アプリに氏名と登録番号を保存しておきましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-01",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "入住要交押金吗？",
      "pinyin": "Rùzhù yào jiāo yājīn ma?",
      "t": {
        "en": "Do I have to pay a deposit at check-in?",
        "ko": "체크인할 때 보증금 내야 해요?",
        "es": "¿Hay que pagar un depósito al hacer el check-in?",
        "ja": "チェックイン時に保証金は必要ですか？"
      },
      "tip": {
        "en": "Many mainland hotels charge a 押金 (deposit, often 200–500 yuan) and return it at check-out if the room is fine.",
        "ko": "본토 호텔은 보증금(押金, 보통 200~500위안)을 받고, 방에 문제가 없으면 체크아웃 때 돌려줘요.",
        "es": "Muchos hoteles de la China continental piden un 押金 (depósito, a menudo 200–500 yuanes) y lo devuelven al salir.",
        "ja": "中国本土のホテルは保証金（押金、多くは200〜500元）を預かり、部屋に問題がなければチェックアウト時に返します。"
      },
      "tier": "sample"
    },
    {
      "id": "sv2-hotel-02",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "押金什么时候退？",
      "pinyin": "Yājīn shénme shíhou tuì?",
      "t": {
        "en": "When is the deposit refunded?",
        "ko": "보증금은 언제 돌려줘요?",
        "es": "¿Cuándo me devuelven el depósito?",
        "ja": "保証金はいつ返金されますか？"
      },
      "tip": {
        "en": "Deposits go back to the original payment method; sometimes it takes 1–7 days.",
        "ko": "보증금은 원래 결제 수단으로 돌아가요. 1~7일 걸리는 경우도 있어요.",
        "es": "El depósito vuelve al método de pago original; a veces tarda de 1 a 7 días.",
        "ja": "保証金は元の支払い方法に戻ります。1〜7日かかることもあります。"
      },
      "tier": "sample"
    },
    {
      "id": "sv2-hotel-03",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "可以免押吗？",
      "pinyin": "Kěyǐ miǎn yā ma?",
      "t": {
        "en": "Can the deposit be waived?",
        "ko": "보증금 면제돼요?",
        "es": "¿Se puede eximir el depósito?",
        "ja": "保証金を免除できますか？"
      },
      "tip": {
        "en": "Some hotels waive the deposit for Alipay Sesame Credit or for long-stay guests — just ask.",
        "ko": "알리페이 선용(芝麻信用)이 높거나 장기 투숙이면 보증금을 면제해 주는 호텔도 있어요. 물어보세요.",
        "es": "Algunos hoteles eximen el depósito con el crédito Sesame de Alipay o para estancias largas: pregúntalo.",
        "ja": "Alipayの芝麻信用が高い人や長期滞在者は保証金免除になるホテルもあります。聞いてみましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-04",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "我想延迟到两点退房。",
      "pinyin": "Wǒ xiǎng yánchí dào liǎng diǎn tuìfáng.",
      "t": {
        "en": "I'd like to check out late, at 2 p.m.",
        "ko": "오후 두 시까지 늦게 체크아웃하고 싶어요.",
        "es": "Quiero hacer el check-out tarde, a las dos.",
        "ja": "午後2時までレイトチェックアウトしたいです。"
      },
      "tip": {
        "en": "延迟退房 (late check-out) is often possible until 2 p.m. — ask the desk one day ahead.",
        "ko": "延迟退房(늦은 체크아웃)은 보통 오후 2시까지 가능해요. 하루 전에 프런트에 말하세요.",
        "es": "延迟退房 (salida tardía) suele ser posible hasta las 14:00: avisa en recepción un día antes.",
        "ja": "延迟退房（レイトチェックアウト）は多くの場合14時まで可能。前日までにフロントへ。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-05",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "延迟退房要加钱吗？",
      "pinyin": "Yánchí tuìfáng yào jiā qián ma?",
      "t": {
        "en": "Is there an extra charge for late check-out?",
        "ko": "늦게 체크아웃하면 돈 더 내야 해요?",
        "es": "¿Cobran extra por la salida tardía?",
        "ja": "レイトチェックアウトは追加料金がかかりますか？"
      },
      "tip": {
        "en": "Hotels may charge half a night after 2–3 p.m. — ask the price before saying yes.",
        "ko": "오후 2~3시가 넘으면 반나절 요금을 받는 호텔도 있어요. 승낙 전에 얼마인지 물어보세요.",
        "es": "Algunos hoteles cobran media noche pasadas las 14:00–15:00: pregunta el precio antes de aceptar.",
        "ja": "14〜15時を過ぎると半泊分の料金がかかるホテルもあります。承諾前に料金を確認しましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-06",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "我想续住一晚。",
      "pinyin": "Wǒ xiǎng xùzhù yì wǎn.",
      "t": {
        "en": "I'd like to stay one more night.",
        "ko": "하루 더 묵고 싶어요.",
        "es": "Quiero quedarme una noche más.",
        "ja": "もう一泊したいです。"
      },
      "tip": {
        "en": "续住 means extend your stay — re-confirm the rate for the new night at the desk.",
        "ko": "续住는 숙박 연장이에요. 프런트에서 새 날짜 요금을 다시 확인하세요.",
        "es": "续住 es alargar la estancia: confirma en recepción la tarifa de la noche extra.",
        "ja": "续住は滞在延長。追加の夜の料金をフロントで確認しましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-07",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "我的房间可以帮忙打扫吗？",
      "pinyin": "Wǒ de fángjiān kěyǐ bāngmáng dǎsǎo ma?",
      "t": {
        "en": "Could my room be cleaned?",
        "ko": "방 청소 좀 해 주실 수 있어요?",
        "es": "¿Podrían limpiar mi habitación?",
        "ja": "部屋の掃除をお願いできますか？"
      },
      "tip": {
        "en": "打扫 means clean; hang the 请打扫 sign or call the front desk (请勿打扰 means do not disturb).",
        "ko": "打扫는 청소예요. 请打扫 표지판을 걸거나 프런트에 전화하세요. 请勿打扰는 '청소 금지'예요.",
        "es": "打扫 es limpiar: cuelga el cartel 请打扫 o llama a recepción (请勿打扰 significa «no molestar»).",
        "ja": "打扫は清掃。请打扫の札をかけるかフロントに電話を（请勿打扰は「おやすみ・起こさないで」）。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-08",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "可以帮我寄存行李到下午吗？",
      "pinyin": "Kěyǐ bāng wǒ jìcún xíngli dào xiàwǔ ma?",
      "t": {
        "en": "Can you keep my bags until the afternoon?",
        "ko": "오후까지 짐 맡길 수 있어요?",
        "es": "¿Pueden guardar mis maletas hasta la tarde?",
        "ja": "午後まで荷物を預かってもらえますか？"
      },
      "tip": {
        "en": "Left luggage (寄存) is usually next to the front desk; keep the receipt (存单).",
        "ko": "짐 보관(寄存)은 보통 프런트 옆에 있어요. 存单(보관 영수증)을 꼭 챙기세요.",
        "es": "El servicio de equipajes (寄存) suele estar junto a recepción: guarda el resguardo (存单).",
        "ja": "荷物預かり（寄存）はフロントの横が定番。預かり票（存单）をなくさないように。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-09",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "寄存行李要收费吗？",
      "pinyin": "Jìcún xíngli yào shōufèi ma?",
      "t": {
        "en": "Is there a fee to store luggage?",
        "ko": "짐 맡기는 데 돈 받아요?",
        "es": "¿Cobran por guardar el equipaje?",
        "ja": "荷物預かりは有料ですか？"
      },
      "tip": {
        "en": "收费 means to charge a fee — many hotels store bags for guests before check-in and after check-out, sometimes for a small charge.",
        "ko": "收费는 요금을 받는다는 뜻이에요. 체크인 전·체크아웃 후에 짐을 맡아 주는 호텔이 많고, 소액 요금을 받기도 해요.",
        "es": "收费 es cobrar: muchos hoteles guardan el equipaje antes del check-in y después del check-out, a veces por un módico precio.",
        "ja": "收费は有料という意味。チェックイン前やチェックアウト後に荷物を預かるホテルが多く、少額の料金がかかることも。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-10",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "有叫醒服务吗？",
      "pinyin": "Yǒu jiàoxǐng fúwù ma?",
      "t": {
        "en": "Do you have a wake-up call?",
        "ko": "모닝콜 있어요?",
        "es": "¿Tienen servicio de despertador?",
        "ja": "モーニングコールはありますか？"
      },
      "tip": {
        "en": "叫醒服务 is a wake-up call — give your room number and the exact time (for example 六点半, 6:30).",
        "ko": "叫醒服务는 모닝콜이에요. 방 번호와 정확한 시간(예: 六点半, 6시 30분)을 말하세요.",
        "es": "叫醒服务 es el servicio de despertador: da tu número de habitación y la hora exacta (por ejemplo 六点半, 6:30).",
        "ja": "叫醒服务はモーニングコール。部屋番号と正確な時間（例：六点半＝6時半）を伝えましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-11",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "可以叫个外卖吗？",
      "pinyin": "Kěyǐ jiào ge wàimài ma?",
      "t": {
        "en": "Can I order delivery?",
        "ko": "배달 음식 시켜도 돼요?",
        "es": "¿Puedo pedir comida a domicilio?",
        "ja": "デリバリーを頼んでもいいですか？"
      },
      "tip": {
        "en": "外卖 may have to be picked up in the lobby (大堂) — many hotels don't let riders go upstairs.",
        "ko": "外卖는 로비(大堂)에서 받아야 할 수 있어요. 배달원이 객실 층까지 못 올라가는 호텔이 많아요.",
        "es": "Puede que tengas que recoger la 外卖 en el vestíbulo (大堂): muchos hoteles no dejan subir al repartidor.",
        "ja": "外卖はロビー（大堂）で受け取る場合があります。配達員が客室階に上がれないホテルが多いです。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-12",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "我的房卡消磁了。",
      "pinyin": "Wǒ de fángkǎ xiāocí le.",
      "t": {
        "en": "My key card got demagnetized.",
        "ko": "방 카드가 자력이 풀렸어요.",
        "es": "Mi tarjeta de habitación se ha desmagnetizado.",
        "ja": "ルームカードが磁気不良になりました。"
      },
      "tip": {
        "en": "Keep the key card away from your phone — 房卡消磁了 means the card stopped working; the desk will re-issue it.",
        "ko": "방 카드는 휴대폰에서 떨어뜨려 두세요. 房卡消磁了는 카드가 안 되는 상태예요. 프런트에서 다시 발급해 줘요.",
        "es": "Mantén la tarjeta lejos del móvil: 房卡消磁了 significa que dejó de funcionar y en recepción te dan otra.",
        "ja": "カードはスマホと離して。房卡消磁了はカードが磁気不良で使えない状態。フロントで再発行してもらえます。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-13",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "房间没有热水。",
      "pinyin": "Fángjiān méiyǒu rèshuǐ.",
      "t": {
        "en": "There's no hot water in the room.",
        "ko": "방에 온수가 안 나와요.",
        "es": "No hay agua caliente en la habitación.",
        "ja": "部屋にお湯が出ません。"
      },
      "tip": {
        "en": "热水 is hot water — in some hotels it takes a few minutes to run hot, so wait a little first.",
        "ko": "热水은 온수예요. 일부 호텔은 온수가 나오기까지 몇 분 걸리기도 하니 조금 기다려 보세요.",
        "es": "热水 es agua caliente: en algunos hoteles tarda unos minutos en salir, espera un poco antes.",
        "ja": "热水はお湯。ホテルによっては出るまで数分かかるので、少し待ってみましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-14",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "有无烟房吗？",
      "pinyin": "Yǒu wúyānfáng ma?",
      "t": {
        "en": "Do you have a non-smoking room?",
        "ko": "금연실 있어요?",
        "es": "¿Tienen habitación para no fumadores?",
        "ja": "禁煙ルームはありますか？"
      },
      "tip": {
        "en": "无烟房 means non-smoking room — smoking indoors is banned in most Chinese cities, so ask for one.",
        "ko": "无烟房는 금연실이에요. 중국 대도시 대부분은 실내 흡연이 금지돼 있어요. 꼭 확인하세요.",
        "es": "无烟房 es habitación sin humos: fumar bajo techo está prohibido en casi toda China, así que pídela.",
        "ja": "无烟房は禁煙ルーム。中国の多くの都市では屋内喫煙禁止なので、禁煙室を頼みましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-15",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "可以加枕头吗？",
      "pinyin": "Kěyǐ jiā zhěntou ma?",
      "t": {
        "en": "Can I get an extra pillow?",
        "ko": "베개 하나 더 주실 수 있어요?",
        "es": "¿Puedo pedir otra almohada?",
        "ja": "枕を追加できますか？"
      },
      "tip": {
        "en": "加… means add an item — pillows, towels, blankets; housekeeping brings it quickly.",
        "ko": "加…는 물건을 더 요청하는 거예요. 베개·수건·담요 등을 말하면 객실 관리가 빨리 가져다줘요.",
        "es": "加… significa añadir algo: almohadas, toallas, mantas; el servicio de habitaciones lo trae rápido.",
        "ja": "加…は物を追加する意味。枕、タオル、毛布などを頼めば、すぐに持って来てくれます。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-16",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "可以换到安静一点的房间吗？",
      "pinyin": "Kěyǐ huàn dào ānjìng yìdiǎn de fángjiān ma?",
      "t": {
        "en": "Could I change to a quieter room?",
        "ko": "조금 더 조용한 방으로 바꿔 주실 수 있어요?",
        "es": "¿Puedo cambiarme a una habitación más tranquila?",
        "ja": "もう少し静かな部屋に替えてもらえますか？"
      },
      "tip": {
        "en": "安静 means quiet — ask for a room away from the lift (电梯) and the street (马路).",
        "ko": "安静은 조용한 거예요. 엘리베이터(电梯)와 큰길(马路)에서 먼 방을 달라고 하세요.",
        "es": "安静 es silenciosa: pide una habitación lejos del ascensor (电梯) y de la calle (马路).",
        "ja": "安静は静か。エレベーター（电梯）や大通り（马路）から離れた部屋を頼みましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-17",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "我要提前退房。",
      "pinyin": "Wǒ yào tíqián tuìfáng.",
      "t": {
        "en": "I need to check out early.",
        "ko": "일찍 체크아웃할게요.",
        "es": "Voy a hacer el check-out antes de tiempo.",
        "ja": "早めにチェックアウトします。"
      },
      "tip": {
        "en": "提前退房 means early check-out — tell the desk the day before so they can settle the bill.",
        "ko": "提前退房는 조기 체크아웃이에요. 계산이 빠르게 끝나도록 하루 전에 프런트에 알리세요.",
        "es": "提前退房 es salida anticipada: avisa en recepción el día antes para que preparen la cuenta.",
        "ja": "提前退房は早めのチェックアウト。前日にフロントへ伝えておくと精算がスムーズです。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-18",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "请帮我搬一下行李。",
      "pinyin": "Qǐng bāng wǒ bān yíxià xíngli.",
      "t": {
        "en": "Please help me with my luggage.",
        "ko": "짐 좀 옮겨 주세요.",
        "es": "¿Me ayuda con el equipaje?",
        "ja": "荷物を運ぶのを手伝ってください。"
      },
      "tip": {
        "en": "搬 means carry — bell staff (行李员) help at check-in and check-out.",
        "ko": "搬는 나르다예요. 체크인·체크아웃 때 行李员(벨보이)이 도와줘요.",
        "es": "搬 es cargar: el personal de equipajes (行李员) ayuda al entrar y al salir.",
        "ja": "搬は運ぶ。チェックイン・アウト時は行李员（ベルスタッフ）が手伝ってくれます。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-19",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "酒店可以代收快递吗？",
      "pinyin": "Jiǔdiàn kěyǐ dàishōu kuàidì ma?",
      "t": {
        "en": "Can the hotel receive a parcel for me?",
        "ko": "호텔에서 택배 대신 받아 줄 수 있어요?",
        "es": "¿El hotel puede recibir un paquete por mí?",
        "ja": "ホテルで荷物を受け取ってもらえますか？"
      },
      "tip": {
        "en": "代收 means receive on your behalf — give your name, check-in date and the tracking number.",
        "ko": "代收는 대신 받아 준다는 뜻이에요. 이름·체크인 날짜·운송장 번호를 알려 주세요.",
        "es": "代收 es recibir en tu nombre: da tu nombre, fecha de check-in y número de seguimiento.",
        "ja": "代收は代理受け取り。名前、チェックイン日、追跡番号を伝えましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-hotel-20",
      "cat": "hotel",
      "packId": "pack2-120",
      "hanzi": "前台在几楼？",
      "pinyin": "Qiántái zài jǐ lóu?",
      "t": {
        "en": "Which floor is the front desk?",
        "ko": "프런트는 몇 층이에요?",
        "es": "¿En qué piso está la recepción?",
        "ja": "フロントは何階ですか？"
      },
      "tip": {
        "en": "前台 is the front desk — in tall buildings it's often on an upper floor (for example 大堂在三楼, lobby on the 3rd floor).",
        "ko": "前台는 프런트예요. 고층 건물에서는 위층에 있는 경우가 많아요(예: 大堂在三楼, 로비는 3층).",
        "es": "前台 es la recepción; en edificios altos suele estar en un piso superior (por ejemplo 大堂在三楼, vestíbulo en el 3.º).",
        "ja": "前台はフロント。高層ビルでは上階にあることが多く、大堂在三楼ならロビーは3階です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-01",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "无糖。",
      "pinyin": "Wú táng.",
      "t": {
        "en": "No sugar.",
        "ko": "무당으로 해 주세요.",
        "es": "Sin azúcar.",
        "ja": "無糖でお願いします。"
      },
      "tip": {
        "en": "Chinese sugar levels: 无糖 (none), 微糖 (10%), 半糖 (50%), 少糖 (70%), 全糖 (100%).",
        "ko": "중국 당도 단계: 无糖(0%), 微糖(10%), 半糖(50%), 少糖(70%), 全糖(100%).",
        "es": "Niveles de azúcar en China: 无糖 (nada), 微糖 (10 %), 半糖 (50 %), 少糖 (70 %), 全糖 (100 %).",
        "ja": "中国の甘さ表記：无糖（なし）、微糖（10%）、半糖（50%）、少糖（70%）、全糖（100%）。"
      },
      "tier": "sample"
    },
    {
      "id": "sv2-cafe-02",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "微糖。",
      "pinyin": "Wēi táng.",
      "t": {
        "en": "Just a little sugar.",
        "ko": "아주 조금만 달게 해 주세요.",
        "es": "Muy poco azúcar.",
        "ja": "ほんの少し甘めで。"
      },
      "tip": {
        "en": "微糖 is usually 10–30 % sweetness — the common choice for milk tea.",
        "ko": "微糖는 보통 10~30% 당도로, 밀크티에서 많이 고르는 단계예요.",
        "es": "微糖 suele ser un 10–30 % de dulzor: la opción habitual en el té con leche.",
        "ja": "微糖は通常10〜30%の甘さ。ミルクティーでよく選ばれるレベルです。"
      },
      "tier": "sample"
    },
    {
      "id": "sv2-cafe-03",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "常温。",
      "pinyin": "Chángwēn.",
      "t": {
        "en": "Room temperature.",
        "ko": "상온으로 주세요.",
        "es": "A temperatura ambiente.",
        "ja": "常温でお願いします。"
      },
      "tip": {
        "en": "常温 means room temperature — neither hot nor iced; good for kids and sore throats.",
        "ko": "常温은 차갑지도 뜨겁지도 않은 상온이에요. 아이들이나 목이 아플 때 좋아요.",
        "es": "常温 es temperatura ambiente: ni frío ni caliente, ideal para niños o con dolor de garganta.",
        "ja": "常温は冷たくも熱くもない室温のこと。子どもや喉が痛いときに安心です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-04",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "冰块分开放。",
      "pinyin": "Bīngkuài fēn kāi fàng.",
      "t": {
        "en": "Put the ice in a separate cup.",
        "ko": "얼음은 따로 담아 주세요.",
        "es": "Ponga el hielo en un vaso aparte.",
        "ja": "氷は別のカップに入れてください。"
      },
      "tip": {
        "en": "分开 means separately — some shops charge a yuan for an extra cup, but the drink won't get watered down.",
        "ko": "分开는 따로따로예요. 컵값 1위안을 받는 집도 있지만 음료가 묽어지지 않아요.",
        "es": "分开 es por separado: algunas tiendas cobran un yuan por el vaso extra, pero la bebida no se aguada.",
        "ja": "分开は別々に。カップ代1元かかる店もありますが、飲み物が薄まりません。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-05",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "加椰果。",
      "pinyin": "Jiā yēguǒ.",
      "t": {
        "en": "Add coconut jelly, please.",
        "ko": "코코넛 젤리(예궈) 추가해 주세요.",
        "es": "Añada gelatina de coco, por favor.",
        "ja": "ナタデココを追加してください。"
      },
      "tip": {
        "en": "椰果 (yēguǒ) is chewy coconut jelly — a lighter alternative to 珍珠 (pearls).",
        "ko": "椰果(예궈)는 쫄깃한 코코넛 젤리예요. 珍珠(펄)보다 가벼운 토핑이에요.",
        "es": "El 椰果 (yēguǒ) es gelatina de coco masticable: una alternativa más ligera a las 珍珠 (perlas).",
        "ja": "椰果（ヤーゴー）はココナッツゼリー。珍珠（タピオカ）より軽めのトッピングです。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-06",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "加燕麦。",
      "pinyin": "Jiā yànmài.",
      "t": {
        "en": "Add oats, please.",
        "ko": "오트(귀리) 추가해 주세요.",
        "es": "Añada avena, por favor.",
        "ja": "オーツを追加してください。"
      },
      "tip": {
        "en": "燕麦 (oats) is a popular topping in newer tea shops, alongside 芋泥 (taro paste).",
        "ko": "燕麦(귀리)는 요즘 밀크티집에서 인기 있는 토핑이에요. 芋泥(토란 페이스트)과 함께 자주 보여요.",
        "es": "La 燕麦 (avena) es un topping popular en las tiendas nuevas, junto con el 芋泥 (puré de taro).",
        "ja": "燕麦（オーツ）は新しいティーショップで人気のトッピング。芋泥（タロ芋ペースト）と並んで定番です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-07",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "换成燕麦奶。",
      "pinyin": "Huànchéng yànmàinǎi.",
      "t": {
        "en": "Please switch to oat milk.",
        "ko": "오트밀크로 바꿔 주세요.",
        "es": "Cámbielo a leche de avena, por favor.",
        "ja": "オーツミルクに替えてください。"
      },
      "tip": {
        "en": "换 means switch — 燕麦奶 (oat milk) and 豆奶 (soy milk) are common options at big coffee chains.",
        "ko": "换는 바꾸다예요. 큰 커피 체인에서는 燕麦奶(오트밀크)·豆奶(두유)로 바꿀 수 있어요.",
        "es": "换 es cambiar: la 燕麦奶 (leche de avena) y la 豆奶 (leche de soja) son opciones habituales en las grandes cadenas.",
        "ja": "换は替える。大手コーヒーチェーンでは燕麦奶（オーツミルク）や豆奶（豆乳）に変更できます。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-08",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "加一份浓缩。",
      "pinyin": "Jiā yí fèn nóngsuō.",
      "t": {
        "en": "Add an extra shot, please.",
        "ko": "샷 하나 더 추가해 주세요.",
        "es": "Añada un shot extra, por favor.",
        "ja": "エスプレッソを1ショット追加してください。"
      },
      "tip": {
        "en": "浓缩 means espresso shot — “stronger” coffee in China is usually 多加一份浓缩.",
        "ko": "浓缩은 에스프레소 샷이에요. 중국에서 '더 진하게'는 보통 多加一份浓缩예요.",
        "es": "浓缩 es el shot de espresso; en China, un café «más fuerte» suele ser 多加一份浓缩.",
        "ja": "浓缩はエスプレッソショット。中国で「濃いめ」は通常多加一份浓缩です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-09",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "我要中杯。",
      "pinyin": "Wǒ yào zhōngbēi.",
      "t": {
        "en": "A medium, please.",
        "ko": "중간 사이즈로 주세요.",
        "es": "Mediano, por favor.",
        "ja": "Mサイズでお願いします。"
      },
      "tip": {
        "en": "Chinese sizes are 中杯 (medium), 大杯 (large) and 超大杯 (extra large) — there is rarely a “small”.",
        "ko": "중국 사이즈는 中杯(미디엄), 大杯(라지), 超大杯(특대)예요. '스몰'은 거의 없어요.",
        "es": "Los tamaños en China son 中杯 (mediano), 大杯 (grande) y 超大杯 (extra grande): rara vez hay «pequeño».",
        "ja": "中国のサイズは中杯（M）、大杯（L）、超大杯（XL）で、「スモール」はほとんどありません。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-10",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "给我一个杯套，谢谢。",
      "pinyin": "Gěi wǒ yí ge bēitào, xièxie.",
      "t": {
        "en": "A cup sleeve, please.",
        "ko": "컵 홀더 하나 주세요.",
        "es": "Una funda para el vaso, por favor.",
        "ja": "カップホルダーをください。"
      },
      "tip": {
        "en": "杯套 is a cup sleeve — it stops hot drinks burning your hand; ask at the counter.",
        "ko": "杯套는 컵 홀더예요. 뜨거운 음료로 손 데지 않게 해 줘요. 카운터에서 달라고 하세요.",
        "es": "El 杯套 es una funda para el vaso: evita quemarte con las bebidas calientes; pídela en el mostrador.",
        "ja": "杯套はカップホルダー。熱い飲み物でやけどしないように。カウンターで頼みましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-11",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "可以分开装吗？",
      "pinyin": "Kěyǐ fēnkāi zhuāng ma?",
      "t": {
        "en": "Could you pack them separately?",
        "ko": "따로따로 포장해 주실 수 있어요?",
        "es": "¿Puede empaquetarlos por separado?",
        "ja": "別々に袋に入れてもらえますか？"
      },
      "tip": {
        "en": "分开装 means separate bags — handy when you're carrying several drinks.",
        "ko": "分开装은 따로 포장해 달라는 거예요. 음료를 여러 잔 들고 갈 때 편해요.",
        "es": "分开装 es en bolsas separadas: práctico si llevas varias bebidas.",
        "ja": "分开装は別々の袋に。飲み物を何杯も持ち歩くとき便利です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-12",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "我是12号。",
      "pinyin": "Wǒ shì shí'èr hào.",
      "t": {
        "en": "I'm number 12.",
        "ko": "저 12번이에요.",
        "es": "Soy el número 12.",
        "ja": "12番です。"
      },
      "tip": {
        "en": "After ordering on the mini-program or at the counter, wait for your 取餐号 (pickup number) to be called.",
        "ko": "미니프로그램이나 카운터에서 주문한 뒤 取餐号(주문 번호)를 불러 주면 받으러 가세요.",
        "es": "Tras pedir en el mini-programa o en el mostrador, espera a que llamen tu 取餐号 (número de pedido).",
        "ja": "ミニプログラムかカウンターで注文したら、取餐号（受取番号）が呼ばれるのを待ちます。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-13",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "请给我纸巾。",
      "pinyin": "Qǐng gěi wǒ zhǐjīn.",
      "t": {
        "en": "Some napkins, please.",
        "ko": "휴지 좀 주세요.",
        "es": "Unas servilletas, por favor.",
        "ja": "ティッシュをください。"
      },
      "tip": {
        "en": "纸巾 (tissues) usually sit on the counter — 吸管 is a straw.",
        "ko": "纸巾(휴지)는 보통 카운터에 있어요. 吸管(빨대)과 함께 기억해 두세요.",
        "es": "Las 纸巾 (servilletas) suelen estar en el mostrador; 吸管 es pajita.",
        "ja": "纸巾（ティッシュ）はたいていカウンターに。吸管はストローです。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-14",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "有插座吗？",
      "pinyin": "Yǒu chāzuò ma?",
      "t": {
        "en": "Is there a power outlet?",
        "ko": "콘센트 있어요?",
        "es": "¿Hay enchufes?",
        "ja": "コンセントはありますか？"
      },
      "tip": {
        "en": "插座 means socket — cafés with 充电 (charging) spots fill up fast; plug in before ordering.",
        "ko": "插座는 콘센트예요. 充电(충전) 자리가 있는 카페는 금방 차요. 주문 전에 꽂아 두세요.",
        "es": "插座 es enchufe: las cafeterías con sitio para 充电 (cargar) se llenan rápido; enchufa antes de pedir.",
        "ja": "插座はコンセント。充电（充電）できる席のあるカフェはすぐ満席になるので、注文前に確保を。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-15",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "这里可以坐吗？",
      "pinyin": "Zhèlǐ kěyǐ zuò ma?",
      "t": {
        "en": "Can I sit here?",
        "ko": "여기 앉아도 돼요?",
        "es": "¿Puedo sentarme aquí?",
        "ja": "ここに座ってもいいですか？"
      },
      "tip": {
        "en": "坐 means sit — in busy shops you may be asked to 拼桌 (share a table) with strangers.",
        "ko": "坐는 앉다예요. 붐비는 가게에서는 모르는 사람과 拼桌(한 테이블 쓰기)을 부탁받기도 해요.",
        "es": "坐 es sentarse; en tiendas llenas puede que te pidan 拼桌 (compartir mesa) con desconocidos.",
        "ja": "坐は座る。混んでいる店では見知らぬ人と拼桌（相席）をお願いされることもあります。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-16",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "我要在这里喝。",
      "pinyin": "Wǒ yào zài zhèlǐ hē.",
      "t": {
        "en": "I'll drink it here.",
        "ko": "여기서 마실게요.",
        "es": "Lo tomo aquí.",
        "ja": "ここで飲みます。"
      },
      "tip": {
        "en": "堂食 (dine in) vs 外带 or 带走 (to go) — some shops charge a little more for dine-in.",
        "ko": "堂食(매장 식사)와 外带·带走(포장)가 있어요. 매장 식사가 조금 더 비싼 곳도 있어요.",
        "es": "堂食 (en el local) frente a 外带 o 带走 (para llevar): algunas tiendas cobran un poco más por consumir allí.",
        "ja": "堂食（店内）と外带・带走（持ち帰り）。店内のほうが少し高い店もあります。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-17",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "有咖啡豆卖吗？",
      "pinyin": "Yǒu kāfēidòu mài ma?",
      "t": {
        "en": "Do you sell coffee beans?",
        "ko": "커피 원두 팔아요?",
        "es": "¿Venden café en grano?",
        "ja": "コーヒー豆は売っていますか？"
      },
      "tip": {
        "en": "咖啡豆 are coffee beans — local roasters make nice souvenirs; ask for 中度烘焙 (medium roast).",
        "ko": "咖啡豆는 커피 원두예요. 로컬 로스터리 원두는 기념품으로 좋아요. 中度烘焙(중간 로스팅)을 찾아보세요.",
        "es": "Los 咖啡豆 (granos de café) de tostadores locales son un buen recuerdo; pide 中度烘焙 (tueste medio).",
        "ja": "咖啡豆はコーヒー豆。地元のロースターの豆はお土産にぴったり。中度烘焙（中煎り）を頼みましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-18",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "帮忙加一点奶。",
      "pinyin": "Bāngmáng jiā yìdiǎn nǎi.",
      "t": {
        "en": "Please add a little milk.",
        "ko": "우유 조금만 넣어 주세요.",
        "es": "Añada un poco de leche, por favor.",
        "ja": "ミルクを少し入れてください。"
      },
      "tip": {
        "en": "加奶 means add milk; in tea shops 奶 can mean milk or creamer.",
        "ko": "加奶는 우유를 넣어 달라는 거예요. 밀크티집에서 奶는 우유나 크리머를 뜻해요.",
        "es": "加奶 es añadir leche; en las tiendas de té, 奶 puede ser leche o crema.",
        "ja": "加奶はミルクを足すこと。ティーショップの奶はミルクかクリームのことを指します。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-19",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "这个太苦了。",
      "pinyin": "Zhège tài kǔ le.",
      "t": {
        "en": "This is too bitter.",
        "ko": "이거 너무 써요.",
        "es": "Esto está demasiado amargo.",
        "ja": "これは苦すぎます。"
      },
      "tip": {
        "en": "苦 means bitter — ask for 少一点水 (less water) or 多一份奶 (more milk).",
        "ko": "苦는 쓰다는 뜻이에요. 少一点水(물 조금만)나 多一份奶(우유 한 번 더)를 부탁하세요.",
        "es": "苦 es amargo: pide 少一点水 (menos agua) o 多一份奶 (más leche).",
        "ja": "苦は苦い。少一点水（お湯少なめ）か多一份奶（ミルク多め）を頼みましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-cafe-20",
      "cat": "cafe",
      "packId": "pack2-120",
      "hanzi": "今天有什么推荐？",
      "pinyin": "Jīntiān yǒu shénme tuījiàn?",
      "t": {
        "en": "What do you recommend today?",
        "ko": "오늘 추천 메뉴 있어요?",
        "es": "¿Qué recomienda hoy?",
        "ja": "今日のおすすめは何ですか？"
      },
      "tip": {
        "en": "推荐 means recommendation — seasonal drinks (季节限定) are often written on a chalkboard.",
        "ko": "推荐는 추천이에요. 季节限定(시즌 한정) 음료는 칠판에 적혀 있는 경우가 많아요.",
        "es": "推荐 es recomendación: las bebidas de temporada (季节限定) suelen estar en la pizarra.",
        "ja": "推荐はおすすめ。季节限定（季節限定）ドリンクは黒板に書いてあることが多いです。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-01",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "附近有药店吗？",
      "pinyin": "Fùjìn yǒu yàodiàn ma?",
      "t": {
        "en": "Is there a pharmacy nearby?",
        "ko": "근처에 약국 있어요?",
        "es": "¿Hay una farmacia cerca?",
        "ja": "近くに薬局はありますか？"
      },
      "tip": {
        "en": "药店 is a pharmacy — look for a green cross, and 24小时 means open around the clock.",
        "ko": "药店는 약국이에요. 초록색 십자 표시를 찾고, 24小时는 24시간 영업이라는 뜻이에요.",
        "es": "药店 es una farmacia: busca una cruz verde; 24小时 significa abierta las 24 horas.",
        "ja": "药店は薬局。緑の十字を探しましょう。24小时は24時間営業の意味です。"
      },
      "tier": "sample"
    },
    {
      "id": "sv2-emg-02",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "我有点感冒。",
      "pinyin": "Wǒ yǒudiǎn gǎnmào.",
      "t": {
        "en": "I have a bit of a cold.",
        "ko": "감기에 좀 걸렸어요.",
        "es": "Estoy un poco resfriado/a.",
        "ja": "少し風邪気味です。"
      },
      "tip": {
        "en": "感冒 is a cold and 发烧 (fāshāo) is a fever — the pharmacist will ask which one you have.",
        "ko": "感冒는 감기, 发烧(fāshāo)는 열이에요. 약사가 어느 쪽인지 물어봐요.",
        "es": "感冒 es resfriado y 发烧 (fāshāo) es fiebre: el farmacéutico te preguntará cuál tienes.",
        "ja": "感冒は風邪、发烧（fāshāo）は熱。薬剤師にどちらかを聞かれます。"
      },
      "tier": "sample"
    },
    {
      "id": "sv2-emg-03",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "我发烧了。",
      "pinyin": "Wǒ fāshāo le.",
      "t": {
        "en": "I have a fever.",
        "ko": "열이 나요.",
        "es": "Tengo fiebre.",
        "ja": "熱があります。"
      },
      "tip": {
        "en": "Pharmacies take your temperature first (量体温) and may ask about allergies.",
        "ko": "약국에서는 먼저 체온을 재고(量体温) 알레르기 여부를 물어볼 수 있어요.",
        "es": "En la farmacia te toman la temperatura primero (量体温) y pueden preguntar por alergias.",
        "ja": "薬局ではまず体温を測り（量体温）、アレルギーを聞かれることがあります。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-04",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "有退烧药吗？",
      "pinyin": "Yǒu tuìshāoyào ma?",
      "t": {
        "en": "Do you have fever medicine?",
        "ko": "해열제 있어요?",
        "es": "¿Tiene medicamento para la fiebre?",
        "ja": "解熱剤はありますか？"
      },
      "tip": {
        "en": "退烧药 is a fever reducer — common ones are 布洛芬 (ibuprofen) and 对乙酰氨基酚 (acetaminophen).",
        "ko": "退烧药는 해열제예요. 布洛芬(이부프로펜), 对乙酰氨基酚(아세트아미노펜)이 흔해요.",
        "es": "退烧药 es un antitérmico: los habituales son 布洛芬 (ibuprofeno) y 对乙酰氨基酚 (paracetamol).",
        "ja": "退烧药は解熱剤。よく使われるのは布洛芬（イブプロフェン）と对乙酰氨基酚（アセトアミノフェン）です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-05",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "有止痛药吗？",
      "pinyin": "Yǒu zhǐtòngyào ma?",
      "t": {
        "en": "Do you have painkillers?",
        "ko": "진통제 있어요?",
        "es": "¿Tiene analgésicos?",
        "ja": "痛み止めはありますか？"
      },
      "tip": {
        "en": "止痛药 covers headaches and period pain — tell the pharmacist where it hurts.",
        "ko": "止痛药는 두통·생리통 등에 쓰는 진통제예요. 약사에게 어디가 아픈지 말하세요.",
        "es": "止痛药 sirve para dolores de cabeza y menstruales: dile al farmacéutico dónde te duele.",
        "ja": "止痛药は頭痛や生理痛などに使う鎮痛剤。薬剤師にどこが痛いか伝えましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-06",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "我拉肚子了。",
      "pinyin": "Wǒ lādùzi le.",
      "t": {
        "en": "I have diarrhea.",
        "ko": "설사를 해요.",
        "es": "Tengo diarrea.",
        "ja": "お腹を下しました。"
      },
      "tip": {
        "en": "拉肚子 means diarrhea — ask for 止泻药 (antidiarrheal) and drink bottled water.",
        "ko": "拉肚子는 설사예요. 止泻药(지사제)를 달라고 하고 생수를 드세요.",
        "es": "拉肚子 es diarrea: pide 止泻药 (antidiarreico) y bebe agua embotellada.",
        "ja": "拉肚子は下痢。止泻药（下痢止め）をもらい、ミネラルウォーターを飲みましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-07",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "我过敏了。",
      "pinyin": "Wǒ guòmǐn le.",
      "t": {
        "en": "I'm having an allergic reaction.",
        "ko": "알레르기가 났어요.",
        "es": "Tengo una reacción alérgica.",
        "ja": "アレルギー反応が出ました。"
      },
      "tip": {
        "en": "Show any rash (皮疹) or swelling to the pharmacist — 抗过敏药 is allergy medicine.",
        "ko": "발진(皮疹)이나 부어 오른 곳을 약사에게 보여 주세요. 抗过敏药는 항알레르기 약이에요.",
        "es": "Muestra al farmacéutico cualquier sarpullido (皮疹) o hinchazón: 抗过敏药 es el antihistamínico.",
        "ja": "発疹（皮疹）や腫れを薬剤師に見せましょう。抗过敏药はアレルギー薬です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-08",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "需要处方吗？",
      "pinyin": "Xūyào chǔfāng ma?",
      "t": {
        "en": "Do I need a prescription?",
        "ko": "처방전 필요해요?",
        "es": "¿Necesito receta?",
        "ja": "処方箋は必要ですか？"
      },
      "tip": {
        "en": "处方药 is prescription-only and 非处方药 is over-the-counter — both are clearly marked on the box.",
        "ko": "处方药는 처방전이 필요한 약, 非处方药는 일반 의약품이에요. 상자에 표시돼 있어요.",
        "es": "处方药 es solo con receta y 非处方药 es de venta libre: ambas se marcan en la caja.",
        "ja": "处方药は処方箋が必要な薬、非处方药は市販薬。箱に表示があります。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-09",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "一天吃几次？",
      "pinyin": "Yì tiān chī jǐ cì?",
      "t": {
        "en": "How many times a day do I take it?",
        "ko": "하루에 몇 번 먹어요?",
        "es": "¿Cuántas veces al día lo tomo?",
        "ja": "1日何回飲みますか？"
      },
      "tip": {
        "en": "一天三次 means three times a day — 饭后 (after meals) or 饭前 (before meals) is printed on the box.",
        "ko": "一天三次는 하루 세 번이에요. 饭后(식후)인지 饭前(식전)인지 상자에 적혀 있어요.",
        "es": "一天三次 es tres veces al día: 饭后 (después de comer) o 饭前 (antes) viene impreso en la caja.",
        "ja": "一天三次は1日3回。饭后（食後）か饭前（食前）かは箱に書いてあります。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-10",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "一次吃几粒？",
      "pinyin": "Yí cì chī jǐ lì?",
      "t": {
        "en": "How many pills at a time?",
        "ko": "한 번에 몇 알 먹어요?",
        "es": "¿Cuántas pastillas por vez?",
        "ja": "1回に何錠飲みますか？"
      },
      "tip": {
        "en": "粒 (lì) counts pills and capsules; 片 (piàn) counts tablets.",
        "ko": "粒(lì)은 알약·캡슐을 세는 단위이고, 片(piàn)은 정제를 세요.",
        "es": "粒 (lì) cuenta pastillas y cápsulas; 片 (piàn) cuenta comprimidos.",
        "ja": "粒（lì）はカプセルや丸剤、片（piàn）は錠剤を数える言葉です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-11",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "这个药会让人困吗？",
      "pinyin": "Zhège yào huì ràng rén kùn ma?",
      "t": {
        "en": "Does this medicine make you drowsy?",
        "ko": "이 약은 졸음을 유발해요?",
        "es": "¿Este medicamento da sueño?",
        "ja": "この薬は眠くなりますか？"
      },
      "tip": {
        "en": "困 means sleepy — important to ask if you're driving or flying.",
        "ko": "困은 졸리다는 뜻이에요. 운전하거나 비행기를 탈 예정이면 꼭 물어보세요.",
        "es": "困 significa somnoliento: importante si vas a conducir o volar.",
        "ja": "困は眠くなること。運転やフライトの予定があるなら必ず聞きましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-12",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "急诊在哪儿？",
      "pinyin": "Jízhěn zài nǎr?",
      "t": {
        "en": "Where's the emergency room?",
        "ko": "응급실이 어디예요?",
        "es": "¿Dónde están las urgencias?",
        "ja": "救急外来はどこですか？"
      },
      "tip": {
        "en": "急诊 is the ER and is usually open 24 hours; 门诊 is the regular outpatient clinic.",
        "ko": "急诊는 응급실이고 보통 24시간 열려 있어요. 门诊은 일반 외래예요.",
        "es": "急诊 son las urgencias, normalmente abiertas 24 horas; 门诊 es la consulta externa normal.",
        "ja": "急诊は救急外来で通常24時間開いています。门诊は一般外来です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-13",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "我需要挂号。",
      "pinyin": "Wǒ xūyào guàhào.",
      "t": {
        "en": "I need to register for a doctor.",
        "ko": "진료 접수해야 해요.",
        "es": "Necesito registrarme para ver al médico.",
        "ja": "受付（初診登録）が必要です。"
      },
      "tip": {
        "en": "In Chinese hospitals you 挂号 (register) first — self-service kiosks often have an English menu.",
        "ko": "중국 병원은 먼저 挂号(접수)를 해요. 무인 발권기에는 영어 메뉴가 있는 경우가 많아요.",
        "es": "En los hospitales chinos primero hay que 挂号 (registrarse): los quioscos suelen tener menú en inglés.",
        "ja": "中国の病院ではまず挂号（受付登録）。自動受付機には英語メニューがあることが多いです。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-14",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "我是外国人，没有医保。",
      "pinyin": "Wǒ shì wàiguó rén, méiyǒu yībǎo.",
      "t": {
        "en": "I'm a foreigner and don't have Chinese health insurance.",
        "ko": "저는 외국인이고 중국 의료보험이 없어요.",
        "es": "Soy extranjero/a y no tengo seguro médico chino.",
        "ja": "外国人で、中国の医療保険に入っていません。"
      },
      "tip": {
        "en": "医保 is China's medical insurance — say this at registration and keep every receipt for your travel insurance.",
        "ko": "医保는 중국 의료보험이에요. 접수할 때 말하고, 여행자 보험 청구용으로 영수증을 모두 챙기세요.",
        "es": "医保 es el seguro médico chino: dilo al registrarte y guarda todos los recibos para tu seguro de viaje.",
        "ja": "医保は中国の医療保険。受付で伝え、旅行保険の請求用に領収書をすべて保管しましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-15",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "附近有医院吗？",
      "pinyin": "Fùjìn yǒu yīyuàn ma?",
      "t": {
        "en": "Is there a hospital nearby?",
        "ko": "근처에 병원 있어요?",
        "es": "¿Hay un hospital cerca?",
        "ja": "近くに病院はありますか？"
      },
      "tip": {
        "en": "医院 can also mean a small clinic; 三甲医院 are the big public hospitals.",
        "ko": "医院은 작은 클리닉을 뜻할 수도 있어요. 三甲医院는 대형 공립병원이에요.",
        "es": "医院 también puede ser una clínica pequeña; los 三甲医院 son los grandes hospitales públicos.",
        "ja": "医院は小さなクリニックを指すことも。三甲医院は大きな公立病院です。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-16",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "我对青霉素过敏。",
      "pinyin": "Wǒ duì qīngméisù guòmǐn.",
      "t": {
        "en": "I'm allergic to penicillin.",
        "ko": "페니실린 알레르기가 있어요.",
        "es": "Soy alérgico/a a la penicilina.",
        "ja": "ペニシリンアレルギーがあります。"
      },
      "tip": {
        "en": "青霉素 is penicillin — always tell the doctor your allergies (过敏史) before any injection.",
        "ko": "青霉素는 페니실린이에요. 주사 맞기 전에 알레르기 이력(过敏史)을 꼭 알리세요.",
        "es": "青霉素 es penicilina: di siempre al médico tus alergias (过敏史) antes de cualquier inyección.",
        "ja": "青霉素はペニシリン。注射の前に必ずアレルギー歴（过敏史）を医師に伝えましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-17",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "我的钱包丢了。",
      "pinyin": "Wǒ de qiánbāo diū le.",
      "t": {
        "en": "I lost my wallet.",
        "ko": "지갑을 잃어버렸어요.",
        "es": "He perdido la cartera.",
        "ja": "財布をなくしました。"
      },
      "tip": {
        "en": "钱包 is a wallet — file a police report (报案) at the nearest 派出所.",
        "ko": "钱包는 지갑이에요. 가까운 派出所(파출소)에서 报案(신고)하세요.",
        "es": "钱包 es la cartera: denuncia (报案) en la comisaría (派出所) más cercana.",
        "ja": "钱包は財布。最寄りの派出所（交番）で报案（届け出）をしましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-18",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "我要报案。",
      "pinyin": "Wǒ yào bào'àn.",
      "t": {
        "en": "I want to report it to the police.",
        "ko": "경찰에 신고하고 싶어요.",
        "es": "Quiero denunciar a la policía.",
        "ja": "警察に届け出たいです。"
      },
      "tip": {
        "en": "报案 means report to the police — you'll get a 报案回执 for your insurance claim.",
        "ko": "报案는 경찰에 신고하는 거예요. 보험 청구에 쓸 报案回执(신고 접수증)을 받으세요.",
        "es": "报案 es denunciar a la policía: pide el 报案回执 (justificante de denuncia) para el seguro.",
        "ja": "报案は警察への届け出。保険請求に使う报案回执（届け出控え）をもらいましょう。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-19",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "我需要翻译。",
      "pinyin": "Wǒ xūyào fānyì.",
      "t": {
        "en": "I need an interpreter.",
        "ko": "통역이 필요해요.",
        "es": "Necesito un intérprete.",
        "ja": "通訳が必要です。"
      },
      "tip": {
        "en": "翻译 means interpreter — the 110 police hotline can connect you to English support in big cities.",
        "ko": "翻译는 통역이에요. 대도시에서는 110 경찰 핫라인으로 영어 지원을 연결받을 수 있어요.",
        "es": "翻译 es intérprete: la línea de policía 110 puede conectar con apoyo en inglés en las grandes ciudades.",
        "ja": "翻译は通訳。大都市では110番の警察ホットラインで英語サポートにつないでもらえます。"
      },
      "tier": "pro"
    },
    {
      "id": "sv2-emg-20",
      "cat": "emg",
      "packId": "pack2-120",
      "hanzi": "请给我创可贴。",
      "pinyin": "Qǐng gěi wǒ chuàngkětiē.",
      "t": {
        "en": "Please give me a bandage.",
        "ko": "반창고 주세요.",
        "es": "Deme una tirita, por favor.",
        "ja": "ばんそうこうをください。"
      },
      "tip": {
        "en": "创可贴 is an adhesive bandage — 消毒水 (disinfectant) and 碘伏 (iodine) sit next to it.",
        "ko": "创可贴는 반창고예요. 옆에 消毒水(소독액)·碘伏(요오드)도 있어요.",
        "es": "创可贴 es una tirita; 消毒水 (desinfectante) e 碘伏 (yodo) están al lado.",
        "ja": "创可贴はばんそうこう。消毒水（消毒液）や碘伏（ヨード）も並んでいます。"
      },
      "tier": "pro"
    }
  ]
});
