import { useState, useMemo } from 'react';
import Calendar from 'react-calendar';
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
} from 'date-fns';
import 'react-calendar/dist/Calendar.css';
import { useLanguage } from '../../context/LanguageContext';
import { getAppointments, getDoctors } from '../../utils/storage';
import { getServiceName } from '../../data/services';
import { formatPrice, getStatusLabel, getStatusColor } from '../../utils/formatters';

export default function CalendarView({ refreshKey }) {
  const { t, lang } = useLanguage();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMonth, setViewMonth] = useState(new Date());

  const appointments = useMemo(() => getAppointments(), [refreshKey]);

  const appointmentCounts = useMemo(() => {
    const monthStart = startOfMonth(viewMonth);
    const monthEnd = endOfMonth(viewMonth);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
    const counts = {};

    days.forEach((day) => {
      const dateStr = format(day, 'yyyy-MM-dd');
      counts[dateStr] = appointments.filter(
        (a) => a.date === dateStr && a.status !== 'cancelled'
      ).length;
    });

    return counts;
  }, [appointments, viewMonth]);

  const dayAppointments = useMemo(() => {
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    return appointments
      .filter((a) => a.date === dateStr)
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [appointments, selectedDate]);

  const doctors = getDoctors();

  function tileContent({ date, view }) {
    if (view !== 'month') return null;
    const dateStr = format(date, 'yyyy-MM-dd');
    const count = appointmentCounts[dateStr] || 0;
    if (count === 0) return null;
    return (
      <div className="mt-1 text-center">
        <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-teal px-1 text-[10px] font-bold text-white">
          {count}
        </span>
      </div>
    );
  }

  function getDoctorName(doctorId) {
    const doctor = doctors.find((d) => d.id === doctorId);
    return doctor ? (lang === 'fa' ? doctor.nameFa : doctor.name) : doctorId;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <Calendar
          onChange={setSelectedDate}
          value={selectedDate}
          onActiveStartDateChange={({ activeStartDate }) => setViewMonth(activeStartDate)}
          tileContent={tileContent}
        />
      </div>

      <div className="lg:col-span-2">
        <div className="card sticky top-24">
          <h3 className="mb-4 font-bold text-teal">
            {t('Appointments for', 'نوبت‌های')}
            {' '}
            {format(selectedDate, 'MMMM d, yyyy')}
          </h3>

          {dayAppointments.length === 0 ? (
            <p className="text-sm text-clinic-muted">
              {t('No appointments on this day.', 'در این روز نوبتی وجود ندارد.')}
            </p>
          ) : (
            <ul className="max-h-[400px] space-y-3 overflow-y-auto">
              {dayAppointments.map((apt) => (
                <li
                  key={apt.id}
                  className="rounded-lg border border-gray-100 p-3 hover:border-teal/20"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-teal">{apt.time}</span>
                    <span className={`rounded-full px-2 py-0.5 text-xs ${getStatusColor(apt.status)}`}>
                      {getStatusLabel(apt.status, lang)}
                    </span>
                  </div>
                  <div className="mt-2 text-sm font-medium">{apt.patientName}</div>
                  <div className="text-xs text-clinic-muted">
                    {getDoctorName(apt.doctorId)} · {getServiceName(apt.service, lang)}
                  </div>
                  <div className="mt-1 text-xs font-medium text-gold">
                    {formatPrice(apt.price, lang)}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
