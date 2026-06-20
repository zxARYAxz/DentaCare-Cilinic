import { useLanguage } from '../../context/LanguageContext';
import { CLINIC_INFO } from '../../config/staffAccounts';

export default function ContactSection() {
  const { t, isRtl } = useLanguage();

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className={`text-center ${isRtl ? 'font-persian' : ''}`}>
          <h2 className="section-title">{t('Contact Us', 'تماس با ما')}</h2>
          <p className="section-subtitle mx-auto">
            {t(
              'Visit us at our convenient location in Tehran. We look forward to welcoming you.',
              'از ما در موقعیت مناسب در تهران دیدن کنید. مشتاق استقبال از شما هستیم.'
            )}
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div className={`space-y-6 ${isRtl ? 'font-persian' : ''}`}>
            <div className="card flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-xl">
                📍
              </div>
              <div>
                <h3 className="font-semibold text-teal">{t('Address', 'آدرس')}</h3>
                <p className="mt-1 text-sm text-clinic-muted">
                  {t(CLINIC_INFO.addressEn, CLINIC_INFO.addressFa)}
                </p>
              </div>
            </div>

            <div className="card flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-xl">
                📞
              </div>
              <div>
                <h3 className="font-semibold text-teal">{t('Phone', 'تلفن')}</h3>
                <p className="mt-1 text-sm text-clinic-muted" dir="ltr">
                  {CLINIC_INFO.phone}
                </p>
              </div>
            </div>

            <div className="card flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-xl">
                ✉️
              </div>
              <div>
                <h3 className="font-semibold text-teal">{t('Email', 'ایمیل')}</h3>
                <p className="mt-1 text-sm text-clinic-muted">{CLINIC_INFO.email}</p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-card">
            <iframe
              title={t('Clinic Location', 'موقعیت کلینیک')}
              src={CLINIC_INFO.mapEmbedUrl}
              className="h-80 w-full border-0 lg:h-full lg:min-h-[360px]"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
