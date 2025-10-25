# 🇹🇷 Türkçe Kullanım Kılavuzu

## 🚀 Hızlı Başlangıç

### 1. Botu Başlatma

Tek komutla botu başlatabilirsiniz:

```bash
cd /app/discord-bot
./start.sh
```

VEYA manuel olarak:

```bash
cd /app/discord-bot
yarn install                 # Bağımlılıkları yükle
node deploy-commands.js      # Komutları Discord'a kaydet
node index.js                # Botu başlat
```

### 2. Bot Çalışıyor mu Kontrol Etme

Bot başarıyla başladığında şöyle bir çıktı göreceksiniz:

```
✅ Bot aktif: [Bot Adı]#1234
🔑 Client ID: 1431652100831445072
📊 Sunucu sayısı: 1
📝 Komut sayısı: 23
🔄 Roblox kimlik doğrulaması başlatılıyor...
✅ Roblox kimlik doğrulaması başarılı!
✅ Bot hazır!
```

### 3. Discord'da Komutları Kullanma

Discord'da `/` yazın, tüm komutlar görünecektir:

#### Temel Komutlar:
- `/ping` - Bot'un çalışıp çalışmadığını test et
- `/grup-listele` - Roblox grubundaki tüm rütbeleri gör

#### Rütbe Yönetimi:
- `/rütbe-sorgu @kullanıcı` - Birinin rütbesini öğren
- `/rütbe-terfi @kullanıcı` - Birini terfi ettir
- `/rütbe-tenzil @kullanıcı` - Birini tenzil et
- `/rütbe-değiştir @kullanıcı [rütbe_id]` - Direkt rütbe değiştir

#### Oyun İşlemleri:
- `/aktiflik-sorgu` - Oyunda kaç kişi aktif gör
- `/gamepass-sorgu @kullanıcı [gamepass_id]` - Gamepass kontrolü
- `/oyun-yasakla @kullanıcı [süre] [sebep]` - Oyundan yasakla

## ⚙️ Yapılandırma

Tüm ayarlar `config.js` dosyasında:

```javascript
module.exports = {
  TOKEN: "Bot_Token_Buraya",           // Discord bot token
  CLIENT_ID: "Client_ID_Buraya",       // Bot client ID
  GUILD_ID: "Sunucu_ID_Buraya",        // Discord sunucu ID
  ROBLOX_COOKIE: "Cookie_Buraya",      // Roblox .ROBLOSECURITY
  ROBLOX_GROUP_ID: "Grup_ID_Buraya",   // Roblox grup ID
  ROWIFI_TOKEN: "Token_Buraya",        // RoWifi token
  UNIVERSE_ID: "Universe_ID_Buraya",   // Roblox oyun universe ID
  logChannelId: "Kanal_ID_Buraya",     // Log kanalı ID

  ranks: {
    aktifliksorgurank: 2,      // Aktiflik sorgulama yetkisi
    yasaksorgurank: 120,        // Yasak işlemleri yetkisi
    rütbeSorguRank: 97,         // Rütbe sorgulama yetkisi
    rütbeVerRank: 120,          // Rütbe değiştirme yetkisi
    rütbeTerfiRank: 120,        // Terfi yetkisi
    rütbeRdRank: 120,           // Tenzil yetkisi
  }
};
```

## 🔑 Bilgi Nasıl Bulunur?

### Discord Bot Token:
1. https://discord.com/developers/applications
2. Uygulamanızı seçin
3. "Bot" sekmesi
4. "Reset Token" → Token'i kopyalayın

### Discord Sunucu ID (GUILD_ID):
1. Discord'da Geliştirici Modunu açın (Ayarlar → Gelişmiş → Geliştirici Modu)
2. Sunucunuza sağ tıklayın
3. "Sunucu ID'sini Kopyala"

### Roblox Cookie:
1. Roblox.com'da oturum açın
2. F12 (Geliştirici Araçları)
3. Application/Storage → Cookies → roblox.com
4. `.ROBLOSECURITY` → Değeri kopyalayın

### Roblox Grup ID:
1. Grup sayfanıza gidin
2. URL'ye bakın: `roblox.com/groups/[BU_NUMARA]/`
3. Bu numara grup ID'nizdir

### Universe ID:
1. Oyununuzun sayfasına gidin
2. "..." → "Oyun Ayarları" → "Genel"
3. Universe ID orada yazacak

### RoWifi Token:
1. RoWifi dashboard: https://rowifi.link/
2. Sunucunuzu seçin
3. Settings → API → Token

### Log Kanal ID:
1. Discord'da kanala sağ tıklayın
2. "Kanal ID'sini Kopyala"

## 🛠️ Sorun Giderme

### Bot başlamıyor
```bash
# Bağımlılıkları tekrar yükle
cd /app/discord-bot
rm -rf node_modules
yarn install
```

### Komutlar görünmüyor
```bash
# Komutları yeniden kaydet
node deploy-commands.js
```

### Roblox işlemleri çalışmıyor
- Cookie'nin geçerli olduğundan emin olun
- Grup yöneticisi yetkisi olduğundan emin olun
- Cookie'nin tamamını kopyaladığınızdan emin olun (çok uzundur)

### RoWifi çalışmıyor
- RoWifi botunun sunucunuzda olduğundan emin olun
- Token'in doğru olduğundan emin olun
- Kullanıcıların hesaplarını `/verify` ile bağladıklarından emin olun

## 📊 Log Sistemi

Bot tüm işlemleri belirtilen log kanalına kaydeder:
- ✅ Başarılı rütbe değişiklikleri
- ❌ Hata mesajları
- 🔄 Önemli işlemler

## ⚠️ Önemli Uyarılar

1. **Roblox Cookie'nizi KİMSEYLE paylaşmayın!** 
2. **config.js'yi git'e yüklemeyin!**
3. **Bot tokenını kimseyle paylaşmayın!**
4. **Yedekleme yapın!**

## 🎯 En Çok Kullanılan Komutlar

```
/ping                          → Bot testi
/rütbe-sorgu @kullanıcı        → Rütbe öğren
/grup-listele                  → Tüm rütbeleri gör
/aktiflik-sorgu                → Oyun aktifliği
/rütbe-terfi @kullanıcı        → Terfi ettir
/yenile @kullanıcı             → RoWifi verilerini güncelle
```

## 🆘 Yardım

Sorun yaşıyorsanız:
1. README.md dosyasını okuyun
2. Log mesajlarını kontrol edin
3. Config.js ayarlarını kontrol edin
4. Bot'u yeniden başlatın

---

**İyi Kullanımlar! 🎉**
