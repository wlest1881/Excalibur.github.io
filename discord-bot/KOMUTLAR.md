# 📋 Tüm Discord Bot Komutları

## 🎮 Rütbe Yönetimi (6 Komut)

### 1. `/rütbe-sorgu`
**Açıklama:** Kullanıcının rütbe bilgilerini gösterir
**Parametreler:**
- `kullanıcı` (opsiyonel): Sorgulanacak kullanıcı
**Gerekli Rütbe:** 97
**Örnek:** `/rütbe-sorgu @kullanıcı`

### 2. `/rütbe-değiştir`
**Açıklama:** Kullanıcının rütbesini değiştirir
**Parametreler:**
- `kullanıcı` (zorunlu): Rütbesi değiştirilecek kullanıcı
- `rütbe` (zorunlu): Yeni rütbe numarası
- `sebep` (opsiyonel): Rütbe değişikliği sebebi
**Gerekli Rütbe:** 120
**Örnek:** `/rütbe-değiştir @kullanıcı 150 Performans`

### 3. `/rütbe-terfi`
**Açıklama:** Kullanıcıyı bir üst rütbeye terfi ettirir
**Parametreler:**
- `kullanıcı` (zorunlu): Terfi edilecek kullanıcı
- `sebep` (opsiyonel): Terfi sebebi
**Gerekli Rütbe:** 120
**Örnek:** `/rütbe-terfi @kullanıcı Başarılı performans`

### 4. `/rütbe-tenzil`
**Açıklama:** Kullanıcıyı bir alt rütbeye tenzil eder
**Parametreler:**
- `kullanıcı` (zorunlu): Tenzil edilecek kullanıcı
- `sebep` (opsiyonel): Tenzil sebebi
**Gerekli Rütbe:** 120
**Örnek:** `/rütbe-tenzil @kullanıcı Kural ihlali`

### 5. `/gruptan-at`
**Açıklama:** Kullanıcıyı Roblox grubundan atar
**Parametreler:**
- `kullanıcı` (zorunlu): Gruptan atılacak kullanıcı
- `sebep` (opsiyonel): Atma sebebi
**Gerekli Rütbe:** 120
**Örnek:** `/gruptan-at @kullanıcı Disiplin cezası`

### 6. `/grup-listele`
**Açıklama:** Grup içindeki tüm rütbeleri listeler
**Parametreler:** Yok
**Gerekli Rütbe:** 97
**Örnek:** `/grup-listele`

---

## 🏢 Branş Sistemi (8 Komut)

### 7. `/branş-listele`
**Açıklama:** Grup içindeki branşları listeler
**Parametreler:** Yok
**Gerekli Rütbe:** 97
**Not:** Branş sistemi yapılandırması gerekiyor

### 8. `/branş-istek`
**Açıklama:** Yeni branşa atılan isteği kabul eder
**Parametreler:**
- `kullanıcı` (zorunlu): Branşa eklenecek kullanıcı
- `branş` (zorunlu): Branş adı
**Gerekli Rütbe:** 120

### 9. `/branş-istek-sorgu`
**Açıklama:** Bekleyen branş isteklerini sorgular
**Parametreler:** Yok
**Gerekli Rütbe:** 97

### 10. `/branş-rütbe-değiştir`
**Açıklama:** Branş içi rütbe değiştirir
**Parametreler:**
- `kullanıcı` (zorunlu): Rütbesi değiştirilecek kullanıcı
- `branş` (zorunlu): Branş adı
- `rütbe` (zorunlu): Yeni rütbe
**Gerekli Rütbe:** 120

### 11. `/branş-rütbe-sorgu`
**Açıklama:** Branş rütbe bilgilerini sorgular
**Parametreler:**
- `kullanıcı` (zorunlu): Sorgulanacak kullanıcı
- `branş` (zorunlu): Branş adı
**Gerekli Rütbe:** 97

### 12. `/branş-rütbe-terfi`
**Açıklama:** Branş içinde terfi ettirir
**Parametreler:**
- `kullanıcı` (zorunlu): Terfi edilecek kullanıcı
- `branş` (zorunlu): Branş adı
**Gerekli Rütbe:** 120

### 13. `/branş-rütbe-tenzil`
**Açıklama:** Branş içinde tenzil eder
**Parametreler:**
- `kullanıcı` (zorunlu): Tenzil edilecek kullanıcı
- `branş` (zorunlu): Branş adı
**Gerekli Rütbe:** 120

### 14. `/branşlardan-at`
**Açıklama:** Kullanıcıyı branştan atar
**Parametreler:**
- `kullanıcı` (zorunlu): Branştan atılacak kullanıcı
- `branş` (zorunlu): Branş adı
- `sebep` (opsiyonel): Atma sebebi
**Gerekli Rütbe:** 120

---

## 🎮 Oyun Yönetimi (6 Komut)

### 15. `/aktiflik-sorgu`
**Açıklama:** Oyunun aktifliğini sorgular
**Parametreler:** Yok
**Gerekli Rütbe:** 2
**Örnek:** `/aktiflik-sorgu`
**Gösterir:**
- Aktif oyuncu sayısı
- Toplam ziyaret
- Favori sayısı
- Beğeni oranı
- Oluşturma ve güncelleme tarihi

### 16. `/gamepass-sorgu`
**Açıklama:** Bir kişinin gamepass sahipliğini kontrol eder
**Parametreler:**
- `kullanıcı` (zorunlu): Kontrol edilecek kullanıcı
- `gamepass-id` (zorunlu): Gamepass ID numarası
**Gerekli Rütbe:** 2
**Örnek:** `/gamepass-sorgu @kullanıcı 123456789`

### 17. `/oyun-yasakla`
**Açıklama:** Kullanıcıyı oyunda yasaklar
**Parametreler:**
- `kullanıcı` (zorunlu): Yasaklanacak kullanıcı
- `süre` (zorunlu): Yasak süresi (saat, 0 = kalıcı)
- `sebep` (zorunlu): Yasak sebebi
**Gerekli Rütbe:** 120
**Örnek:** `/oyun-yasakla @kullanıcı 24 Trolling`
**Not:** DataStore API gerektirir

### 18. `/oyun-yasak-sorgu`
**Açıklama:** Kullanıcının yasak durumunu sorgular
**Parametreler:**
- `kullanıcı` (zorunlu): Sorgulanacak kullanıcı
**Gerekli Rütbe:** 120
**Örnek:** `/oyun-yasak-sorgu @kullanıcı`

### 19. `/oyun-yasak-kaldır`
**Açıklama:** Kullanıcının yasakını kaldırır
**Parametreler:**
- `kullanıcı` (zorunlu): Yasağı kaldırılacak kullanıcı
- `sebep` (opsiyonel): Yasak kaldırma sebebi
**Gerekli Rütbe:** 120
**Örnek:** `/oyun-yasak-kaldır @kullanıcı Ceza süresi doldu`

### 20. `/oyun-yasak-listele`
**Açıklama:** Aktif yasakları listeler
**Parametreler:** Yok
**Gerekli Rütbe:** 120
**Örnek:** `/oyun-yasak-listele`

---

## 🛠️ Yardımcı Komutlar (3 Komut)

### 21. `/ping`
**Açıklama:** Botun ping değerini gösterir
**Parametreler:** Yok
**Gerekli Rütbe:** Yok (Herkes kullanabilir)
**Örnek:** `/ping`
**Gösterir:**
- Bot gecikmesi
- API gecikmesi

### 22. `/yenile`
**Açıklama:** RoWifi verilerini yeniler
**Parametreler:**
- `kullanıcı` (zorunlu): Verileri yenilenecek kullanıcı
**Gerekli Rütbe:** 97
**Örnek:** `/yenile @kullanıcı`

### 23. `/süre-sınır-bilgi`
**Açıklama:** Roblox API rate limit bilgilerini gösterir
**Parametreler:** Yok
**Gerekli Rütbe:** 97
**Örnek:** `/süre-sınır-bilgi`

---

## 📊 Komut Özeti

| Kategori | Komut Sayısı |
|----------|--------------|
| Rütbe Yönetimi | 6 |
| Branş Sistemi | 8 |
| Oyun Yönetimi | 6 |
| Yardımcı | 3 |
| **TOPLAM** | **23** |

## 🔒 Rütbe Gereksinimleri

| Rütbe | Komutlar |
|-------|----------|
| 2 | aktiflik-sorgu, gamepass-sorgu |
| 97 | rütbe-sorgu, grup-listele, branş komutları (sorgu), yenile, süre-sınır-bilgi |
| 120 | rütbe-değiştir, rütbe-terfi, rütbe-tenzil, gruptan-at, branş komutları (yönetim), oyun yasakları |
| Admin | Tüm komutlar (Discord admin yetkisi varsa) |

## 💡 İpuçları

1. **Hızlı Test:** `/ping` ile bot çalışıyor mu kontrol edin
2. **İlk Adım:** `/grup-listele` ile rütbeleri görün
3. **Kullanıcı Bilgisi:** `/rütbe-sorgu` her zaman ilk adım olmalı
4. **Log Takibi:** Tüm işlemler log kanalına kaydedilir
5. **RoWifi Zorunlu:** Çoğu komut için kullanıcıların RoWifi ile doğrulanmış olması gerekir

## ⚠️ Önemli Notlar

- **Branş Komutları:** Şu an placeholder, özel entegrasyon gerektirir
- **Oyun Yasakları:** Roblox DataStore API entegrasyonu gerektirir
- **Yetki Kontrolü:** Komutları kullananın rütbesi hedef kişiden yüksek olmalı
- **Rate Limits:** API limitlerini aşmamak için dikkatli kullanın
