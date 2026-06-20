export const STAFF_ACCOUNTS = [
  { email: 'staff@dentacare.com', password: 'staff123', role: 'staff', name: 'Staff User' },
  { email: 'admin@dentacare.com', password: 'admin456', role: 'admin', name: 'Admin User' },
];

export const CLINIC_INFO = {
  nameEn: 'DentaCare Clinic',
  nameFa: 'کلینیک دندانپزشکی دنتاکر',
  taglineEn: 'Your smile deserves expert care',
  taglineFa: 'لبخند شما شایسته بهترین مراقبت است',
  phone: '021-88776655',
  phoneDisplay: '۰۲۱-۸۸۷۷۶۶۵۵',
  email: 'zxARYAxz@dentacare.com',
  addressEn: 'No. 42, Valiasr St., Vanak Sq., Tehran',
  addressFa: 'تهران، میدان ونک، خیابان ولیعصر، پلاک ۴۲',
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=51.4035%2C35.7570%2C51.4135%2C35.7620&layer=mapnik&marker=35.7595%2C51.4085',
};

export const CLINIC_HOURS = [
  { daysEn: 'Saturday – Wednesday', daysFa: 'شنبه – چهارشنبه', hours: '9:00 – 20:00', closed: false },
  { daysEn: 'Thursday', daysFa: 'پنج‌شنبه', hours: '9:00 – 14:00', closed: false },
  { daysEn: 'Friday', daysFa: 'جمعه', hours: 'Closed', hoursFa: 'تعطیل', closed: true },
];

export const STORAGE_KEYS = {
  doctors: 'doctors',
  appointments: 'appointments',
  staffSession: 'staffSession',
};
