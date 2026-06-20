import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { getDoctorById } from '../../utils/storage';
import { formatPrice } from '../../utils/formatters';
import {
  validateCardNumber,
  validateExpiry,
  validateCVV,
  formatCardNumber,
  formatExpiry,
} from '../../utils/payment';

export default function StepPayment({ formData, onPay, onBack }) {
  const { t, isRtl } = useLanguage();
  const doctor = getDoctorById(formData.doctorId);
  const price = doctor?.fees[formData.service] || 0;

  const [card, setCard] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
  });
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);

  function validate() {
    const newErrors = {};
    if (!validateCardNumber(card.number)) {
      newErrors.number = t('Invalid card number', 'شماره کارت نامعتبر است');
    }
    if (!card.name.trim()) {
      newErrors.name = t('Name on card is required', 'نام روی کارت الزامی است');
    }
    if (!validateExpiry(card.expiry)) {
      newErrors.expiry = t('Invalid expiry (MM/YY)', 'تاریخ انقضا نامعتبر (MM/YY)');
    }
    if (!validateCVV(card.cvv)) {
      newErrors.cvv = t('Invalid CVV', 'CVV نامعتبر است');
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handlePay(e) {
    e.preventDefault();
    if (!validate()) return;

    setProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setProcessing(false);
    onPay(price);
  }

  return (
    <div className={isRtl ? 'font-persian' : ''}>
      <h2 className="text-2xl font-bold text-teal">{t('Payment', 'پرداخت')}</h2>
      <p className="mt-2 text-sm text-clinic-muted">
        {t('Enter your card details to complete the booking.', 'اطلاعات کارت خود را برای تکمیل رزرو وارد کنید.')}
      </p>

      <div className="mt-4 rounded-lg bg-amber-50 px-4 py-3 text-xs text-amber-800">
        {t(
          'This is a simulated payment. No real charges will be made.',
          'این یک پرداخت شبیه‌سازی شده است. هیچ مبلغ واقعی کسر نمی‌شود.'
        )}
      </div>

      <div className="mt-6 rounded-xl bg-gradient-to-br from-teal to-teal-dark p-6 text-white shadow-card">
        <div className="text-xs uppercase tracking-wider text-white/70">
          {t('Amount Due', 'مبلغ قابل پرداخت')}
        </div>
        <div className="mt-1 text-3xl font-bold">{formatPrice(price, isRtl ? 'fa' : 'en')}</div>
      </div>

      <form onSubmit={handlePay} className="card mt-6 space-y-5">
        <div>
          <label className="label-field" htmlFor="cardNumber">
            {t('Card Number', 'شماره کارت')}
          </label>
          <input
            id="cardNumber"
            type="text"
            className="input-field font-mono"
            dir="ltr"
            value={card.number}
            onChange={(e) => setCard({ ...card, number: formatCardNumber(e.target.value) })}
            placeholder="1234 5678 9012 3456"
            maxLength={19}
          />
          {errors.number && <p className="mt-1 text-xs text-red-500">{errors.number}</p>}
        </div>

        <div>
          <label className="label-field" htmlFor="cardName">
            {t('Name on Card', 'نام روی کارت')}
          </label>
          <input
            id="cardName"
            type="text"
            className="input-field"
            value={card.name}
            onChange={(e) => setCard({ ...card, name: e.target.value })}
            placeholder={t('John Doe', 'نام دارنده کارت')}
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label-field" htmlFor="expiry">
              {t('Expiry', 'انقضا')}
            </label>
            <input
              id="expiry"
              type="text"
              className="input-field font-mono"
              dir="ltr"
              value={card.expiry}
              onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })}
              placeholder="MM/YY"
              maxLength={5}
            />
            {errors.expiry && <p className="mt-1 text-xs text-red-500">{errors.expiry}</p>}
          </div>
          <div>
            <label className="label-field" htmlFor="cvv">
              CVV
            </label>
            <input
              id="cvv"
              type="password"
              className="input-field font-mono"
              dir="ltr"
              value={card.cvv}
              onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
              placeholder="123"
              maxLength={4}
            />
            {errors.cvv && <p className="mt-1 text-xs text-red-500">{errors.cvv}</p>}
          </div>
        </div>

        <div className="flex gap-4 pt-2">
          <button type="button" onClick={onBack} className="btn-secondary" disabled={processing}>
            {t('Back', 'بازگشت')}
          </button>
          <button type="submit" className="btn-gold flex-1" disabled={processing}>
            {processing ? t('Processing...', 'در حال پردازش...') : t('Pay Now', 'پرداخت')}
          </button>
        </div>
      </form>
    </div>
  );
}
