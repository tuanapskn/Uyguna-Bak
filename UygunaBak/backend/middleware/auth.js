import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'uygunabak_süper_gizli_anahtar_2026';

// 1. JWT Doğrulama Middleware'i
export const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'Erişim reddedildi. Token bulunamadı.' });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; // { id, role, vb. }
        next();
    } catch (error) {
        return res.status(403).json({ success: false, message: 'Geçersiz veya süresi dolmuş token.' });
    }
};

// 2. Owner Yetki Kontrolü Middleware'i
export const requireOwner = (req, res, next) => {
    if (!req.user || req.user.role !== 'owner') {
        return res.status(403).json({ 
            success: false, 
            message: 'Bu işlem için İşletme Sahibi (Owner) yetkisine sahip olmalısınız.' 
        });
    }
    next();
};

// 3. Admin Yetki Kontrolü Middleware'i
export const requireAdmin = (req, res, next) => {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({ 
            success: false, 
            message: 'Bu işlem için Admin yetkisine sahip olmalısınız.' 
        });
    }
    next();
};
