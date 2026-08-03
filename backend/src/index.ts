import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { connectDB } from './config/db';
import { config } from './config/env';

// Routes
import authRoutes from './routes/auth';
import bannerRoutes from './routes/banners';
import productRoutes from './routes/products';
import categoryRoutes from './routes/categories';
import collectionRoutes from './routes/collections';
import aboutRoutes from './routes/about';
import teamRoutes from './routes/team';
import testimonialRoutes from './routes/testimonials';
import storeRoutes from './routes/stores';
import blogRoutes from './routes/blogs';
import offerRoutes from './routes/offers';
import galleryRoutes from './routes/gallery';
import contactRoutes from './routes/contact';
import faqRoutes from './routes/faqs';
import seoRoutes from './routes/seo';
import socialRoutes from './routes/social';
import sectionRoutes from './routes/sections';
import settingsRoutes from './routes/settings';
import uploadRoutes from './routes/upload';

const app = express();

// Connect to MongoDB
connectDB();

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}));

// CORS
app.use(cors({
  origin: [config.FRONTEND_URL, 'http://localhost:3000'],
  credentials: true,
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: 'Too many requests from this IP, please try again later.',
});
app.use('/api', limiter);

// Logging
app.use(morgan(config.NODE_ENV === 'development' ? 'dev' : 'combined'));

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/banners', bannerRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/collections', collectionRoutes);
app.use('/api/v1/about', aboutRoutes);
app.use('/api/v1/team', teamRoutes);
app.use('/api/v1/testimonials', testimonialRoutes);
app.use('/api/v1/stores', storeRoutes);
app.use('/api/v1/blogs', blogRoutes);
app.use('/api/v1/offers', offerRoutes);
app.use('/api/v1/gallery', galleryRoutes);
app.use('/api/v1/contact', contactRoutes);
app.use('/api/v1/faqs', faqRoutes);
app.use('/api/v1/seo', seoRoutes);
app.use('/api/v1/social', socialRoutes);
app.use('/api/v1/sections', sectionRoutes);
app.use('/api/v1/settings', settingsRoutes);
app.use('/api/v1/upload', uploadRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Global error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
});

const PORT = config.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Daddi Jewellers API running on port ${PORT}`);
});

export default app;
