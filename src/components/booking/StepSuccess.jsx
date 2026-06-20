import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { getDoctorById } from '../../utils/storage';
import AppointmentCard from './AppointmentCard';

export default function StepSuccess({ appointment }) {
  const { t, isRtl } = useLanguage();
  const doctor = getDoctorById(appointment.doctorId);

  return (
    <div className={`text-center ${isRtl ? 'font-persian' : ''}`}>
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl text-emerald-600">
        ✓
      </div>
      <h2 className="text-2xl font-bold text-teal">
        {t('Appointment Booked Successfully!', 'نوبت با موفقیت ثبت شد!')}
      </h2>
      <p className="mt-2 text-sm text-clinic-muted">
        {t(
          'Your appointment has been confirmed. You can print your appointment card below.',
          'نوبت شما تأیید شد. می‌توانید کارت نوبت خود را در زیر چاپ کنید.'
        )}
      </p>

      <div className="mt-10">
        <AppointmentCard appointment={appointment} doctor={doctor} />
      </div>

      <Link to="/" className="btn-secondary no-print mt-8 inline-flex">
        {t('Back to Home', 'بازگشت به خانه')}
      </Link>
    </div>
  );
}
