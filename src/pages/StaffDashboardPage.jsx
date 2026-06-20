import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { getStaffSession, logoutStaff } from '../utils/auth';
import { CLINIC_INFO } from '../config/staffAccounts';
import StatsCards from '../components/staff/StatsCards';
import AppointmentsTable from '../components/staff/AppointmentsTable';
import CalendarView from '../components/staff/CalendarView';

export default function StaffDashboardPage() {
  const { t, isRtl } = useLanguage();
  const navigate = useNavigate();
  const session = getStaffSession();
  const [activeTab, setActiveTab] = useState('list');
  const [refreshKey, setRefreshKey] = useState(0);

  function handleLogout() {
    logoutStaff();
    navigate('/staff/login');
  }

  function handleRefresh() {
    setRefreshKey((k) => k + 1);
  }

  const tabs = [
    { id: 'list', label: t('Appointments List', 'لیست نوبت‌ها') },
    { id: 'calendar', label: t('Calendar View', 'نمای تقویم') },
  ];

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen bg-clinic-gray">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <div className={`flex items-center gap-3 ${isRtl ? 'font-persian' : ''}`}>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal text-sm font-bold text-white">
              DC
            </div>
            <div>
              <h1 className="font-bold text-teal">
                {t('Staff Dashboard', 'پنل کارکنان')}
              </h1>
              <p className="text-xs text-clinic-muted">
                {t(CLINIC_INFO.nameEn, CLINIC_INFO.nameFa)} · {session?.name}
              </p>
            </div>
          </div>
          <button type="button" onClick={handleLogout} className="btn-secondary text-sm">
            {t('Logout', 'خروج')}
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <StatsCards key={refreshKey} />

        <div className="mt-8 flex gap-2 border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'border-teal text-teal'
                  : 'border-transparent text-clinic-muted hover:text-teal'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {activeTab === 'list' && (
            <AppointmentsTable refreshKey={refreshKey} onRefresh={handleRefresh} />
          )}
          {activeTab === 'calendar' && <CalendarView refreshKey={refreshKey} />}
        </div>
      </div>
    </div>
  );
}
