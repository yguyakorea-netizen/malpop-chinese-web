/* MalPop Chinese — Travel Survival Pack 3 (+160 phrases → 400 total · 8 categories × 50).
   +10 phrases for each existing category (Meituan delivery, DiDi, WeChat Pay, hotel fixes, café orders,
   emergency aid) and two new categories: ✈️ Airport & Flights (50) and 🏥 Doctor & Pharmacy (50).
   SAMPLE: first 6 phrases in each new category (12) · PRO: the other 148.
   Modular: window.MALPOP_ZH_SURVIVAL_PACKS is an array — append more packs with the same item shape.
   Fields: id, cat, packId, hanzi (Simplified), pinyin (tone-marked), t{en,ko,es,ja}, tip{en,ko,es,ja}, tier(sample|pro).
   100% original; no textbook text. */
window.MALPOP_ZH_SURVIVAL_PACKS = window.MALPOP_ZH_SURVIVAL_PACKS || [];
window.MALPOP_ZH_SURVIVAL_PACKS.push({
 "packId": "pack3-160",
 "version": 1,
 "counts": {
  "added": 160,
  "sample": 12,
  "pro": 148
 },
 "categories": [
  {
   "id": "airport",
   "icon": "✈️",
   "tint": "sky",
   "name": {
    "en": "Airport & Flights",
    "ko": "공항·탑승",
    "es": "Aeropuerto y vuelos",
    "ja": "空港・搭乗"
   },
   "desc": {
    "en": "Check-in, security, boarding gates and luggage pick-up.",
    "ko": "체크인·보안검색·탑승구·수하물 찾기.",
    "es": "Facturación, seguridad, puertas de embarque y recogida de equipaje.",
    "ja": "チェックイン・保安検査・搭乗ゲート・荷物受け取り。"
   }
  },
  {
   "id": "hospital",
   "icon": "🏥",
   "tint": "mint",
   "name": {
    "en": "Doctor & Pharmacy",
    "ko": "병원·약국",
    "es": "Médico y farmacia",
    "ja": "病院・薬局"
   },
   "desc": {
    "en": "Register, describe symptoms, get tests and pick up medicine.",
    "ko": "접수·증상 설명·검사·약 받기.",
    "es": "Registro, síntomas, pruebas y recoger la medicina.",
    "ja": "受付・症状説明・検査・薬の受け取り。"
   }
  }
 ],
 "items": [
  {
   "id": "sv3-food-01",
   "cat": "food",
   "packId": "pack3-160",
   "hanzi": "我在美团上点餐。",
   "pinyin": "Wǒ zài Měituán shàng diǎn cān.",
   "t": {
    "en": "I'm ordering on Meituan.",
    "ko": "메이투안으로 주문해요.",
    "es": "Pido por Meituan.",
    "ja": "美団で注文しています。"
   },
   "tip": {
    "en": "美团 is China's big food-delivery app; its rival is 饿了么.",
    "ko": "美团는 중국 대표 배달 앱, 경쟁 앱은 饿了么.",
    "es": "Meituan es la gran app de reparto; su rival es 饿了么.",
    "ja": "美団は中国の出前アプリ、ライバルは饿了么。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-food-02",
   "cat": "food",
   "packId": "pack3-160",
   "hanzi": "可以送到酒店前台吗？",
   "pinyin": "Kěyǐ sòng dào jiǔdiàn qiántái ma?",
   "t": {
    "en": "Can you deliver it to the hotel front desk?",
    "ko": "호텔 프런트로 배달해 주실 수 있나요?",
    "es": "¿Pueden traerlo a recepción del hotel?",
    "ja": "ホテルのフロントに届けてもらえますか？"
   },
   "tip": {
    "en": "Put the hotel name and room number in the order note.",
    "ko": "배달 메모에 호텔 이름과 객실 번호를 적어요.",
    "es": "Pon el hotel y la habitación en la nota del pedido.",
    "ja": "注文メモにホテル名と部屋番号を書く。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-food-03",
   "cat": "food",
   "packId": "pack3-160",
   "hanzi": "我的外卖到哪儿了？",
   "pinyin": "Wǒ de wàimài dào nǎr le?",
   "t": {
    "en": "Where's my delivery?",
    "ko": "제 배달 어디쯤이에요?",
    "es": "¿Dónde está mi pedido?",
    "ja": "私の出前はどこですか？"
   },
   "tip": {
    "en": "外卖 = takeout or delivery food.",
    "ko": "外卖 = 배달 음식.",
    "es": "外卖 = comida a domicilio.",
    "ja": "外卖＝デリバリー料理。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-food-04",
   "cat": "food",
   "packId": "pack3-160",
   "hanzi": "请放门口，谢谢。",
   "pinyin": "Qǐng fàng ménkǒu, xièxie.",
   "t": {
    "en": "Please leave it at the door, thanks.",
    "ko": "문 앞에 놓아 주세요, 감사합니다.",
    "es": "Déjelo en la puerta, gracias.",
    "ja": "ドアの前に置いてください、ありがとう。"
   },
   "tip": {
    "en": "Common delivery instruction (无接触配送).",
    "ko": "흔한 비대면 배달 요청.",
    "es": "Instrucción habitual (entrega sin contacto).",
    "ja": "よくある置き配の指示。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-food-05",
   "cat": "food",
   "packId": "pack3-160",
   "hanzi": "我要加一份米饭。",
   "pinyin": "Wǒ yào jiā yí fèn mǐfàn.",
   "t": {
    "en": "I'd like an extra bowl of rice.",
    "ko": "밥 한 공기 추가할게요.",
    "es": "Quiero una ración extra de arroz.",
    "ja": "ご飯を一杯追加してください。"
   },
   "tip": {
    "en": "加一份 = add one portion.",
    "ko": "加一份 = 한 인분 추가.",
    "es": "加一份 = añadir una ración.",
    "ja": "加一份＝一人前追加。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-food-06",
   "cat": "food",
   "packId": "pack3-160",
   "hanzi": "这个可以做成微辣吗？",
   "pinyin": "Zhège kěyǐ zuò chéng wēilà ma?",
   "t": {
    "en": "Can you make this mildly spicy?",
    "ko": "이거 살짝 맵게 해 주실 수 있나요?",
    "es": "¿Se puede hacer poco picante?",
    "ja": "これは少し辛めにできますか？"
   },
   "tip": {
    "en": "微辣 = mild, 中辣 = medium, 特辣 = extra hot.",
    "ko": "微辣=덜 맵게, 中辣=보통, 特辣=아주 맵게.",
    "es": "微辣 = poco, 中辣 = medio, 特辣 = mucho.",
    "ja": "微辣＝少し、中辣＝中辛、特辣＝激辛。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-food-07",
   "cat": "food",
   "packId": "pack3-160",
   "hanzi": "请给我两双一次性筷子。",
   "pinyin": "Qǐng gěi wǒ liǎng shuāng yícìxìng kuàizi.",
   "t": {
    "en": "Please give me two pairs of disposable chopsticks.",
    "ko": "일회용 젓가락 두 켤레 주세요.",
    "es": "Deme dos pares de palillos desechables, por favor.",
    "ja": "使い捨てのお箸を二膳ください。"
   },
   "tip": {
    "en": "一次性 = disposable; 打包餐具 = takeaway cutlery.",
    "ko": "一次性 = 일회용; 打包餐具 = 포장 수저.",
    "es": "一次性 = desechable; 打包餐具 = cubiertos para llevar.",
    "ja": "一次性＝使い捨て、打包餐具＝持ち帰り用食器。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-food-08",
   "cat": "food",
   "packId": "pack3-160",
   "hanzi": "有冰镇饮料吗？",
   "pinyin": "Yǒu bīngzhèn yǐnliào ma?",
   "t": {
    "en": "Do you have chilled drinks?",
    "ko": "시원한 음료 있나요?",
    "es": "¿Tienen bebidas bien frías?",
    "ja": "よく冷えた飲み物はありますか？"
   },
   "tip": {
    "en": "冰镇 = ice-chilled.",
    "ko": "冰镇 = 얼음처럼 차갑게.",
    "es": "冰镇 = bien frío.",
    "ja": "冰镇＝しっかり冷やした。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-food-09",
   "cat": "food",
   "packId": "pack3-160",
   "hanzi": "我要半份。",
   "pinyin": "Wǒ yào bàn fèn.",
   "t": {
    "en": "I'd like half a portion.",
    "ko": "반만 주세요.",
    "es": "Quiero media ración.",
    "ja": "半分でお願いします。"
   },
   "tip": {
    "en": "Some dishes can be ordered 半份 or 小份.",
    "ko": "半份·小份로 주문할 수 있는 요리가 있어요.",
    "es": "Algunos platos se piden en media ración.",
    "ja": "半份や小份で頼める料理もあります。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-food-10",
   "cat": "food",
   "packId": "pack3-160",
   "hanzi": "麻烦帮我热一下。",
   "pinyin": "Máfan bāng wǒ rè yíxià.",
   "t": {
    "en": "Could you heat this up for me?",
    "ko": "데워 주실 수 있나요?",
    "es": "¿Me lo puede calentar?",
    "ja": "温めてもらえますか？"
   },
   "tip": {
    "en": "热一下 = warm it up a little.",
    "ko": "热一下 = 살짝 데우다.",
    "es": "热一下 = calentar un poco.",
    "ja": "热一下＝少し温める。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-taxi-01",
   "cat": "taxi",
   "packId": "pack3-160",
   "hanzi": "我在滴滴上叫了车。",
   "pinyin": "Wǒ zài Dīdī shàng jiào le chē.",
   "t": {
    "en": "I called a car on DiDi.",
    "ko": "디디로 차를 불렀어요.",
    "es": "Pedí un coche en DiDi.",
    "ja": "DiDiで車を呼びました。"
   },
   "tip": {
    "en": "滴滴 (Dīdī) is China's main ride-hailing app.",
    "ko": "滴滴는 중국 대표 차량 호출 앱.",
    "es": "DiDi es la gran app de coches en China.",
    "ja": "DiDiは中国の配車アプリ。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-taxi-02",
   "cat": "taxi",
   "packId": "pack3-160",
   "hanzi": "司机还有几分钟到？",
   "pinyin": "Sījī hái yǒu jǐ fēnzhōng dào?",
   "t": {
    "en": "How many minutes until the driver arrives?",
    "ko": "기사님이 몇 분 뒤에 도착해요?",
    "es": "¿En cuántos minutos llega el conductor?",
    "ja": "運転手さんはあと何分で着きますか？"
   },
   "tip": {
    "en": "The app shows the ETA, phone colour and plate.",
    "ko": "앱에 도착 시간과 차 번호가 떠요.",
    "es": "La app muestra la llegada y la matrícula.",
    "ja": "アプリに到着予定とナンバーが出ます。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-taxi-03",
   "cat": "taxi",
   "packId": "pack3-160",
   "hanzi": "我穿白色外套，在门口等您。",
   "pinyin": "Wǒ chuān báisè wàitào, zài ménkǒu děng nín.",
   "t": {
    "en": "I'm in a white coat, waiting at the entrance.",
    "ko": "흰색 외투 입고 문 앞에서 기다릴게요.",
    "es": "Llevo un abrigo blanco y espero en la entrada.",
    "ja": "白いコートで入り口で待っています。"
   },
   "tip": {
    "en": "Tell the driver what you're wearing so they spot you.",
    "ko": "기사님이 찾기 쉽게 복장을 알려요.",
    "es": "Dilo para que el conductor te encuentre.",
    "ja": "運転手が見つけやすいように服装を伝える。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-taxi-04",
   "cat": "taxi",
   "packId": "pack3-160",
   "hanzi": "您的车牌号是多少？",
   "pinyin": "Nín de chēpáihào shì duōshao?",
   "t": {
    "en": "What's your licence plate number?",
    "ko": "차 번호가 어떻게 되세요?",
    "es": "¿Cuál es su matrícula?",
    "ja": "ナンバーは何番ですか？"
   },
   "tip": {
    "en": "Match plate and colour before getting in at night.",
    "ko": "밤에는 번호와 차 색을 꼭 확인하세요.",
    "es": "De noche compara matrícula y color.",
    "ja": "夜はナンバーと色を確認してください。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-taxi-05",
   "cat": "taxi",
   "packId": "pack3-160",
   "hanzi": "可以在前面路口掉头吗？",
   "pinyin": "Kěyǐ zài qiánmiàn lùkǒu diàotóu ma?",
   "t": {
    "en": "Can you make a U-turn at the next intersection?",
    "ko": "앞 교차로에서 유턴할 수 있어요?",
    "es": "¿Puede dar la vuelta en el cruce?",
    "ja": "前の交差点でUターンできますか？"
   },
   "tip": {
    "en": "掉头 = U-turn.",
    "ko": "掉头 = 유턴.",
    "es": "掉头 = dar la vuelta.",
    "ja": "掉头＝Uターン。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-taxi-06",
   "cat": "taxi",
   "packId": "pack3-160",
   "hanzi": "请走最快的那条路。",
   "pinyin": "Qǐng zǒu zuì kuài de nà tiáo lù.",
   "t": {
    "en": "Please take the fastest route.",
    "ko": "가장 빠른 길로 가 주세요.",
    "es": "Tome la ruta más rápida, por favor.",
    "ja": "一番速い道でお願いします。"
   },
   "tip": {
    "en": "堵车 = traffic jam; drivers know the shortcuts.",
    "ko": "堵车는 정체; 기사님이 우회로를 알아요.",
    "es": "堵车 = atasco; el conductor conoce atajos.",
    "ja": "堵车は渋滞、運転手は近道を知っています。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-taxi-07",
   "cat": "taxi",
   "packId": "pack3-160",
   "hanzi": "在这边停就可以了。",
   "pinyin": "Zài zhèbiān tíng jiù kěyǐ le.",
   "t": {
    "en": "Just stop here.",
    "ko": "여기서 세워 주시면 돼요.",
    "es": "Puede parar aquí mismo.",
    "ja": "ここで止めてもらえれば大丈夫です。"
   },
   "tip": {
    "en": "就可以了 = that's fine, that's enough.",
    "ko": "就可以了 = 그걸로 돼요.",
    "es": "就可以了 = con eso basta.",
    "ja": "就可以了＝それで大丈夫。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-taxi-08",
   "cat": "taxi",
   "packId": "pack3-160",
   "hanzi": "我忘了拿行李。",
   "pinyin": "Wǒ wàng le ná xíngli.",
   "t": {
    "en": "I forgot to take my luggage.",
    "ko": "짐 놓고 내렸어요.",
    "es": "Olvidé coger el equipaje.",
    "ja": "荷物を忘れました。"
   },
   "tip": {
    "en": "Call the driver through the app right away.",
    "ko": "앱으로 기사님께 바로 연락하세요.",
    "es": "Llama al conductor por la app cuanto antes.",
    "ja": "アプリですぐ運転手に連絡しましょう。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-taxi-09",
   "cat": "taxi",
   "packId": "pack3-160",
   "hanzi": "可以开一下空调吗？",
   "pinyin": "Kěyǐ kāi yíxià kōngtiáo ma?",
   "t": {
    "en": "Could you turn on the air conditioning?",
    "ko": "에어컨 좀 켜 주실 수 있나요?",
    "es": "¿Puede poner el aire acondicionado?",
    "ja": "エアコンを入れてもらえますか？"
   },
   "tip": {
    "en": "开空调 = turn AC on, 关空调 = turn it off.",
    "ko": "开空调=켜다, 关空调=끄다.",
    "es": "开空调 = encender; 关空调 = apagar.",
    "ja": "开空调＝つける、关空调＝消す。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-taxi-10",
   "cat": "taxi",
   "packId": "pack3-160",
   "hanzi": "谢谢，路上小心。",
   "pinyin": "Xièxie, lùshang xiǎoxīn.",
   "t": {
    "en": "Thanks, drive safely.",
    "ko": "감사합니다, 조심히 가세요.",
    "es": "Gracias, vaya con cuidado.",
    "ja": "ありがとうございます、気をつけて。"
   },
   "tip": {
    "en": "A friendly goodbye to a driver.",
    "ko": "기사님께 건네는 다정한 작별 인사.",
    "es": "Despedida amable al conductor.",
    "ja": "運転手への優しい別れの挨拶。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-shop-01",
   "cat": "shop",
   "packId": "pack3-160",
   "hanzi": "我的微信钱包里没钱了。",
   "pinyin": "Wǒ de Wēixìn qiánbāo lǐ méi qián le.",
   "t": {
    "en": "There's no money left in my WeChat wallet.",
    "ko": "위챗 지갑에 돈이 없어요.",
    "es": "No me queda dinero en el monedero de WeChat.",
    "ja": "WeChatの財布にお金がありません。"
   },
   "tip": {
    "en": "WeChat Pay's wallet is 微信钱包; a foreign card can be linked.",
    "ko": "위챗페이 지갑은 微信钱包; 외국 카드 연결 가능.",
    "es": "El monedero de WeChat Pay es 微信钱包.",
    "ja": "WeChatペイの財布は微信钱包。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-shop-02",
   "cat": "shop",
   "packId": "pack3-160",
   "hanzi": "可以用外国信用卡绑定吗？",
   "pinyin": "Kěyǐ yòng wàiguó xìnyòngkǎ bǎngdìng ma?",
   "t": {
    "en": "Can I link a foreign credit card?",
    "ko": "외국 신용카드 연결할 수 있나요?",
    "es": "¿Puedo vincular una tarjeta extranjera?",
    "ja": "海外のクレジットカードを紐付けられますか？"
   },
   "tip": {
    "en": "绑定 = link; Alipay and WeChat now accept Visa and Mastercard.",
    "ko": "绑定 = 연결; 알리페이·위챗 모두 Visa·Mastercard 지원.",
    "es": "绑定 = vincular; ambos aceptan Visa y Mastercard.",
    "ja": "绑定＝紐付け。両方ともVisa・Mastercard対応。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-shop-03",
   "cat": "shop",
   "packId": "pack3-160",
   "hanzi": "付款失败了，能再试一次吗？",
   "pinyin": "Fùkuǎn shībài le, néng zài shì yí cì ma?",
   "t": {
    "en": "The payment failed, can we try again?",
    "ko": "결제에 실패했어요, 다시 한번 해 볼 수 있나요?",
    "es": "El pago falló, ¿podemos intentarlo otra vez?",
    "ja": "支払いに失敗しました、もう一度試せますか？"
   },
   "tip": {
    "en": "Try switching Wi-Fi off and using mobile data.",
    "ko": "와이파이를 끄고 데이터로 다시 시도해 보세요.",
    "es": "Prueba a apagar el wifi y usar datos.",
    "ja": "Wi-Fiを切りモバイルデータで試す。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-shop-04",
   "cat": "shop",
   "packId": "pack3-160",
   "hanzi": "请扫我的付款码。",
   "pinyin": "Qǐng sǎo wǒ de fùkuǎnmǎ.",
   "t": {
    "en": "Please scan my payment code.",
    "ko": "제 결제 QR 코드를 스캔해 주세요.",
    "es": "Escanee mi código de pago.",
    "ja": "私の支払いコードをスキャンしてください。"
   },
   "tip": {
    "en": "付款码 = your own pay-code; 收款码 = the shop's receive code.",
    "ko": "付款码=내 결제 코드, 收款码=가게 수금 코드.",
    "es": "付款码 = tu código; 收款码 = el de la tienda.",
    "ja": "付款码＝自分の支払いコード、收款码＝店の受取コード。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-shop-05",
   "cat": "shop",
   "packId": "pack3-160",
   "hanzi": "这个码可以扫吗？",
   "pinyin": "Zhège mǎ kěyǐ sǎo ma?",
   "t": {
    "en": "Can I scan this code?",
    "ko": "이 QR 코드 스캔해도 되나요?",
    "es": "¿Puedo escanear este código?",
    "ja": "このコードを読み取れますか？"
   },
   "tip": {
    "en": "码 = QR code; 二维码 is the full word.",
    "ko": "码 = QR 코드; 二维码가 정식 명칭.",
    "es": "码 = código QR; 二维码 es el nombre completo.",
    "ja": "码＝QRコード、二维码が正式名。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-shop-06",
   "cat": "shop",
   "packId": "pack3-160",
   "hanzi": "有现金折扣吗？",
   "pinyin": "Yǒu xiànjīn zhékòu ma?",
   "t": {
    "en": "Is there a discount for cash?",
    "ko": "현금 할인 있나요?",
    "es": "¿Hay descuento por pagar en efectivo?",
    "ja": "現金払いの割引はありますか？"
   },
   "tip": {
    "en": "Small shops may give a small discount for cash or WeChat.",
    "ko": "작은 가게는 현금·위챗 결제 시 조금 할인해 주기도 해요.",
    "es": "Las tiendas pequeñas a veces descuentan por efectivo.",
    "ja": "小さな店では現金やWeChatで少し安くなることも。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-shop-07",
   "cat": "shop",
   "packId": "pack3-160",
   "hanzi": "我付了两次。",
   "pinyin": "Wǒ fù le liǎng cì.",
   "t": {
    "en": "I paid twice.",
    "ko": "두 번 결제됐어요.",
    "es": "Pagué dos veces.",
    "ja": "二重に支払いました。"
   },
   "tip": {
    "en": "Show the payment record page and ask for a refund.",
    "ko": "결제 기록 화면을 보여 주고 환불을 요청하세요.",
    "es": "Muestra el historial de pagos y pide la devolución.",
    "ja": "支払い履歴を見せて返金を頼む。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-shop-08",
   "cat": "shop",
   "packId": "pack3-160",
   "hanzi": "可以开发票吗？",
   "pinyin": "Kěyǐ kāi fāpiào ma?",
   "t": {
    "en": "Can I get a tax invoice?",
    "ko": "영수증(청구서) 발급 가능한가요?",
    "es": "¿Pueden emitir factura?",
    "ja": "領収書（発票）をもらえますか？"
   },
   "tip": {
    "en": "开发票 = issue the official Chinese tax invoice (fāpiào).",
    "ko": "开发票 = 중국 공식 세금계산서 발급.",
    "es": "开发票 = emitir la factura oficial china.",
    "ja": "开发票＝中国の正式な領収書を発行。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-shop-09",
   "cat": "shop",
   "packId": "pack3-160",
   "hanzi": "这个可以讲价吗？",
   "pinyin": "Zhège kěyǐ jiǎngjià ma?",
   "t": {
    "en": "Can I bargain on this?",
    "ko": "이거 깎아도 돼요?",
    "es": "¿Se puede regatear esto?",
    "ja": "これは値切れますか？"
   },
   "tip": {
    "en": "讲价 = bargain at markets; malls have fixed prices.",
    "ko": "讲价 = 시장에서 흥정; 백화점은 정찰제.",
    "es": "讲价 = regatear en mercados; en centros comerciales no.",
    "ja": "讲价＝市場での値切り、モールは定価。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-shop-10",
   "cat": "shop",
   "packId": "pack3-160",
   "hanzi": "我可以用人民币现金吗？",
   "pinyin": "Wǒ kěyǐ yòng rénmínbì xiànjīn ma?",
   "t": {
    "en": "Can I use RMB cash?",
    "ko": "위안화 현금 써도 되나요?",
    "es": "¿Puedo usar efectivo en yuanes?",
    "ja": "人民元の現金は使えますか？"
   },
   "tip": {
    "en": "By law shops must accept RMB cash.",
    "ko": "법적으로 위안화 현금을 받아야 해요.",
    "es": "Por ley deben aceptar efectivo en yuanes.",
    "ja": "法律上、人民元現金は拒否できません。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hotel-01",
   "cat": "hotel",
   "packId": "pack3-160",
   "hanzi": "我的房间还没有打扫。",
   "pinyin": "Wǒ de fángjiān hái méi yǒu dǎsǎo.",
   "t": {
    "en": "My room hasn't been cleaned yet.",
    "ko": "제 방 아직 청소 안 됐어요.",
    "es": "Mi habitación aún no está limpia.",
    "ja": "部屋がまだ掃除されていません。"
   },
   "tip": {
    "en": "Call 前台 to ask for housekeeping.",
    "ko": "프런트에 청소를 요청하세요.",
    "es": "Llame a recepción para pedir la limpieza.",
    "ja": "フロントに清掃を頼みます。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hotel-02",
   "cat": "hotel",
   "packId": "pack3-160",
   "hanzi": "可以再加一瓶水吗？",
   "pinyin": "Kěyǐ zài jiā yì píng shuǐ ma?",
   "t": {
    "en": "Could I have one more bottle of water?",
    "ko": "물 한 병 더 주실 수 있나요?",
    "es": "¿Me da otra botella de agua?",
    "ja": "水をもう一本もらえますか？"
   },
   "tip": {
    "en": "Tap water in China isn't drunk; hotels usually supply bottled water.",
    "ko": "중국 수돗물은 마시지 않고 호텔 생수를 써요.",
    "es": "El agua del grifo no se bebe; usa la del hotel.",
    "ja": "中国の水道水は飲まず、ホテルの水を使う。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hotel-03",
   "cat": "hotel",
   "packId": "pack3-160",
   "hanzi": "早餐在哪里吃？",
   "pinyin": "Zǎocān zài nǎlǐ chī?",
   "t": {
    "en": "Where is breakfast served?",
    "ko": "아침 식사는 어디서 먹어요?",
    "es": "¿Dónde se desayuna?",
    "ja": "朝食はどこで食べますか？"
   },
   "tip": {
    "en": "Also ask 几楼 (which floor) and 几点 (what time).",
    "ko": "몇 층 몇 시인지 함께 물어요.",
    "es": "Pregunte también el piso y la hora.",
    "ja": "何階で何時かも一緒に聞く。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hotel-04",
   "cat": "hotel",
   "packId": "pack3-160",
   "hanzi": "我的房卡打不开门。",
   "pinyin": "Wǒ de fángkǎ dǎ bù kāi mén.",
   "t": {
    "en": "My key card won't open the door.",
    "ko": "제 카드키가 문을 안 열어요.",
    "es": "Mi tarjeta no abre la puerta.",
    "ja": "カードキーでドアが開きません。"
   },
   "tip": {
    "en": "打不开 = can't open; 消磁 = the card got demagnetised.",
    "ko": "打不开 = 못 열다; 消磁 = 자성 소실.",
    "es": "打不开 = no abre; 消磁 = se desmagnetizó.",
    "ja": "打不开＝開かない、消磁＝磁気が消えた。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hotel-05",
   "cat": "hotel",
   "packId": "pack3-160",
   "hanzi": "可以帮我叫一辆车去机场吗？",
   "pinyin": "Kěyǐ bāng wǒ jiào yí liàng chē qù jīchǎng ma?",
   "t": {
    "en": "Could you call a car to the airport for me?",
    "ko": "공항 가는 차 좀 불러 주실 수 있나요?",
    "es": "¿Me pueden llamar un coche al aeropuerto?",
    "ja": "空港までの車を呼んでもらえますか？"
   },
   "tip": {
    "en": "叫车 = call a taxi or ride; the front desk can also book a DiDi.",
    "ko": "叫车 = 택시·차량 호출; 프런트에서 디디도 가능.",
    "es": "叫车 = pedir un taxi o coche de app.",
    "ja": "叫车＝タクシーや配車を呼ぶ。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hotel-06",
   "cat": "hotel",
   "packId": "pack3-160",
   "hanzi": "可以帮我保管一下护照吗？",
   "pinyin": "Kěyǐ bāng wǒ bǎoguǎn yíxià hùzhào ma?",
   "t": {
    "en": "Could you keep my passport safe for me?",
    "ko": "여권 좀 맡아 주실 수 있나요?",
    "es": "¿Me puede guardar el pasaporte?",
    "ja": "パスポートを預かってもらえますか？"
   },
   "tip": {
    "en": "Hotels often have a 保险箱 (safe) for valuables.",
    "ko": "호텔에 귀중품 보관 금고가 있어요.",
    "es": "Muchos hoteles tienen caja fuerte.",
    "ja": "ホテルには金庫があります。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hotel-07",
   "cat": "hotel",
   "packId": "pack3-160",
   "hanzi": "请问有转换插头吗？",
   "pinyin": "Qǐngwèn yǒu zhuǎnhuàn chātóu ma?",
   "t": {
    "en": "Do you have a plug adapter?",
    "ko": "변환 플러그 있나요?",
    "es": "¿Tienen adaptador de enchufe?",
    "ja": "変換プラグはありますか？"
   },
   "tip": {
    "en": "China uses type A and I plugs at 220V.",
    "ko": "중국은 A·I형 콘센트, 220V예요.",
    "es": "China usa enchufes tipo A e I a 220 V.",
    "ja": "中国はA・I型プラグ、220V。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hotel-08",
   "cat": "hotel",
   "packId": "pack3-160",
   "hanzi": "退房后可以寄存行李吗？",
   "pinyin": "Tuìfáng hòu kěyǐ jìcún xíngli ma?",
   "t": {
    "en": "Can I store my luggage after check-out?",
    "ko": "체크아웃 후에 짐 맡길 수 있나요?",
    "es": "¿Puedo dejar el equipaje tras el check-out?",
    "ja": "チェックアウト後に荷物を預かってもらえますか？"
   },
   "tip": {
    "en": "Most hotels hold bags until the evening.",
    "ko": "대부분 호텔은 저녁까지 짐을 맡아 줘요.",
    "es": "La mayoría guarda el equipaje hasta la tarde.",
    "ja": "ほとんどのホテルは夕方まで預かってくれます。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hotel-09",
   "cat": "hotel",
   "packId": "pack3-160",
   "hanzi": "空调声音太大。",
   "pinyin": "Kōngtiáo shēngyīn tài dà.",
   "t": {
    "en": "The air conditioner is too loud.",
    "ko": "에어컨 소리가 너무 커요.",
    "es": "El aire acondicionado hace demasiado ruido.",
    "ja": "エアコンの音がうるさいです。"
   },
   "tip": {
    "en": "State the problem simply before asking for a change.",
    "ko": "바꿔 달라고 하기 전에 문제를 간단히 말해요.",
    "es": "Diga el problema antes de pedir un cambio.",
    "ja": "交換を頼む前に問題を簡潔に伝える。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hotel-10",
   "cat": "hotel",
   "packId": "pack3-160",
   "hanzi": "早餐包含在内吗？",
   "pinyin": "Zǎocān bāohán zài nèi ma?",
   "t": {
    "en": "Is breakfast included?",
    "ko": "조식 포함인가요?",
    "es": "¿El desayuno está incluido?",
    "ja": "朝食は込みですか？"
   },
   "tip": {
    "en": "包含在内 = included; 另外收费 = extra charge.",
    "ko": "包含在内 = 포함; 另外收费 = 별도 요금.",
    "es": "包含在内 = incluido; 另外收费 = con coste aparte.",
    "ja": "包含在内＝込み、另外收费＝別料金。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-cafe-01",
   "cat": "cafe",
   "packId": "pack3-160",
   "hanzi": "我要一杯手冲咖啡。",
   "pinyin": "Wǒ yào yì bēi shǒuchōng kāfēi.",
   "t": {
    "en": "I'd like a pour-over coffee.",
    "ko": "핸드드립 커피 한 잔 주세요.",
    "es": "Quiero un café de filtro.",
    "ja": "ハンドドリップを一杯ください。"
   },
   "tip": {
    "en": "手冲 = pour-over; 美式 = Americano.",
    "ko": "手冲=핸드드립, 美式=아메리카노.",
    "es": "手冲 = filtro; 美式 = americano.",
    "ja": "手冲＝ハンドドリップ、美式＝アメリカーノ。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-cafe-02",
   "cat": "cafe",
   "packId": "pack3-160",
   "hanzi": "哪个位置有插座？",
   "pinyin": "Nǎge wèizhì yǒu chāzuò?",
   "t": {
    "en": "Which seat has a power socket?",
    "ko": "어느 자리에 콘센트가 있어요?",
    "es": "¿Qué sitio tiene enchufe?",
    "ja": "どの席にコンセントがありますか？"
   },
   "tip": {
    "en": "插座 = socket; ask before sitting down to work.",
    "ko": "插座 = 콘센트; 작업할 자리를 물어요.",
    "es": "插座 = enchufe; pregunte antes de sentarse a trabajar.",
    "ja": "插座＝コンセント、作業する席を聞く。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-cafe-03",
   "cat": "cafe",
   "packId": "pack3-160",
   "hanzi": "可以少放点冰块吗？",
   "pinyin": "Kěyǐ shǎo fàng diǎn bīngkuài ma?",
   "t": {
    "en": "Could you put less ice?",
    "ko": "얼음 적게 넣어 주실 수 있나요?",
    "es": "¿Me pone menos hielo?",
    "ja": "氷を少なめにしてもらえますか？"
   },
   "tip": {
    "en": "少冰 = less ice, 去冰 = no ice, 常温 = room temperature.",
    "ko": "少冰=얼음 적게, 去冰=얼음 없이, 常温=상온.",
    "es": "少冰 = menos hielo, 去冰 = sin hielo, 常温 = del tiempo.",
    "ja": "少冰＝氷少なめ、去冰＝氷なし、常温＝常温。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-cafe-04",
   "cat": "cafe",
   "packId": "pack3-160",
   "hanzi": "我要热的，不要冰的。",
   "pinyin": "Wǒ yào rè de, bú yào bīng de.",
   "t": {
    "en": "I want it hot, not iced.",
    "ko": "따뜻한 걸로요, 차가운 건 싫어요.",
    "es": "Lo quiero caliente, no con hielo.",
    "ja": "ホットでお願いします、アイスではなく。"
   },
   "tip": {
    "en": "热的 and 冰的 are the standard ways to order.",
    "ko": "热的·冰的이 표준 주문 표현.",
    "es": "热的 y 冰的 son las formas estándar.",
    "ja": "热的・冰的が定番表現。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-cafe-05",
   "cat": "cafe",
   "packId": "pack3-160",
   "hanzi": "可以帮忙加热牛奶吗？",
   "pinyin": "Kěyǐ bāngmáng jiārè niúnǎi ma?",
   "t": {
    "en": "Could you heat up the milk?",
    "ko": "우유 데워 주실 수 있나요?",
    "es": "¿Pueden calentar la leche?",
    "ja": "牛乳を温めてもらえますか？"
   },
   "tip": {
    "en": "Cafés can usually warm milk for children.",
    "ko": "카페에서 아이 우유를 데워 주기도 해요.",
    "es": "Los cafés suelen calentar leche para niños.",
    "ja": "カフェでは子どもの牛乳を温めてくれます。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-cafe-06",
   "cat": "cafe",
   "packId": "pack3-160",
   "hanzi": "这里的招牌是什么？",
   "pinyin": "Zhèlǐ de zhāopai shì shénme?",
   "t": {
    "en": "What's your signature drink?",
    "ko": "여기 시그니처가 뭐예요?",
    "es": "¿Cuál es la especialidad de la casa?",
    "ja": "ここの看板メニューは何ですか？"
   },
   "tip": {
    "en": "招牌 = signature item or shop sign.",
    "ko": "招牌 = 대표 메뉴·간판.",
    "es": "招牌 = especialidad o letrero.",
    "ja": "招牌＝看板メニュー、または看板。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-cafe-07",
   "cat": "cafe",
   "packId": "pack3-160",
   "hanzi": "可以改成燕麦奶吗？",
   "pinyin": "Kěyǐ gǎi chéng yànmàinǎi ma?",
   "t": {
    "en": "Can you make it with oat milk?",
    "ko": "귀리우유로 바꿀 수 있나요?",
    "es": "¿Se puede cambiar a leche de avena?",
    "ja": "オーツミルクに変更できますか？"
   },
   "tip": {
    "en": "改 = change; 换成 = swap to.",
    "ko": "改·换成 = 바꾸다.",
    "es": "改 = cambiar; 换成 = sustituir por.",
    "ja": "改・换成＝変える。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-cafe-08",
   "cat": "cafe",
   "packId": "pack3-160",
   "hanzi": "我要大杯，少糖。",
   "pinyin": "Wǒ yào dà bēi, shǎotáng.",
   "t": {
    "en": "A large, less sugar.",
    "ko": "큰 사이즈로, 덜 달게요.",
    "es": "Grande, poco azúcar.",
    "ja": "ラージで、甘さ控えめで。"
   },
   "tip": {
    "en": "少糖 = less sugar, 半糖 = half, 无糖 = none.",
    "ko": "少糖=덜 단, 半糖=반, 无糖=0.",
    "es": "少糖 = menos azúcar, 半糖 = mitad, 无糖 = ninguna.",
    "ja": "少糖＝甘さ控えめ、半糖＝半分、无糖＝なし。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-cafe-09",
   "cat": "cafe",
   "packId": "pack3-160",
   "hanzi": "可以帮我装袋吗？",
   "pinyin": "Kěyǐ bāng wǒ zhuāng dài ma?",
   "t": {
    "en": "Could you bag it for me?",
    "ko": "봉투에 담아 주실 수 있나요?",
    "es": "¿Me lo puede poner en una bolsa?",
    "ja": "袋に入れてもらえますか？"
   },
   "tip": {
    "en": "装袋 = put it in a bag.",
    "ko": "装袋 = 봉투에 담다.",
    "es": "装袋 = embolsar.",
    "ja": "装袋＝袋に入れる。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-cafe-10",
   "cat": "cafe",
   "packId": "pack3-160",
   "hanzi": "可以续杯吗？",
   "pinyin": "Kěyǐ xù bēi ma?",
   "t": {
    "en": "Can I get a refill?",
    "ko": "리필 되나요?",
    "es": "¿Se puede rellenar?",
    "ja": "おかわりできますか？"
   },
   "tip": {
    "en": "续杯 = refill; common in tea shops, rare in cafés.",
    "ko": "续杯 = 리필; 차 전문점에서 흔해요.",
    "es": "续杯 = rellenar; común en casas de té.",
    "ja": "续杯＝おかわり。茶専門店でよくある。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-emg-01",
   "cat": "emg",
   "packId": "pack3-160",
   "hanzi": "我的孩子走丢了。",
   "pinyin": "Wǒ de háizi zǒu diū le.",
   "t": {
    "en": "My child is lost.",
    "ko": "아이를 잃어버렸어요.",
    "es": "Mi hijo se ha perdido.",
    "ja": "子どもがいなくなりました。"
   },
   "tip": {
    "en": "走丢 = a person got lost; 丢了 = a thing is lost.",
    "ko": "走丢 = 사람이 길 잃음; 丢了 = 물건 분실.",
    "es": "走丢 = una persona se pierde.",
    "ja": "走丢＝人が迷子になる。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-emg-02",
   "cat": "emg",
   "packId": "pack3-160",
   "hanzi": "我被人骗了。",
   "pinyin": "Wǒ bèi rén piàn le.",
   "t": {
    "en": "I've been scammed.",
    "ko": "사기당했어요.",
    "es": "Me han estafado.",
    "ja": "詐欺に遭いました。"
   },
   "tip": {
    "en": "In China call 110 for police; ask your bank to 止付 if money was sent.",
    "ko": "중국 경찰은 110; 송금했으면 은행에 止付 요청.",
    "es": "En China la policía es el 110; pide al banco 止付.",
    "ja": "中国の警察は110。送金後は銀行に止付を。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-emg-03",
   "cat": "emg",
   "packId": "pack3-160",
   "hanzi": "请帮我叫救护车。",
   "pinyin": "Qǐng bāng wǒ jiào jiùhùchē.",
   "t": {
    "en": "Please call an ambulance.",
    "ko": "구급차 좀 불러 주세요.",
    "es": "Llame a una ambulancia, por favor.",
    "ja": "救急車を呼んでください。"
   },
   "tip": {
    "en": "Ambulance is 120; fire is 119.",
    "ko": "구급차는 120, 불은 119.",
    "es": "Ambulancia 120; bomberos 119.",
    "ja": "救急は120、火事は119。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-emg-04",
   "cat": "emg",
   "packId": "pack3-160",
   "hanzi": "我的朋友突然晕倒了。",
   "pinyin": "Wǒ de péngyou tūrán yūndǎo le.",
   "t": {
    "en": "My friend suddenly fainted.",
    "ko": "친구가 갑자기 쓰러졌어요.",
    "es": "Mi amigo se ha desmayado de repente.",
    "ja": "友達が急に倒れました。"
   },
   "tip": {
    "en": "晕倒 = faint; add 没反应 if they don't respond.",
    "ko": "晕倒 = 쓰러지다·기절하다; 반응 없으면 没反应.",
    "es": "晕倒 = desmayarse; añade 没反应 si no responde.",
    "ja": "晕倒＝倒れて気を失う。反応がなければ没反应。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-emg-05",
   "cat": "emg",
   "packId": "pack3-160",
   "hanzi": "我们的护照都在钱包里。",
   "pinyin": "Wǒmen de hùzhào dōu zài qiánbāo lǐ.",
   "t": {
    "en": "Our passports are all in the wallet.",
    "ko": "여권이 지갑 안에 다 있어요.",
    "es": "Nuestros pasaportes están en la cartera.",
    "ja": "パスポートは財布の中に全部あります。"
   },
   "tip": {
    "en": "Report the loss and get a 报案证明 for your embassy.",
    "ko": "분실 신고 후 报案证明을 받아 대사관에 제출해요.",
    "es": "Denuncie y pida un justificante para la embajada.",
    "ja": "警察に届けて受理書をもらい、大使館へ。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-emg-06",
   "cat": "emg",
   "packId": "pack3-160",
   "hanzi": "不好意思，请问您可以帮我翻译吗？",
   "pinyin": "Bù hǎoyìsi, qǐngwèn nín kěyǐ bāng wǒ fānyì ma?",
   "t": {
    "en": "Excuse me, could you translate for me?",
    "ko": "실례지만 통역 좀 도와주실 수 있나요?",
    "es": "Disculpe, ¿me puede traducir?",
    "ja": "すみません、通訳してもらえますか？"
   },
   "tip": {
    "en": "Ask a passer-by or hotel staff to translate.",
    "ko": "지나가는 사람·호텔 직원에게 부탁해요.",
    "es": "Pídaselo a un transeúnte o al hotel.",
    "ja": "通行人やホテルスタッフに頼む。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-emg-07",
   "cat": "emg",
   "packId": "pack3-160",
   "hanzi": "这是我们的紧急联系电话。",
   "pinyin": "Zhè shì wǒmen de jǐnjí liánxì diànhuà.",
   "t": {
    "en": "This is our emergency contact number.",
    "ko": "이쪽은 저희 긴급 연락처예요.",
    "es": "Este es nuestro teléfono de emergencia.",
    "ja": "これが緊急連絡先です。"
   },
   "tip": {
    "en": "Save your embassy and hotel numbers on your phone.",
    "ko": "대사관·호텔 번호를 휴대폰에 저장해 두세요.",
    "es": "Guarde embajada y hotel en el móvil.",
    "ja": "大使館とホテルの番号をスマホに保存する。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-emg-08",
   "cat": "emg",
   "packId": "pack3-160",
   "hanzi": "我不记得酒店的名字了。",
   "pinyin": "Wǒ bù jìde jiǔdiàn de míngzi le.",
   "t": {
    "en": "I don't remember the hotel's name.",
    "ko": "호텔 이름이 기억 안 나요.",
    "es": "No recuerdo el nombre del hotel.",
    "ja": "ホテルの名前を覚えていません。"
   },
   "tip": {
    "en": "Show the driver your booking page instead.",
    "ko": "예약 화면을 보여 주면 돼요.",
    "es": "Muestre la página de la reserva.",
    "ja": "予約画面を見せましょう。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-emg-09",
   "cat": "emg",
   "packId": "pack3-160",
   "hanzi": "这里是哪儿？",
   "pinyin": "Zhèlǐ shì nǎr?",
   "t": {
    "en": "Where am I?",
    "ko": "여기가 어디예요?",
    "es": "¿Dónde estoy?",
    "ja": "ここはどこですか？"
   },
   "tip": {
    "en": "Show the map pin to a passer-by.",
    "ko": "지도 핀을 보여 주며 물어요.",
    "es": "Enseñe el pin del mapa a alguien.",
    "ja": "地図のピンを見せて聞く。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-emg-10",
   "cat": "emg",
   "packId": "pack3-160",
   "hanzi": "需要填表吗？",
   "pinyin": "Xūyào tián biǎo ma?",
   "t": {
    "en": "Do I need to fill in a form?",
    "ko": "서류 작성해야 하나요?",
    "es": "¿Hay que rellenar un formulario?",
    "ja": "用紙に記入が必要ですか？"
   },
   "tip": {
    "en": "填表 = fill in a form; common at police stations and clinics.",
    "ko": "填表 = 서류 작성; 경찰서·병원에서 흔해요.",
    "es": "填表 = rellenar un formulario.",
    "ja": "填表＝用紙に記入。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-01",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "请问值机柜台在哪儿？",
   "pinyin": "Qǐngwèn zhíjī guìtái zài nǎr?",
   "t": {
    "en": "Where is the check-in counter?",
    "ko": "체크인 카운터가 어디예요?",
    "es": "¿Dónde está el mostrador de facturación?",
    "ja": "チェックインカウンターはどこですか？"
   },
   "tip": {
    "en": "值机 = airport check-in.",
    "ko": "值机 = 공항 체크인.",
    "es": "值机 = facturación en el aeropuerto.",
    "ja": "值机＝空港のチェックイン。"
   },
   "tier": "sample"
  },
  {
   "id": "sv3-airport-02",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "我要办理登机手续。",
   "pinyin": "Wǒ yào bànlǐ dēngjī shǒuxù.",
   "t": {
    "en": "I want to check in for my flight.",
    "ko": "탑승 수속하려고요.",
    "es": "Quiero facturar.",
    "ja": "搭乗手続きをしたいです。"
   },
   "tip": {
    "en": "登机手续 = boarding procedures.",
    "ko": "登机手续 = 탑승 수속.",
    "es": "登机手续 = trámites de embarque.",
    "ja": "登机手续＝搭乗手続き。"
   },
   "tier": "sample"
  },
  {
   "id": "sv3-airport-03",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "这是我的护照和机票。",
   "pinyin": "Zhè shì wǒ de hùzhào hé jīpiào.",
   "t": {
    "en": "Here's my passport and ticket.",
    "ko": "여권과 항공권입니다.",
    "es": "Aquí tiene mi pasaporte y mi billete.",
    "ja": "パスポートと航空券です。"
   },
   "tip": {
    "en": "Hand your passport and ticket over together at the counter.",
    "ko": "카운터에서 여권과 티켓을 같이 내요.",
    "es": "Entregue pasaporte y billete juntos en el mostrador.",
    "ja": "カウンターでパスポートと航空券を一緒に出す。"
   },
   "tier": "sample"
  },
  {
   "id": "sv3-airport-04",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "可以给我靠窗的座位吗？",
   "pinyin": "Kěyǐ gěi wǒ kào chuāng de zuòwèi ma?",
   "t": {
    "en": "Can I have a window seat?",
    "ko": "창가 자리로 주실 수 있나요?",
    "es": "¿Me da un asiento de ventana?",
    "ja": "窓側の席にしてもらえますか？"
   },
   "tip": {
    "en": "靠窗 = window seat; 靠走道 = aisle seat.",
    "ko": "靠窗=창가석, 靠走道=통로석.",
    "es": "靠窗 = ventana; 靠走道 = pasillo.",
    "ja": "靠窗＝窓側、靠走道＝通路側。"
   },
   "tier": "sample"
  },
  {
   "id": "sv3-airport-05",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "可以给我靠走道的座位吗？",
   "pinyin": "Kěyǐ gěi wǒ kào zǒudào de zuòwèi ma?",
   "t": {
    "en": "Can I have an aisle seat?",
    "ko": "통로 자리로 주실 수 있나요?",
    "es": "¿Me da un asiento de pasillo?",
    "ja": "通路側の席にしてもらえますか？"
   },
   "tip": {
    "en": "走道 = aisle.",
    "ko": "走道 = 통로.",
    "es": "走道 = pasillo.",
    "ja": "走道＝通路。"
   },
   "tier": "sample"
  },
  {
   "id": "sv3-airport-06",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "这个箱子要托运。",
   "pinyin": "Zhège xiāngzi yào tuōyùn.",
   "t": {
    "en": "This suitcase needs checking in.",
    "ko": "이 가방은 부쳐야 해요.",
    "es": "Esta maleta hay que facturarla.",
    "ja": "このスーツケースは預けます。"
   },
   "tip": {
    "en": "托运 = check in luggage.",
    "ko": "托运 = 수하물 맡기기.",
    "es": "托运 = facturar equipaje.",
    "ja": "托运＝荷物を預ける。"
   },
   "tier": "sample"
  },
  {
   "id": "sv3-airport-07",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "行李超重了吗？",
   "pinyin": "Xíngli chāozhòng le ma?",
   "t": {
    "en": "Is the luggage overweight?",
    "ko": "짐 무게 초과됐나요?",
    "es": "¿El equipaje excede el peso?",
    "ja": "荷物は重量オーバーですか？"
   },
   "tip": {
    "en": "超重 = overweight; the extra fee is 超重费.",
    "ko": "超重 = 무게 초과; 추가 요금은 超重费.",
    "es": "超重 = exceso de peso; el recargo es 超重费.",
    "ja": "超重＝重量オーバー、追加料金は超重费。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-08",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "可以带这个上飞机吗？",
   "pinyin": "Kěyǐ dài zhège shàng fēijī ma?",
   "t": {
    "en": "Can I take this on the plane?",
    "ko": "이거 비행기에 가져갈 수 있나요?",
    "es": "¿Puedo llevar esto al avión?",
    "ja": "これは機内に持ち込めますか？"
   },
   "tip": {
    "en": "Batteries and liquids have carry-on limits.",
    "ko": "배터리·액체는 기내 반입 제한이 있어요.",
    "es": "Baterías y líquidos tienen límites en cabina.",
    "ja": "電池や液体は機内持ち込みに制限がある。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-09",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "我的航班是几点起飞？",
   "pinyin": "Wǒ de hángbān shì jǐ diǎn qǐfēi?",
   "t": {
    "en": "What time does my flight take off?",
    "ko": "제 항공편 몇 시 출발이에요?",
    "es": "¿A qué hora despega mi vuelo?",
    "ja": "私の便は何時離陸ですか？"
   },
   "tip": {
    "en": "起飞 = take off; 降落 = land.",
    "ko": "起飞=이륙, 降落=착륙.",
    "es": "起飞 = despegar; 降落 = aterrizar.",
    "ja": "起飞＝離陸、降落＝着陸。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-10",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "登机口在哪里？",
   "pinyin": "Dēngjīkǒu zài nǎlǐ?",
   "t": {
    "en": "Where is the boarding gate?",
    "ko": "탑승구가 어디예요?",
    "es": "¿Dónde está la puerta de embarque?",
    "ja": "搭乗ゲートはどこですか？"
   },
   "tip": {
    "en": "Check the screens — gates change.",
    "ko": "전광판에서 탑승구를 다시 확인하세요.",
    "es": "Mire las pantallas, las puertas cambian.",
    "ja": "電光掲示板でゲートを確認。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-11",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "登机口改了吗？",
   "pinyin": "Dēngjīkǒu gǎi le ma?",
   "t": {
    "en": "Has the gate changed?",
    "ko": "탑승구 바뀌었어요?",
    "es": "¿Ha cambiado la puerta?",
    "ja": "ゲートは変わりましたか？"
   },
   "tip": {
    "en": "改 = change; 改到… = changed to.",
    "ko": "改 = 바뀌다; 改到… = ~로 변경.",
    "es": "改 = cambiar; 改到… = cambiada a.",
    "ja": "改＝変わる、改到…＝〜に変更。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-12",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "什么时候开始登机？",
   "pinyin": "Shénme shíhou kāishǐ dēngjī?",
   "t": {
    "en": "When does boarding start?",
    "ko": "언제 탑승 시작해요?",
    "es": "¿Cuándo empieza el embarque?",
    "ja": "搭乗はいつ始まりますか？"
   },
   "tip": {
    "en": "登机 = board; listen for 开始登机.",
    "ko": "登机 = 탑승; 开始登机 안내를 들어요.",
    "es": "登机 = embarcar; espere 开始登机.",
    "ja": "登机＝搭乗。开始登机のアナウンスを聞く。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-13",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "我错过了航班。",
   "pinyin": "Wǒ cuòguò le hángbān.",
   "t": {
    "en": "I missed my flight.",
    "ko": "항공편을 놓쳤어요.",
    "es": "He perdido mi vuelo.",
    "ja": "飛行機に乗り遅れました。"
   },
   "tip": {
    "en": "错过 = miss; 误机 = miss a flight.",
    "ko": "错过·误机 = 놓치다.",
    "es": "错过 = perder; 误机 = perder el vuelo.",
    "ja": "错过＝乗り遅れる。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-14",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "可以改签下一班吗？",
   "pinyin": "Kěyǐ gǎiqiān xià yì bān ma?",
   "t": {
    "en": "Can I rebook to the next flight?",
    "ko": "다음 편으로 변경할 수 있나요?",
    "es": "¿Puedo cambiar al siguiente vuelo?",
    "ja": "次の便に変更できますか？"
   },
   "tip": {
    "en": "改签 = change a ticket; fees depend on the fare type.",
    "ko": "改签 = 티켓 변경; 요금제에 따라 수수료.",
    "es": "改签 = cambiar el billete; según la tarifa.",
    "ja": "改签＝便を変更。運賃タイプで手数料が変わる。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-15",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "可以退票吗？",
   "pinyin": "Kěyǐ tuì piào ma?",
   "t": {
    "en": "Can I refund the ticket?",
    "ko": "환불 받을 수 있나요?",
    "es": "¿Puedo reembolsar el billete?",
    "ja": "払い戻しできますか？"
   },
   "tip": {
    "en": "退票 = refund a ticket; 退票费 = refund fee.",
    "ko": "退票 = 환불; 退票费 = 환불 수수료.",
    "es": "退票 = reembolsar; 退票费 = comisión.",
    "ja": "退票＝払い戻し、退票费＝手数料。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-16",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "航班延误了多久？",
   "pinyin": "Hángbān yánwù le duōjiǔ?",
   "t": {
    "en": "How long was the flight delayed?",
    "ko": "항공편 얼마나 지연됐어요?",
    "es": "¿Cuánto se retrasó el vuelo?",
    "ja": "フライトはどのくらい遅れましたか？"
   },
   "tip": {
    "en": "延误 = delay; 取消 = cancelled.",
    "ko": "延误 = 지연; 取消 = 결항.",
    "es": "延误 = retraso; 取消 = cancelado.",
    "ja": "延误＝遅延、取消＝欠航。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-17",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "行李提取处在哪儿？",
   "pinyin": "Xíngli tíqǔchù zài nǎr?",
   "t": {
    "en": "Where is baggage claim?",
    "ko": "수하물 찾는 곳이 어디예요?",
    "es": "¿Dónde está la recogida de equipajes?",
    "ja": "手荷物受取所はどこですか？"
   },
   "tip": {
    "en": "After landing, follow the 行李提取 signs.",
    "ko": "도착 후 行李提取 표지를 따라가요.",
    "es": "Siga los carteles de 行李提取.",
    "ja": "到着後は行李提取の表示をたどる。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-18",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "我的行李没到。",
   "pinyin": "Wǒ de xíngli méi dào.",
   "t": {
    "en": "My luggage didn't arrive.",
    "ko": "제 짐이 안 나왔어요.",
    "es": "Mi equipaje no ha llegado.",
    "ja": "荷物が届いていません。"
   },
   "tip": {
    "en": "Report at the airline counter with your baggage tag.",
    "ko": "수하물표를 들고 항공사 창구에 신고하세요.",
    "es": "Denuncie en la aerolínea con su etiqueta.",
    "ja": "手荷物タグを持って航空会社の窓口へ。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-19",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "我的行李丢了。",
   "pinyin": "Wǒ de xíngli diū le.",
   "t": {
    "en": "My luggage is lost.",
    "ko": "제 짐을 잃어버렸어요.",
    "es": "He perdido mi equipaje.",
    "ja": "荷物をなくしました。"
   },
   "tip": {
    "en": "丢了 = lost or missing.",
    "ko": "丢了 = 잃어버리다.",
    "es": "丢了 = perdido.",
    "ja": "丢了＝なくした。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-20",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "在哪里拿行李？",
   "pinyin": "Zài nǎlǐ ná xíngli?",
   "t": {
    "en": "Where do I collect my luggage?",
    "ko": "짐은 어디서 찾아요?",
    "es": "¿Dónde se recoge el equipaje?",
    "ja": "荷物はどこで受け取りますか？"
   },
   "tip": {
    "en": "拿行李 = collect luggage.",
    "ko": "拿行李 = 짐 찾기.",
    "es": "拿行李 = recoger el equipaje.",
    "ja": "拿行李＝荷物を受け取る。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-21",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "请问这里有行李推车吗？",
   "pinyin": "Qǐngwèn zhèlǐ yǒu xíngli tuīchē ma?",
   "t": {
    "en": "Excuse me, are there luggage trolleys here?",
    "ko": "실례지만 여기 카트 있나요?",
    "es": "Disculpe, ¿hay carritos de equipaje?",
    "ja": "荷物用カートはありますか？"
   },
   "tip": {
    "en": "推车 = trolley or cart.",
    "ko": "推车 = 카트.",
    "es": "推车 = carrito.",
    "ja": "推车＝カート。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-22",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "在哪里换登机牌？",
   "pinyin": "Zài nǎlǐ huàn dēngjīpái?",
   "t": {
    "en": "Where do I get my boarding pass?",
    "ko": "탑승권은 어디서 받아요?",
    "es": "¿Dónde me dan la tarjeta de embarque?",
    "ja": "搭乗券はどこでもらえますか？"
   },
   "tip": {
    "en": "换登机牌 = get the boarding pass issued.",
    "ko": "换登机牌 = 탑승권 발급.",
    "es": "换登机牌 = sacar la tarjeta de embarque.",
    "ja": "换登机牌＝搭乗券を受け取る。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-23",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "我买的是一张往返票。",
   "pinyin": "Wǒ mǎi de shì yì zhāng wǎngfǎnpiào.",
   "t": {
    "en": "I bought a round-trip ticket.",
    "ko": "왕복권을 샀어요.",
    "es": "Compré un billete de ida y vuelta.",
    "ja": "往復券を買いました。"
   },
   "tip": {
    "en": "往返票 = round trip; 单程票 = one way.",
    "ko": "往返票=왕복, 单程票=편도.",
    "es": "往返票 = ida y vuelta; 单程票 = solo ida.",
    "ja": "往返票＝往復、单程票＝片道。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-24",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "我带着小孩，可以优先登机吗？",
   "pinyin": "Wǒ dài zhe xiǎohái, kěyǐ yōuxiān dēngjī ma?",
   "t": {
    "en": "I'm with a child, can we board first?",
    "ko": "아이가 있는데 우선 탑승할 수 있나요?",
    "es": "Voy con un niño, ¿podemos embarcar antes?",
    "ja": "子ども連れですが優先搭乗できますか？"
   },
   "tip": {
    "en": "优先 = priority; families often board earlier.",
    "ko": "优先 = 우선; 아이 동반 가족은 먼저 탑승해요.",
    "es": "优先 = prioridad; familias embarque preferente.",
    "ja": "优先＝優先。子ども連れは先に搭乗できることが多い。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-25",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "请问登机口几点关门？",
   "pinyin": "Qǐngwèn dēngjīkǒu jǐ diǎn guānmén?",
   "t": {
    "en": "What time does the gate close?",
    "ko": "탑승구 몇 시에 닫아요?",
    "es": "¿A qué hora cierra la puerta?",
    "ja": "搭乗口は何時に閉まりますか？"
   },
   "tip": {
    "en": "Gates close 15 to 30 minutes before departure.",
    "ko": "탑승구는 보통 출발 15~30분 전에 닫아요.",
    "es": "Las puertas cierran 15 a 30 minutos antes.",
    "ja": "ゲートは出発15〜30分前に閉まります。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-26",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "我的座位号是多少？",
   "pinyin": "Wǒ de zuòwèi hào shì duōshao?",
   "t": {
    "en": "What's my seat number?",
    "ko": "제 좌석 번호가 뭐예요?",
    "es": "¿Cuál es mi número de asiento?",
    "ja": "私の座席番号は何番ですか？"
   },
   "tip": {
    "en": "On the boarding pass it is marked 座位.",
    "ko": "탑승권에 座位로 적혀 있어요.",
    "es": "En la tarjeta figura como 座位.",
    "ja": "搭乗券に座位と書いてあります。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-27",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "请问婴儿车可以带上飞机吗？",
   "pinyin": "Qǐngwèn yīng'érchē kěyǐ dài shàng fēijī ma?",
   "t": {
    "en": "Can a stroller be taken on board?",
    "ko": "유모차 기내 반입 되나요?",
    "es": "¿Se puede subir al avión con carrito?",
    "ja": "ベビーカーは機内に持ち込めますか？"
   },
   "tip": {
    "en": "Strollers usually go in the hold and come back at the gate.",
    "ko": "유모차는 보통 수하물칸에 넣고 게이트에서 돌려받아요.",
    "es": "Los carritos van en bodega y se devuelven en la puerta.",
    "ja": "ベビーカーは貨物室に預け、ゲートで受け取ります。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-28",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "我要加一件托运行李。",
   "pinyin": "Wǒ yào jiā yí jiàn tuōyùn xíngli.",
   "t": {
    "en": "I want to add one checked bag.",
    "ko": "수하물 한 개 추가하고 싶어요.",
    "es": "Quiero añadir una maleta facturada.",
    "ja": "受託手荷物を一つ追加したいです。"
   },
   "tip": {
    "en": "加一件 = add one piece; 行李件数 = number of bags.",
    "ko": "加一件 = 한 개 추가.",
    "es": "加一件 = añadir una pieza.",
    "ja": "加一件＝一個追加。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-29",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "这件可以当手提行李吗？",
   "pinyin": "Zhè jiàn kěyǐ dāng shǒutí xíngli ma?",
   "t": {
    "en": "Can this be hand luggage?",
    "ko": "이거 기내 수하물로 돼요?",
    "es": "¿Esto vale como equipaje de mano?",
    "ja": "これは機内持ち込み荷物にできますか？"
   },
   "tip": {
    "en": "手提行李 = carry-on; 托运行李 = checked.",
    "ko": "手提行李=기내 수하물, 托运行李=위탁 수하물.",
    "es": "手提行李 = cabina; 托运行李 = bodega.",
    "ja": "手提行李＝機内持込、托运行李＝預け荷物。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-30",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "请问免税店在哪儿？",
   "pinyin": "Qǐngwèn miǎnshuìdiàn zài nǎr?",
   "t": {
    "en": "Where is the tax-free shop?",
    "ko": "면세점이 어디예요?",
    "es": "¿Dónde está la tienda libre de impuestos?",
    "ja": "免税店はどこですか？"
   },
   "tip": {
    "en": "免税店 = tax-free shop in the departure area.",
    "ko": "免税店 = 출국장 면세점.",
    "es": "免税店 = tienda libre de impuestos.",
    "ja": "免税店＝出国エリアの免税店。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-31",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "我要在免税店买酒。",
   "pinyin": "Wǒ yào zài miǎnshuìdiàn mǎi jiǔ.",
   "t": {
    "en": "I want to buy alcohol at the tax-free shop.",
    "ko": "면세점에서 술을 살 거예요.",
    "es": "Quiero comprar alcohol en la tienda libre de impuestos.",
    "ja": "免税店でお酒を買います。"
   },
   "tip": {
    "en": "They seal the bag — don't open it before arrival.",
    "ko": "봉인된 포장은 도착 전에 뜯지 마세요.",
    "es": "No abra la bolsa sellada antes de llegar.",
    "ja": "密封された袋は到着まで開けない。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-32",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "哪里可以办退税？",
   "pinyin": "Nǎlǐ kěyǐ bàn tuìshuì?",
   "t": {
    "en": "Where can I do a tax refund?",
    "ko": "어디서 세금 환급 받아요?",
    "es": "¿Dónde se pide la devolución de impuestos?",
    "ja": "どこで税金の還付ができますか？"
   },
   "tip": {
    "en": "Refund counters may be before or after security depending on the airport.",
    "ko": "공항에 따라 보안검색 전후에 환급소가 있어요.",
    "es": "Según el aeropuerto, el mostrador está antes o después del control.",
    "ja": "空港により保安検査の前後にある。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-33",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "矿泉水可以带进去吗？",
   "pinyin": "Kuàngquánshuǐ kěyǐ dài jìnqù ma?",
   "t": {
    "en": "Can I bring bottled water through security?",
    "ko": "생수 들고 통과할 수 있나요?",
    "es": "¿Puedo pasar agua embotellada por el control?",
    "ja": "ペットボトルの水を持ち込めますか？"
   },
   "tip": {
    "en": "Liquids over 100 ml aren't allowed through; buy inside.",
    "ko": "100ml 초과 액체는 반입 불가; 안에서 사세요.",
    "es": "Más de 100 ml no pasa; compre dentro.",
    "ja": "100mlを超える液体は持ち込めません、中で購入。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-34",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "安检要脱鞋吗？",
   "pinyin": "Ānjiǎn yào tuō xié ma?",
   "t": {
    "en": "Do I need to take off my shoes at security?",
    "ko": "보안검색 때 신발 벗어야 해요?",
    "es": "¿Hay que quitarse los zapatos en seguridad?",
    "ja": "保安検査で靴を脱ぐ必要がありますか？"
   },
   "tip": {
    "en": "脱鞋 = take off shoes; 脱 = take off.",
    "ko": "脱鞋 = 신발 벗기.",
    "es": "脱鞋 = quitarse los zapatos.",
    "ja": "脱鞋＝靴を脱ぐ。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-35",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "充电宝要拿出来吗？",
   "pinyin": "Chōngdiànbǎo yào ná chūlái ma?",
   "t": {
    "en": "Do I need to take out my power bank?",
    "ko": "보조배터리 꺼내야 해요?",
    "es": "¿Hay que sacar la batería externa?",
    "ja": "モバイルバッテリーは出す必要がありますか？"
   },
   "tip": {
    "en": "Power banks must go in carry-on, never checked.",
    "ko": "보조배터리는 반드시 기내 수하물에 넣어요.",
    "es": "Las baterías externas solo en cabina.",
    "ja": "モバイルバッテリーは必ず機内持ち込み。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-36",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "这是几号航站楼？",
   "pinyin": "Zhè shì jǐ hào hángzhànlóu?",
   "t": {
    "en": "Which terminal is this?",
    "ko": "몇 번 터미널이에요?",
    "es": "¿Qué terminal es este?",
    "ja": "何番ターミナルですか？"
   },
   "tip": {
    "en": "航站楼 = terminal, e.g. T1, T2, T3.",
    "ko": "航站楼 = 터미널.",
    "es": "航站楼 = terminal.",
    "ja": "航站楼＝ターミナル。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-37",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "从这儿到航站楼要走多久？",
   "pinyin": "Cóng zhèr dào hángzhànlóu yào zǒu duōjiǔ?",
   "t": {
    "en": "How long does it take to walk to the terminal?",
    "ko": "여기서 터미널까지 걸어서 얼마나 걸려요?",
    "es": "¿Cuánto se tarda a pie al terminal?",
    "ja": "ここからターミナルまで歩いてどのくらい？"
   },
   "tip": {
    "en": "Some airports use a shuttle train between terminals.",
    "ko": "공항에 따라 터미널 간 셔틀 열차를 타요.",
    "es": "Algunos aeropuertos tienen tren entre terminales.",
    "ja": "空港によってはターミナル間を列車で移動。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-38",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "请问机场大巴在哪里坐？",
   "pinyin": "Qǐngwèn jīchǎng dàbā zài nǎlǐ zuò?",
   "t": {
    "en": "Where do I catch the airport bus?",
    "ko": "공항 버스는 어디서 타요?",
    "es": "¿Dónde se coge el autobús del aeropuerto?",
    "ja": "空港バスはどこで乗りますか？"
   },
   "tip": {
    "en": "大巴 = coach; 机场快线 = airport express train.",
    "ko": "大巴 = 대형 버스; 机场快线 = 공항철도.",
    "es": "大巴 = autocar; 机场快线 = tren exprés.",
    "ja": "大巴＝大型バス、机场快线＝空港特急。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-39",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "请问到哪里买机场快线的票？",
   "pinyin": "Qǐngwèn dào nǎlǐ mǎi jīchǎng kuàixiàn de piào?",
   "t": {
    "en": "Where do I buy an airport express ticket?",
    "ko": "공항철도 표는 어디서 사요?",
    "es": "¿Dónde se compra el billete del tren exprés?",
    "ja": "空港特急の切符はどこで買いますか？"
   },
   "tip": {
    "en": "Ticket machines take cash and QR payments.",
    "ko": "발매기에 현금·QR 결제 가능.",
    "es": "Las máquinas aceptan efectivo y pagos QR.",
    "ja": "券売機は現金とQR決済に対応。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-40",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "请问哪里可以寄存行李？",
   "pinyin": "Qǐngwèn nǎlǐ kěyǐ jìcún xíngli?",
   "t": {
    "en": "Where can I leave my luggage?",
    "ko": "짐 보관소가 어디예요?",
    "es": "¿Dónde puedo guardar el equipaje?",
    "ja": "荷物を預かってもらえる所はどこですか？"
   },
   "tip": {
    "en": "寄存 = store; look for the 行李寄存 signs.",
    "ko": "寄存 = 보관; 行李寄存 표지를 찾아요.",
    "es": "寄存 = guardar; busque el cartel 行李寄存.",
    "ja": "寄存＝預かり、行李寄存の表示を探す。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-41",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "行李寄存怎么收费？",
   "pinyin": "Xíngli jìcún zěnme shōufèi?",
   "t": {
    "en": "How much does luggage storage cost?",
    "ko": "짐 보관 요금 얼마예요?",
    "es": "¿Cuánto cuesta guardar el equipaje?",
    "ja": "荷物預かりの料金はいくらですか？"
   },
   "tip": {
    "en": "收费 = charge; often per piece or per hour.",
    "ko": "收费 = 요금; 보통 개당·시간당.",
    "es": "收费 = tarifa; a menudo por pieza u hora.",
    "ja": "收费＝料金。個数制や時間制も。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-42",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "可以提前多久值机？",
   "pinyin": "Kěyǐ tíqián duōjiǔ zhíjī?",
   "t": {
    "en": "How early can I check in?",
    "ko": "얼마나 일찍 체크인할 수 있어요?",
    "es": "¿Con cuánta antelación puedo facturar?",
    "ja": "どのくらい前にチェックインできますか？"
   },
   "tip": {
    "en": "International flights usually check in 3 hours before.",
    "ko": "국제선은 보통 3시간 전부터.",
    "es": "Los internacionales suelen facturar 3 horas antes.",
    "ja": "国際線は通常3時間前から。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-43",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "请问哪里有热水？",
   "pinyin": "Qǐngwèn nǎlǐ yǒu rèshuǐ?",
   "t": {
    "en": "Where can I get hot water?",
    "ko": "뜨거운 물 어디 있어요?",
    "es": "¿Dónde hay agua caliente?",
    "ja": "お湯はどこにありますか？"
   },
   "tip": {
    "en": "Chinese airports have hot-water dispensers for tea and noodles.",
    "ko": "중국 공항엔 온수기가 있어요.",
    "es": "En los aeropuertos chinos hay dispensadores de agua caliente.",
    "ja": "中国の空港には給湯器があります。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-44",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "这里有吸烟室吗？",
   "pinyin": "Zhèlǐ yǒu xīyānshì ma?",
   "t": {
    "en": "Is there a smoking room here?",
    "ko": "흡연실 있어요?",
    "es": "¿Hay sala de fumadores?",
    "ja": "喫煙室はありますか？"
   },
   "tip": {
    "en": "Most airports ban smoking indoors; look for 吸烟室.",
    "ko": "대부분 공항은 실내 금연; 吸烟室을 찾아요.",
    "es": "Casi todos los aeropuertos prohíben fumar dentro.",
    "ja": "多くの空港は屋内禁煙、吸烟室を探す。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-45",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "请问有没有充电的地方？",
   "pinyin": "Qǐngwèn yǒu méiyǒu chōngdiàn de dìfang?",
   "t": {
    "en": "Excuse me, is there somewhere to charge a phone?",
    "ko": "충전할 곳 있나요?",
    "es": "¿Hay algún sitio para cargar el móvil?",
    "ja": "充電できる場所はありますか？"
   },
   "tip": {
    "en": "充电的地方 = charging spot, often near the gates.",
    "ko": "充电的地方 = 충전 구역.",
    "es": "充电的地方 = zona de carga.",
    "ja": "充电的地方＝充電スポット。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-46",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "我的飞机几点到？",
   "pinyin": "Wǒ de fēijī jǐ diǎn dào?",
   "t": {
    "en": "What time does my plane arrive?",
    "ko": "제 비행기 몇 시에 도착해요?",
    "es": "¿A qué hora llega mi avión?",
    "ja": "私の飛行機は何時に着きますか？"
   },
   "tip": {
    "en": "到 = arrive; 起飞 = take off.",
    "ko": "到 = 도착; 起飞 = 이륙.",
    "es": "到 = llegar; 起飞 = despegar.",
    "ja": "到＝到着、起飞＝離陸。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-47",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "请问接机口在哪儿？",
   "pinyin": "Qǐngwèn jiējīkǒu zài nǎr?",
   "t": {
    "en": "Where is the arrivals gate for pick-up?",
    "ko": "마중 나오는 출구가 어디예요?",
    "es": "¿Dónde está la salida de llegadas?",
    "ja": "到着口はどこですか？"
   },
   "tip": {
    "en": "接机 = meet someone arriving; 送机 = see someone off.",
    "ko": "接机 = 마중, 送机 = 배웅.",
    "es": "接机 = recoger a alguien; 送机 = despedir.",
    "ja": "接机＝出迎え、送机＝見送り。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-48",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "我在出口等你们。",
   "pinyin": "Wǒ zài chūkǒu děng nǐmen.",
   "t": {
    "en": "I'll wait for you at the exit.",
    "ko": "출구에서 기다릴게요.",
    "es": "Les espero en la salida.",
    "ja": "出口で待っています。"
   },
   "tip": {
    "en": "出口 = exit; 到达出口 = arrivals exit.",
    "ko": "出口 = 출구; 到达出口 = 도착 출구.",
    "es": "出口 = salida.",
    "ja": "出口＝出口。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-49",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "飞机上可以要热水吗？",
   "pinyin": "Fēijī shàng kěyǐ yào rèshuǐ ma?",
   "t": {
    "en": "Can I ask for hot water on the plane?",
    "ko": "기내에서 뜨거운 물 받을 수 있나요?",
    "es": "¿Se puede pedir agua caliente en el avión?",
    "ja": "機内でお湯をもらえますか？"
   },
   "tip": {
    "en": "机上 = on board; 空姐 = flight attendant.",
    "ko": "机上 = 기내; 空姐 = 여승무원.",
    "es": "机上 = a bordo; 空姐 = azafata.",
    "ja": "机上＝機内、空姐＝客室乗務員。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-airport-50",
   "cat": "airport",
   "packId": "pack3-160",
   "hanzi": "请问登机口怎么走？",
   "pinyin": "Qǐngwèn dēngjīkǒu zěnme zǒu?",
   "t": {
    "en": "How do I get to the boarding gate?",
    "ko": "탑승구에 어떻게 가요?",
    "es": "¿Cómo se va a la puerta de embarque?",
    "ja": "搭乗ゲートへはどう行きますか？"
   },
   "tip": {
    "en": "怎么走 = how to get there; ask staff if in a hurry.",
    "ko": "怎么走 = 어떻게 가다; 급하면 직원에게 물어요.",
    "es": "怎么走 = cómo ir.",
    "ja": "怎么走＝行き方。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-01",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "请问挂号处在哪儿？",
   "pinyin": "Qǐngwèn guàhào chù zài nǎr?",
   "t": {
    "en": "Where is the registration desk?",
    "ko": "접수처가 어디예요?",
    "es": "¿Dónde está el mostrador de registro?",
    "ja": "受付はどこですか？"
   },
   "tip": {
    "en": "挂号 = hospital registration; bring your passport.",
    "ko": "挂号 = 병원 접수; 여권을 가져가세요.",
    "es": "挂号 = inscribirse en el hospital; lleve el pasaporte.",
    "ja": "挂号＝病院の受付登録。パスポートを持参。"
   },
   "tier": "sample"
  },
  {
   "id": "sv3-hospital-02",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我要挂内科。",
   "pinyin": "Wǒ yào guà nèikē.",
   "t": {
    "en": "I'd like to register for internal medicine.",
    "ko": "내과 접수할게요.",
    "es": "Quiero registrarme en medicina interna.",
    "ja": "内科で受付したいです。"
   },
   "tip": {
    "en": "内科 = internal medicine, 外科 = surgery, 皮肤科 = dermatology.",
    "ko": "内科=내과, 外科=외과, 皮肤科=피부과.",
    "es": "内科 = medicina interna; 外科 = cirugía; 皮肤科 = dermatología.",
    "ja": "内科＝内科、外科＝外科、皮肤科＝皮膚科。"
   },
   "tier": "sample"
  },
  {
   "id": "sv3-hospital-03",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我可以看急诊吗？",
   "pinyin": "Wǒ kěyǐ kàn jízhěn ma?",
   "t": {
    "en": "Can I be seen in emergency?",
    "ko": "응급 진료 받을 수 있나요?",
    "es": "¿Pueden atender en urgencias?",
    "ja": "救急で診てもらえますか？"
   },
   "tip": {
    "en": "看急诊 = see the emergency doctor.",
    "ko": "看急诊 = 응급 진료.",
    "es": "看急诊 = urgencias.",
    "ja": "看急诊＝救急受診。"
   },
   "tier": "sample"
  },
  {
   "id": "sv3-hospital-04",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我的喉咙很痛。",
   "pinyin": "Wǒ de hóulóng hěn tòng.",
   "t": {
    "en": "My throat hurts a lot.",
    "ko": "목이 너무 아파요.",
    "es": "Me duele mucho la garganta.",
    "ja": "喉がとても痛いです。"
   },
   "tip": {
    "en": "痛 = hurt; say 哪里痛 to answer where it hurts.",
    "ko": "痛 = 아프다; 哪里痛 = 어디가 아파요.",
    "es": "痛 = dolor; 哪里痛 = ¿dónde duele?",
    "ja": "痛＝痛い。哪里痛で場所を聞く。"
   },
   "tier": "sample"
  },
  {
   "id": "sv3-hospital-05",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我头疼了两天了。",
   "pinyin": "Wǒ tóuténg le liǎng tiān le.",
   "t": {
    "en": "I've had a headache for two days.",
    "ko": "이틀째 머리가 아파요.",
    "es": "Llevo dos días con dolor de cabeza.",
    "ja": "2日間頭が痛いです。"
   },
   "tip": {
    "en": "Verb + 了 + duration = have had it that long.",
    "ko": "동사+了+기간 = 그 기간 동안 계속.",
    "es": "Verbo + 了 + duración = llevar ese tiempo.",
    "ja": "動詞＋了＋期間＝その間ずっと。"
   },
   "tier": "sample"
  },
  {
   "id": "sv3-hospital-06",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我咳嗽得很厉害。",
   "pinyin": "Wǒ késou de hěn lìhai.",
   "t": {
    "en": "I'm coughing badly.",
    "ko": "기침이 심해요.",
    "es": "Toso mucho.",
    "ja": "ひどく咳が出ます。"
   },
   "tip": {
    "en": "得厉害 = severely.",
    "ko": "得厉害 = 심하게.",
    "es": "得厉害 = mucho, severamente.",
    "ja": "得厉害＝ひどく。"
   },
   "tier": "sample"
  },
  {
   "id": "sv3-hospital-07",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我发烧三十八度。",
   "pinyin": "Wǒ fāshāo sānshíbā dù.",
   "t": {
    "en": "I have a fever of 38 degrees.",
    "ko": "38도 열이 나요.",
    "es": "Tengo 38 grados de fiebre.",
    "ja": "38度の熱があります。"
   },
   "tip": {
    "en": "Chinese temperatures are Celsius.",
    "ko": "중국 온도는 섭씨예요.",
    "es": "En China son grados Celsius.",
    "ja": "中国は摂氏です。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-08",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我感到恶心。",
   "pinyin": "Wǒ gǎndào ěxīn.",
   "t": {
    "en": "I feel nauseous.",
    "ko": "메스꺼워요.",
    "es": "Tengo náuseas.",
    "ja": "吐き気がします。"
   },
   "tip": {
    "en": "恶心 here means nausea, not \"disgusting\".",
    "ko": "恶心은 여기서 '메스껍다'는 뜻.",
    "es": "Aquí 恶心 es náuseas, no asco.",
    "ja": "恶心はここでは吐き気の意味。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-09",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我胸口疼。",
   "pinyin": "Wǒ xiōngkǒu téng.",
   "t": {
    "en": "My chest hurts.",
    "ko": "가슴이 아파요.",
    "es": "Me duele el pecho.",
    "ja": "胸が痛いです。"
   },
   "tip": {
    "en": "Chest pain is urgent — say it clearly.",
    "ko": "흉통은 응급이니 분명히 말하세요.",
    "es": "Dolor de pecho es urgente, dígalo claro.",
    "ja": "胸の痛みは急を要します、はっきり伝える。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-10",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我对阿司匹林过敏。",
   "pinyin": "Wǒ duì āsīpílín guòmǐn.",
   "t": {
    "en": "I'm allergic to aspirin.",
    "ko": "아스피린에 알레르기가 있어요.",
    "es": "Soy alérgico a la aspirina.",
    "ja": "アスピリンにアレルギーがあります。"
   },
   "tip": {
    "en": "Write your allergies on a phone note in Chinese too.",
    "ko": "알레르기를 중국어로 메모해 두세요.",
    "es": "Tenga sus alergias en chino en una nota.",
    "ja": "アレルギーを中国語でメモしておく。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-11",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我有高血压。",
   "pinyin": "Wǒ yǒu gāoxuèyā.",
   "t": {
    "en": "I have high blood pressure.",
    "ko": "고혈압이 있어요.",
    "es": "Tengo hipertensión.",
    "ja": "高血圧です。"
   },
   "tip": {
    "en": "慢性病 = chronic illness such as 糖尿病 or 心脏病.",
    "ko": "慢性病 = 만성질환: 糖尿病, 心脏病.",
    "es": "慢性病 = enfermedad crónica: 糖尿病, 心脏病.",
    "ja": "慢性病＝糖尿病や心臓病などの持病。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-12",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我正在吃这个药。",
   "pinyin": "Wǒ zhèngzài chī zhège yào.",
   "t": {
    "en": "I'm currently taking this medicine.",
    "ko": "이 약을 먹고 있어요.",
    "es": "Estoy tomando este medicamento.",
    "ja": "今この薬を飲んでいます。"
   },
   "tip": {
    "en": "Show the box or a photo to the doctor.",
    "ko": "약 상자를 보여 주세요.",
    "es": "Enseñe la caja o una foto.",
    "ja": "箱や写真を見せましょう。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-13",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "这个药怎么吃？",
   "pinyin": "Zhège yào zěnme chī?",
   "t": {
    "en": "How do I take this medicine?",
    "ko": "이 약은 어떻게 먹어요?",
    "es": "¿Cómo se toma este medicamento?",
    "ja": "この薬はどう飲みますか？"
   },
   "tip": {
    "en": "Also ask about 饭前 (before) or 饭后 (after meals).",
    "ko": "饭前·饭后를 함께 물어요.",
    "es": "Pregunte también si es antes o después de comer.",
    "ja": "食前か食後かも聞く。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-14",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "饭后吃吗？",
   "pinyin": "Fànhòu chī ma?",
   "t": {
    "en": "Do I take it after meals?",
    "ko": "식후에 먹나요?",
    "es": "¿Se toma después de comer?",
    "ja": "食後に飲みますか？"
   },
   "tip": {
    "en": "饭前 = before meals; 饭后 = after meals.",
    "ko": "饭前=식전, 饭后=식후.",
    "es": "饭前 = antes; 饭后 = después.",
    "ja": "饭前＝食前、饭后＝食後。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-15",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我要开点感冒药。",
   "pinyin": "Wǒ yào kāi diǎn gǎnmàoyào.",
   "t": {
    "en": "I'd like some cold medicine prescribed.",
    "ko": "감기약 좀 주세요.",
    "es": "Quiero que me recete algo para el resfriado.",
    "ja": "風邪薬を出してください。"
   },
   "tip": {
    "en": "开药 = prescribe or dispense medicine.",
    "ko": "开药 = 처방·약을 내다.",
    "es": "开药 = recetar.",
    "ja": "开药＝薬を処方する。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-16",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我咳嗽，睡不着觉。",
   "pinyin": "Wǒ késou, shuì bù zháo jiào.",
   "t": {
    "en": "I cough and can't sleep.",
    "ko": "기침 때문에 잠이 안 와요.",
    "es": "Toso y no puedo dormir.",
    "ja": "咳で眠れません。"
   },
   "tip": {
    "en": "睡不着 = can't get to sleep.",
    "ko": "睡不着 = 잠이 안 오다.",
    "es": "睡不着 = no poder dormir.",
    "ja": "睡不着＝眠れない。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-17",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "这个药吃了能开车吗？",
   "pinyin": "Zhège yào chī le néng kāi chē ma?",
   "t": {
    "en": "Can I drive after taking this medicine?",
    "ko": "이 약 먹고 운전해도 돼요?",
    "es": "¿Puedo conducir después de tomar esta medicina?",
    "ja": "この薬を飲んで運転してもいいですか？"
   },
   "tip": {
    "en": "Antihistamines often make you drowsy (困).",
    "ko": "항히스타민제는 졸음을 유발하기도 해요.",
    "es": "Los antihistamínicos suelen dar sueño.",
    "ja": "抗ヒスタミン薬は眠くなることがあります。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-18",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "需要打针吗？",
   "pinyin": "Xūyào dǎzhēn ma?",
   "t": {
    "en": "Do I need an injection?",
    "ko": "주사 맞아야 해요?",
    "es": "¿Necesito una inyección?",
    "ja": "注射が必要ですか？"
   },
   "tip": {
    "en": "打针 = injection; 输液 or 打点滴 = IV drip.",
    "ko": "打针 = 주사; 输液 = 링거.",
    "es": "打针 = inyección; 输液 = suero.",
    "ja": "打针＝注射、输液＝点滴。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-19",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我需要打点滴吗？",
   "pinyin": "Wǒ xūyào dǎ diǎndī ma?",
   "t": {
    "en": "Do I need an IV drip?",
    "ko": "링거 맞아야 해요?",
    "es": "¿Necesito suero?",
    "ja": "点滴が必要ですか？"
   },
   "tip": {
    "en": "打点滴 = get an IV drip, very common in Chinese hospitals.",
    "ko": "打点滴 = 링거, 중국 병원에서 흔해요.",
    "es": "打点滴 = suero, muy común en China.",
    "ja": "打点滴＝点滴。中国の病院でよく行われます。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-20",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "要住院吗？",
   "pinyin": "Yào zhùyuàn ma?",
   "t": {
    "en": "Do I need to be hospitalized?",
    "ko": "입원해야 해요?",
    "es": "¿Hay que ingresar?",
    "ja": "入院が必要ですか？"
   },
   "tip": {
    "en": "住院 = stay in hospital; 出院 = be discharged.",
    "ko": "住院=입원, 出院=퇴원.",
    "es": "住院 = ingresar; 出院 = dar el alta.",
    "ja": "住院＝入院、出院＝退院。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-21",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "住院要先交押金吗？",
   "pinyin": "Zhùyuàn yào xiān jiāo yājīn ma?",
   "t": {
    "en": "Do I need to pay a deposit first for hospitalization?",
    "ko": "입원 보증금 먼저 내야 해요?",
    "es": "¿Hay que pagar una fianza antes de ingresar?",
    "ja": "入院前に保証金が必要ですか？"
   },
   "tip": {
    "en": "押金 = deposit; keep every receipt (收据).",
    "ko": "押金 = 보증금; 영수증을 보관하세요.",
    "es": "押金 = fianza; guarde los recibos.",
    "ja": "押金＝保証金、領収書は保管。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-22",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "可以刷医保卡吗？",
   "pinyin": "Kěyǐ shuā yībǎokǎ ma?",
   "t": {
    "en": "Can I use the health insurance card?",
    "ko": "의료보험 카드 쓸 수 있어요?",
    "es": "¿Puedo usar la tarjeta del seguro médico?",
    "ja": "医療保険カードは使えますか？"
   },
   "tip": {
    "en": "Foreigners on work or student visas may have 医保; short visits pay out of pocket.",
    "ko": "워크·학생 비자는 医保 가능; 단기 체류는 자비.",
    "es": "Extranjeros con visado de trabajo o estudios pueden tener 医保.",
    "ja": "就労・留学ビザは医保あり、短期滞在は自費。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-23",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "可以用信用卡付吗？",
   "pinyin": "Kěyǐ yòng xìnyòngkǎ fù ma?",
   "t": {
    "en": "Can I pay by credit card?",
    "ko": "신용카드로 낼 수 있어요?",
    "es": "¿Puedo pagar con tarjeta de crédito?",
    "ja": "クレジットカードで払えますか？"
   },
   "tip": {
    "en": "Big hospitals accept cards and QR payments.",
    "ko": "큰 병원은 카드·QR 결제 가능.",
    "es": "Los hospitales grandes aceptan tarjeta y QR.",
    "ja": "大病院はカードやQR決済可。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-24",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "医药费可以报销吗？",
   "pinyin": "Yīyàofèi kěyǐ bàoxiāo ma?",
   "t": {
    "en": "Can the medical bill be reimbursed?",
    "ko": "진료비 보험 청구 되나요?",
    "es": "¿El gasto médico se puede reembolsar?",
    "ja": "医療費は保険で請求できますか？"
   },
   "tip": {
    "en": "报销 = reimburse; ask for 发票 and 病历.",
    "ko": "报销 = 환급 청구; 发票·病历 챙기기.",
    "es": "报销 = reembolsar; pida 发票 y 病历.",
    "ja": "报销＝払い戻し。发票と病历をもらう。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-25",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我要一份病历。",
   "pinyin": "Wǒ yào yí fèn bìnglì.",
   "t": {
    "en": "I need a copy of my medical record.",
    "ko": "진료 기록 한 부 주세요.",
    "es": "Quiero una copia de mi historial médico.",
    "ja": "カルテのコピーをください。"
   },
   "tip": {
    "en": "病历 = medical record, needed for insurance claims.",
    "ko": "病历 = 진료 기록; 보험 청구에 필요.",
    "es": "病历 = historial médico; necesario para el seguro.",
    "ja": "病历＝カルテ。保険請求に必要。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-26",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "医生，我哪里有问题？",
   "pinyin": "Yīshēng, wǒ nǎlǐ yǒu wèntí?",
   "t": {
    "en": "Doctor, what's wrong with me?",
    "ko": "의사 선생님, 어디가 문제예요?",
    "es": "Doctor, ¿qué tengo?",
    "ja": "先生、どこが悪いですか？"
   },
   "tip": {
    "en": "哪里有问题 = what's the problem.",
    "ko": "哪里有问题 = 어디가 문제인지.",
    "es": "哪里有问题 = qué problema hay.",
    "ja": "哪里有问题＝どこが悪いか。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-27",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "严重吗？",
   "pinyin": "Yánzhòng ma?",
   "t": {
    "en": "Is it serious?",
    "ko": "심각한가요?",
    "es": "¿Es grave?",
    "ja": "重症ですか？"
   },
   "tip": {
    "en": "严重 = serious or severe.",
    "ko": "严重 = 심각하다.",
    "es": "严重 = grave.",
    "ja": "严重＝重症。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-28",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "要多久能好？",
   "pinyin": "Yào duōjiǔ néng hǎo?",
   "t": {
    "en": "How long until I recover?",
    "ko": "얼마나 걸려야 나아요?",
    "es": "¿Cuánto tarda en curarse?",
    "ja": "治るまでどのくらいかかりますか？"
   },
   "tip": {
    "en": "好 = recover; 快好了 = almost better.",
    "ko": "好 = 낫다; 快好了 = 거의 나음.",
    "es": "好 = curarse; 快好了 = casi curado.",
    "ja": "好＝治る、快好了＝もうすぐ治る。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-29",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "需要休息几天吗？",
   "pinyin": "Xūyào xiūxi jǐ tiān ma?",
   "t": {
    "en": "Do I need to rest for a few days?",
    "ko": "며칠 쉬어야 하나요?",
    "es": "¿Necesito descansar unos días?",
    "ja": "数日休む必要がありますか？"
   },
   "tip": {
    "en": "病假条 = sick note for your employer.",
    "ko": "病假条 = 병가 증명서.",
    "es": "病假条 = justificante médico.",
    "ja": "病假条＝診断書。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-30",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "可以给我开病假条吗？",
   "pinyin": "Kěyǐ gěi wǒ kāi bìngjiàtiáo ma?",
   "t": {
    "en": "Could you give me a sick note?",
    "ko": "병가 증명서 좀 주실 수 있나요?",
    "es": "¿Me puede dar un justificante médico?",
    "ja": "診断書をいただけますか？"
   },
   "tip": {
    "en": "开 = issue; 病假条 = sick leave note.",
    "ko": "开 = 발급; 病假条 = 병가 증명.",
    "es": "开 = emitir; 病假条 = justificante.",
    "ja": "开＝発行、病假条＝診断書。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-31",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我明天来复诊。",
   "pinyin": "Wǒ míngtiān lái fùzhěn.",
   "t": {
    "en": "I'll come back for a follow-up tomorrow.",
    "ko": "내일 재진하러 올게요.",
    "es": "Vuelvo mañana a la revisión.",
    "ja": "明日再診に来ます。"
   },
   "tip": {
    "en": "复诊 = follow-up visit.",
    "ko": "复诊 = 재진.",
    "es": "复诊 = revisión.",
    "ja": "复诊＝再診。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-32",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "在哪里拍片？",
   "pinyin": "Zài nǎlǐ pāi piàn?",
   "t": {
    "en": "Where do I get an X-ray?",
    "ko": "엑스레이 어디서 찍어요?",
    "es": "¿Dónde se hace la radiografía?",
    "ja": "レントゲンはどこですか？"
   },
   "tip": {
    "en": "拍片 = X-ray; 化验 = lab test.",
    "ko": "拍片 = 엑스레이; 化验 = 검사.",
    "es": "拍片 = radiografía; 化验 = análisis.",
    "ja": "拍片＝レントゲン、化验＝検査。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-33",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "在哪里抽血？",
   "pinyin": "Zài nǎlǐ chōuxiè?",
   "t": {
    "en": "Where do they take blood?",
    "ko": "채혈 어디서 해요?",
    "es": "¿Dónde se saca sangre?",
    "ja": "採血はどこですか？"
   },
   "tip": {
    "en": "抽血 = draw blood; 空腹 = fasting.",
    "ko": "抽血 = 채혈; 空腹 = 공복.",
    "es": "抽血 = sacar sangre; 空腹 = en ayunas.",
    "ja": "抽血＝採血、空腹＝空腹。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-34",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "要空腹吗？",
   "pinyin": "Yào kōngfù ma?",
   "t": {
    "en": "Do I need to fast?",
    "ko": "공복이어야 하나요?",
    "es": "¿Tengo que ir en ayunas?",
    "ja": "空腹にしないといけませんか？"
   },
   "tip": {
    "en": "空腹 = empty stomach, often needed for blood tests.",
    "ko": "空腹 = 공복; 혈액검사에 자주 필요.",
    "es": "空腹 = en ayunas; común para análisis.",
    "ja": "空腹＝空っぽ。血液検査によく必要。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-35",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "化验结果什么时候出来？",
   "pinyin": "Huàyàn jiéguǒ shénme shíhou chūlái?",
   "t": {
    "en": "When will the lab results come out?",
    "ko": "검사 결과 언제 나와요?",
    "es": "¿Cuándo salen los resultados?",
    "ja": "検査結果はいつ出ますか？"
   },
   "tip": {
    "en": "结果 = result; 出来 = come out.",
    "ko": "结果 = 결과; 出来 = 나오다.",
    "es": "结果 = resultado; 出来 = salir.",
    "ja": "结果＝結果、出来＝出る。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-36",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我到哪里拿报告？",
   "pinyin": "Wǒ dào nǎlǐ ná bàogào?",
   "t": {
    "en": "Where do I pick up the report?",
    "ko": "리포트 어디서 받아요?",
    "es": "¿Dónde recojo el informe?",
    "ja": "結果の紙はどこでもらえますか？"
   },
   "tip": {
    "en": "报告 = report; often called 报告单.",
    "ko": "报告 = 리포트·검사 결과지.",
    "es": "报告 = informe, a menudo 报告单.",
    "ja": "报告＝検査結果の用紙。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-37",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "药房在哪儿？",
   "pinyin": "Yàofáng zài nǎr?",
   "t": {
    "en": "Where is the pharmacy?",
    "ko": "약국이 어디예요?",
    "es": "¿Dónde está la farmacia?",
    "ja": "薬局はどこですか？"
   },
   "tip": {
    "en": "药房 = hospital dispensary; 药店 = pharmacy shop.",
    "ko": "药房 = 병원 약국; 药店 = 약국 가게.",
    "es": "药房 = farmacia del hospital; 药店 = tienda de farmacia.",
    "ja": "药房＝病院の薬局、药店＝薬屋。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-38",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我是在这里取药吗？",
   "pinyin": "Wǒ shì zài zhèlǐ qǔ yào ma?",
   "t": {
    "en": "Is this where I pick up my medicine?",
    "ko": "여기서 약 받아요?",
    "es": "¿Aquí se recoge la medicina?",
    "ja": "ここで薬を受け取りますか？"
   },
   "tip": {
    "en": "取药 = collect medicine; look for 取药窗口.",
    "ko": "取药 = 약 받기; 取药窗口을 찾아요.",
    "es": "取药 = recoger la medicina; busque 取药窗口.",
    "ja": "取药＝薬を受け取る、取药窗口を探す。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-39",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "这个药有副作用吗？",
   "pinyin": "Zhège yào yǒu fùzuòyòng ma?",
   "t": {
    "en": "Does this medicine have side effects?",
    "ko": "이 약 부작용 있어요?",
    "es": "¿Este medicamento tiene efectos secundarios?",
    "ja": "この薬に副作用はありますか？"
   },
   "tip": {
    "en": "副作用 = side effects.",
    "ko": "副作用 = 부작용.",
    "es": "副作用 = efectos secundarios.",
    "ja": "副作用＝副作用。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-40",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "可以换一种药吗？",
   "pinyin": "Kěyǐ huàn yì zhǒng yào ma?",
   "t": {
    "en": "Can we switch to another medicine?",
    "ko": "다른 약으로 바꿀 수 있나요?",
    "es": "¿Podemos cambiar a otro medicamento?",
    "ja": "別の薬に変えられますか？"
   },
   "tip": {
    "en": "换一种 = change to another kind.",
    "ko": "换一种 = 다른 종류로 바꾸다.",
    "es": "换一种 = cambiar a otro tipo.",
    "ja": "换一种＝別の種類に変える。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-41",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "这个药有便宜一点的吗？",
   "pinyin": "Zhège yào yǒu piányi yìdiǎn de ma?",
   "t": {
    "en": "Is there a cheaper version of this medicine?",
    "ko": "이 약 싼 거 있나요?",
    "es": "¿Hay una versión más barata de esta medicina?",
    "ja": "この薬の安いのはありますか？"
   },
   "tip": {
    "en": "仿制药 = generic drug; 原研药 = brand name.",
    "ko": "仿制药 = 제네릭; 原研药 = 오리지널.",
    "es": "仿制药 = genérico; 原研药 = marca.",
    "ja": "仿制药＝ジェネリック、原研药＝先発品。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-42",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "请帮我量一下体温。",
   "pinyin": "Qǐng bāng wǒ liáng yíxià tǐwēn.",
   "t": {
    "en": "Please take my temperature.",
    "ko": "체온 좀 재 주세요.",
    "es": "Tómeme la temperatura, por favor.",
    "ja": "体温を測ってください。"
   },
   "tip": {
    "en": "量 = measure; 量体温 = take one's temperature.",
    "ko": "量 = 재다; 量体温 = 체온 재기.",
    "es": "量 = medir; 量体温 = medir la temperatura.",
    "ja": "量＝測る、量体温＝体温を測る。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-43",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我血压有点高。",
   "pinyin": "Wǒ xuèyā yǒudiǎn gāo.",
   "t": {
    "en": "My blood pressure is a little high.",
    "ko": "혈압이 좀 높아요.",
    "es": "Tengo la tensión un poco alta.",
    "ja": "血圧が少し高いです。"
   },
   "tip": {
    "en": "血压 = blood pressure; 血压计 = monitor.",
    "ko": "血压 = 혈압; 血压计 = 혈압계.",
    "es": "血压 = tensión arterial; 血压计 = tensiómetro.",
    "ja": "血压＝血圧、血压计＝血圧計。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-44",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我想做个检查。",
   "pinyin": "Wǒ xiǎng zuò ge jiǎnchá.",
   "t": {
    "en": "I'd like to have a check-up test.",
    "ko": "검사 좀 받고 싶어요.",
    "es": "Quiero hacerme una prueba.",
    "ja": "検査を受けたいです。"
   },
   "tip": {
    "en": "做检查 = have a test or examination.",
    "ko": "做检查 = 검사 받다.",
    "es": "做检查 = hacerse una prueba.",
    "ja": "做检查＝検査を受ける。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-45",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我没有力气。",
   "pinyin": "Wǒ méi yǒu lìqi.",
   "t": {
    "en": "I feel weak.",
    "ko": "기운이 없어요.",
    "es": "No tengo fuerzas.",
    "ja": "力が出ません。"
   },
   "tip": {
    "en": "没力气 = no strength; 头晕 = dizzy.",
    "ko": "没力气 = 기운 없음; 头晕 = 어지럼.",
    "es": "没力气 = sin fuerzas; 头晕 = mareado.",
    "ja": "没力气＝力が出ない、头晕＝めまい。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-46",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我晕倒了。",
   "pinyin": "Wǒ yūndǎo le.",
   "t": {
    "en": "I fainted.",
    "ko": "기절했어요.",
    "es": "Me desmayé.",
    "ja": "気を失いました。"
   },
   "tip": {
    "en": "晕倒 = faint, used for a past event.",
    "ko": "晕倒 = 기절·쓰러짐.",
    "es": "晕倒 = desmayarse.",
    "ja": "晕倒＝倒れて気を失う。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-47",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "请给我一杯水吃药。",
   "pinyin": "Qǐng gěi wǒ yì bēi shuǐ chī yào.",
   "t": {
    "en": "Please give me a glass of water for my medicine.",
    "ko": "약 먹을 물 한 잔 주세요.",
    "es": "Deme un vaso de agua para la medicina, por favor.",
    "ja": "薬を飲む水をください。"
   },
   "tip": {
    "en": "吃药 = take medicine (use 吃, not 喝).",
    "ko": "吃药 = 약 먹기(喝 아님).",
    "es": "吃药 = tomar medicina (se usa 吃).",
    "ja": "吃药＝薬を飲む（喝ではなく吃）。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-48",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "我忘了带药。",
   "pinyin": "Wǒ wàng le dài yào.",
   "t": {
    "en": "I forgot to bring my medicine.",
    "ko": "약을 안 가져왔어요.",
    "es": "Olvidé traer mi medicina.",
    "ja": "薬を持ってくるのを忘れました。"
   },
   "tip": {
    "en": "Describe it: 降压药 or 降糖药.",
    "ko": "설명: 降压药(혈압약), 降糖药(혈당약).",
    "es": "Descríbala: 降压药 o 降糖药.",
    "ja": "説明：降压药や降糖药。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-49",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "药店几点关门？",
   "pinyin": "Yàodiàn jǐ diǎn guānmén?",
   "t": {
    "en": "What time does the pharmacy close?",
    "ko": "약국 몇 시에 닫아요?",
    "es": "¿A qué hora cierra la farmacia?",
    "ja": "薬局は何時に閉まりますか？"
   },
   "tip": {
    "en": "24小时药店 = 24-hour pharmacy.",
    "ko": "24小时药店 = 24시간 약국.",
    "es": "24小时药店 = farmacia 24 horas.",
    "ja": "24小时药店＝24時間薬局。"
   },
   "tier": "pro"
  },
  {
   "id": "sv3-hospital-50",
   "cat": "hospital",
   "packId": "pack3-160",
   "hanzi": "请问附近有24小时药店吗？",
   "pinyin": "Qǐngwèn fùjìn yǒu èrshísì xiǎoshí yàodiàn ma?",
   "t": {
    "en": "Excuse me, is there a 24-hour pharmacy nearby?",
    "ko": "근처에 24시간 약국 있나요?",
    "es": "Disculpe, ¿hay una farmacia 24 horas cerca?",
    "ja": "近くに24時間薬局はありますか？"
   },
   "tip": {
    "en": "附近 = nearby.",
    "ko": "附近 = 근처.",
    "es": "附近 = cerca.",
    "ja": "附近＝近く。"
   },
   "tier": "pro"
  }
 ]
});
