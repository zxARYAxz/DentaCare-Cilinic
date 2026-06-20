import { useMemo } from 'react';
import Calendar from 'react-calendar';
import { format } from 'date-fns';
import 'react-calendar/dist/Calendar.css';
import { useLanguage } from '../../context/LanguageContext';
import { getDoctorById, getAppointments } from '../../utils/storage';
import {
  generateTimeSlots,
  getSlotAvailability,
  isDoctorWorkingOnDate,
} from '../../utils/slots';

export default function StepDateTime({
  doctorId,
  selectedDate,
  selectedTime,
  onDateChange,
  onTimeChange,
  onNext,
  onBack,
}) {
  const { t, isRtl } = useLanguage();
  const doctor = getDoctorById(doctorId);
  const appointments = getAppointments();

  const dateStr = selectedDate ? format(selectedDate, 'yyyy-MM-dd') : null;

  const slots = useMemo(() => {
    if (!selectedDate || !doctor) return [];
    return generateTimeSlots(doctor, selectedDate);
  }, [selectedDate, doctor]);

  const bookedTimes = useMemo(() => {
    if (!dateStr) return new Set();
    return getSlotAvailability(doctorId, dateStr, appointments);
  }, [doctorId, dateStr, appointments]);

  function tileDisabled({ date }) {
    if (!doctor) return true;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (date < today) return true;
    return !isDoctorWorkingOnDate(doctor, date);
  }

  return (
    <div className={isRtl ? 'font-persian' : ''}>
      <h2 className="text-2xl font-bold text-teal">{t('Select Date & Time', 'انتخاب تاریخ و ساعت')}</h2>
      <p className="mt-2 text-sm text-clinic-muted">
        {t('Pick an available date and time slot.', 'تاریخ و ساعت آزاد را انتخاب کنید.')}
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="mb-4 font-semibold text-teal">{t('Calendar', 'تقویم')}</h3>
          <Calendar
            onChange={onDateChange}
            value={selectedDate}
            tileDisabled={tileDisabled}
            minDate={new Date()}
          />
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-teal">
            {t('Available Time Slots', 'ساعات آزاد')}
            {selectedDate && (
              <span className="ml-2 text-sm font-normal text-clinic-muted">
                — {format(selectedDate, 'MMM d, yyyy')}
              </span>
            )}
          </h3>

          {!selectedDate && (
            <p className="text-sm text-clinic-muted">
              {t('Please select a date first.', 'لطفاً ابتدا تاریخ را انتخاب کنید.')}
            </p>
          )}

          {selectedDate && slots.length === 0 && (
            <p className="text-sm text-red-500">
              {t('No slots available on this day.', 'در این روز نوبتی موجود نیست.')}
            </p>
          )}

          {selectedDate && slots.length > 0 && (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {slots.map((slot) => {
                const isBooked = bookedTimes.has(slot);
                const isSelected = selectedTime === slot;

                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={isBooked}
                    onClick={() => onTimeChange(slot)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                      isBooked
                        ? 'cursor-not-allowed bg-red-50 text-red-400 line-through'
                        : isSelected
                          ? 'bg-teal text-white shadow-soft'
                          : 'bg-emerald-50 text-emerald-700 hover:bg-teal hover:text-white'
                    }`}
                  >
                    {isBooked ? t('Booked', 'پر') : slot}
                  </button>
                );
              })}
            </div>
          )}

          <div className="mt-4 flex gap-4 text-xs text-clinic-muted">
            <span className="flex items-center gap-1">
              <span className="inline-block h-3 w-3 rounded bg-emerald-100" />
              {t('Available', 'آزاد')}
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block h-3 w-3 rounded bg-red-50" />
              {t('Fully Booked', 'پر شده')}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8 flex gap-4">
        <button type="button" onClick={onBack} className="btn-secondary">
          {t('Back', 'بازگشت')}
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!selectedDate || !selectedTime}
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          {t('Continue', 'ادامه')}
        </button>
      </div>
    </div>
  );
}
