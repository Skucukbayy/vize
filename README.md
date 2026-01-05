# Visa Tracker - Dinamik Vize Randevu Takip Sistemi

🌍 Telegram kanallarından otomatik veri çeken vize randevu takip uygulaması.

## 🚀 Hızlı Başlangıç

### Gereksinimler
- Node.js 18+
- npm veya yarn

### Kurulum

```bash
# Bağımlılıkları yükle
npm install

# .env dosyasını düzenle
cp .env.example .env
# TELEGRAM_BOT_TOKEN değerini gir

# Sunucuyu başlat
npm start

# Geliştirme modu (otomatik yeniden başlatma)
npm run dev
```

Uygulama http://localhost:3000 adresinde çalışacak.

## 📱 Telegram Bot Token Alma

1. Telegram'da **@BotFather** ile konuşma başlat
2. `/newbot` komutunu gönder
3. Bot adı gir: `Visa Tracker Bot`
4. Kullanıcı adı gir: `visatracker_yourname_bot`
5. Verilen token'ı `.env` dosyasına yapıştır

## 🌐 Ücretsiz Deploy (Render.com)

1. Bu projeyi GitHub'a yükle
2. [Render.com](https://render.com) hesabı oluştur
3. "New Web Service" tıkla
4. GitHub repo'nu bağla
5. Ayarlar:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
6. Environment Variables ekle:
   - `TELEGRAM_BOT_TOKEN`: Bot token'ın
   - `NODE_ENV`: `production`
7. Deploy et!

## 📁 Proje Yapısı

```
visa-tracker/
├── index.html          # Frontend ana sayfa
├── styles.css          # CSS stilleri
├── app.js              # Frontend JavaScript
├── package.json        # Node.js bağımlılıkları
├── server/
│   ├── index.js        # Express sunucu
│   ├── database.js     # SQLite veritabanı
│   ├── telegram.js     # Telegram Bot API
│   ├── scheduler.js    # Periyodik tarama
│   └── routes/
│       └── api.js      # REST API endpoint'leri
```

## 🔌 API Endpoint'leri

| Endpoint | Method | Açıklama |
|----------|--------|----------|
| `/api/appointments` | GET | Tüm randevular |
| `/api/appointments/:id` | GET | Tek randevu |
| `/api/appointments` | POST | Yeni randevu ekle |
| `/api/appointments/:id` | DELETE | Randevu sil |
| `/api/stats` | GET | İstatistikler |
| `/api/sources` | GET | Telegram kaynakları |
| `/api/health` | GET | Sağlık kontrolü |

## 🤖 Telegram Entegrasyonu

Bot, takip edilen kanallardan gelen mesajları otomatik olarak parse eder ve randevu bilgisi çıkarır:

- **Ülke**: ABD, İngiltere, Almanya, Fransa, İspanya, İtalya, Yunanistan, Kanada, Avustralya, Schengen
- **Şehir**: Ankara, İstanbul, İzmir, Antalya, Bursa, Gaziantep
- **Tarih**: DD.MM.YYYY, YYYY-MM-DD, "15 Ocak 2025" formatları

## 📄 Lisans

MIT License
