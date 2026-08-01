import React from 'react';
import { Phone, MessageSquare, MapPin, Calendar, Shield, ArrowUp } from 'lucide-react';
import { A1CLogo } from './A1CLogo';

interface FooterProps {
  onOpenSchedule: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSchedule }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050507] border-t border-zinc-800 text-zinc-400 font-sans relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-zinc-800/80">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <A1CLogo size="lg" variant="light" showTagline />
            <p className="text-sm text-zinc-300 max-w-sm leading-relaxed pt-2">
              Taking Your Sweet Ride To The Next Level. Professional mobile auto repair and detailing brought directly to you in Granbury, TX and surrounding areas.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href="tel:6822399475"
                className="px-4 py-2 rounded bg-zinc-900 border border-zinc-700 text-white hover:bg-zinc-800 transition-colors font-anton text-xs uppercase tracking-wider flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-zinc-300" />
                <span>Call (682) 239-9475</span>
              </a>
              <button
                onClick={onOpenSchedule}
                className="px-4 py-2 rounded bg-white text-black font-anton text-xs uppercase tracking-wider hover:bg-zinc-200 transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5 text-black" />
                <span>Book Service</span>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-anton text-base text-white uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Mobile Auto Repair</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Mobile Detailing</a></li>
              <li><a href="#memberships" className="hover:text-white transition-colors">VIP Care Memberships</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About A1C Auto</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact & Service Area</a></li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-anton text-base text-white uppercase tracking-wider">
              Service Area & Contact
            </h4>
            <div className="space-y-2 text-sm text-zinc-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                <span>3612 Broken Bow Dr<br/>Granbury, TX 76048<br/><span className="text-zinc-500 text-xs">Mobile Service Available in Surrounding Communities</span></span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
                <a href="tel:6822399475" className="hover:underline font-bold text-white">(682) 239-9475</a>
              </p>
              <p className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-zinc-400 shrink-0" />
                <a href="sms:6822399475" className="hover:underline text-zinc-300">SMS Direct Dispatch Available</a>
              </p>
              <div className="pt-2 text-xs text-zinc-400 border-t border-zinc-800/80">
                <span>Hours: Mon - Sat: 7:30 AM - 6:00 PM</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>© {new Date().getFullYear()} A1C Auto Services. All rights reserved. Granbury, Texas.</p>
          
          <button
            onClick={scrollToTop}
            className="p-2 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5 font-anton uppercase text-[11px] cursor-pointer"
          >
            <span>Back To Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
