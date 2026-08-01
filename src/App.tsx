import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { MembershipsSection } from './components/MembershipsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ScheduleModal } from './components/ScheduleModal';
import { FloatingActionBar } from './components/FloatingActionBar';

export default function App() {
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [selectedServiceForModal, setSelectedServiceForModal] = useState<string>('');
  const [activeSection, setActiveSection] = useState('home');

  const handleOpenSchedule = (serviceName?: string) => {
    if (serviceName) {
      setSelectedServiceForModal(serviceName);
    } else {
      setSelectedServiceForModal('');
    }
    setScheduleModalOpen(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'memberships', 'about', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f2f2f2] font-sans selection:bg-[#434343] selection:text-white relative">
      {/* Fixed Navigation Header */}
      <Header
        onOpenSchedule={handleOpenSchedule}
        activeSection={activeSection}
      />

      {/* Main Page Sections */}
      <main>
        <Hero onOpenSchedule={handleOpenSchedule} />
        <ServicesSection onOpenSchedule={handleOpenSchedule} />
        <MembershipsSection onOpenSchedule={handleOpenSchedule} />
        <AboutSection />
        <ContactSection onOpenSchedule={handleOpenSchedule} />
      </main>

      {/* Footer */}
      <Footer onOpenSchedule={() => handleOpenSchedule()} />

      {/* Mobile Floating Action Bar */}
      <FloatingActionBar onOpenSchedule={() => handleOpenSchedule()} />

      {/* Interactive Scheduling & Dispatch Modal */}
      <ScheduleModal
        isOpen={scheduleModalOpen}
        onClose={() => setScheduleModalOpen(false)}
        initialSelection={selectedServiceForModal}
      />
    </div>
  );
}
