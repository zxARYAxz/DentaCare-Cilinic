import { useState, useMemo } from 'react';
import { format, parseISO } from 'date-fns';
import { useLanguage } from '../../context/LanguageContext';
import { getAppointments, getDoctors, updateAppointment } from '../../utils/storage';
import { getServiceName, SERVICES, APPOINTMENT_STATUSES } from '../../data/services';
import { formatPrice, getStatusLabel, getStatusColor, isDateInRange } from '../../utils/formatters';
import Modal from '../ui/Modal';
import AppointmentCard from '../booking/AppointmentCard';

export default function AppointmentsTable({ refreshKey, onRefresh }) {
  const { t, lang } = useLanguage();
  const [filters, setFilters] = useState({
    search: '',
    doctorId: '',
    service: '',
    status: '',
    startDate: '',
    endDate: '',
  });
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const doctors = getDoctors();
  const appointments = useMemo(() => {
    return getAppointments()
      .filter((a) => {
        if (filters.search) {
          const q = filters.search.toLowerCase();
          if (
            !a.patientName.toLowerCase().includes(q) &&
            !a.phone.includes(q)
          ) {
            return false;
          }
        }
        if (filters.doctorId && a.doctorId !== filters.doctorId) return false;
        if (filters.service && a.service !== filters.service) return false;
        if (filters.status && a.status !== filters.status) return false;
        if (filters.startDate || filters.endDate) {
          const start = filters.startDate ? parseISO(filters.startDate) : null;
          const end = filters.endDate ? parseISO(filters.endDate) : null;
          if (!isDateInRange(a.date, start, end)) return false;
        }
        return true;
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [filters, refreshKey]);

  function handleStatusChange(id, status) {
    updateAppointment(id, { status });
    onRefresh();
  }

  function getDoctorName(doctorId) {
    const doctor = doctors.find((d) => d.id === doctorId);
    return doctor ? (lang === 'fa' ? doctor.nameFa : doctor.name) : doctorId;
  }

  return (
    <div>
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <input
          type="text"
          placeholder={t('Search name or phone...', 'جستجو نام یا تلفن...')}
          className="input-field"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
        <select
          className="input-field"
          value={filters.doctorId}
          onChange={(e) => setFilters({ ...filters, doctorId: e.target.value })}
        >
          <option value="">{t('All Doctors', 'همه پزشکان')}</option>
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>
              {lang === 'fa' ? d.nameFa : d.name}
            </option>
          ))}
        </select>
        <select
          className="input-field"
          value={filters.service}
          onChange={(e) => setFilters({ ...filters, service: e.target.value })}
        >
          <option value="">{t('All Services', 'همه خدمات')}</option>
          {SERVICES.map((s) => (
            <option key={s.id} value={s.id}>
              {lang === 'fa' ? s.nameFa : s.nameEn}
            </option>
          ))}
        </select>
        <select
          className="input-field"
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">{t('All Statuses', 'همه وضعیت‌ها')}</option>
          {APPOINTMENT_STATUSES.map((s) => (
            <option key={s} value={s}>
              {getStatusLabel(s, lang)}
            </option>
          ))}
        </select>
        <input
          type="date"
          className="input-field"
          value={filters.startDate}
          onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
        />
        <input
          type="date"
          className="input-field"
          value={filters.endDate}
          onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white shadow-soft">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="border-b border-gray-100 bg-clinic-gray">
            <tr>
              <th className="px-4 py-3 font-semibold text-teal">#</th>
              <th className="px-4 py-3 font-semibold text-teal">{t('Patient', 'بیمار')}</th>
              <th className="px-4 py-3 font-semibold text-teal">{t('Phone', 'تلفن')}</th>
              <th className="px-4 py-3 font-semibold text-teal">{t('National ID', 'کد ملی')}</th>
              <th className="px-4 py-3 font-semibold text-teal">{t('Doctor', 'پزشک')}</th>
              <th className="px-4 py-3 font-semibold text-teal">{t('Service', 'خدمت')}</th>
              <th className="px-4 py-3 font-semibold text-teal">{t('Date', 'تاریخ')}</th>
              <th className="px-4 py-3 font-semibold text-teal">{t('Time', 'ساعت')}</th>
              <th className="px-4 py-3 font-semibold text-teal">{t('Amount', 'مبلغ')}</th>
              <th className="px-4 py-3 font-semibold text-teal">{t('Status', 'وضعیت')}</th>
              <th className="px-4 py-3 font-semibold text-teal">{t('Actions', 'عملیات')}</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 && (
              <tr>
                <td colSpan={11} className="px-4 py-12 text-center text-clinic-muted">
                  {t('No appointments found.', 'نوبتی یافت نشد.')}
                </td>
              </tr>
            )}
            {appointments.map((apt, index) => (
              <tr key={apt.id} className="border-b border-gray-50 hover:bg-clinic-gray/50">
                <td className="px-4 py-3 text-clinic-muted">{index + 1}</td>
                <td className="px-4 py-3 font-medium">{apt.patientName}</td>
                <td className="px-4 py-3" dir="ltr">{apt.phone}</td>
                <td className="px-4 py-3" dir="ltr">{apt.nationalId}</td>
                <td className="px-4 py-3">{getDoctorName(apt.doctorId)}</td>
                <td className="px-4 py-3">{getServiceName(apt.service, lang)}</td>
                <td className="px-4 py-3">{format(parseISO(apt.date), 'yyyy-MM-dd')}</td>
                <td className="px-4 py-3">{apt.time}</td>
                <td className="px-4 py-3">{formatPrice(apt.price, lang)}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${getStatusColor(apt.status)}`}>
                    {getStatusLabel(apt.status, lang)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {apt.status === 'pending' && (
                      <button
                        type="button"
                        onClick={() => handleStatusChange(apt.id, 'confirmed')}
                        className="rounded bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-200"
                      >
                        {t('Confirm', 'تأیید')}
                      </button>
                    )}
                    {apt.status !== 'cancelled' && (
                      <button
                        type="button"
                        onClick={() => handleStatusChange(apt.id, 'cancelled')}
                        className="rounded bg-red-100 px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-200"
                      >
                        {t('Cancel', 'لغو')}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedAppointment(apt)}
                      className="rounded bg-teal/10 px-2 py-1 text-xs font-medium text-teal hover:bg-teal/20"
                    >
                      {t('View', 'مشاهده')}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={Boolean(selectedAppointment)}
        onClose={() => setSelectedAppointment(null)}
        title={t('Appointment Details', 'جزئیات نوبت')}
        wide
      >
        {selectedAppointment && (
          <AppointmentCard
            appointment={selectedAppointment}
            doctor={doctors.find((d) => d.id === selectedAppointment.doctorId)}
          />
        )}
      </Modal>
    </div>
  );
}
