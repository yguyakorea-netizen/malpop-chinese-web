/* ═════════════════════════════════════════════════════════════
   MalPop — 🧳 Travel Survival v3.0 (2027-01-02 · cn · Wave 5) · 검색창 + 1줄 카테고리 아코디언 UX
   · 화면: 상단 검색(#sitSearchInput) → 1줄 카테고리 아코디언(#sitAccordion · 기본 전체 접힘) → 하위 상황 칩 → 문장 카드
          → 검색 결과(#sitSearchPanel) · ⭐ 저장됨 행 · 🎧 핸즈프리 · 🎟️ Klook · 🚨 긴급번호 · 🖼️ 비상 배경화면은 그대로
   · 데이터: MalPopZH.survival() 그대로 (문장 삭제 0 · audio/ · B2_AUDIO_MAP 무변경)
   · 카드: MalPopZH._survCard(it) 재사용 — 🔊 듣기 · 🐢 · 🔁 3회 · ⭐ 저장 · 🔁 복습 · PRO 잠금 그대로
   · 상태 동기화: state.survQuery(검색어) · state.survCat(선택한 하위 상황 / 'all' / 'saved') → 🎧 핸즈프리 목록 그대로 동작
   · UI 언어(ko·ja·zh·es·vi·th·fr·de·id·pt·en): 그룹명 · 1줄 요약 · 칩 · 검색 결과 · 빈 결과 모두 state.lang 으로 전환
   ═════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  function boot() {
  var API = window.MalPopZH;
  if (!API || typeof API.survival !== 'function') return false;
  var SITE = 'cn';
  var PAGE = 12;

  /* ── 카테고리 묶음 (사이트별 · 상황 100% 한 번씩 · 중복 0 · 누락 0) ── */
  var SITE_GROUPS = {"cn": [{"key": "arrive", "icon": "✈️", "tint": "sky", "cats": ["airport"]}, {"key": "stay", "icon": "🏨", "tint": "coral", "cats": ["hotel", "rent", "laundry"]}, {"key": "food", "icon": "🍜", "tint": "gold", "cats": ["food", "cafe", "night", "delivery"]}, {"key": "move", "icon": "🚕", "tint": "sky", "cats": ["taxi", "train"]}, {"key": "shop", "icon": "🛍️", "tint": "pink", "cats": ["shop", "bank", "post"]}, {"key": "help", "icon": "🏥", "tint": "mint", "cats": ["hospital", "emg", "police"]}, {"key": "fun", "icon": "🎫", "tint": "violet", "cats": ["ticket", "beach", "camp", "cinema", "spa", "gym"]}, {"key": "daily", "icon": "💇", "tint": "sand", "cats": ["mobile", "salon", "office", "social", "pet", "family"]}]};

  /* ── 그룹명 · 1줄 요약 서브타이틀 (11 UI 언어 · 사이트별) ── */
  var GROUP_TEXT_ALL = {"cn": {"ko": {"arrive": ["출발·공항·탑승", "체크인, 탑승 수속, 입국·세관, 공항 안내…"], "stay": ["호텔·숙소·생활", "체크인, 호텔 요청, 집 구하기·월세, 세탁·수선…"], "food": ["식당·카페·야시장", "식당 주문, 카페·버블티, 술집·야시장, 배달·픽업…"], "move": ["택시·지하철·기차", "택시 잡기·목적지 말하기, 지하철, 기차·고속버스, 표 사기…"], "shop": ["쇼핑·은행·우체국", "쇼핑·알리페이·위챗페이, 은행·환전, 우체국·택배…"], "help": ["병원·약국·긴급", "병원 접수·약국, 인사·긴급 상황, 분실·경찰 신고…"], "fun": ["관광·해변·여가", "관광·티켓, 해변·수영, 캠핑·글램핑, 영화관·극장, 마사지·스파, 헬스장·피트니스…"], "daily": ["생활·직장·모바일", "유심·모바일 데이터, 미용실·이발소, 비즈니스·사무실, 소셜 미디어·앱, 반려동물·동물병원, 아이와 여행…"]}, "ja": {"arrive": ["出発・空港・搭乗", "チェックイン、搭乗手続き、入国審査・税関、空港の案内…"], "stay": ["ホテル・住まい・暮らし", "チェックイン、ホテルのお願い、部屋探し・家賃、洗濯・お直し…"], "food": ["レストラン・カフェ・夜市", "レストランでの注文、カフェ・タピオカ、バー・夜市、宅配・受け取り…"], "move": ["タクシー・地下鉄・列車", "タクシーを拾う・行き先を伝える、地下鉄、列車・長距離バス、切符の買い方…"], "shop": ["ショッピング・銀行・郵便局", "買い物・アリペイ・ウィーチャットペイ、銀行・両替、郵便局・宅配…"], "help": ["病院・薬局・緊急", "病院の受付・薬局、あいさつ・緊急時、紛失・警察への届け出…"], "fun": ["観光・海・レジャー", "観光・チケット、海・水泳、キャンプ・グランピング、映画館・劇場、マッサージ・スパ、ジム・フィットネス…"], "daily": ["暮らし・仕事・モバイル", "携帯回線・モバイル通信、美容室・理髪店、ビジネス・オフィス、交流サイト・アプリ、ペット・動物病院、子ども連れの旅行…"]}, "zh": {"arrive": ["出发·机场·登机", "值机、登机手续、入境与海关、机场问询…"], "stay": ["酒店·住宿·生活", "入住、酒店需求、租房与月租、洗衣与修补…"], "food": ["餐厅·咖啡·夜市", "餐厅点餐、咖啡与奶茶、酒吧与夜市、外卖与自取…"], "move": ["出租车·地铁·火车", "打车与告知目的地、地铁、火车与长途汽车、买票…"], "shop": ["购物·银行·邮局", "购物与支付宝·微信支付、银行与换钱、邮局与包裹…"], "help": ["医院·药店·紧急", "挂号与取药、问候与紧急情况、丢失与报警…"], "fun": ["观光·海滩·休闲", "景点与门票、海滩与游泳、露营与精致露营、电影院与剧场、按摩与水疗、健身房与健身…"], "daily": ["生活·职场·手机", "手机卡与流量、美发与理发、商务与办公、社交媒体与应用、宠物与兽医、亲子出行…"]}, "es": {"arrive": ["Salida, aeropuerto y vuelos", "Check-in, embarque, inmigración y aduana, indicaciones del aeropuerto…"], "stay": ["Hotel, alojamiento y día a día", "Check-in, peticiones al hotel, alquiler y renta mensual, lavandería y arreglos…"], "food": ["Restaurante, café y mercado nocturno", "Pedir en el restaurante, café y té de burbujas, bares y mercado nocturno, entrega y recogida…"], "move": ["Taxi, metro y tren", "Pedir un taxi y decir la dirección, metro, tren y autobús de larga distancia, comprar billetes…"], "shop": ["Compras, banco y correos", "Compras y pagos con Alipay y WeChat Pay, banco y cambio, correo y paquetes…"], "help": ["Hospital, farmacia y emergencias", "Recepción y farmacia, saludos y emergencias, objetos perdidos y denuncia en la policía…"], "fun": ["Turismo, playa y ocio", "Turismo y entradas, playa y natación, camping y glamping, cine y teatro, masaje y spa, gimnasio y fitness…"], "daily": ["Día a día, trabajo y móvil", "SIM y datos móviles, peluquería y barbería, negocios y oficina, redes sociales y apps, mascotas y veterinario, viajar con niños…"]}, "vi": {"arrive": ["Khởi hành, sân bay & lên máy bay", "Làm thủ tục, check-in, nhập cảnh & hải quan, hỏi đường ở sân bay…"], "stay": ["Khách sạn, chỗ ở & sinh hoạt", "Nhận phòng, yêu cầu khách sạn, thuê nhà & tiền thuê tháng, giặt là & sửa quần áo…"], "food": ["Nhà hàng, cà phê & chợ đêm", "Gọi món ở nhà hàng, cà phê & trà sữa, quán bar & chợ đêm, giao hàng & tự lấy…"], "move": ["Taxi, tàu điện ngầm & tàu hỏa", "Bắt taxi & nói địa chỉ, tàu điện ngầm, tàu hỏa & xe khách đường dài, mua vé…"], "shop": ["Mua sắm, ngân hàng & bưu điện", "Mua sắm & thanh toán Alipay, WeChat Pay, ngân hàng & đổi tiền, bưu điện & kiện hàng…"], "help": ["Bệnh viện, nhà thuốc & khẩn cấp", "Đăng ký khám & nhà thuốc, chào hỏi & khẩn cấp, mất đồ & trình báo cảnh sát…"], "fun": ["Tham quan, biển & giải trí", "Tham quan & vé, biển & bơi lội, cắm trại & glamping, rạp phim & nhà hát, massage & spa, phòng gym & thể hình…"], "daily": ["Đời sống, công việc & di động", "SIM & dữ liệu di động, tiệm tóc & cắt tóc nam, kinh doanh & văn phòng, mạng xã hội & ứng dụng, thú cưng & bác sĩ thú y, du lịch cùng trẻ nhỏ…"]}, "th": {"arrive": ["ออกเดินทาง-สนามบิน-ขึ้นเครื่อง", "เช็กอิน ขั้นตอนขึ้นเครื่อง ตรวจคนเข้าเมือง-ศุลกากร ถามทางในสนามบิน…"], "stay": ["โรงแรม-ที่พัก-ชีวิตประจำวัน", "เช็กอิน คำขอถึงโรงแรม เช่าบ้าน-ค่าเช่ารายเดือน ซักรีด-ซ่อมเสื้อผ้า…"], "food": ["ร้านอาหาร-คาเฟ่-ตลาดกลางคืน", "สั่งอาหารในร้าน คาเฟ่-ชานมไข่มุก บาร์-ตลาดกลางคืน เดลิเวอรี-รับเอง…"], "move": ["แท็กซี่-รถไฟใต้ดิน-รถไฟ", "เรียกแท็กซี่-บอกจุดหมาย รถไฟใต้ดิน รถไฟ-รถทัวร์ระยะไกล ซื้อตั๋ว…"], "shop": ["ช้อปปิ้ง-ธนาคาร-ไปรษณีย์", "ช้อปปิ้ง-จ่ายผ่านอาลีเพย์และวีแชตเพย์ ธนาคาร-แลกเงิน ไปรษณีย์-พัสดุ…"], "help": ["โรงพยาบาล-ร้านยา-ฉุกเฉิน", "ลงทะเบียนแผนก-ร้านยา ทักทาย-เหตุฉุกเฉิน ของหาย-แจ้งตำรวจ…"], "fun": ["เที่ยว-ชายหาด-พักผ่อน", "เที่ยว-ตั๋ว ชายหาด-ว่ายน้ำ แคมป์ปิ้ง-แกลมปิ้ง โรงหนัง-โรงละคร นวด-สปา ยิม-ฟิตเนส…"], "daily": ["ชีวิตประจำวัน-งาน-มือถือ", "ซิม-อินเทอร์เน็ตมือถือ ร้านทำผม-ตัดผม ธุรกิจ-สำนักงาน โซเชียล-แอป สัตว์เลี้ยง-สัตวแพทย์ ท่องเที่ยวกับเด็ก…"]}, "fr": {"arrive": ["Départ, aéroport et embarquement", "Enregistrement, embarquement, immigration et douane, se repérer à l’aéroport…"], "stay": ["Hôtel, logement et quotidien", "Arrivée, demandes à l’hôtel, location et loyer mensuel, blanchisserie et retouches…"], "food": ["Restaurant, café et marché de nuit", "Commander au restaurant, café et thé aux perles, bars et marché de nuit, livraison et retrait…"], "move": ["Taxi, métro et train", "Héler un taxi et donner l’adresse, métro, train et car longue distance, acheter ses billets…"], "shop": ["Achats, banque et poste", "Achats et paiement Alipay, WeChat Pay, banque et change, poste et colis…"], "help": ["Hôpital, pharmacie et urgences", "Accueil et pharmacie, salutations et urgences, objets perdus et plainte à la police…"], "fun": ["Tourisme, plage et loisirs", "Visites et billets, plage et baignade, camping et glamping, cinéma et théâtre, massage et spa, salle de sport et fitness…"], "daily": ["Vie quotidienne, travail et mobile", "Carte SIM et données mobiles, salon et coiffeur, affaires et bureau, réseaux sociaux et applis, animaux et vétérinaire, voyager avec des enfants…"]}, "de": {"arrive": ["Abflug, Flughafen & Boarding", "Check-in, Abfertigung, Einreise & Zoll, Orientierung am Flughafen…"], "stay": ["Hotel, Unterkunft & Alltag", "Check-in, Wünsche ans Hotel, Wohnungssuche & Miete, Wäscherei & Änderungsschneiderei…"], "food": ["Restaurant, Café & Nachtmarkt", "Im Restaurant bestellen, Café & Bubble Tea, Bars & Nachtmarkt, Lieferung & Abholung…"], "move": ["Taxi, U-Bahn & Zug", "Taxi rufen & Ziel nennen, U-Bahn, Zug & Fernbus, Tickets kaufen…"], "shop": ["Einkaufen, Bank & Post", "Einkaufen & Bezahlen mit Alipay, WeChat Pay, Bank & Geldwechsel, Post & Pakete…"], "help": ["Krankenhaus, Apotheke & Notfall", "Anmeldung & Apotheke, Begrüßung & Notfall, Fundsachen & Anzeige bei der Polizei…"], "fun": ["Sightseeing, Strand & Freizeit", "Besichtigung & Tickets, Strand & Schwimmen, Camping & Glamping, Kino & Theater, Massage & Spa, Fitnessstudio & Training…"], "daily": ["Alltag, Arbeit & Mobilfunk", "SIM-Karte & mobile Daten, Friseur & Barbier, Business & Büro, soziale Medien & Apps, Haustiere & Tierarzt, Reisen mit Kindern…"]}, "id": {"arrive": ["Keberangkatan, bandara & boarding", "Check-in, boarding, imigrasi & bea cukai, tanya arah di bandara…"], "stay": ["Hotel, penginapan & sehari-hari", "Check-in, permintaan hotel, sewa rumah & uang sewa bulanan, binatu & jahit perbaikan…"], "food": ["Restoran, kafe & pasar malam", "Pesan di restoran, kafe & boba, bar & pasar malam, pesan-antar & ambil sendiri…"], "move": ["Taksi, kereta bawah tanah & kereta api", "Menghentikan taksi & menyebut alamat, kereta bawah tanah, kereta api & bus antarkota, membeli tiket…"], "shop": ["Belanja, bank & pos", "Belanja & bayar dengan Alipay, WeChat Pay, bank & tukar uang, pos & paket…"], "help": ["Rumah sakit, apotek & darurat", "Pendaftaran & apotek, sapaan & darurat, barang hilang & lapor polisi…"], "fun": ["Wisata, pantai & rekreasi", "Wisata & tiket, pantai & berenang, kemah & glamping, bioskop & teater, pijat & spa, gym & kebugaran…"], "daily": ["Sehari-hari, kerja & ponsel", "Kartu SIM & data seluler, salon & tukang cukur, bisnis & kantor, media sosial & aplikasi, hewan peliharaan & dokter hewan, bepergian dengan anak…"]}, "pt": {"arrive": ["Embarque, aeroporto e voo", "Check-in, embarque, imigração e alfândega, orientação no aeroporto…"], "stay": ["Hotel, moradia e dia a dia", "Check-in, pedidos ao hotel, aluguel e mensalidade, lavanderia e ajustes de roupa…"], "food": ["Restaurante, café e mercado noturno", "Pedir no restaurante, café e chá de bolhas, bares e mercado noturno, entrega e retirada…"], "move": ["Táxi, metrô e trem", "Chamar táxi e dizer o endereço, metrô, trem e ônibus de longa distância, comprar passagens…"], "shop": ["Compras, banco e correio", "Compras e pagamento com Alipay, WeChat Pay, banco e câmbio, correio e encomendas…"], "help": ["Hospital, farmácia e emergência", "Recepção e farmácia, cumprimentos e emergência, objetos perdidos e denúncia na polícia…"], "fun": ["Turismo, praia e lazer", "Passeios e ingressos, praia e natação, acampamento e glamping, cinema e teatro, massagem e spa, academia e fitness…"], "daily": ["Dia a dia, trabalho e celular", "Chip e dados móveis, salão e barbearia, negócios e escritório, redes sociais e aplicativos, animais e veterinário, viajar com crianças…"]}, "en": {"arrive": ["Departure, airport & flights", "Check-in, boarding, immigration & customs, asking around the airport…"], "stay": ["Hotel, stays & daily living", "Check-in, hotel requests, renting & monthly rent, laundry & repairs…"], "food": ["Restaurant, café & night market", "Ordering at restaurants, café & bubble tea, bars & night markets, delivery & pickup…"], "move": ["Taxi, subway & train", "Hailing a taxi & giving the address, subway, train & long-distance bus, buying tickets…"], "shop": ["Shopping, bank & post", "Shopping & Alipay / WeChat Pay, bank & money exchange, post office & parcels…"], "help": ["Hospital, pharmacy & emergency", "Registration & pharmacy, greetings & emergencies, lost items & reporting to police…"], "fun": ["Sights, beach & leisure", "Sights & tickets, beach & swimming, camping & glamping, cinema & theater, massage & spa, gym & fitness…"], "daily": ["Daily life, work & mobile", "SIM & mobile data, salon & barber, business & office, social media & apps, pets & vet, travelling with kids…"]}}};
  var GROUP_TEXT = GROUP_TEXT_ALL[SITE] || GROUP_TEXT_ALL.en || {};
  var CAT_NAME_EXTRA = {"food": {"zh": "美食与点餐", "vi": "Ẩm thực & gọi món", "th": "อาหารและการสั่งอาหาร", "fr": "Cuisine et commande", "de": "Essen & Bestellen", "id": "Makanan & memesan", "pt": "Comida e pedidos"}, "taxi": {"zh": "出租车与地铁", "vi": "Taxi & tàu điện ngầm", "th": "แท็กซี่และรถไฟใต้ดิน", "fr": "Taxi et métro", "de": "Taxi & U-Bahn", "id": "Taksi & kereta bawah tanah", "pt": "Táxi e metrô"}, "shop": {"zh": "购物与支付宝·微信支付", "vi": "Mua sắm & Alipay / WeChat Pay", "th": "ช้อปปิ้งและอาลีเพย์ / วีแชตเพย์", "fr": "Achats et Alipay / WeChat Pay", "de": "Einkaufen & Alipay / WeChat Pay", "id": "Belanja & Alipay / WeChat Pay", "pt": "Compras e Alipay / WeChat Pay"}, "hotel": {"zh": "酒店与入住", "vi": "Khách sạn & nhận phòng", "th": "โรงแรมและเช็กอิน", "fr": "Hôtel et arrivée", "de": "Hotel & Check-in", "id": "Hotel & check-in", "pt": "Hotel e check-in"}, "cafe": {"zh": "咖啡与奶茶", "vi": "Cà phê & trà sữa", "th": "คาเฟ่และชานมไข่มุก", "fr": "Café et thé aux perles", "de": "Café & Bubble Tea", "id": "Kafe & boba", "pt": "Café e chá de bolhas"}, "emg": {"zh": "问候与紧急情况", "vi": "Chào hỏi & khẩn cấp", "th": "ทักทายและเหตุฉุกเฉิน", "fr": "Salutations et urgences", "de": "Begrüßung & Notfall", "id": "Sapaan & darurat", "pt": "Cumprimentos e emergência"}, "airport": {"zh": "机场与登机", "vi": "Sân bay & chuyến bay", "th": "สนามบินและเที่ยวบิน", "fr": "Aéroport et vols", "de": "Flughafen & Flüge", "id": "Bandara & penerbangan", "pt": "Aeroporto e voos"}, "hospital": {"zh": "看病与药店", "vi": "Bác sĩ & nhà thuốc", "th": "หมอและร้านยา", "fr": "Médecin et pharmacie", "de": "Arzt & Apotheke", "id": "Dokter & apotek", "pt": "Médico e farmácia"}, "bank": {"zh": "银行与换钱", "vi": "Ngân hàng & đổi tiền", "th": "ธนาคารและแลกเงิน", "fr": "Banque et change", "de": "Bank & Geldwechsel", "id": "Bank & tukar uang", "pt": "Banco e câmbio"}, "police": {"zh": "失物与报警", "vi": "Đồ thất lạc & trình báo cảnh sát", "th": "ของหายและแจ้งความตำรวจ", "fr": "Objets perdus et plainte à la police", "de": "Fundsachen & Anzeige bei der Polizei", "id": "Barang hilang & lapor polisi", "pt": "Objetos perdidos e denúncia na polícia"}, "ticket": {"zh": "门票与景点", "vi": "Vé tham quan & điểm đến", "th": "ตั๋วและสถานที่ท่องเที่ยว", "fr": "Billets et sites touristiques", "de": "Tickets & Sehenswürdigkeiten", "id": "Tiket & tempat wisata", "pt": "Ingressos e atrações"}, "mobile": {"zh": "手机卡与流量", "vi": "SIM & dữ liệu di động", "th": "ซิมและการใช้อินเทอร์เน็ตมือถือ", "fr": "Carte SIM et données mobiles", "de": "SIM-Karte & mobile Daten", "id": "Kartu SIM & data seluler", "pt": "Chip e dados móveis"}, "post": {"zh": "邮局与快递", "vi": "Bưu điện & kiện hàng", "th": "ไปรษณีย์และพัสดุ", "fr": "Poste et colis", "de": "Post & Pakete", "id": "Pos & paket", "pt": "Correio e encomendas"}, "salon": {"zh": "美发与理发", "vi": "Tiệm làm tóc & cắt tóc nam", "th": "ร้านทำผมและร้านตัดผม", "fr": "Salon et coiffeur", "de": "Friseur & Barbier", "id": "Salon & tukang cukur", "pt": "Salão e barbearia"}, "laundry": {"zh": "洗衣与修补", "vi": "Giặt là & sửa quần áo", "th": "ซักรีดและซ่อมเสื้อผ้า", "fr": "Blanchisserie et retouches", "de": "Wäscherei & Änderungsschneiderei", "id": "Binatu & jahit perbaikan", "pt": "Lavanderia e ajustes de roupa"}, "train": {"zh": "火车与长途汽车", "vi": "Tàu hỏa & xe khách đường dài", "th": "รถไฟและรถทัวร์ระยะไกล", "fr": "Train et car longue distance", "de": "Zug & Fernbus", "id": "Kereta api & bus antarkota", "pt": "Trem e ônibus de longa distância"}, "night": {"zh": "酒吧与夜市", "vi": "Quán bar & chợ đêm", "th": "บาร์และตลาดกลางคืน", "fr": "Bar et marché de nuit", "de": "Bar & Nachtmarkt", "id": "Bar & pasar malam", "pt": "Bar e mercado noturno"}, "rent": {"zh": "租房与月租", "vi": "Thuê nhà & căn hộ", "th": "เช่าบ้านและอพาร์ตเมนต์", "fr": "Location et appartement", "de": "Miete & Wohnung", "id": "Sewa rumah & apartemen", "pt": "Aluguel e apartamento"}, "beach": {"zh": "海滩与游泳"}, "delivery": {"zh": "外卖与自取"}, "office": {"zh": "商务与办公"}, "social": {"zh": "社交媒体与应用"}, "pet": {"zh": "宠物与兽医"}, "camp": {"zh": "露营与精致露营"}, "cinema": {"zh": "电影院与剧场"}, "spa": {"zh": "按摩与水疗"}, "family": {"zh": "亲子出行"}, "gym": {"zh": "健身房与健身"}};

  /* ── 검색 결과 · 빈 결과 · 칩 라벨 (11 UI 언어) ── */
  var UI = {"ko": {"all": "전체", "catAria": "상황 카테고리", "searchAria": "상황·표현 검색", "chipsAria": "{name} 하위 상황", "panelAria": "{name} 문장", "resTitle": "‘{q}’ 검색 결과", "resCount": "상황 {c} · 문장 {n}", "resCatsAria": "일치하는 상황", "emptyTitle": "‘{q}’와 일치하는 표현이 없어요", "emptyBody": "다른 표현이나 상황 이름으로 검색해 보세요. × 를 누르면 카테고리 목록으로 돌아가요.", "resNone": "일치하는 문장은 없지만, 위 상황을 눌러 바로 열어 볼 수 있어요.", "savedName": "저장됨", "savedSub": "⭐ 누른 문장을 한곳에 모아 봐요…", "moreBtn": "더 보기 · {n}개 남음", "emptySaved": "저장한 문장이 아직 없어요 — 문장의 ☆를 누르면 여기 모여요.", "emptyCat": "이 상황에는 아직 문장이 없어요."}, "ja": {"all": "すべて", "catAria": "状況カテゴリー", "searchAria": "状況・表現を検索", "chipsAria": "{name}の下位カテゴリー", "panelAria": "{name}のフレーズ", "resTitle": "「{q}」の検索結果", "resCount": "状況 {c} · フレーズ {n}", "resCatsAria": "一致する状況", "emptyTitle": "「{q}」に一致する表現がありません", "emptyBody": "別の表現や状況名で検索してみてください。× を押すとカテゴリー一覧に戻ります。", "resNone": "一致するフレーズはありませんが、上の状況を押せばすぐに開けます。", "savedName": "保存済み", "savedSub": "⭐を付けたフレーズをまとめて見る…", "moreBtn": "もっと見る · 残り {n}", "emptySaved": "保存したフレーズはまだありません — フレーズの☆を押すとここに集まります。", "emptyCat": "このカテゴリーにはまだフレーズがありません。"}, "zh": {"all": "全部", "catAria": "情境分类", "searchAria": "搜索情境与表达", "chipsAria": "{name} 子分类", "panelAria": "{name} 句子", "resTitle": "“{q}” 搜索结果", "resCount": "分类 {c} · 句子 {n}", "resCatsAria": "匹配的分类", "emptyTitle": "没有与“{q}”匹配的表达", "emptyBody": "换一个表达或分类名称试试。按 × 即可返回分类列表。", "resNone": "没有匹配的句子，但可以点上方分类直接打开。", "savedName": "已收藏", "savedSub": "集中查看 ⭐ 收藏的句子…", "moreBtn": "显示更多 · 还剩 {n}", "emptySaved": "还没有收藏的句子 — 点任意句子的 ☆ 就会留在这里。", "emptyCat": "这个分类还没有句子。"}, "es": {"all": "Todo", "catAria": "Categorías de situaciones", "searchAria": "Buscar situaciones y frases", "chipsAria": "Subtemas de {name}", "panelAria": "Frases de {name}", "resTitle": "Resultados para «{q}»", "resCount": "{c} categorías · {n} frases", "resCatsAria": "Categorías coincidentes", "emptyTitle": "No hay frases que coincidan con «{q}»", "emptyBody": "Prueba con otra frase o con el nombre de una situación. Pulsa × para volver a la lista de categorías.", "resNone": "No hay frases coincidentes, pero puedes tocar una situación de arriba para abrirla.", "savedName": "Guardados", "savedSub": "Todas las frases que marcaste con ⭐…", "moreBtn": "Ver más · quedan {n}", "emptySaved": "Aún no hay frases guardadas — toca ☆ en cualquier frase para verla aquí.", "emptyCat": "Aún no hay frases en esta categoría."}, "vi": {"all": "Tất cả", "catAria": "Danh mục tình huống", "searchAria": "Tìm tình huống và câu nói", "chipsAria": "Tình huống con của {name}", "panelAria": "Câu của {name}", "resTitle": "Kết quả cho “{q}”", "resCount": "{c} tình huống · {n} câu", "resCatsAria": "Tình huống khớp", "emptyTitle": "Không có câu nào khớp với “{q}”", "emptyBody": "Hãy thử một cách nói khác hoặc tên tình huống. Bấm × để quay lại danh mục.", "resNone": "Không có câu khớp, nhưng bạn có thể bấm vào tình huống ở trên để mở ngay.", "savedName": "Đã lưu", "savedSub": "Tất cả câu bạn đã gắn ⭐…", "moreBtn": "Xem thêm · còn {n}", "emptySaved": "Chưa có câu nào được lưu — nhấn ☆ ở bất kỳ câu nào để gom vào đây.", "emptyCat": "Danh mục này chưa có câu nào."}, "th": {"all": "ทั้งหมด", "catAria": "หมวดหมู่สถานการณ์", "searchAria": "ค้นหาสถานการณ์และวลี", "chipsAria": "สถานการณ์ย่อยของ {name}", "panelAria": "วลีใน {name}", "resTitle": "ผลการค้นหา “{q}”", "resCount": "{c} หมวด · {n} วลี", "resCatsAria": "หมวดที่ตรงกัน", "emptyTitle": "ไม่มีวลีที่ตรงกับ “{q}”", "emptyBody": "ลองค้นหาด้วยคำอื่นหรือชื่อสถานการณ์ แตะ × เพื่อกลับไปยังรายการหมวดหมู่", "resNone": "ไม่มีวลีที่ตรงกัน แต่กดหมวดด้านบนเพื่อเปิดดูได้ทันที", "savedName": "บันทึกไว้", "savedSub": "รวมวลีที่คุณกด ⭐ ไว้…", "moreBtn": "แสดงเพิ่ม · เหลือ {n}", "emptySaved": "ยังไม่มีวลีที่บันทึกไว้ — กด ☆ ที่วลีใดก็ได้เพื่อเก็บไว้ที่นี่", "emptyCat": "หมวดนี้ยังไม่มีวลี"}, "fr": {"all": "Tout", "catAria": "Catégories de situations", "searchAria": "Rechercher situations et phrases", "chipsAria": "Sous-situations de {name}", "panelAria": "Phrases de {name}", "resTitle": "Résultats pour « {q} »", "resCount": "{c} catégories · {n} phrases", "resCatsAria": "Catégories correspondantes", "emptyTitle": "Aucune phrase ne correspond à « {q} »", "emptyBody": "Essayez une autre expression ou un nom de situation. Appuyez sur × pour revenir aux catégories.", "resNone": "Aucune phrase ne correspond, mais touchez une situation ci-dessus pour l’ouvrir.", "savedName": "Enregistrés", "savedSub": "Toutes les phrases marquées ⭐…", "moreBtn": "Voir plus · {n} restants", "emptySaved": "Aucune phrase enregistrée — touchez ☆ sur une phrase pour la retrouver ici.", "emptyCat": "Aucune phrase dans cette catégorie pour l’instant."}, "de": {"all": "Alle", "catAria": "Situationskategorien", "searchAria": "Situationen und Sätze suchen", "chipsAria": "Unterthemen von {name}", "panelAria": "Sätze für {name}", "resTitle": "Ergebnisse für „{q}“", "resCount": "{c} Kategorien · {n} Sätze", "resCatsAria": "Passende Kategorien", "emptyTitle": "Keine Phrase passt zu „{q}“", "emptyBody": "Versuche eine andere Phrase oder einen Situationsnamen. Mit × zurück zur Kategorienliste.", "resNone": "Keine passende Phrase – tippe oben auf eine Kategorie, um sie zu öffnen.", "savedName": "Gespeichert", "savedSub": "Alle mit ⭐ markierten Sätze…", "moreBtn": "Mehr anzeigen · {n} übrig", "emptySaved": "Noch keine gespeicherten Sätze — tippe ☆ auf einen Satz, um ihn hier zu sammeln.", "emptyCat": "In dieser Kategorie gibt es noch keine Sätze."}, "id": {"all": "Semua", "catAria": "Kategori situasi", "searchAria": "Cari situasi dan frasa", "chipsAria": "Subtema {name}", "panelAria": "Frasa {name}", "resTitle": "Hasil untuk “{q}”", "resCount": "{c} kategori · {n} frasa", "resCatsAria": "Kategori cocok", "emptyTitle": "Tidak ada frasa yang cocok dengan “{q}”", "emptyBody": "Coba frasa lain atau nama situasi. Tekan × untuk kembali ke daftar kategori.", "resNone": "Tidak ada frasa yang cocok, tetapi ketuk situasi di atas untuk membukanya.", "savedName": "Tersimpan", "savedSub": "Semua frasa yang kamu beri ⭐…", "moreBtn": "Lihat lebih · tersisa {n}", "emptySaved": "Belum ada frasa tersimpan — ketuk ☆ pada frasa mana pun untuk mengumpulkannya di sini.", "emptyCat": "Belum ada frasa di kategori ini."}, "pt": {"all": "Tudo", "catAria": "Categorias de situações", "searchAria": "Buscar situações e frases", "chipsAria": "Subtemas de {name}", "panelAria": "Frases de {name}", "resTitle": "Resultados para “{q}”", "resCount": "{c} categorias · {n} frases", "resCatsAria": "Categorias correspondentes", "emptyTitle": "Nenhuma frase corresponde a “{q}”", "emptyBody": "Tente outra frase ou o nome de uma situação. Toque em × para voltar às categorias.", "resNone": "Não há frases correspondentes, mas toque em uma situação acima para abri-la.", "savedName": "Salvos", "savedSub": "Todas as frases que você marcou com ⭐…", "moreBtn": "Ver mais · faltam {n}", "emptySaved": "Nenhuma frase salva ainda — toque em ☆ em qualquer frase para reuni-la aqui.", "emptyCat": "Ainda não há frases nesta categoria."}, "en": {"all": "All", "catAria": "Situation categories", "searchAria": "Search situations and phrases", "chipsAria": "{name} sub-topics", "panelAria": "{name} phrases", "resTitle": "Results for “{q}”", "resCount": "{c} categories · {n} phrases", "resCatsAria": "Matching categories", "emptyTitle": "No phrases match “{q}”", "emptyBody": "Try another phrase or situation name. Tap × to go back to the categories.", "resNone": "No matching phrases — tap a category above to open it.", "savedName": "Saved", "savedSub": "All the phrases you starred…", "moreBtn": "Show more · {n} left", "emptySaved": "No saved phrases yet — tap ☆ on any phrase to collect it here.", "emptyCat": "No phrases in this category yet."}};

  var CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5.5 9l6.5 6.5L18.5 9"/></svg>';
  var GROUPS_DEF = SITE_GROUPS[SITE] || [];

  /* ── 모듈 상태 ── */
  var sitOpen = null;       /* 열린 카테고리 key | '__saved' | null(전체 접힘) */
  var sitSub = 'all';       /* 열린 카테고리 안 선택된 하위 상황(cat id) 또는 'all' */
  var sitPages = 1;         /* 열린 카테고리에서 몇 페이지까지 그렸나 */
  var sitSearchPages = 1;   /* 검색 결과에서 몇 페이지까지 그렸나 */

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function reduceMotion() {
    try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
  }
  function lang() {
    var l = (API.state && API.state.lang) || 'ko';
    if (GROUP_TEXT[l]) return l;
    if (GROUP_TEXT.en) return 'en';
    return 'ko';
  }
  function ui(key) {
    var l = lang(), d = UI[l] || {}, v = d[key];
    if (v == null) v = (UI.en && UI.en[key] != null) ? UI.en[key] : ((UI.ko && UI.ko[key] != null) ? UI.ko[key] : key);
    return v;
  }
  function uiFmt(key, vars) {
    var s = String(ui(key));
    for (var k in vars) if (Object.prototype.hasOwnProperty.call(vars, k)) s = s.split('{' + k + '}').join(String(vars[k]));
    return s;
  }
  function gtext(key, idx) {
    var l = lang();
    var row = (GROUP_TEXT[l] && GROUP_TEXT[l][key]) || (GROUP_TEXT.en && GROUP_TEXT.en[key]) || (GROUP_TEXT.ko && GROUP_TEXT.ko[key]) || ['', ''];
    return row[idx] || '';
  }
  function fmtNum(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function apiT(key) { try { var v = API.t(key); return v == null ? '' : String(v); } catch (e) { return ''; } }
  function moreTxt(left) {
    var s = apiT('survMore');
    if (!s || s === 'survMore') s = apiT('moreBtn');
    if (!s || s === 'moreBtn' || !/\{n\}/.test(s)) s = ui('moreBtn');
    return s.replace('{n}', fmtNum(left));
  }
  function emptyTxt(saved) {
    var v = apiT(saved ? 'survEmptySaved' : 'survEmptyCat');
    if (!v || v === 'survEmptySaved' || v === 'survEmptyCat') v = ui(saved ? 'emptySaved' : 'emptyCat');
    return v;
  }
  function fold(s) {
    s = String(s == null ? '' : s).toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    s = s.replace(/đ/g, 'd');
    return s.replace(/\s+/g, '');
  }
  function tokensOf(q) {
    var raw = String(q == null ? '' : q).split(/\s+/), out = [], i, t;
    for (i = 0; i < raw.length; i++) { t = fold(raw[i]); if (t) out.push(t); }
    return out;
  }
  /* 카테고리 이름 — 사이트마다 데이터 모양이 달라 둘 다 지원 (es: name{lang} · de: name_{lang}) + 부족한 언어 보충 */
  function catName(c) {
    if (!c) return '';
    var l = lang();
    var v = c['name_' + l] || (c.name && c.name[l]);
    if (v) return v;
    var ex = CAT_NAME_EXTRA[c.id];
    if (ex && ex[l]) return ex[l];
    if (c.name_en) return c.name_en;
    if (c.name && c.name.en) return c.name.en;
    if (c.name_ko) return c.name_ko;
    if (c.name && c.name.ko) return c.name.ko;
    return c.id || '';
  }
  /* 카테고리 이름 검색용 haystack — 모든 언어 이름 + id */
  function catHay(c) {
    if (!c) return '';
    var arr = [catName(c), c.id || ''], k;
    if (c.name && typeof c.name === 'object') { for (k in c.name) if (typeof c.name[k] === 'string') arr.push(c.name[k]); }
    if (c.name_ko) arr.push(c.name_ko);
    if (c.name_en) arr.push(c.name_en);
    var ex = CAT_NAME_EXTRA[c.id];
    if (ex) { for (k in ex) if (typeof ex[k] === 'string') arr.push(ex[k]); }
    return fold(arr.join(' '));
  }
  /* 문장 검색용 haystack — 중국어 원문(it.hanzi) + 병음(it.pinyin) + 뜻·팁(데이터에 있는 전 언어) + 카테고리 이름 */
  function itemHay(it, ch) {
    var parts = [it.hanzi || '', ch || ''], k, v;
    if (it.t && typeof it.t === 'object') { for (k in it.t) { v = it.t[k]; if (typeof v === 'string') parts.push(v); } }
    else if (typeof it.t === 'string') parts.push(it.t);
    if (typeof it.tip === 'string') parts.push(it.tip);
    else if (it.tip && typeof it.tip === 'object') { for (k in it.tip) { v = it.tip[k]; if (typeof v === 'string') parts.push(v); } }
    for (k in it) {
      if (!Object.prototype.hasOwnProperty.call(it, k)) continue;
      if (k === 'id' || k === 'cat' || k === 'tier' || k === 't' || k === 'tip' || k === 'packId') continue;
      v = it[k];
      if (typeof v === 'string' && v) parts.push(v);
    }
    return fold(parts.join(' '));
  }
  var _cm = null, _cmData = null;
  function catMap() {
    var d = API.survival();
    if (_cm && _cmData === d) return _cm;
    var m = {}, cs = d.cats || d.categories || [], i;
    for (i = 0; i < cs.length; i++) m[cs[i].id] = cs[i];
    _cm = m; _cmData = d;
    return m;
  }
  function buildGroups() {
    var d = API.survival(), items = d.items || [], counts = {}, out = [], i, j;
    for (i = 0; i < items.length; i++) counts[items[i].cat] = (counts[items[i].cat] || 0) + 1;
    for (i = 0; i < GROUPS_DEF.length; i++) {
      var def = GROUPS_DEF[i], cats = [], total = 0;
      for (j = 0; j < def.cats.length; j++) {
        if (counts[def.cats[j]]) { cats.push(def.cats[j]); total += counts[def.cats[j]]; }
      }
      if (!cats.length) continue;
      out.push({ key: def.key, icon: def.icon, tint: def.tint, cats: cats, counts: counts, total: total });
    }
    return out;
  }
  function savedCount() { try { return API._savedCount ? API._savedCount() : 0; } catch (e) { return 0; } }
  function savedGroup() {
    return { key: '__saved', icon: '⭐', tint: 'sand', cats: [], counts: {}, total: savedCount(), saved: true };
  }
  function groupList(g, sub) {
    var items = API.survival().items || [], out = [], i, it;
    if (g.saved) {
      var sv = (API.state && API.state.saved) || {};
      for (i = 0; i < items.length; i++) if (sv[items[i].id]) out.push(items[i]);
      return out;
    }
    for (i = 0; i < items.length; i++) {
      it = items[i];
      if (g.cats.indexOf(it.cat) < 0) continue;
      if (sub && sub !== 'all' && it.cat !== sub) continue;
      out.push(it);
    }
    return out;
  }
  function makeCards(list, from, to) {
    var frag = document.createDocumentFragment();
    if (from >= to) return frag;
    var html = [], i;
    for (i = from; i < to; i++) {
      try { html.push(API._survCard ? API._survCard(list[i]) : ''); } catch (e) { html.push(''); }
    }
    var tmp = document.createElement('div');
    tmp.innerHTML = html.join('');
    while (tmp.firstChild) frag.appendChild(tmp.firstChild);
    return frag;
  }

  /* ═════════ 아코디언 ═════════ */
  function buildItem(g, isOpen) {
    var item = document.createElement('section');
    item.className = 'sit-item' + (isOpen ? ' open' : '');
    item.setAttribute('data-group', g.key);
    var pid = 'sitPanel_' + g.key;
    var name = g.saved ? ui('savedName') : gtext(g.key, 0);
    var sub = g.saved ? ui('savedSub') : gtext(g.key, 1);
    var row = document.createElement('button');
    row.type = 'button'; row.className = 'sit-row'; row.setAttribute('data-group', g.key);
    row.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    row.setAttribute('aria-controls', pid);
    row.innerHTML =
      '<span class="sit-ico tint-' + esc(g.tint || 'sand') + '" aria-hidden="true">' + esc(g.icon) + '</span>' +
      '<span class="sit-row-txt">' +
        '<b class="sit-name">' + esc(name) + '</b>' +
        '<small class="sit-sub">' + esc(sub) + '</small>' +
      '</span>' +
      '<span class="sit-n" aria-hidden="true">' + fmtNum(g.total) + '</span>' +
      '<span class="sit-chev" aria-hidden="true">' + CHEV + '</span>';
    row.addEventListener('click', function () { onRow(g); });
    var panel = document.createElement('div');
    panel.className = 'sit-panel'; panel.id = pid;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', uiFmt('panelAria', { name: name }));
    if (!isOpen) { panel.inert = true; panel.setAttribute('aria-hidden', 'true'); }
    var pin = document.createElement('div'); pin.className = 'sit-panel-in';
    var body = document.createElement('div'); body.className = 'sit-panel-body';
    pin.appendChild(body); panel.appendChild(pin);
    item.appendChild(row); item.appendChild(panel);
    item._sitBody = body;
    item._sitG = g;
    return item;
  }

  function closeItem(item) {
    if (!item) return;
    item.classList.remove('open');
    var panel = item.querySelector('.sit-panel');
    var row = item.querySelector('.sit-row');
    if (panel) { panel.inert = true; panel.setAttribute('aria-hidden', 'true'); }
    if (row) row.setAttribute('aria-expanded', 'false');
    if (item._sitBody) item._sitBody.innerHTML = '';
  }

  function onRow(g) {
    var acc = document.getElementById('sitAccordion');
    if (!acc) return;
    if (sitOpen === g.key) { closeAll(); return; }
    var openEls = acc.querySelectorAll('.sit-item.open'), i;
    for (i = 0; i < openEls.length; i++) closeItem(openEls[i]);
    sitOpen = g.key; sitSub = 'all'; sitPages = 1;
    var item = acc.querySelector('.sit-item[data-group="' + g.key + '"]');
    if (!item) return;
    item.classList.add('open');
    var panel = item.querySelector('.sit-panel');
    var row = item.querySelector('.sit-row');
    if (panel) { panel.inert = false; panel.removeAttribute('aria-hidden'); }
    if (row) row.setAttribute('aria-expanded', 'true');
    renderPanel(item);
    syncState();
    ensureVisible(item);
  }

  function closeAll() {
    var acc = document.getElementById('sitAccordion');
    if (acc) {
      var openEls = acc.querySelectorAll('.sit-item.open'), i;
      for (i = 0; i < openEls.length; i++) closeItem(openEls[i]);
    }
    sitOpen = null; sitSub = 'all'; sitPages = 1;
    syncState();
  }

  function renderPanel(item) {
    var g = item._sitG, body = item._sitBody;
    if (!g || !body) return;
    body.innerHTML = '';
    var sub = sitSub || 'all';
    if (!g.saved && sub !== 'all' && g.cats.indexOf(sub) < 0) sub = 'all';
    sitSub = sub;
    if (g.cats.length > 1) {
      var chips = document.createElement('div');
      chips.className = 'sit-chips';
      chips.setAttribute('role', 'group');
      chips.setAttribute('aria-label', uiFmt('chipsAria', { name: gtext(g.key, 0) }));
      addChip(chips, 'all', ui('all'), g.total, sub === 'all', item);
      var cmap = catMap();
      for (var i = 0; i < g.cats.length; i++) {
        var id = g.cats[i], c = cmap[id];
        addChip(chips, id, (c && c.icon ? c.icon + ' ' : '') + catName(c), g.counts[id], sub === id, item);
      }
      body.appendChild(chips);
    }
    var list = groupList(g, sub);
    if (!list.length) {
      var empty = document.createElement('div');
      empty.className = 'sit-empty';
      empty.innerHTML = '<span class="sit-empty-ico" aria-hidden="true">' + (g.saved ? '⭐' : '🔍') + '</span>' +
        '<b>' + esc(g.saved ? emptyTxt(true) : emptyTxt(false)) + '</b>';
      body.appendChild(empty);
      return;
    }
    var cards = document.createElement('div');
    cards.className = 'sit-cards';
    body.appendChild(cards);
    var shown = Math.min(list.length, sitPages * PAGE);
    cards.appendChild(makeCards(list, 0, shown));
    if (shown < list.length) {
      var more = document.createElement('button');
      more.type = 'button'; more.className = 'more-btn sit-more';
      more.textContent = moreTxt(list.length - shown);
      more.addEventListener('click', function () {
        var hadFocus = document.activeElement === more;
        sitPages++;
        renderPanel(item);
        if (hadFocus) { var m2 = item.querySelector('.sit-more'); if (m2) try { m2.focus(); } catch (e) {} }
      });
      cards.appendChild(more);
    }
  }

  function addChip(chips, id, label, n, on, item) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'sit-chip' + (on ? ' on' : '');
    b.setAttribute('data-tag', id);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.innerHTML = esc(label) + ' <span class="sit-chip-n">' + fmtNum(n) + '</span>';
    b.addEventListener('click', function () {
      sitSub = id; sitPages = 1;
      var hadFocus = document.activeElement === b;
      renderPanel(item);
      syncState();
      if (hadFocus) {
        var nb = item.querySelector('.sit-chip[data-tag="' + id + '"]');
        if (nb) try { nb.focus(); } catch (e) {}
      }
    });
    chips.appendChild(b);
  }

  /* 🎧 핸즈프리 · 🔍 통합검색 스냅샷이 읽는 state.survCat / survQuery 동기화 */
  function syncState() {
    var st = API.state;
    if (!st) return;
    st.survQuery = '';
    if (!sitOpen) st.survCat = 'all';
    else if (sitOpen === '__saved') st.survCat = 'saved';
    else if (sitSub && sitSub !== 'all') st.survCat = sitSub;
    else st.survCat = 'all';
    st.survPage = 1;
  }

  /* ═════════ 검색 ═════════ */
  function searchCats(groups, cmap, q) {
    var tk = tokensOf(q), out = [];
    if (!tk.length) return out;
    function allHit(hay) {
      for (var k = 0; k < tk.length; k++) if (hay.indexOf(tk[k]) < 0) return false;
      return true;
    }
    for (var gi = 0; gi < groups.length; gi++) {
      var g = groups[gi];
      var gHay = fold(gtext(g.key, 0) + ' ' + gtext(g.key, 1));
      var gHit = allHit(gHay);
      for (var ci = 0; ci < g.cats.length; ci++) {
        var id = g.cats[ci], c = cmap[id];
        if (!c) continue;
        var nHay = catHay(c);
        if (gHit || allHit(nHay)) {
          out.push({ group: g.key, cat: id, name: catName(c), icon: c.icon || '', n: g.counts[id] });
        }
      }
    }
    return out;
  }
  function searchHits(cmap, q) {
    var tk = tokensOf(q), items = API.survival().items || [], out = [], i, k;
    if (!tk.length) return out;
    var chay = {};
    function catHayOf(id) {
      if (chay[id] != null) return chay[id];
      chay[id] = catHay(cmap[id]) || fold(id || '');
      return chay[id];
    }
    for (i = 0; i < items.length; i++) {
      var it = items[i];
      var hay = itemHay(it, catHayOf(it.cat));
      var ok = true;
      for (k = 0; k < tk.length; k++) if (hay.indexOf(tk[k]) < 0) { ok = false; break; }
      if (ok) out.push(it);
    }
    return out;
  }

  function renderSearch(q) {
    var panel = document.getElementById('sitSearchPanel');
    if (!panel) return;
    var cmap = catMap();
    var groups = buildGroups();
    var cm = searchCats(groups, cmap, q);
    var hits = searchHits(cmap, q);
    panel.hidden = false;
    panel.innerHTML = '';
    var head = document.createElement('div');
    head.className = 'sit-res-head';
    head.innerHTML = '<b>' + esc(uiFmt('resTitle', { q: q })) + '</b>' +
      '<span class="sit-res-n">' + esc(uiFmt('resCount', { c: fmtNum(cm.length), n: fmtNum(hits.length) })) + '</span>';
    panel.appendChild(head);
    if (cm.length) {
      var ce = document.createElement('div');
      ce.className = 'sit-res-cats';
      ce.setAttribute('role', 'group');
      ce.setAttribute('aria-label', ui('resCatsAria'));
      for (var i = 0; i < cm.length; i++) {
        (function (ct) {
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'sit-chip sit-chip-cat';
          b.setAttribute('data-group', ct.group); b.setAttribute('data-tag', ct.cat);
          b.innerHTML = esc(ct.icon + ' ' + ct.name) + ' <span class="sit-chip-n">' + fmtNum(ct.n) + '</span>';
          b.addEventListener('click', function () { jumpToCategory(ct.group, ct.cat); });
          ce.appendChild(b);
        })(cm[i]);
      }
      panel.appendChild(ce);
    }
    if (hits.length) {
      var cards = document.createElement('div');
      cards.className = 'sit-res-cards';
      var shown = Math.min(hits.length, sitSearchPages * PAGE);
      cards.appendChild(makeCards(hits, 0, shown));
      if (shown < hits.length) {
        var more = document.createElement('button');
        more.type = 'button'; more.className = 'more-btn sit-more';
        more.textContent = moreTxt(hits.length - shown);
        more.addEventListener('click', function () { sitSearchPages++; render(); });
        cards.appendChild(more);
      }
      panel.appendChild(cards);
    } else if (!cm.length) {
      var empty = document.createElement('div');
      empty.className = 'sit-empty';
      empty.innerHTML = '<span class="sit-empty-ico" aria-hidden="true">🔍</span>' +
        '<b>' + esc(uiFmt('emptyTitle', { q: q })) + '</b>' +
        '<p>' + esc(ui('emptyBody')) + '</p>';
      panel.appendChild(empty);
    } else {
      var none = document.createElement('p');
      none.className = 'sit-res-none';
      none.textContent = ui('resNone');
      panel.appendChild(none);
    }
  }

  function jumpToCategory(groupKey, catId) {
    var inp = document.getElementById('sitSearchInput');
    var clr = document.getElementById('sitSearchClear');
    if (API.state) { API.state.survQuery = ''; API.state.survPage = 1; }
    if (inp) inp.value = '';
    if (clr) clr.hidden = true;
    sitSearchPages = 1; sitPages = 1;
    sitOpen = groupKey; sitSub = catId;
    render();
    syncState();
    var item = document.querySelector('#sitAccordion .sit-item[data-group="' + groupKey + '"]');
    if (item) scrollToItem(item);
  }

  /* ═════════ 스크롤 ═════════ */
  function stickyBottom() {
    var w = document.querySelector('.tabs-wrap');
    if (!w) return 0;
    try {
      var cs = window.getComputedStyle(w);
      if (cs.position !== 'sticky' && cs.position !== 'fixed') return 0;
      if (w.classList.contains('is-hidden')) return 0;
      var r = w.getBoundingClientRect();
      if (r.bottom <= 0) return 0;
      if (cs.position === 'sticky' && r.top > 0) return 0;
      return Math.round(r.bottom);
    } catch (e) { return 0; }
  }
  function scrollToItem(item) {
    if (!item) return;
    var y = Math.max(0, window.pageYOffset + item.getBoundingClientRect().top - stickyBottom() - 10);
    try { window.scrollTo({ top: y, behavior: reduceMotion() ? 'auto' : 'smooth' }); } catch (e) { window.scrollTo(0, y); }
  }
  function ensureVisible(item) {
    if (!item) return;
    var r = item.getBoundingClientRect();
    var top = stickyBottom();
    if (r.top < top - 2 || r.bottom > window.innerHeight - 70) scrollToItem(item);
  }

  /* ═════════ 메인 렌더 (app.js renderSurv → 여기로 위임) ═════════ */
  function render() {
    var acc = document.getElementById('sitAccordion');
    var panel = document.getElementById('sitSearchPanel');
    if (!acc || !panel) return;
    var st = API.state || {};
    var raw = String(st.survQuery == null ? '' : st.survQuery);
    var q = raw.replace(/\s+/g, ' ').trim();
    var input = document.getElementById('sitSearchInput');
    if (input && input.value !== raw) input.value = raw;
    var clr = document.getElementById('sitSearchClear');
    if (clr) clr.hidden = !raw;
    var box = document.querySelector('#panel-survival .sit-search');
    if (box) box.setAttribute('aria-label', ui('searchAria'));
    acc.setAttribute('aria-label', ui('catAria'));
    if (q) {
      acc.hidden = true;
      renderSearch(q);
      return;
    }
    acc.hidden = false;
    panel.hidden = true; panel.innerHTML = '';
    var groups = buildGroups();
    var found = null, i;
    if (sitOpen === '__saved') found = savedGroup();
    else if (sitOpen) { for (i = 0; i < groups.length; i++) if (groups[i].key === sitOpen) { found = groups[i]; break; } }
    if (sitOpen && !found) { sitOpen = null; sitSub = 'all'; sitPages = 1; }
    if (found && !found.saved && sitSub !== 'all' && found.cats.indexOf(sitSub) < 0) sitSub = 'all';
    acc.innerHTML = '';
    var frag = document.createDocumentFragment();
    for (i = 0; i < groups.length; i++) frag.appendChild(buildItem(groups[i], sitOpen === groups[i].key));
    var sg = savedGroup();
    frag.appendChild(buildItem(sg, sitOpen === sg.key));
    acc.appendChild(frag);
    if (sitOpen) {
      var item = acc.querySelector('.sit-item.open');
      if (item) renderPanel(item);
    }
  }

  /* ═════════ 검색 입력 이벤트 ═════════ */
  function clearInput() {
    var inp = document.getElementById('sitSearchInput');
    var clr = document.getElementById('sitSearchClear');
    if (inp) inp.value = '';
    if (clr) clr.hidden = true;
    if (API.state) { API.state.survQuery = ''; API.state.survPage = 1; }
    sitSearchPages = 1;
  }
  function initSearchInput() {
    var inp = document.getElementById('sitSearchInput');
    var clr = document.getElementById('sitSearchClear');
    if (!inp) return;
    var tmr = null;
    function run() {
      var q = String(inp.value || '').replace(/\s+/g, ' ').trim();
      var st = API.state || (API.state = {});
      var prev = String(st.survQuery || '').trim();
      if (clr) clr.hidden = !inp.value;
      if (prev === q) return;
      st.survQuery = q;
      if (q) { st.survCat = 'all'; sitSearchPages = 1; }
      else { sitSub = 'all'; sitPages = 1; }
      render();
    }
    inp.addEventListener('input', function () { clearTimeout(tmr); tmr = setTimeout(run, 110); });
    inp.addEventListener('search', function () { clearTimeout(tmr); run(); });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && inp.value) { e.preventDefault(); clearInput(); render(); }
    });
    if (clr) clr.addEventListener('click', function () {
      clearInput();
      render();
      try { inp.focus(); } catch (e) {}
    });
  }

  window.MalPopSitAcc = {
    site: SITE,
    render: render,
    catName: catName,
    reset: function () {
      sitOpen = null; sitSub = 'all'; sitPages = 1; sitSearchPages = 1;
      var inp = document.getElementById('sitSearchInput'); if (inp) inp.value = '';
      var clr = document.getElementById('sitSearchClear'); if (clr) clr.hidden = true;
      if (API.state) { API.state.survQuery = ''; API.state.survCat = 'all'; API.state.survPage = 1; }
    },
    getState: function () { return { site: SITE, lang: lang(), open: sitOpen, sub: sitSub, pages: sitPages, searchPages: sitSearchPages, query: (API.state && API.state.survQuery) || '' }; },
    groups: function () { return buildGroups(); },
    /* 🔍 통합검색 → 특정 문장 카드로 점프 (jp gsJump2) — 해당 묶음·하위 상황을 펼치고 그 카드가 보이게 페이지를 맞춘다 */
    openItem: function (id) {
      var items = (API.survival().items || []), it = null, i;
      for (i = 0; i < items.length; i++) if (items[i].id === id) { it = items[i]; break; }
      if (!it) return false;
      var groups = buildGroups(), g = null, gi;
      for (gi = 0; gi < groups.length; gi++) if (groups[gi].cats.indexOf(it.cat) >= 0) { g = groups[gi]; break; }
      if (!g) return false;
      sitOpen = g.key; sitSub = it.cat; sitPages = 1; sitSearchPages = 1;
      var list = groupList(g, it.cat), idx = -1;
      for (i = 0; i < list.length; i++) if (list[i].id === id) { idx = i; break; }
      if (idx >= 0) sitPages = Math.floor(idx / PAGE) + 1;
      if (API.state) { API.state.survQuery = ''; }
      render(); syncState();
      return true;
    },
    text: function () { return { lang: lang(), ui: UI[lang()] || UI.en, group: GROUP_TEXT[lang()] || GROUP_TEXT.en }; },
    _search: function (q) { var cm = catMap(); return { cats: searchCats(buildGroups(), cm, q), hits: searchHits(cm, q).length }; }
  };

  initSearchInput();
  return true;
  }

  /* app.js defines the API inside its own boot() on DOMContentLoaded — a defer script runs before that.
     Mount as soon as the API is there (immediately on en/de-style builds, after DOMContentLoaded on es). */
  var booted = false;
  function tryBoot() { if (booted) return true; if (boot()) { booted = true; return true; } return false; }
  if (!tryBoot()) {
    var tries = 0;
    var timer = setInterval(function () { tries++; if (tryBoot() || tries > 400) clearInterval(timer); }, 25);
    document.addEventListener('DOMContentLoaded', function () { tryBoot(); });
  }
})();
