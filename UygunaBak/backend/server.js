import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import 'dotenv/config';

// Route'larımız
import cafesRoute from './cafesController.js';
import reviewsRoute from './reviewsController.js';
import aiSearchRoute from './aiSearchController.js';
import ownerRoute from './ownerController.js';
import favoritesRoute from './favoritesController.js';
import authRoute from './authController.js';
import adminRoute from './adminController.js';
import { initializeDatabase } from './dbInit.js';

dotenv.config();
const app = express();

// Axios dizileri `feature_ids[]=1&feature_ids[]=2` olarak gönderir; `simple` parser bunu
// `feature_ids` olarak okuyamaz — özellik filtreleri hiç uygulanmazdı.
app.set('query parser', 'extended');

// Veritabanını Başlat (SQL dosyalarını içeri aktar)
initializeDatabase();

// Middleware
app.use(cors());
app.use(express.json()); // JSON body parse etmek için

// API Endpoint'lerinin Bağlanması
app.use('/api/cafes', cafesRoute);
app.use('/api/reviews', reviewsRoute);
app.use('/api/ai-search', aiSearchRoute);
app.use('/api/owner', ownerRoute);
app.use('/api/admin', adminRoute);
app.use('/api/favorites', favoritesRoute);
app.use('/api/auth', authRoute);

// Sunucuyu Başlat
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Backend sunucusu http://localhost:${PORT} portunda çalışıyor 🚀`);
});
