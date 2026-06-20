import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { CLINIC_INFO, CLINIC_HOURS } from '../../config/staffAccounts';

export default function Footer() {
  const { t, isRtl } = useLanguage();

  return (
    <footer className="border-t border-gray-100 bg-clinic-gray">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3 md:px-6">
        <div className={isRtl ? 'font-persian' : ''}>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal text-sm font-bold text-white">
              DC
            </div>
            <span className="text-lg font-bold text-teal">
              {t(CLINIC_INFO.nameEn, CLINIC_INFO.nameFa)}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-clinic-muted">
            {t(
              'Providing exceptional dental care with modern technology and a compassionate team since 2010.',
              'ارائه مراقبت استثنایی دندان با فناوری مدرن و تیم دلسوز از سال ۱۳۸۹.'
            )}
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-teal">{t('Working Hours', 'ساعات کاری')}</h4>
          <ul className="space-y-2 text-sm text-clinic-muted">
            {CLINIC_HOURS.map((row) => (
              <li key={row.daysEn} className="flex justify-between gap-4">
                <span>{t(row.daysEn, row.daysFa)}</span>
                <span className={row.closed ? 'text-red-500' : 'font-medium text-clinic-text'}>
                  {row.closed ? t(row.hours, row.hoursFa) : row.hours}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className={isRtl ? 'font-persian' : ''}>
          <h4 className="mb-4 font-semibold text-teal">{t('Contact Us', 'تماس با ما')}</h4>
          <ul className="space-y-2 text-sm text-clinic-muted">
            <li>{t(CLINIC_INFO.addressEn, CLINIC_INFO.addressFa)}</li>
            <li dir="ltr">{CLINIC_INFO.phone}</li>
            <li>{CLINIC_INFO.email}</li>
          </ul>
          <Link
            to="/book"
            className="btn-primary mt-6 inline-flex text-sm"
          >
            {t('Book Appointment', 'رزرو نوبت')}
          </Link>
        </div>
      </div>

      <div className="border-t border-gray-200 py-6 text-center text-xs text-clinic-muted">
        © {new Date().getFullYear()} {t(CLINIC_INFO.nameEn, CLINIC_INFO.nameFa)}.{' '}
        {t('All rights reserved.', 'تمامی حقوق محفوظ است.')}
      </div>
    </footer>
  );
}
