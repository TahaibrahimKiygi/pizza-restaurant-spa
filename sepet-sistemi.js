// Sepet Sistemi - Mevcut temaya dokunmadan çalışır
// Bu dosyayı tüm menü sayfalarınıza ve sepet.html'e ekleyin

// Sepet verilerini yönet
let sepet = JSON.parse(localStorage.getItem('pizzaSepet')) || [];

// Menü sayfaları için sepete ekleme fonksiyonu
function sepeteEkle() {
    // Sayfa bilgilerini al
    const urunAdi = document.querySelector('h2').textContent.trim();
    const miktar = parseInt(document.getElementById('quantity').textContent);
    const birimFiyat = 100; // Tüm ürünler 100 TL
    
    // Ürünün hangi resme sahip olacağını belirle
    const resimYolu = window.location.pathname.includes('Bira') ? '/Pizza/Images/Beer.webp' :
                     window.location.pathname.includes('Margherita') ? '/Pizza/Images/Margherita.webp' :
                     window.location.pathname.includes('Pepperoni') ? '/Pizza/Images/pepperoni.webp' :
                     window.location.pathname.includes('Italiano') ? '/Pizza/Images/İtaliano.webp' :
                     window.location.pathname.includes('Mexicano') ? '/Pizza/Images/Mexicano.webp' :
                     window.location.pathname.includes('Patates') ? '/Pizza/Images/PatatesKizartmasi.webp' :
                     '/Pizza/Images/pizza-logo.webp';
    
    // Sepette aynı ürün var mı kontrol et
    const mevcutUrun = sepet.find(urun => urun.ad === urunAdi);
    
    if (mevcutUrun) {
        // Varsa miktarını artır
        mevcutUrun.miktar += miktar;
    } else {
        // Yoksa yeni ürün ekle
        sepet.push({
            ad: urunAdi,
            miktar: miktar,
            fiyat: birimFiyat,
            resim: resimYolu
        });
    }
    
    // Sepeti localStorage'a kaydet
    localStorage.setItem('pizzaSepet', JSON.stringify(sepet));
    
    // Sepet butonundaki sayıyı güncelle
    sepetSayisiniGuncelle();
    
    // Bildirim göster
    bildirimGoster(urunAdi + ' sepete eklendi!');
    
    // Miktarı sıfırla
    document.getElementById('quantity').textContent = '1';
    document.getElementById('totalPrice').textContent = 'Toplam: 100 TL';
}

// Sepet butonundaki sayıyı güncelle
function sepetSayisiniGuncelle() {
    const toplamUrun = sepet.reduce((toplam, urun) => toplam + urun.miktar, 0);
    const sepetButonlari = document.querySelectorAll('.cart-button span');
    sepetButonlari.forEach(buton => {
        if (buton.textContent.includes('Sepet')) {
            buton.textContent = toplamUrun > 0 ? `Sepet (${toplamUrun})` : 'Sepet';
        }
    });
}

// Bildirim göster
function bildirimGoster(mesaj) {
    // Varsa eski bildirimi kaldır
    const eskiBildirim = document.querySelector('.sepet-bildirim');
    if (eskiBildirim) {
        eskiBildirim.remove();
    }
    
    // Yeni bildirim oluştur
    const bildirim = document.createElement('div');
    bildirim.className = 'sepet-bildirim';
    bildirim.textContent = mesaj;
    bildirim.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background-color: #2ecc71;
        color: white;
        padding: 15px 30px;
        border-radius: 50px;
        font-size: 18px;
        z-index: 10000;
        animation: bildirimAnimasyon 0.5s ease;
    `;
    
    document.body.appendChild(bildirim);
    
    // 3 saniye sonra kaldır
    setTimeout(() => {
        bildirim.remove();
    }, 3000);
}

// SEPET SAYFASI İÇİN KODLAR
function sepetSayfasiniYukle() {
    const sepetItemsDiv = document.getElementById('cart-items');
    if (!sepetItemsDiv) return;
    
    // Mevcut içeriği temizle ama başlığı koru
    const baslik = sepetItemsDiv.querySelector('h2');
    sepetItemsDiv.innerHTML = '';
    if (baslik) sepetItemsDiv.appendChild(baslik);
    
    if (sepet.length === 0) {
        const bosDiv = document.createElement('div');
        bosDiv.style.cssText = 'padding: 40px; text-align: center; font-size: 20px;';
        bosDiv.innerHTML = 'Sepetiniz boş. <a href="menü.html" style="color: #ecb829;">Menüye git</a>';
        sepetItemsDiv.appendChild(bosDiv);
    } else {
        sepet.forEach(urun => {
            const toplamFiyat = urun.fiyat * urun.miktar;
            
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.innerHTML = `
                <img src="${urun.resim}" alt="${urun.ad}" class="item-img">
                <div class="item-info">
                    <h3>${urun.ad}</h3>
                </div>
                <div class="item-quantity">
                    <button class="quantity-btn" onclick="sepetMiktarDegistir('${urun.ad}', -1)">-</button>
                    <span>${urun.miktar}</span>
                    <button class="quantity-btn" onclick="sepetMiktarDegistir('${urun.ad}', 1)">+</button>
                </div>
                <div class="item-price">
                    <span>${toplamFiyat} ₺</span>
                </div>
                <button class="remove-item" onclick="sepettenKaldir('${urun.ad}')">X</button>
            `;
            
            sepetItemsDiv.appendChild(itemDiv);
        });
    }
    
    // Toplam tutarı güncelle
    sepetToplaminiGuncelle();
}

// Sepetteki ürün miktarını değiştir
function sepetMiktarDegistir(urunAdi, degisim) {
    const urun = sepet.find(u => u.ad === urunAdi);
    if (urun) {
        urun.miktar += degisim;
        if (urun.miktar <= 0) {
            sepettenKaldir(urunAdi);
        } else {
            localStorage.setItem('pizzaSepet', JSON.stringify(sepet));
            sepetSayfasiniYukle();
        }
    }
}

// Sepetten ürün kaldır
function sepettenKaldir(urunAdi) {
    sepet = sepet.filter(urun => urun.ad !== urunAdi);
    localStorage.setItem('pizzaSepet', JSON.stringify(sepet));
    sepetSayfasiniYukle();
    sepetSayisiniGuncelle();
}

// Sepet toplamını güncelle
function sepetToplaminiGuncelle() {
    const toplamTutar = sepet.reduce((toplam, urun) => toplam + (urun.fiyat * urun.miktar), 0);
    const toplamElement = document.querySelector('.total-price span');
    if (toplamElement) {
        toplamElement.textContent = `${toplamTutar},00 ₺`;
    }
}

// Sayfa yüklendiğinde çalıştır
document.addEventListener('DOMContentLoaded', function() {
    // Sepet sayısını güncelle
    sepetSayisiniGuncelle();
    
    // Eğer sepet sayfasındaysa sepeti yükle
    if (window.location.pathname.includes('sepet.html')) {
        sepetSayfasiniYukle();
    }
    
    // Sepete Ekle butonunu bağla
    const sepeteEkleBtn = document.querySelector('.add-to-cart-btn');
    if (sepeteEkleBtn) {
        sepeteEkleBtn.onclick = sepeteEkle;
    }
});

// Animasyon CSS'i ekle
if (!document.querySelector('#sepet-animasyon')) {
    const style = document.createElement('style');
    style.id = 'sepet-animasyon';
    style.textContent = `
        @keyframes bildirimAnimasyon {
            0% {
                transform: translateX(-50%) translateY(100px);
                opacity: 0;
            }
            100% {
                transform: translateX(-50%) translateY(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
}
