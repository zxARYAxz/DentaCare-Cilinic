import { addMinutes, parse, format, getDay } from 'date-fns';
import { DAY_LABELS } from '../data/services';

const DAY_INDEX_MAP = {
  6: 'Sat',
  0: 'Sun',
  1: 'Mon',
  2: 'Tue',
  3: 'Wed',
  4: 'Thu',
  5: 'Fri',
};

export function getDayKeyFromDate(date) {
  return DAY_INDEX_MAP[getDay(date)];
}

export function isDoctorWorkingOnDate(doctor, date) {
  const dayKey = getDayKeyFromDate(date);
  if (dayKey === 'Fri') return false;
  return doctor.workingDays.includes(dayKey);
}

export function generateTimeSlots(doctor, date) {
  if (!isDoctorWorkingOnDate(doctor, date)) return [];

  const { start, end } = doctor.workingHours;
  const dayKey = getDayKeyFromDate(date);

  let slotEnd = end;
  if (dayKey === 'Thu') {
    slotEnd = '14:00';
  }

  const slots = [];
  let current = parse(start, 'HH:mm', date);
  const endTime = parse(slotEnd, 'HH:mm', date);

  while (current < endTime) {
    const next = addMinutes(current, 30);
    if (next <= endTime) {
      slots.push(format(current, 'HH:mm'));
    }
    current = next;
  }

  return slots;
}

export function getSlotAvailability(doctorId, date, bookedAppointments) {
  const bookedTimes = new Set(
    bookedAppointments
      .filter((a) => a.doctorId === doctorId && a.date === date && a.status !== 'cancelled')
      .map((a) => a.time)
  );

  return bookedTimes;
}

export function formatWorkingDays(doctor, lang = 'en') {
  return doctor.workingDays
    .map((d) => (lang === 'fa' ? DAY_LABELS[d].fa : DAY_LABELS[d].en))
    .join(lang === 'fa' ? '، ' : ', ');
}

export function formatWorkingHours(doctor, lang = 'en') {
  const { start, end } = doctor.workingHours;
  if (lang === 'fa') {
    return `${start} – ${end}`;
  }
  return `${start} – ${end}`;
}
