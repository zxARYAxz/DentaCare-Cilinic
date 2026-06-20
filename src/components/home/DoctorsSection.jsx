import { useLanguage } from '../../context/LanguageContext';
import { getDoctors } from '../../utils/storage';
import { formatWorkingDays, formatWorkingHours } from '../../utils/slots';

export default function DoctorsSection() {
  const { t, lang, isRtl } = useLanguage();
  const doctors = getDoctors();

  return (
    <section id="doctors" className="bg-clinic-gray py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className={`text-center ${isRtl ? 'font-persian' : ''}`}>
          <h2 className="section-title">{t('Our Doctors', 'پزشکان ما')}</h2>
          <p className="section-subtitle mx-auto">
            {t(
              'Meet our team of experienced specialists dedicated to your oral health.',
              'با تیم متخصص و با تجربه ما که متعهد به سلامت دهان و دندان شماست آشنا شوید.'
            )}
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((doctor) => (
            <article key={doctor.id} className="card group overflow-hidden p-0">
              <div className="relative overflow-hidden">
                <img
                  src={doctor.avatar}
                  alt={lang === 'fa' ? doctor.nameFa : doctor.name}
                  className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-teal/90 to-transparent p-4">
                  <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-white">
                    {doctor.experience} {t('Years', 'سال')}
                  </span>
                </div>
              </div>
              <div className={`p-5 ${isRtl ? 'font-persian text-right' : ''}`}>
                <h3 className="text-lg font-bold text-teal">
                  {lang === 'fa' ? doctor.nameFa : doctor.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-gold">
                  {lang === 'fa' ? doctor.specialtyFa : doctor.specialty}
                </p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-clinic-muted">
                  {lang === 'fa' ? doctor.bioFa : doctor.bio}
                </p>
                <div className="mt-4 space-y-1 border-t border-gray-100 pt-4 text-xs text-clinic-muted">
                  <div className="flex items-start gap-2">
                    <span>📅</span>
                    <span>{formatWorkingDays(doctor, lang)}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span>🕐</span>
                    <span>{formatWorkingHours(doctor, lang)}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
