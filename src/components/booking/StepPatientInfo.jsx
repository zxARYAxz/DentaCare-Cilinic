import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

export default function StepPatientInfo({ formData, onChange, onNext }) {
  const { t, isRtl } = useLanguage();
  const [errors, setErrors] = useState({});

  function validate() {
    const newErrors = {};
    if (!formData.patientName.trim()) {
      newErrors.patientName = t('Name is required', 'نام الزامی است');
    }
    if (!/^09\d{9}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = t('Enter a valid mobile number (09XXXXXXXXX)', 'شماره موبایل معتبر وارد کنید');
    }
    if (!/^\d{10}$/.test(formData.nationalId)) {
      newErrors.nationalId = t('National ID must be 10 digits', 'کد ملی باید ۱۰ رقم باشد');
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (validate()) onNext();
  }

  return (
    <form onSubmit={handleSubmit} className={isRtl ? 'font-persian' : ''}>
      <h2 className="text-2xl font-bold text-teal">{t('Patient Information', 'اطلاعات بیمار')}</h2>
      <p className="mt-2 text-sm text-clinic-muted">
        {t('Please enter your details to book an appointment.', 'لطفاً اطلاعات خود را برای رزرو نوبت وارد کنید.')}
      </p>

      <div className="mt-8 space-y-5">
        <div>
          <label className="label-field" htmlFor="patientName">
            {t('Full Name', 'نام و نام خانوادگی')}
          </label>
          <input
            id="patientName"
            type="text"
            className="input-field"
            value={formData.patientName}
            onChange={(e) => onChange('patientName', e.target.value)}
            placeholder={t('e.g. Ali Rezaei', 'مثال: علی رضایی')}
          />
          {errors.patientName && <p className="mt-1 text-xs text-red-500">{errors.patientName}</p>}
        </div>

        <div>
          <label className="label-field" htmlFor="phone">
            {t('Phone Number', 'شماره موبایل')}
          </label>
          <input
            id="phone"
            type="tel"
            className="input-field"
            dir="ltr"
            value={formData.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            placeholder="09123456789"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
        </div>

        <div>
          <label className="label-field" htmlFor="nationalId">
            {t('National ID', 'کد ملی')}
          </label>
          <input
            id="nationalId"
            type="text"
            className="input-field"
            dir="ltr"
            maxLength={10}
            value={formData.nationalId}
            onChange={(e) => onChange('nationalId', e.target.value.replace(/\D/g, ''))}
            placeholder="1234567890"
          />
          {errors.nationalId && <p className="mt-1 text-xs text-red-500">{errors.nationalId}</p>}
        </div>
      </div>

      <button type="submit" className="btn-primary mt-8">
        {t('Continue', 'ادامه')}
      </button>
    </form>
  );
}
