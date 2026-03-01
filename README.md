# Element XO JE

Elementler ve Git komutları için tek depoda toplanmış web araçları.

## İçerik

- `index.html` → **Element Karşılaştırma Laboratuvarı**
- `git-komutlari.html` → **Git Komut Terminali**
- `server.js` → Statik dosya + komut çalıştırma sunucusu

## Özellikler

### 1) Element Karşılaştırma Laboratuvarı
- 118 element verisi
- İnsanlık ve teknoloji puanı karşılaştırması
- Rapor tabloları
- Detay modalı (PubChem verisi)
- Poster üretimi
- Hafıza oyunu

### 2) Git Komut Terminali
- Komutlar konu başlıklarına göre listelenir
- Komutlar alfabetik sıralıdır
- Arama ile hızlı filtreleme
- Parametreli komutlar için form desteği
- Sağ panelde terminal çıktısı

## Kurulum

### Gereksinimler
- Node.js 18+
- Git

### İlk Çalıştırma

```bash
npm install
node server.js
```

> Program ilk kurulumda `node server.js` komutu ile başlatılır.

Sunucu varsayılan olarak `3000` portundan başlar. Port doluysa otomatik olarak bir sonraki uygun porta geçer (`3001`, `3002`, ...).

## Programın Kullanımı

1. Tarayıcıda terminalde görünen adresi açın (ör. `http://localhost:3000`).
2. Ana sayfadan kullanmak istediğiniz aracı seçin:
   - `index.html`: Element Karşılaştırma Laboratuvarı
   - `git-komutlari.html`: Git Komut Terminali
3. `git-komutlari.html` ekranında:
   - Sol panelden komut arayın/seçin
   - Gerekli parametreleri girin
   - Komutu sağ paneldeki terminale gönderip çıktıyı takip edin
4. İşiniz bitince terminalde `Ctrl + C` ile sunucuyu durdurun.


## NPM Scriptleri

```bash
npm run start
npm run dev
```

## Proje Yapısı

```text
.
├─ index.html
├─ git-komutlari.html
├─ script.js
├─ style.css
├─ pubchem.js
├─ server.js
├─ package.json
└─ package-lock.json
```

## Güvenlik Notu

`git-komutlari.html` içinden gelen komutlar `server.js` üzerinden çalıştırılır. Bu projeyi yalnızca güvenilir ortamda kullanın.

## Lisans

Bu proje `MIT` lisansı ile lisanslanmıştır. Ayrıntı için `LICENSE` dosyasına bakın.
