require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const Product = require('./product');

const app = express();

app.use(express.json());

// MongoDB bağlantısı
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB bağlantısı başarılı!'))
    .catch(error => console.log('MongoDB hatası:', error));

// Ürünleri listele
app.get('/products', async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

// Ürün ekle
app.post('/products', async (req, res) => {
    const product = new Product(req.body);
    await product.save();
    res.json(product);
});

// Ürün sil
app.delete('/products/:id', async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.send('Ürün silindi!');
});

// Ürün güncelle
app.put('/products/:id', async (req, res) => {
    const product = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(product);
});

// Sunucuyu başlat
app.listen(3000, '0.0.0.0', () => {
    console.log('Sunucu çalışıyor: http://localhost:3000');
});