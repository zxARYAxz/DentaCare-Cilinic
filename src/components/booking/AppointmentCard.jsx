import { useLanguage } from '../../context/LanguageContext';
import { CLINIC_INFO } from '../../config/staffAccounts';
import { formatPrice, formatDate } from '../../utils/formatters';
import { getServiceName } from '../../data/services';

export default function AppointmentCard({ appointment, doctor, showPrintButton = true }) {
  const { t, lang, isRtl } = useLanguage();

  return (
    <div className={`print-area mx-auto max-w-md ${isRtl ? 'font-persian' : ''}`}>
      <div className="overflow-hidden rounded-2xl border-2 border-teal/20 bg-white shadow-card">
        <div className="bg-teal px-6 py-5 text-center text-white">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-xl font-bold">
            DC
          </div>
          <h2 className="text-xl font-bold">{t(CLINIC_INFO.nameEn, CLINIC_INFO.nameFa)}</h2>
          <p className="mt-1 text-sm text-white/80">
            {t('Appointment Confirmation', 'تأیید نوبت')}
          </p>
        </div>

        <div className="border-b border-dashed border-gray-200 px-6 py-4 text-center">
          <div className="text-xs uppercase tracking-wider text-clinic-muted">
            {t('Appointment Code', 'کد نوبت')}
          </div>
          <div className="mt-1 font-mono text-2xl font-bold tracking-widest text-teal">
            {appointment.id}
          </div>
        </div>

        <div className="space-y-4 px-6 py-6">
          <Row label={t('Patient Name', 'نام بیمار')} value={appointment.patientName} rtl={isRtl} />
          <Row
            label={t('National ID', 'کد ملی')}
            value={appointment.nationalId}
            dir="ltr"
          />
          <Row
            label={t('Doctor', 'پزشک')}
            value={lang === 'fa' ? doctor?.nameFa : doctor?.name}
            rtl={isRtl}
          />
          <Row
            label={t('Specialty', 'تخصص')}
            value={lang === 'fa' ? doctor?.specialtyFa : doctor?.specialty}
            rtl={isRtl}
          />
          <Row
            label={t('Service', 'خدمت')}
            value={getServiceName(appointment.service, lang)}
            rtl={isRtl}
          />
          <Row
            label={t('Date', 'تاریخ')}
            value={formatDate(appointment.date, lang)}
            rtl={isRtl}
          />
          <Row label={t('Time', 'ساعت')} value={appointment.time} dir="ltr" />
          <Row
            label={t('Amount Paid', 'مبلغ پرداختی')}
            value={formatPrice(appointment.price, lang)}
            highlight
            rtl={isRtl}
          />
          <Row
            label={t('Status', 'وضعیت')}
            value={appointment.status === 'confirmed'
              ? t('Confirmed', 'تأیید شده')
              : t('Pending', 'در انتظار')}
            rtl={isRtl}
          />
        </div>

        <div className="border-t border-gray-100 bg-clinic-gray px-6 py-4 text-center text-xs text-clinic-muted">
          {t(CLINIC_INFO.addressEn, CLINIC_INFO.addressFa)}
          <br />
          <span dir="ltr">{CLINIC_INFO.phone}</span>
        </div>
      </div>

      {showPrintButton && (
        <button
          type="button"
          onClick={() => window.print()}
          className="btn-primary no-print mt-6 w-full"
        >
          {t('Print Appointment Card', 'چاپ کارت نوبت')}
        </button>
      )}
    </div>
  );
}

function Row({ label, value, highlight = false, dir, rtl }) {
  return (
    <div className={`flex justify-between gap-4 border-b border-gray-50 pb-3 last:border-0 ${rtl ? 'flex-row-reverse text-right' : ''}`}>
      <span className="text-sm text-clinic-muted">{label}</span>
      <span
        className={`text-sm font-semibold ${highlight ? 'text-gold' : 'text-clinic-text'}`}
        dir={dir}
      >
        {value}
      </span>
    </div>
  );
}
