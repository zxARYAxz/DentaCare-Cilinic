import Hero from '../components/home/Hero';
import DoctorsSection from '../components/home/DoctorsSection';
import ServicesSection from '../components/home/ServicesSection';
import WorkingHoursSection from '../components/home/WorkingHoursSection';
import ContactSection from '../components/home/ContactSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <DoctorsSection />
      <ServicesSection />
      <WorkingHoursSection />
      <ContactSection />
    </>
  );
}
