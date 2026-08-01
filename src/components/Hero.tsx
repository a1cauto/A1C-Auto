import React from 'react';
import { Calendar, Phone, CheckCircle, MapPin, Sparkles, Wrench } from 'lucide-react';
import { A1CLogo } from './A1CLogo';

interface HeroProps {
  onOpenSchedule: (initialService?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenSchedule }) => {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#09090b]">
      {/* Background Hero Image with High Contrast Gradients */}
      <div className="absolute inset-0 z-0 opacity-40">
        <img
          src="/src/assets/images/hero_mobile_mechanic_1785613161309.jpg"
          alt="A1C Auto Services Mobile Repair and Detailing"
          className="w-full h-full object-cover object-center filter grayscale contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-[#09090b]/90" />
      </div>

      {/* Carbon grid texture overlay */}
      <div className="absolute inset-0 z-0 bg-carbon opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy Column */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Prominent Brand Logo & Location Badge Lockup */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <A1CLogo size="xl" variant="light" showTagline={false} />
              <div className="hidden sm:block h-12 w-px bg-zinc-800" />
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-700 text-xs font-semibold uppercase tracking-widest text-zinc-300 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Granbury, TX & Surrounding Areas</span>
              </div>
            </div>

            {/* Hero Main Headline in Anton Bold */}
            <h1 className="font-anton text-4xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight uppercase text-white">
              Taking Your <br />
              <span className="text-gradient-silver underline decoration-zinc-700 underline-offset-8">
                Sweet Ride
              </span>{' '}
              <br />
              To The Next Level
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-zinc-300 max-w-2xl font-sans leading-relaxed">
              Professional mobile auto repair and detailing brought directly to you. Quality workmanship, honest service, and convenient vehicle care without the shop wait.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <button
                onClick={() => onOpenSchedule()}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded bg-white text-black hover:bg-zinc-200 transition-all font-anton text-lg tracking-wider uppercase shadow-xl shadow-white/10 active:scale-95 cursor-pointer group"
              >
                <Calendar className="w-5 h-5 text-black group-hover:scale-110 transition-transform" />
                <span>Schedule Service</span>
              </button>

              <a
                href="tel:6822399475"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded bg-zinc-900 border border-zinc-700 text-white hover:bg-zinc-800 transition-all font-anton text-lg tracking-wider uppercase text-center active:scale-95"
              >
                <Phone className="w-5 h-5 text-zinc-300" />
                <span>Call (682) 239-9475</span>
              </a>
            </div>

            {/* Feature Checkmarks Bar */}
            <div className="pt-6 border-t border-zinc-800/80 w-full grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-semibold text-zinc-300 uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-zinc-200 shrink-0" />
                <span>We Come To You</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-zinc-200 shrink-0" />
                <span>Certified Mechanics</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <CheckCircle className="w-4 h-4 text-zinc-200 shrink-0" />
                <span>Honest Pricing</span>
              </div>
            </div>

          </div>

          {/* Hero Side Preview Box / Quick Dispatch Card */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-[#111114]/90 border border-zinc-800 rounded-xl p-6 sm:p-8 shadow-2xl backdrop-blur-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-6">
                <div>
                  <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block">Immediate Service</span>
                  <h3 className="font-anton text-2xl text-white tracking-wide uppercase">Request Mobile Visit</h3>
                </div>
                <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center text-white">
                  <Wrench className="w-5 h-5" />
                </div>
              </div>

              {/* Quick Service Selection Shortcuts */}
              <div className="space-y-3">
                <button
                  onClick={() => onOpenSchedule('repair')}
                  className="w-full text-left p-3.5 rounded bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded bg-black text-white">
                      <Wrench className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-anton text-sm text-white uppercase tracking-wider">Mobile Auto Repair</h4>
                      <p className="text-xs text-zinc-400">Diagnostics, Brakes, Oil, Batteries & Engine</p>
                    </div>
                  </div>
                  <span className="text-xs font-anton text-zinc-400 group-hover:text-white uppercase">Book &rarr;</span>
                </button>

                <button
                  onClick={() => onOpenSchedule('detailing')}
                  className="w-full text-left p-3.5 rounded bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded bg-black text-white">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-anton text-sm text-white uppercase tracking-wider">Mobile Detailing</h4>
                      <p className="text-xs text-zinc-400">Foam Washes, Leather Cleaning & Full Details</p>
                    </div>
                  </div>
                  <span className="text-xs font-anton text-zinc-400 group-hover:text-white uppercase">Book &rarr;</span>
                </button>

                <button
                  onClick={() => onOpenSchedule('membership')}
                  className="w-full text-left p-3.5 rounded bg-gradient-to-r from-zinc-900 to-zinc-950 hover:to-zinc-900 border border-zinc-700/80 transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded bg-white text-black font-anton text-xs font-bold">
                      A1C
                    </div>
                    <div>
                      <h4 className="font-anton text-sm text-white uppercase tracking-wider">Care Memberships</h4>
                      <p className="text-xs text-zinc-400">Monthly Maintenance & VIP Member Discounts</p>
                    </div>
                  </div>
                  <span className="text-xs font-anton text-white uppercase">View &rarr;</span>
                </button>
              </div>

              {/* Service Area Quick Note */}
              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                  Serving Granbury, Pecan Plantation & Surrounding
                </span>
                <a href="tel:6822399475" className="font-anton text-white hover:underline">
                  (682) 239-9475
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
