import { format, parseISO, isWithinInterval, startOfWeek, endOfWeek, startOfDay, isToday } from 'date-fns';

export function formatPrice(amount, lang = 'en') {
  const formatted = Number(amount).toLocaleString('en-US');
  return lang === 'fa' ? `${formatted} تومان` : `${formatted} Tomans`;
}

export function formatDate(dateStr, lang = 'en') {
  const date = typeof dateStr === 'string' ? parseISO(dateStr) : dateStr;
  if (lang === 'fa') {
    return new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  }
  return format(date, 'MMMM d, yyyy');
}

export function formatTime(timeStr) {
  return timeStr;
}

export function generateAppointmentCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i += 1) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `APT-${code}`;
}

export function getWeekRange(referenceDate = new Date()) {
  return {
    start: startOfWeek(referenceDate, { weekStartsOn: 6 }),
    end: endOfWeek(referenceDate, { weekStartsOn: 6 }),
  };
}

export function isDateInRange(dateStr, startDate, endDate) {
  if (!startDate && !endDate) return true;
  const date = parseISO(dateStr);
  if (startDate && endDate) {
    return isWithinInterval(date, { start: startOfDay(startDate), end: startOfDay(endDate) });
  }
  if (startDate) return date >= startOfDay(startDate);
  if (endDate) return date <= startOfDay(endDate);
  return true;
}

export function isAppointmentToday(dateStr) {
  return isToday(parseISO(dateStr));
}

export function getStatusLabel(status, lang = 'en') {
  const labels = {
    pending: { en: 'Pending', fa: 'در انتظار' },
    confirmed: { en: 'Confirmed', fa: 'تأیید شده' },
    cancelled: { en: 'Cancelled', fa: 'لغو شده' },
  };
  return labels[status]?.[lang] || status;
}

export function getStatusColor(status) {
  const colors = {
    pending: 'bg-amber-100 text-amber-800',
    confirmed: 'bg-emerald-100 text-emerald-800',
    cancelled: 'bg-red-100 text-red-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}
