import { useLanguage } from '../../context/LanguageContext';
import { CLINIC_HOURS } from '../../config/staffAccounts';

export default function WorkingHoursSection() {
  const { t, isRtl } = useLanguage();

  return (
    <section className="bg-teal py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className={`grid items-center gap-10 md:grid-cols-2 ${isRtl ? 'font-persian' : ''}`}>
          <div>
            <h2 className="text-3xl font-bold">{t('Clinic Hours', 'ساعات کاری کلینیک')}</h2>
            <p className="mt-4 text-white/80">
              {t(
                'We are here to serve you six days a week. Friday is our rest day.',
                '۶ روز در هفته در خدمت شما هستیم. جمعه‌ها تعطیل.'
              )}
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
            <ul className="space-y-4">
              {CLINIC_HOURS.map((row) => (
                <li
                  key={row.daysEn}
                  className="flex items-center justify-between border-b border-white/10 pb-4 last:border-0 last:pb-0"
                >
                  <span className="font-medium">{t(row.daysEn, row.daysFa)}</span>
                  <span className={row.closed ? 'text-red-300' : 'font-semibold text-gold-light'}>
                    {row.closed ? t(row.hours, row.hoursFa) : row.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
