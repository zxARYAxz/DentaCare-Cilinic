import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { CLINIC_INFO } from '../../config/staffAccounts';

export default function Hero() {
  const { t, isRtl } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal/5 via-white to-gold/5">
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal/5 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 md:grid-cols-2 md:px-6 md:py-28">
        <div className={isRtl ? 'font-persian md:order-2' : ''}>
          <span className="mb-4 inline-block rounded-full bg-teal/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal">
            {t('Trusted Since 2010', 'مورد اعتماد از ۱۳۸۹')}
          </span>
          <h1 className="text-4xl font-extrabold leading-tight text-teal md:text-5xl lg:text-6xl">
            {t(CLINIC_INFO.taglineEn, CLINIC_INFO.taglineFa)}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-clinic-muted">
            {t(
              'Experience world-class dental care in a warm, welcoming environment. Our expert team is dedicated to keeping your smile healthy and beautiful.',
              'مراقبت دندانپزشکی در سطح جهانی در محیطی گرم و صمیمی. تیم متخصص ما متعهد به سلامت و زیبایی لبخند شماست.'
            )}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/book" className="btn-primary text-base">
              {t('Book Appointment', 'رزرو نوبت')}
            </Link>
            <a href="#doctors" className="btn-secondary text-base">
              {t('Meet Our Doctors', 'آشنایی با پزشکان')}
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-gray-100 pt-8">
            {[
              { value: '15+', label: t('Years Experience', 'سال تجربه') },
              { value: '4', label: t('Specialists', 'متخصص') },
              { value: '10K+', label: t('Happy Patients', 'بیمار راضی') },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-gold">{stat.value}</div>
                <div className="mt-1 text-xs text-clinic-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={`relative ${isRtl ? 'md:order-1' : ''}`}>
          <div className="relative overflow-hidden rounded-3xl shadow-card">
            <div className="aspect-[4/3] bg-gradient-to-br from-teal to-teal-dark">
              <div className="flex h-full flex-col items-center justify-center p-8 text-center text-white">
                <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white/20 text-5xl backdrop-blur-sm">
                  🦷
                </div>
                <h2 className="text-2xl font-bold">
                  {t(CLINIC_INFO.nameEn, CLINIC_INFO.nameFa)}
                </h2>
                <p className="mt-2 text-sm text-white/80">
                  {t('Modern Clinic · Expert Care', 'کلینیک مدرن · مراقبت تخصصی')}
                </p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 -left-4 rounded-2xl bg-white p-4 shadow-card md:-left-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                ✓
              </div>
              <div>
                <div className="text-sm font-semibold text-teal">
                  {t('Same-Day Appointments', 'نوبت همان روز')}
                </div>
                <div className="text-xs text-clinic-muted">
                  {t('Available for emergencies', 'برای موارد اورژانسی')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
