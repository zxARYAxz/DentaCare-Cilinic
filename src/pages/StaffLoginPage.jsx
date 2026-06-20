import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { loginStaff } from '../utils/auth';
import { CLINIC_INFO } from '../config/staffAccounts';

export default function StaffLoginPage() {
  const { t, isRtl } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    const session = loginStaff(email, password);
    if (session) {
      navigate('/staff/dashboard');
    } else {
      setError(t('Invalid email or password.', 'ایمیل یا رمز عبور نامعتبر است.'));
    }
  }

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="flex min-h-[70vh] items-center justify-center bg-clinic-gray px-4 py-16">
      <div className={`w-full max-w-md ${isRtl ? 'font-persian' : ''}`}>
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-teal text-lg font-bold text-white">
            DC
          </div>
          <h1 className="text-2xl font-bold text-teal">{t('Staff Login', 'ورود کارکنان')}</h1>
          <p className="mt-2 text-sm text-clinic-muted">
            {t(CLINIC_INFO.nameEn, CLINIC_INFO.nameFa)}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-5">
          {error && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>
          )}

          <div>
            <label className="label-field" htmlFor="email">
              {t('Email', 'ایمیل')}
            </label>
            <input
              id="email"
              type="email"
              className="input-field"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="staff@dentacare.com"
              required
            />
          </div>

          <div>
            <label className="label-field" htmlFor="password">
              {t('Password', 'رمز عبور')}
            </label>
            <input
              id="password"
              type="password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary w-full">
            {t('Sign In', 'ورود')}
          </button>

          <div className="rounded-lg bg-teal/5 px-4 py-3 text-xs text-clinic-muted">
            <p className="font-semibold text-teal">{t('Demo Accounts:', 'حساب‌های آزمایشی:')}</p>
            <p className="mt-1" dir="ltr">staff@dentacare.com / staff123</p>
            <p dir="ltr">admin@dentacare.com / admin456</p>
          </div>
        </form>
      </div>
    </div>
  );
}
