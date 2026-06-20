import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { useLanguage } from '../../context/LanguageContext';

export default function Layout() {
  const { isRtl } = useLanguage();

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
