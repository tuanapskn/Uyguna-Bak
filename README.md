# ☕ Uygun Bak - AI-Powered Cafe Discovery Platform

> Doğal dilde sor, Uyguna Bak senin için filtrelesin. Yapay zeka destekli kafe keşfi platformu.

[![React](https://img.shields.io/badge/React-19.2.5-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Express.js](https://img.shields.io/badge/Express.js-5.2.1-000000?style=flat-square&logo=express)](https://expressjs.com)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-8.20.0-336791?style=flat-square&logo=postgresql)](https://www.postgresql.org)
[![License](https://img.shields.io/badge/License-ISC-blue?style=flat-square)](LICENSE)

---

## 🎯 Proje Hakkında

**Uygun Bak**, doğal dil işleme teknolojisi kullanarak kullanıcıların aradığı kafeleri kolayca bulmalarına yardımcı olan bir platformdur. 

### ✨ Temel Özellikler

- **🤖 Yapay Zeka Destekli Arama**: Doğal dilde sorular sorun, sistem otomatik olarak filtrelesin
  - Örn: "Bol prizli, sessiz, uygun fiyat, Kadıköy"
  - Örn: "Çalışmaya elverişli, güzel dekor, merkezi konumda"

- **⭐ 5-Kriteri Ağırlıklı Puanlama Sistemi**:
  - Fiyat
  - Konfor (Prizer)
  - Ortam (Gürültü Seviyesi)
  - Dekor/Ambiyans
  - Hizmet Kalitesi

- **🗺️ İnteraktif Harita Görünümü**: Kafeleri harita üzerinde keşfedin

- **❤️ Favori Listesi**: Beğendiğiniz kafeleri kaydedin

- **👥 Kullanıcı Yorumları & Derecelendirmeler**: Topluluğun deneyimlerini paylaşın

- **🏪 İşletme Yönetim Paneli**: Kafe sahipleri kendi işletmelerini yönetin
  - Kafe bilgilerini güncelleyin
  - Fiyat ve menüyü değiştirin
  - Yorumları takip edin

- **👨‍💼 Admin Paneli**: 
  - Sistem yönetimi
  - Kullanıcı ve işletme yönetimi
  - İstatistikler ve analizler
  - Kampanya yönetimi
  - Isı haritası analizi

- **🔐 Güvenli Kimlik Doğrulama**: JWT tabanlı authentication

---

## 🏗️ Proje Yapısı

```
uygunabak/
├── YL2_Project2/
│   ├── backend/              # Node.js/Express API
│   │   ├── controllers/      # İş mantığı katmanı
│   │   ├── middleware/       # Kimlik doğrulama, CORS vb.
│   │   ├── database.sql      # Veritabanı şeması
│   │   └── server.js         # Sunucu giriş noktası
│   │
│   ├── frontend/             # React + Vite SPA
│   │   ├── src/
│   │   │   ├── pages/        # Ana sayfalar
│   │   │   ├── components/   # Yeniden kullanılabilir bileşenler
│   │   │   └── assets/       # Statik dosyalar
│   │   └── vite.config.js    # Vite yapılandırması
│   │
│   └── *.sql                 # Veritabanı seeding dosyaları
│
└── package.json              # Kök proje yapılandırması
```

---

## 🚀 Başlangıç

### Gereksinimler

- **Node.js** v16 veya üzeri
- **PostgreSQL** v12 veya üzeri
- **npm** veya **yarn**

### Kurulum Adımları

#### 1. Depoyu Klonlayın
```bash
git clone https://github.com/yourusername/uygunabak.git
cd uygunabak/YL2_Project2
```

#### 2. Backend Kurulumu

```bash
cd backend
npm install
```

`.env` dosyası oluşturun:
```env
PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/uygunabak
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

Veritabanını başlatın:
```bash
npm run start
```

Backend sunucusu `http://localhost:5000` adresinde çalışacaktır.

#### 3. Frontend Kurulumu

```bash
cd ../frontend
npm install
```

Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

Frontend uygulaması `http://localhost:5173` adresinde açılacaktır.

---

## 📚 API Endpoints

### Kafelerin Listelenmesi
```http
GET /api/cafes
GET /api/cafes/:id
```

### Yapay Zeka Arama
```http
POST /api/ai-search
Body: { "query": "bol prizli, uygun fiyat" }
```

### Yorumlar
```http
GET /api/reviews/:cafeId
POST /api/reviews
PATCH /api/reviews/:id
DELETE /api/reviews/:id
```

### Favoriler
```http
GET /api/favorites
POST /api/favorites
DELETE /api/favorites/:cafeId
```

### Kimlik Doğrulama
```http
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
```

### İşletme Yönetimi
```http
GET /api/owner/dashboard
PATCH /api/owner/cafe/:id
POST /api/owner/menu
```

### Admin İşlemleri
```http
GET /api/admin/stats
GET /api/admin/users
GET /api/admin/cafes
POST /api/admin/campaigns
```

---

## 🛠️ Kullanılan Teknolojiler

### Backend
- **Express.js** - Web framework
- **PostgreSQL** - Veritabanı
- **JWT** - Kimlik doğrulama
- **bcryptjs** - Şifre hashleme
- **CORS** - Cross-Origin Resource Sharing

### Frontend
- **React 19** - UI kütüphanesi
- **Vite** - Build aracı
- **React Router** - Sayfa yönlendirmesi
- **Tailwind CSS** - Styling
- **Leaflet** - Harita entegrasyonu
- **Recharts** - Veri görselleştirmesi
- **Axios** - HTTP client

---

## 📖 Temel Özellikler Detaylı

### 🤖 AI Arama Motoru
Kullanıcılar doğal dilde sorular sorabiliyor:
- "Fotoğraf çekmek için ideal, güzel ışık, sessiz ortam"
- "Laptop ile çalışmaya uygun, hızlı WiFi, uygun fiyat"
- "Buluşma için rahat, sosyal ambiyans, iyi kafe"

Sistem NLP teknolojisi ile bu sorguları analiz ederek uygun kafeleri öneriyoruz.

### ⭐ Puanlama Sistemi
Her kafe 5 ana kriter üzerinden puanlanıyor:
1. **Fiyat** (1-5 ⭐)
2. **Konfor/Prizer** (1-5 ⭐)
3. **Ortam** (1-5 ⭐)
4. **Dekor/Tasarım** (1-5 ⭐)
5. **Hizmet** (1-5 ⭐)

**Nihai Skor** = (Fiyat × 0.25) + (Konfor × 0.20) + (Ortam × 0.20) + (Dekor × 0.15) + (Hizmet × 0.20)

### 🏪 İşletme Paneli
Kafe sahipleri:
- Kendi işletme bilgilerini güncelleyebiliyor
- Menüyü ve fiyatları değiştirebiliyor
- Müşteri yorumlarını görebiliyor
- Aylık istatistikleri takip edebiliyor

---

## 🔐 Güvenlik

- ✅ JWT tabanlı stateless authentication
- ✅ Bcryptjs ile şifre hashleme
- ✅ CORS koruması
- ✅ SQL injection koruması
- ✅ XSS koruması (React sanitization)

---

## 📁 Veritabanı Şeması

```sql
Tables:
- users (id, email, password, name, role, created_at)
- cafes (id, name, location, latitude, longitude, owner_id, created_at)
- reviews (id, cafe_id, user_id, rating, comment, created_at)
- cafe_ratings (cafe_id, price, comfort, ambiance, decor, service)
- favorites (id, user_id, cafe_id, created_at)
- campaigns (id, cafe_id, title, description, discount, valid_until)
```

---

## 🧪 Test ve Linting

### Frontend
```bash
cd frontend
npm run lint      # ESLint kontrolü
npm run build     # Production build
npm run preview   # Build'i önizlemek
```

### Backend
```bash
cd backend
npm run ci        # Syntax kontrolü
npm run start     # Geliştirme modu
```

---

## 🤝 Katkı Yapma

Katkılarınızı bekliyoruz! Lütfen:

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add AmazingFeature'`)
4. Branch'i push edin (`git push origin feature/AmazingFeature`)
5. Pull Request açın

---

## 📝 Lisans

ISC Lisansı altında yayınlanmıştır. Detaylar için [LICENSE](LICENSE) dosyasına bakınız.

---

## 👥 İletişim & Destek

- **Issues**: [GitHub Issues](https://github.com/yourusername/uygunabak/issues)
- **Email**: support@uygunabak.com
- **Website**: https://uygunabak.com

---

## 🎓 Öğrenme Kaynakları

Bu projede öğrenebileceğiniz konular:
- ✅ Full-stack web geliştirme (React + Node.js)
- ✅ RESTful API tasarımı
- ✅ Veritabanı yönetimi (PostgreSQL)
- ✅ Kimlik doğrulama ve yetkilendirme
- ✅ Real-time harita entegrasyonu
- ✅ Admin dashboard oluşturma
- ✅ Veri görselleştirmesi

---

## 📊 Proje İstatistikleri

- **Backend**: ~2000 satır Node.js kodu
- **Frontend**: ~3000 satır React kodu
- **Veritabanı**: 6+ tablo
- **API Endpoints**: 25+
- **UI Bileşenleri**: 15+

---

**Made with ❤️ for coffee lovers** ☕

Last Updated: Mayıs 2026
