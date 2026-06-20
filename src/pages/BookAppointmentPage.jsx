import { useState } from 'react';
import { format } from 'date-fns';
import { useLanguage } from '../context/LanguageContext';
import { saveAppointment } from '../utils/storage';
import { generateAppointmentCode } from '../utils/formatters';
import BookingProgress from '../components/booking/BookingProgress';
import StepPatientInfo from '../components/booking/StepPatientInfo';
import StepService from '../components/booking/StepService';
import StepDoctor from '../components/booking/StepDoctor';
import StepDateTime from '../components/booking/StepDateTime';
import StepPriceSummary from '../components/booking/StepPriceSummary';
import StepPayment from '../components/booking/StepPayment';
import StepSuccess from '../components/booking/StepSuccess';

const INITIAL_FORM = {
  patientName: '',
  phone: '',
  nationalId: '',
  service: '',
  doctorId: '',
  date: null,
  time: '',
};

export default function BookAppointmentPage() {
  const { t, isRtl } = useLanguage();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [completedAppointment, setCompletedAppointment] = useState(null);

  function updateField(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function handlePay(price) {
    const appointment = {
      id: generateAppointmentCode(),
      patientName: formData.patientName,
      phone: formData.phone,
      nationalId: formData.nationalId,
      doctorId: formData.doctorId,
      service: formData.service,
      date: format(formData.date, 'yyyy-MM-dd'),
      time: formData.time,
      price,
      status: 'confirmed',
      paid: true,
      createdAt: new Date().toISOString(),
    };

    saveAppointment(appointment);
    setCompletedAppointment(appointment);
    setStep(7);
  }

  return (
    <div className="bg-clinic-gray py-12 md:py-16">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <div className={`mb-8 text-center ${isRtl ? 'font-persian' : ''}`}>
          <h1 className="text-3xl font-bold text-teal md:text-4xl">
            {t('Book an Appointment', 'رزرو نوبت')}
          </h1>
          <p className="mt-2 text-clinic-muted">
            {t('Complete the steps below to schedule your visit.', 'مراحل زیر را برای رزرو ویزیت تکمیل کنید.')}
          </p>
        </div>

        <div className="card">
          <BookingProgress currentStep={step} />

          {step === 1 && (
            <StepPatientInfo
              formData={formData}
              onChange={updateField}
              onNext={() => setStep(2)}
            />
          )}
          {step === 2 && (
            <StepService
              selectedService={formData.service}
              onSelect={(service) => updateField('service', service)}
              onNext={() => setStep(3)}
              onBack={() => setStep(1)}
            />
          )}
          {step === 3 && (
            <StepDoctor
              service={formData.service}
              selectedDoctorId={formData.doctorId}
              onSelect={(doctorId) => updateField('doctorId', doctorId)}
              onNext={() => setStep(4)}
              onBack={() => setStep(2)}
            />
          )}
          {step === 4 && (
            <StepDateTime
              doctorId={formData.doctorId}
              selectedDate={formData.date}
              selectedTime={formData.time}
              onDateChange={(date) => {
                updateField('date', date);
                updateField('time', '');
              }}
              onTimeChange={(time) => updateField('time', time)}
              onNext={() => setStep(5)}
              onBack={() => setStep(3)}
            />
          )}
          {step === 5 && (
            <StepPriceSummary
              formData={formData}
              onNext={() => setStep(6)}
              onBack={() => setStep(4)}
            />
          )}
          {step === 6 && (
            <StepPayment
              formData={formData}
              onPay={handlePay}
              onBack={() => setStep(5)}
            />
          )}
          {step === 7 && completedAppointment && (
            <StepSuccess appointment={completedAppointment} />
          )}
        </div>
      </div>
    </div>
  );
}
