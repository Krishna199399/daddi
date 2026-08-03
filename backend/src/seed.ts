import { connectDB } from './config/db';
import Admin from './models/Admin';
import Banner from './models/Banner';
import Category from './models/Category';
import Collection from './models/Collection';
import About from './models/About';
import Contact from './models/Contact';
import Section from './models/Section';
import Setting from './models/Setting';
import Social from './models/Social';
import Testimonial from './models/Testimonial';
import FAQ from './models/FAQ';
import Store from './models/Store';
import { config } from './config/env';

const seed = async () => {
  await connectDB();
  console.log('🌱 Starting seed...');

  // Admin
  const existingAdmin = await Admin.findOne({ email: config.ADMIN_EMAIL });
  if (!existingAdmin) {
    await Admin.create({
      email: config.ADMIN_EMAIL,
      password: config.ADMIN_PASSWORD,
      name: 'Daddi Admin',
      role: 'superadmin',
    });
    console.log('✅ Admin created');
  }

  // Banners
  await Banner.deleteMany({});
  await Banner.insertMany([
    {
      title: 'Whispers of Gold, Echoes of You.',
      subtitle: 'Discover our latest Bridal collection',
      image: 'https://daddijewellers.com/images/banner1.jpg',
      ctaText: 'Explore Collection',
      ctaLink: '#collections',
      order: 1,
      active: true,
    },
    {
      title: 'Crafted with Legacy, Worn with Pride.',
      subtitle: '125+ years of jewellery excellence',
      image: 'https://daddijewellers.com/images/banner2.jpg',
      ctaText: 'Our Story',
      ctaLink: '#about',
      order: 2,
      active: true,
    },
    {
      title: 'Timeless Elegance, Modern Grace.',
      subtitle: 'Explore our exclusive designer pieces',
      image: 'https://daddijewellers.com/images/banner3.jpg',
      ctaText: 'View Gallery',
      ctaLink: '#gallery',
      order: 3,
      active: true,
    },
  ]);
  console.log('✅ Banners seeded');

  // Categories
  await Category.deleteMany({});
  const categories = await Category.insertMany([
    { name: 'Necklaces', slug: 'necklaces', image: 'https://daddijewellers.com/images/necklace.jpg', order: 1, active: true },
    { name: 'Bangles & Bracelets', slug: 'bangles-bracelets', image: 'https://daddijewellers.com/images/bangles.jpg', order: 2, active: true },
    { name: 'Earrings', slug: 'earrings', image: 'https://daddijewellers.com/images/earrings.jpg', order: 3, active: true },
    { name: 'Rings', slug: 'rings', image: 'https://daddijewellers.com/images/rings.jpg', order: 4, active: true },
    { name: 'Pendants', slug: 'pendants', image: 'https://daddijewellers.com/images/pendants.jpg', order: 5, active: true },
    { name: 'Mangalsutra', slug: 'mangalsutra', image: 'https://daddijewellers.com/images/mangalsutra.jpg', order: 6, active: true },
  ]);
  console.log('✅ Categories seeded');

  // About
  await About.deleteMany({});
  await About.create({
    tagline: '125+ Years of Timeless Craftsmanship, Purity, and Tradition',
    storyHtml: `<p>Daddi Jewellers has been a cornerstone of Parbhani's jewellery heritage for over 125 years. What began as a modest workshop has evolved into a symbol of trust, artistry, and timeless elegance. Every piece we craft carries with it the weight of generations — the skilled hands, the pure gold, and the stories of families who have adorned themselves with our creations through the most precious moments of their lives.</p>`,
    stats: [
      { label: 'Years of Legacy', value: '125+' },
      { label: 'Happy Families', value: '50,000+' },
      { label: 'Unique Designs', value: '10,000+' },
      { label: 'Gold Purity', value: '100%' },
    ],
  });
  console.log('✅ About seeded');

  // Contact
  await Contact.deleteMany({});
  await Contact.create({
    phones: ['+91 99999 99999', '+91 88888 88888'],
    emails: ['info@daddijewellers.com'],
    address: 'Main Market Road, Parbhani, Maharashtra - 431401',
    whatsapp: '+919999999999',
    whatsappMessage: 'Hello! I would like to inquire about your jewellery collection.',
  });
  console.log('✅ Contact seeded');

  // Stores
  await Store.deleteMany({});
  await Store.insertMany([
    {
      name: 'Daddi Jewellers - Main Branch',
      address: 'Main Market Road, Parbhani, Maharashtra - 431401',
      phone: ['+91 99999 99999'],
      hours: [
        { day: 'Monday - Saturday', hours: '10:00 AM - 9:00 PM' },
        { day: 'Sunday', hours: '11:00 AM - 7:00 PM' },
      ],
      active: true,
      order: 1,
    },
  ]);
  console.log('✅ Stores seeded');

  // Sections (homepage toggles)
  await Section.deleteMany({});
  await Section.insertMany([
    { slug: 'hero', label: 'Hero Banner', enabled: true, order: 1 },
    { slug: 'about', label: 'About Us / Legacy', enabled: true, order: 2 },
    { slug: 'values', label: 'Our Values', enabled: true, order: 3 },
    { slug: 'gallery', label: 'Gallery', enabled: true, order: 5 },
    { slug: 'collections', label: 'Collections', enabled: true, order: 6 },
    { slug: 'videos', label: 'Videos', enabled: true, order: 7 },
    { slug: 'testimonials', label: 'Testimonials', enabled: true, order: 8 },
    { slug: 'offers', label: 'Offers & Promotions', enabled: true, order: 9 },
    { slug: 'trust', label: 'Trust Badges', enabled: true, order: 10 },
    { slug: 'contact', label: 'Contact', enabled: true, order: 11 },
  ]);
  console.log('✅ Sections seeded');

  // Social Media
  await Social.deleteMany({});
  await Social.insertMany([
    { platform: 'Instagram', url: 'https://www.instagram.com/daddijewellers', icon: 'instagram', active: true, order: 1 },
    { platform: 'Facebook', url: 'https://www.facebook.com/daddijewellers', icon: 'facebook', active: true, order: 2 },
    { platform: 'YouTube', url: 'https://www.youtube.com/@daddijewellers', icon: 'youtube', active: true, order: 3 },
    { platform: 'WhatsApp', url: 'https://wa.me/919999999999', icon: 'whatsapp', active: true, order: 4 },
  ]);
  console.log('✅ Social links seeded');

  // Testimonials
  await Testimonial.deleteMany({});
  await Testimonial.insertMany([
    { name: 'Priya Sharma', location: 'Parbhani', quote: 'The bridal set I bought was absolutely stunning. Every guest at my wedding complimented it. Daddi Jewellers never disappoints!', rating: 5, active: true, order: 1 },
    { name: 'Rahul Patil', location: 'Nanded', quote: 'We\'ve been buying from Daddi Jewellers for three generations. The quality and trust is unmatched anywhere in Maharashtra.', rating: 5, active: true, order: 2 },
    { name: 'Sunita Deshmukh', location: 'Aurangabad', quote: 'Amazing collection and very helpful staff. They helped me find the perfect anniversary gift for my wife.', rating: 5, active: true, order: 3 },
  ]);
  console.log('✅ Testimonials seeded');

  // FAQs
  await FAQ.deleteMany({});
  await FAQ.insertMany([
    { question: 'What gold purity do you offer?', answer: 'We offer 22 KT and 24 KT BIS Hallmarked gold jewellery, ensuring 100% purity certification.', order: 1, active: true },
    { question: 'Do you offer jewellery customization?', answer: 'Yes! We offer complete customization services. Share your design and we will craft it to perfection.', order: 2, active: true },
    { question: 'What is your exchange/buyback policy?', answer: 'We offer a transparent exchange and buyback policy at the current market rate for all our jewellery.', order: 3, active: true },
    { question: 'Do you provide free jewellery cleaning?', answer: 'Yes, we offer complimentary cleaning and polishing for all jewellery purchased from us.', order: 4, active: true },
    { question: 'How can I place an order or inquiry?', answer: 'You can visit our store, call us, or reach us via WhatsApp for any inquiries or custom orders.', order: 5, active: true },
  ]);
  console.log('✅ FAQs seeded');

  // Settings
  await Setting.deleteMany({});
  await Setting.insertMany([
    { key: 'site_name', value: 'Daddi Jewellers', description: 'Website name' },
    { key: 'site_tagline', value: '125+ Years of Grace & Trust', description: 'Site tagline' },
    { key: 'currency', value: 'INR', description: 'Display currency' },
    { key: 'show_whatsapp_button', value: 'true', description: 'Show floating WhatsApp button' },
    { key: 'show_custom_cursor', value: 'true', description: 'Show custom gold cursor' },
    { key: 'maintenance_mode', value: 'false', description: 'Put site in maintenance mode' },
    { key: 'youtube_channel', value: 'https://www.youtube.com/@daddijewellers', description: 'YouTube channel URL' },
    { key: 'google_maps_api_key', value: '', description: 'Google Maps API key' },
  ]);
  console.log('✅ Settings seeded');

  console.log('\n🎉 Seed complete! Database is ready.');
  process.exit(0);
};

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
