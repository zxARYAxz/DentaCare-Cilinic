import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { CLINIC_INFO } from '../../config/staffAccounts';

export default function Header() {
  const { t, toggleLanguage, lang, isRtl } = useLanguage();
  const location = useLocation();

  const navLinks = [
    { to: '/', label: t('Home', 'خانه') },
    { to: '/#doctors', label: t('Our Doctors', 'پزشکان ما') },
    { to: '/#services', label: t('Services', 'خدمات') },
    { to: '/#contact', label: t('Contact', 'تماس') },
    { to: '/book', label: t('Book Appointment', 'رزرو نوبت') },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    if (path.startsWith('/#')) return location.pathname === '/';
    return location.pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal text-lg font-bold text-white shadow-soft">
            DC
          </div>
          <div className={isRtl ? 'font-persian text-right' : ''}>
            <div className="text-lg font-bold text-teal leading-tight">
              {t(CLINIC_INFO.nameEn, CLINIC_INFO.nameFa)}
            </div>
            <div className="text-xs text-clinic-muted">
              {t('Expert Dental Care', 'مراقبت تخصصی دندان')}
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                isActive(link.to)
                  ? 'bg-teal/10 text-teal'
                  : 'text-clinic-muted hover:bg-gray-50 hover:text-teal'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLanguage}
            className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-teal transition-colors hover:bg-teal/5"
          >
            {lang === 'en' ? 'فارسی' : 'EN'}
          </button>
          <Link to="/book" className="btn-primary hidden text-sm sm:inline-flex">
            {t('Book Now', 'رزرو نوبت')}
          </Link>
          <Link
            to="/staff/login"
            className="hidden text-xs text-clinic-muted hover:text-teal md:block"
          >
            {t('Staff', 'کارکنان')}
          </Link>
        </div>
      </div>

      <nav className="flex gap-1 overflow-x-auto border-t border-gray-50 px-4 py-2 lg:hidden">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium ${
              isActive(link.to) ? 'bg-teal/10 text-teal' : 'text-clinic-muted'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
