# 🍕 Pizza Restoranı Web Sitesi

## 📋 Proje Açıklaması
Modern, enerjik ve kullanıcı dostu pizza restoranı web sitesi. Single Page Application (SPA) mimarisi ile geliştirilmiştir.

## ✨ Özellikler
- 🎨 Enerjik renk paleti (Turuncu, Sarı, Kırmızı)
- 🔄 Dinamik animasyonlar ve hover efektleri
- 🛒 Tam fonksiyonel sepet sistemi
- 📱 Responsive tasarım (mobil uyumlu)
- 🍕 15 farklı ürün
- 🎉 Kampanyalar sayfası
- 🏪 Hakkımızda sayfası
- 🖼️ Fotoğraf galerisi
- 📞 İletişim bilgileri

## 🛠️ Teknolojiler
- **HTML5**: Sayfa yapısı
- **CSS3**: Styling, Animasyonlar, Grid/Flexbox
- **JavaScript**: İnteraktivite, SPA navigasyonu
- **LocalStorage**: Sepet verilerini saklama

## 📁 Dosya Yapısı
```
pizza/
├── pizza-site-spa.html     # Ana HTML dosyası (tüm kod burada)
├── sepet-sistemi.js        # Ek sepet fonksiyonları
└── README.md               # Bu dosya
```

## 🚀 Nasıl Çalıştırılır
1. `pizza-site-spa.html` dosyasını tarayıcıda açın
2. Site otomatik olarak yüklenecektir

## 🎨 Versiyon Bilgileri

### v1.0.0 - Enerjik Tema (16 Ekim 2025)
- ✅ Mor temadan enerjik renklerle (turuncu, sarı, kırmızı) değiştirildi
- ✅ 8+ animasyon eklendi (energyFlow, logoGlow, cardFloat, vb.)
- ✅ Geliştirilmiş hover efektleri
- ✅ 15 ürünlü menü
- ✅ 4 kampanya kartı
- ✅ Detaylı hakkımızda sayfası
- ✅ 6 resimli galeri
- ✅ Tam fonksiyonel sepet ve ödeme sistemi

## 🔄 Gelecek Güncellemeler
- [ ] Gerçek ürün fotoğrafları
- [ ] Backend entegrasyonu
- [ ] Kullanıcı hesapları
- [ ] Sipariş takip sistemi
- [ ] Gerçek ödeme sistemi entegrasyonu

## 🎯 Geliştirme Notları

### Yeni Ürün Ekleme:
```javascript
// products dizisine ekleyin (satır ~150)
{
    id: 16,
    name: 'Yeni Pizza',
    price: 150,
    image: '🍕',
    ingredients: 'İçerikler',
    category: 'pizza'
}
```

### Yeni Kampanya Ekleme:
```javascript
// campaigns dizisine ekleyin (satır ~200)
{
    id: 5,
    title: 'Yeni Kampanya',
    description: 'Açıklama',
    discount: '%30 İndirim',
    validUntil: 'Tarih',
    image: '🎉',
    terms: 'Koşullar',
    active: true
}
```

## 📞 İletişim
- **Telefon**: 0224 123 45 67
- **Adres**: Nilüfer, Bursa
- **Kuruluş**: 1990

---
💡 **Not**: Bu proje eğitim ve demo amaçlı geliştirilmiştir.