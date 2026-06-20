import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { SERVICES } from '../../data/services';

export default function ServicesSection() {
  const { t, lang, isRtl } = useLanguage();

  return (
    <section id="services" className="py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className={`text-center ${isRtl ? 'font-persian' : ''}`}>
          <h2 className="section-title">{t('Our Services', 'خدمات ما')}</h2>
          <p className="section-subtitle mx-auto">
            {t(
              'Comprehensive dental services using the latest technology and techniques.',
              'خدمات جامع دندانپزشکی با استفاده از جدیدترین فناوری و تکنیک‌ها.'
            )}
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className={`card group cursor-default border border-transparent hover:border-teal/20 ${isRtl ? 'font-persian text-right' : ''}`}
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-teal/10 text-2xl transition-colors group-hover:bg-teal group-hover:text-white">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold text-teal">
                {lang === 'fa' ? service.nameFa : service.nameEn}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-clinic-muted">
                {lang === 'fa' ? service.descriptionFa : service.descriptionEn}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/book" className="btn-gold">
            {t('Schedule Your Visit', 'زمان‌بندی ویزیت شما')}
          </Link>
        </div>
      </div>
    </section>
  );
}
