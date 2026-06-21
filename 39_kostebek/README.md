# 

39 — Köstebek (Ajan Avı)

## ▶️ Oyna
Klasördeki `index.html` dosyasını tarayıcıda **çift tıkla** — kurulum veya sunucu gerekmez. Telefon elden ele gezdirilerek oynanır; her oyuncu kendi ekranına dokunarak kartını görür.

**Kontroller:** Dokunma / tıklama.

## 🎮 Nasıl Oynanır
1. **Kurulum:** Oyuncu adlarını gir, köstebek sayısını ve (istersen) kategoriyi seç. En az 3 oyuncu gerekir.
2. **Kart Gösterme:** Telefon sırayla her oyuncuya verilir. Herkes ekrana dokunup gizli kelimesini öğrenir. Sistem rastgele seçtiği köstebek(ler)e kelime yerine **"Sen Köstebeksin"** kartı ve birer **ipucu kelimesi** verir. Köstebek birden fazlaysa her birine farklı ipucu düşer.
3. **Anımsatma Turu:** Verilen sırayla herkes ana kelimeyi ele vermeden, bildiğini kanıtlayan **tek bir kelime** söyler. (Örn. kelime *Gözlük* → "Cam", "Numara", "Çerçeve"; köstebek uyanıklık yapıp "Aksesuar" gibi genel bir kelime atar.)
4. **Avlama & Tahmin:** Tartışıp bir köstebek seçersiniz. Köstebek doğru yakalanırsa **son bir şansı** olur: ana kelimeyi tahmin etmek. Doğru tahmin ederse yakalansa bile oyunu köstebek kazanır.

## ✨ Özellikler
- 2-12 oyuncu, ayarlanabilir köstebek sayısı (her köstebeğe farklı ipucu).
- 6 kategori, 50+ kelime ve ilişkili ipucu havuzu (`words.js`).
- Elden ele gizli kart gösterme akışı, anımsatma turu sıralaması.
- Opsiyonel tur sayacı, oylama, köstebek tahmin aşaması ve rol ifşası.

## 🧠 Teknik Not
Saf HTML/CSS/JS — bağımlılık yok. Dosyalar: `index.html` (ekranlar), `style.css` (arayüz), `words.js` (kelime/ipucu havuzu), `game.js` (durum makinesi: kurulum → kart → tur → oylama → tahmin → sonuç). Rol ve ipucu dağıtımı her elde rastgele karıştırılır.
