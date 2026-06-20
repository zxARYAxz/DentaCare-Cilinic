import { STORAGE_KEYS } from '../config/staffAccounts';
import { SEED_DOCTORS } from '../data/seedDoctors';

export function getItem(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function setItem(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function initializeStorage() {
  const doctors = getItem(STORAGE_KEYS.doctors);
  if (!doctors || doctors.length === 0) {
    setItem(STORAGE_KEYS.doctors, SEED_DOCTORS);
  }

  const appointments = getItem(STORAGE_KEYS.appointments);
  if (!appointments) {
    setItem(STORAGE_KEYS.appointments, []);
  }
}

export function getDoctors() {
  return getItem(STORAGE_KEYS.doctors, SEED_DOCTORS);
}

export function getDoctorById(id) {
  return getDoctors().find((d) => d.id === id);
}

export function getAppointments() {
  return getItem(STORAGE_KEYS.appointments, []);
}

export function saveAppointment(appointment) {
  const appointments = getAppointments();
  appointments.push(appointment);
  setItem(STORAGE_KEYS.appointments, appointments);
  return appointment;
}

export function updateAppointment(id, updates) {
  const appointments = getAppointments();
  const index = appointments.findIndex((a) => a.id === id);
  if (index === -1) return null;
  appointments[index] = { ...appointments[index], ...updates };
  setItem(STORAGE_KEYS.appointments, appointments);
  return appointments[index];
}

export function getAppointmentsForDoctorOnDate(doctorId, date) {
  return getAppointments().filter(
    (a) => a.doctorId === doctorId && a.date === date && a.status !== 'cancelled'
  );
}
