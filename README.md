# Stok Takip Uygulaması

## Projenin Amacı
Bu projenin amacı Node.js, Express ve MongoDB kullanarak ürün ekleme, listeleme, güncelleme ve silme işlemlerini gerçekleştiren bir stok takip uygulaması geliştirmektir.

## Kullanılan Teknolojiler
- Node.js
- Express.js
- MongoDB
- Mongoose

## Uygulamanın Özellikleri
- Ürün ekleme
- Ürünleri listeleme
- Ürün güncelleme
- Ürün silme

## Projeyi Çalıştırma
1. Proje klasörünü açın.
2. Terminali açın.
3. `npm install` komutunu çalıştırın.
4. `.env` dosyasına MongoDB bağlantı adresinizi ekleyin.
5. `node server.js` komutuyla uygulamayı başlatın.

## API Adresleri
- GET /products: Ürünleri listeler.
- POST /products: Yeni ürün ekler.
- PUT /products/:id: Ürünü günceller.
- DELETE /products/:id: Ürünü siler.