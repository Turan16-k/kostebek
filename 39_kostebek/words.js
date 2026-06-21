/* ============================================================
   KÖSTEBEK — Kelime Havuzu
   Her grup: ana kelime + köstebeğe verilebilecek ilgili ipucu kelimeler.
   Köstebek bu ipuçlarından birini alır; ana kelimeyi bilmez.
   Yeni kelime eklemek için ilgili kategoriye satır eklemen yeterli.
   ============================================================ */
const CATEGORIES = {
  "Günlük Hayat": [
    { word:"Gözlük",     clues:["Cam","Numara","Çerçeve","Aksesuar","Görme","Optik"] },
    { word:"Telefon",    clues:["Ekran","Şarj","Uygulama","Arama","Mesaj","Dokunmatik"] },
    { word:"Saat",       clues:["Akrep","Yelkovan","Zaman","Alarm","Kol","Dakika"] },
    { word:"Anahtar",    clues:["Kilit","Kapı","Cep","Metal","Açmak","Yedek"] },
    { word:"Şemsiye",    clues:["Yağmur","Açılır","Sap","Islak","Koruma","Rüzgar"] },
    { word:"Ayna",       clues:["Yansıma","Cam","Görüntü","Banyo","Bakmak","Çerçeve"] },
    { word:"Cüzdan",     clues:["Para","Kart","Deri","Cep","Bozuk","Kimlik"] },
    { word:"Çanta",      clues:["Omuz","Fermuar","Taşımak","Eşya","Deri","Cep"] },
  ],
  "Mekanlar": [
    { word:"Hastane",    clues:["Doktor","Hemşire","İlaç","Acil","Ameliyat","Sağlık"] },
    { word:"Okul",       clues:["Öğretmen","Sınıf","Ders","Defter","Zil","Sınav"] },
    { word:"Sinema",     clues:["Perde","Bilet","Patlamış mısır","Film","Koltuk","Salon"] },
    { word:"Kütüphane",  clues:["Kitap","Sessizlik","Raf","Okuma","Sayfa","Üye"] },
    { word:"Müze",       clues:["Tarih","Eser","Sergi","Tablo","Sessiz","Ziyaret"] },
    { word:"Market",     clues:["Sepet","Kasa","Raf","Fiyat","Alışveriş","Poşet"] },
    { word:"Plaj",       clues:["Kum","Deniz","Şemsiye","Yaz","Dalga","Güneş"] },
    { word:"Mutfak",     clues:["Tencere","Ocak","Bıçak","Tabak","Yemek","Buzdolabı"] },
    { word:"Spor Salonu",clues:["Ağırlık","Ter","Kas","Koşu","Dambıl","Antrenör"] },
    { word:"Havalimanı", clues:["Uçak","Bilet","Bavul","Pasaport","Bekleme","Pist"] },
  ],
  "Yiyecek & İçecek": [
    { word:"Kahve",      clues:["Fincan","Kafein","Sabah","Telve","Sıcak","Aroma"] },
    { word:"Pizza",      clues:["Dilim","Peynir","Hamur","Fırın","İtalyan","Sos"] },
    { word:"Çikolata",   clues:["Tatlı","Kakao","Bar","Eriyen","Sütlü","Şeker"] },
    { word:"Çorba",      clues:["Kaşık","Sıcak","Kase","Mercimek","Akşam","Tuz"] },
    { word:"Dondurma",   clues:["Soğuk","Külah","Yaz","Erimek","Topu","Tatlı"] },
    { word:"Hamburger",  clues:["Köfte","Ekmek","Patates","Sos","Fast food","Marul"] },
    { word:"Çay",        clues:["Demli","Bardak","Sıcak","İkindi","Şeker","Yaprak"] },
    { word:"Karpuz",     clues:["Yaz","Kırmızı","Çekirdek","Dilim","Tatlı","Yeşil"] },
  ],
  "Doğa & Hava": [
    { word:"Kar",        clues:["Soğuk","Beyaz","Kış","Kayak","Tane","Üşümek"] },
    { word:"Yağmur",     clues:["Şemsiye","Damla","Bulut","Islak","Gök","Çamur"] },
    { word:"Orman",      clues:["Ağaç","Yaprak","Kamp","Hayvan","Patika","Yeşil"] },
    { word:"Deniz",      clues:["Tuz","Dalga","Mavi","Balık","Yüzmek","Gemi"] },
    { word:"Gökkuşağı",  clues:["Renk","Yağmur","Gök","Kavis","Yedi","Güneş"] },
    { word:"Volkan",     clues:["Lav","Patlama","Dağ","Kül","Sıcak","Krater"] },
    { word:"Çöl",        clues:["Kum","Sıcak","Deve","Susuz","Vaha","Geniş"] },
    { word:"Şimşek",     clues:["Gök","Işık","Gürültü","Fırtına","Çakmak","Elektrik"] },
  ],
  "Etkinlik & Olay": [
    { word:"Futbol",     clues:["Top","Kale","Saha","Gol","Hakem","Taraftar"] },
    { word:"Düğün",      clues:["Gelin","Yüzük","Davet","Pasta","Dans","Salon"] },
    { word:"Doğum Günü", clues:["Mum","Pasta","Hediye","Balon","Kutlama","Yaş"] },
    { word:"Konser",     clues:["Sahne","Müzik","Kalabalık","Bilet","Şarkı","Işık"] },
    { word:"Sınav",      clues:["Kağıt","Stres","Kalem","Soru","Süre","Not"] },
    { word:"Tatil",      clues:["Plaj","Bavul","Dinlenme","Otel","Gezi","Keyif"] },
    { word:"Maraton",    clues:["Koşu","Bitiş","Ter","Mesafe","Numara","Dayanıklılık"] },
  ],
  "Ulaşım": [
    { word:"Araba",      clues:["Direksiyon","Lastik","Motor","Yol","Benzin","Vites"] },
    { word:"Uçak",       clues:["Kanat","Pilot","Bulut","Bilet","Havalimanı","Yolculuk"] },
    { word:"Bisiklet",   clues:["Pedal","İki teker","Zincir","Denge","Sele","Fren"] },
    { word:"Gemi",       clues:["Deniz","Çapa","Güverte","Kaptan","Liman","Dalga"] },
    { word:"Tren",       clues:["Ray","Vagon","İstasyon","Peron","Lokomotif","Yolcu"] },
    { word:"Metro",      clues:["Yeraltı","Ray","İstasyon","Kalabalık","Kart","Tünel"] },
  ],
};

// İçeride kullanılacak düz liste (kategori adıyla birlikte)
const ALL_WORDS = Object.entries(CATEGORIES).flatMap(
  ([cat, list]) => list.map(item => ({ ...item, category: cat }))
);
