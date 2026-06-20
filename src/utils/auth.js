import { STAFF_ACCOUNTS, STORAGE_KEYS } from '../config/staffAccounts';
import { getItem, setItem } from './storage';

export function loginStaff(email, password) {
  const account = STAFF_ACCOUNTS.find(
    (a) => a.email === email.trim().toLowerCase() && a.password === password
  );

  if (!account) return null;

  const session = {
    email: account.email,
    name: account.name,
    role: account.role,
    loggedInAt: new Date().toISOString(),
  };

  setItem(STORAGE_KEYS.staffSession, session);
  return session;
}

export function logoutStaff() {
  localStorage.removeItem(STORAGE_KEYS.staffSession);
}

export function getStaffSession() {
  return getItem(STORAGE_KEYS.staffSession);
}

export function isStaffAuthenticated() {
  return Boolean(getStaffSession());
}
