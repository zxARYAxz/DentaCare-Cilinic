export const SERVICES = [
  {
    id: 'consultation',
    nameEn: 'Consultation / Checkup',
    nameFa: 'مشاوره و معاینه',
    descriptionEn: 'Comprehensive oral examination and personalized treatment planning.',
    descriptionFa: 'معاینه کامل دهان و برنامه‌ریزی درمانی شخصی‌سازی شده.',
    icon: '🩺',
  },
  {
    id: 'filling',
    nameEn: 'Tooth Filling',
    nameFa: 'پر کردن دندان',
    descriptionEn: 'Restore damaged teeth with durable, natural-looking composite fillings.',
    descriptionFa: 'ترمیم دندان‌های آسیب‌دیده با پرکردگی کامپوزیت بادوام و طبیعی.',
    icon: '🦷',
  },
  {
    id: 'root_canal',
    nameEn: 'Root Canal',
    nameFa: 'درمان ریشه',
    descriptionEn: 'Save infected teeth with advanced, comfortable root canal therapy.',
    descriptionFa: 'نجات دندان‌های عفونی با درمان ریشه پیشرفته و راحت.',
    icon: '🔬',
  },
  {
    id: 'extraction',
    nameEn: 'Tooth Extraction',
    nameFa: 'کشیدن دندان',
    descriptionEn: 'Safe and painless tooth removal when preservation is not possible.',
    descriptionFa: 'کشیدن ایمن و بدون درد دندان در موارد غیرقابل ترمیم.',
    icon: '⚕️',
  },
  {
    id: 'whitening',
    nameEn: 'Teeth Whitening',
    nameFa: 'سفید کردن دندان',
    descriptionEn: 'Professional whitening for a brighter, more confident smile.',
    descriptionFa: 'سفید کردن حرفه‌ای برای لبخندی درخشان‌تر و با اعتمادبه‌نفس.',
    icon: '✨',
  },
  {
    id: 'orthodontics',
    nameEn: 'Orthodontics',
    nameFa: 'ارتودنسی',
    descriptionEn: 'Braces and aligners to straighten teeth and correct bite issues.',
    descriptionFa: 'بریس و الاینر برای صاف کردن دندان‌ها و اصلاح مشکلات فک.',
    icon: '😁',
  },
  {
    id: 'implant',
    nameEn: 'Dental Implant',
    nameFa: 'ایمپلنت دندان',
    descriptionEn: 'Permanent tooth replacement with titanium implants and natural crowns.',
    descriptionFa: 'جایگزینی دائمی دندان با ایمپلنت تیتانیومی و روکش طبیعی.',
    icon: '🔩',
  },
  {
    id: 'surgery',
    nameEn: 'Dental Surgery',
    nameFa: 'جراحی دندان',
    descriptionEn: 'Complex surgical procedures including wisdom teeth and bone grafting.',
    descriptionFa: 'جراحی‌های پیچیده شامل دندان عقل و پیوند استخوان.',
    icon: '🏥',
  },
];

export const SERVICE_DOCTOR_MAP = {
  consultation: ['dr_1', 'dr_2', 'dr_3', 'dr_4'],
  filling: ['dr_1', 'dr_2'],
  root_canal: ['dr_1', 'dr_2'],
  extraction: ['dr_1', 'dr_4'],
  whitening: ['dr_1', 'dr_3'],
  orthodontics: ['dr_3'],
  implant: ['dr_4'],
  surgery: ['dr_4'],
};

export const DAY_LABELS = {
  Sat: { en: 'Saturday', fa: 'شنبه' },
  Sun: { en: 'Sunday', fa: 'یکشنبه' },
  Mon: { en: 'Monday', fa: 'دوشنبه' },
  Tue: { en: 'Tuesday', fa: 'سه‌شنبه' },
  Wed: { en: 'Wednesday', fa: 'چهارشنبه' },
  Thu: { en: 'Thursday', fa: 'پنج‌شنبه' },
  Fri: { en: 'Friday', fa: 'جمعه' },
};

export const APPOINTMENT_STATUSES = ['pending', 'confirmed', 'cancelled'];

export function getServiceById(id) {
  return SERVICES.find((s) => s.id === id);
}

export function getServiceName(serviceId, lang = 'en') {
  const service = getServiceById(serviceId);
  if (!service) return serviceId;
  return lang === 'fa' ? service.nameFa : service.nameEn;
}
