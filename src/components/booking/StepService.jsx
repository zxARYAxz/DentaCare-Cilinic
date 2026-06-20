import { useLanguage } from '../../context/LanguageContext';
import { SERVICES } from '../../data/services';

export default function StepService({ selectedService, onSelect, onNext, onBack }) {
  const { t, lang, isRtl } = useLanguage();

  return (
    <div className={isRtl ? 'font-persian' : ''}>
      <h2 className="text-2xl font-bold text-teal">{t('Select Service', 'انتخاب خدمت')}</h2>
      <p className="mt-2 text-sm text-clinic-muted">
        {t('Choose the dental service you need.', 'خدمت دندانپزشکی مورد نیاز خود را انتخاب کنید.')}
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {SERVICES.map((service) => (
          <button
            key={service.id}
            type="button"
            onClick={() => onSelect(service.id)}
            className={`card text-left transition-all ${
              selectedService === service.id
                ? 'border-2 border-teal bg-teal/5 ring-2 ring-teal/20'
                : 'border border-transparent hover:border-teal/30'
            } ${isRtl ? 'text-right' : ''}`}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">{service.icon}</span>
              <div>
                <h3 className="font-semibold text-teal">
                  {lang === 'fa' ? service.nameFa : service.nameEn}
                </h3>
                <p className="mt-1 text-xs text-clinic-muted">
                  {lang === 'fa' ? service.descriptionFa : service.descriptionEn}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-8 flex gap-4">
        <button type="button" onClick={onBack} className="btn-secondary">
          {t('Back', 'بازگشت')}
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!selectedService}
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          {t('Continue', 'ادامه')}
        </button>
      </div>
    </div>
  );
}
