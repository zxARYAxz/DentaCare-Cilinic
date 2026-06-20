import { useMemo } from 'react';
import { isToday, parseISO, isWithinInterval } from 'date-fns';
import { useLanguage } from '../../context/LanguageContext';
import { getAppointments } from '../../utils/storage';
import { formatPrice, getWeekRange } from '../../utils/formatters';

export default function StatsCards() {
  const { t, lang } = useLanguage();
  const appointments = getAppointments();

  const stats = useMemo(() => {
    const { start, end } = getWeekRange();
    const todayCount = appointments.filter(
      (a) => a.status !== 'cancelled' && isToday(parseISO(a.date))
    ).length;

    const weekAppointments = appointments.filter(
      (a) =>
        a.status !== 'cancelled' &&
        isWithinInterval(parseISO(a.date), { start, end })
    );

    const weekRevenue = weekAppointments
      .filter((a) => a.paid)
      .reduce((sum, a) => sum + a.price, 0);

    const cancelledCount = appointments.filter((a) => a.status === 'cancelled').length;

    return { todayCount, weekCount: weekAppointments.length, weekRevenue, cancelledCount };
  }, [appointments]);

  const cards = [
    {
      label: t("Today's Appointments", 'نوبت‌های امروز'),
      value: stats.todayCount,
      icon: '📅',
      color: 'bg-teal/10 text-teal',
    },
    {
      label: t('This Week', 'این هفته'),
      value: stats.weekCount,
      icon: '📊',
      color: 'bg-blue-50 text-blue-700',
    },
    {
      label: t('Weekly Revenue', 'درآمد هفتگی'),
      value: formatPrice(stats.weekRevenue, lang),
      icon: '💰',
      color: 'bg-gold/10 text-gold-dark',
    },
    {
      label: t('Cancelled', 'لغو شده'),
      value: stats.cancelledCount,
      icon: '❌',
      color: 'bg-red-50 text-red-600',
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <div key={card.label} className="card flex items-center gap-4">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${card.color}`}>
            {card.icon}
          </div>
          <div>
            <div className="text-xs text-clinic-muted">{card.label}</div>
            <div className="text-xl font-bold text-clinic-text">{card.value}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
