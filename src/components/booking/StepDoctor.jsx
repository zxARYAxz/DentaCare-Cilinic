import { useLanguage } from '../../context/LanguageContext';
import { getDoctors } from '../../utils/storage';
import { SERVICE_DOCTOR_MAP } from '../../data/services';
import { formatPrice } from '../../utils/formatters';

export default function StepDoctor({ service, selectedDoctorId, onSelect, onNext, onBack }) {
  const { t, lang, isRtl } = useLanguage();
  const allowedIds = SERVICE_DOCTOR_MAP[service] || [];
  const doctors = getDoctors().filter((d) => allowedIds.includes(d.id));

  return (
    <div className={isRtl ? 'font-persian' : ''}>
      <h2 className="text-2xl font-bold text-teal">{t('Select Doctor', 'انتخاب پزشک')}</h2>
      <p className="mt-2 text-sm text-clinic-muted">
        {t('Choose a specialist for your selected service.', 'متخصص مناسب برای خدمت انتخابی خود را برگزینید.')}
      </p>

      <div className="mt-8 space-y-4">
        {doctors.map((doctor) => {
          const fee = doctor.fees[service];
          return (
            <button
              key={doctor.id}
              type="button"
              onClick={() => onSelect(doctor.id)}
              className={`card flex w-full items-center gap-4 text-left transition-all ${
                selectedDoctorId === doctor.id
                  ? 'border-2 border-teal bg-teal/5 ring-2 ring-teal/20'
                  : 'border border-transparent hover:border-teal/30'
              } ${isRtl ? 'flex-row-reverse text-right' : ''}`}
            >
              <img
                src={doctor.avatar}
                alt={doctor.name}
                className="h-16 w-16 shrink-0 rounded-xl object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-teal">
                  {lang === 'fa' ? doctor.nameFa : doctor.name}
                </h3>
                <p className="text-sm text-gold">
                  {lang === 'fa' ? doctor.specialtyFa : doctor.specialty}
                </p>
                <p className="mt-1 text-xs text-clinic-muted">
                  {doctor.experience} {t('years experience', 'سال تجربه')}
                </p>
              </div>
              <div className="text-right">
                <div className="text-xs text-clinic-muted">{t('From', 'از')}</div>
                <div className="font-bold text-teal">{formatPrice(fee, lang)}</div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex gap-4">
        <button type="button" onClick={onBack} className="btn-secondary">
          {t('Back', 'بازگشت')}
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!selectedDoctorId}
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          {t('Continue', 'ادامه')}
        </button>
      </div>
    </div>
  );
}
