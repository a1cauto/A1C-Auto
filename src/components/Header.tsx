import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Calendar, MapPin, Menu, X, Shield, ChevronRight } from 'lucide-react';
import { A1CLogo } from './A1CLogo';

interface HeaderProps {
  onOpenSchedule: (initialService?: string) => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSchedule, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Memberships', href: '#memberships' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
      {/* Top Info Bar */}
      <div className="bg-[#050506] border-b border-zinc-800/80 text-xs text-zinc-300 py-1.5 px-4 sm:px-8 font-sans">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 text-zinc-300">
            <div className="flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-zinc-400" />
              <span>Granbury, TX & Surrounding Areas</span>
            </div>
            <span className="hidden md:inline text-zinc-700">•</span>
            <div className="hidden md:flex items-center gap-1.5 text-zinc-300">
              <Shield className="w-3.5 h-3.5 text-zinc-400" />
              <span>Certified Mobile Repair & Detailing</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="tel:6822399475"
              className="flex items-center gap-1.5 hover:text-white transition-colors font-semibold tracking-wide text-zinc-200"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>(682) 239-9475</span>
            </a>
            <span className="text-zinc-700">|</span>
            <a
              href="sms:6822399475?body=Hi%20A1C%20Auto%20Services%2C%20I%20would%20like%20to%20inquire%20about%20mobile%20service."
              className="flex items-center gap-1.5 hover:text-white transition-colors font-medium text-zinc-400 hover:text-zinc-200"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Text Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`px-4 sm:px-8 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0a0a0c]/95 backdrop-blur-md py-3 shadow-2xl border-b border-zinc-800'
            : 'bg-[#0d0d0f]/80 backdrop-blur-sm py-4 border-b border-zinc-800/50'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="group flex items-center gap-2 focus:outline-none">
            <A1CLogo size="md" variant="light" />
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`font-anton text-sm tracking-wider uppercase transition-colors relative py-1 ${
                    isActive
                      ? 'text-white font-bold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:6822399475"
              className="inline-flex items-center gap-2 px-4 py-2 rounded border border-zinc-700 text-white hover:bg-zinc-800 transition-all font-anton text-xs tracking-wider uppercase"
            >
              <Phone className="w-3.5 h-3.5 text-zinc-300" />
              <span>(682) 239-9475</span>
            </a>
            <button
              onClick={() => onOpenSchedule()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-white text-black hover:bg-zinc-200 transition-all font-anton text-sm tracking-wider uppercase shadow-lg shadow-white/10 active:scale-95 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-black" />
              <span>Schedule Service</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[98px] bg-[#0c0c0e] border-b border-zinc-800 shadow-2xl p-6 flex flex-col gap-5 z-50 animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-anton text-lg tracking-wider uppercase text-zinc-200 hover:text-white py-2 border-b border-zinc-800/60 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-zinc-500" />
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSchedule();
              }}
              className="w-full py-3 rounded bg-white text-black font-anton text-base tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg"
            >
              <Calendar className="w-5 h-5" />
              <span>Schedule Mobile Service</span>
            </button>

            <a
              href="tel:6822399475"
              className="w-full py-3 rounded bg-zinc-900 border border-zinc-700 text-white font-anton text-base tracking-wider uppercase flex items-center justify-center gap-2 text-center"
            >
              <Phone className="w-5 h-5 text-zinc-300" />
              <span>Call (682) 239-9475</span>
            </a>

            <a
              href="sms:6822399475?body=Hi%20A1C%20Auto%20Services%2C%20I%20would%20like%20to%20book%20a%20mobile%20service."
              className="w-full py-3 rounded bg-zinc-950 border border-zinc-800 text-zinc-300 font-anton text-sm tracking-wider uppercase flex items-center justify-center gap-2 text-center"
            >
              <MessageSquare className="w-4 h-4 text-zinc-400" />
              <span>Text Us Directly</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
