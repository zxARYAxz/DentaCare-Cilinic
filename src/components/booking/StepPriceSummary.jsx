import { useLanguage } from '../../context/LanguageContext';
import { getDoctorById } from '../../utils/storage';
import { getServiceName } from '../../data/services';
import { formatPrice, formatDate } from '../../utils/formatters';
import { format } from 'date-fns';

export default function StepPriceSummary({ formData, onNext, onBack }) {
  const { t, lang, isRtl } = useLanguage();
  const doctor = getDoctorById(formData.doctorId);
  const price = doctor?.fees[formData.service] || 0;

  return (
    <div className={isRtl ? 'font-persian' : ''}>
      <h2 className="text-2xl font-bold text-teal">{t('Price Summary', 'خلاصه هزینه')}</h2>
      <p className="mt-2 text-sm text-clinic-muted">
        {t('Review your appointment details and pricing.', 'جزئیات نوبت و هزینه را بررسی کنید.')}
      </p>

      <div className="card mt-8">
        <h3 className="mb-4 font-semibold text-teal">{t('Appointment Details', 'جزئیات نوبت')}</h3>
        <div className="space-y-3 text-sm">
          <SummaryRow label={t('Patient', 'بیمار')} value={formData.patientName} rtl={isRtl} />
          <SummaryRow label={t('Phone', 'تلفن')} value={formData.phone} dir="ltr" />
          <SummaryRow
            label={t('Doctor', 'پزشک')}
            value={lang === 'fa' ? doctor?.nameFa : doctor?.name}
            rtl={isRtl}
          />
          <SummaryRow
            label={t('Service', 'خدمت')}
            value={getServiceName(formData.service, lang)}
            rtl={isRtl}
          />
          <SummaryRow
            label={t('Date', 'تاریخ')}
            value={formData.date ? formatDate(format(formData.date, 'yyyy-MM-dd'), lang) : ''}
            rtl={isRtl}
          />
          <SummaryRow label={t('Time', 'ساعت')} value={formData.time} dir="ltr" />
        </div>

        <div className="mt-6 border-t border-gray-100 pt-6">
          <h3 className="mb-4 font-semibold text-teal">{t('Cost Breakdown', 'جزئیات هزینه')}</h3>
          <div className="space-y-2 text-sm">
            <SummaryRow
              label={getServiceName(formData.service, lang)}
              value={formatPrice(price, lang)}
              rtl={isRtl}
            />
            <div className={`mt-4 flex justify-between border-t border-gray-100 pt-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <span className="text-lg font-bold text-teal">{t('Total', 'مجموع')}</span>
              <span className="text-lg font-bold text-gold">{formatPrice(price, lang)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex gap-4">
        <button type="button" onClick={onBack} className="btn-secondary">
          {t('Back', 'بازگشت')}
        </button>
        <button type="button" onClick={onNext} className="btn-primary">
          {t('Proceed to Payment', 'ادامه به پرداخت')}
        </button>
      </div>
    </div>
  );
}

function SummaryRow({ label, value, dir, rtl }) {
  return (
    <div className={`flex justify-between gap-4 ${rtl ? 'flex-row-reverse' : ''}`}>
      <span className="text-clinic-muted">{label}</span>
      <span className="font-medium text-clinic-text" dir={dir}>
        {value}
      </span>
    </div>
  );
}
