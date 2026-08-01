import React from 'react';
import { Shield, MapPin, Award, Clock, Wrench, HeartHandshake, Phone, CarFront, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#0d0d0f] relative overflow-hidden border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - CSS Flyer Recreation */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-xl overflow-hidden border border-zinc-700 bg-[#0a0a0c] shadow-2xl relative font-sans">
              
              {/* Subtle tech/grid texture background */}
              <div 
                className="absolute inset-0 opacity-[0.02] pointer-events-none" 
                style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 pointer-events-none"></div>
              
              <div className="relative z-10 p-6 sm:p-8 flex flex-col h-full min-h-[600px]">
                {/* Flyer Header */}
                <div className="flex items-center justify-center gap-3 mb-10">
                  <div className="h-px bg-zinc-500/50 flex-1"></div>
                  <h3 className="font-anton text-2xl sm:text-[28px] text-white uppercase tracking-widest text-center italic px-2">
                    Complete Automotive Services
                  </h3>
                  <div className="h-px bg-zinc-500/50 flex-1"></div>
                </div>

                {/* 3 Columns */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-700 mb-12">
                  
                  {/* Repairs */}
                  <div className="flex flex-col items-center pt-6 sm:pt-0 sm:px-2 first:pt-0">
                    <div className="text-zinc-300 mb-3">
                      <Wrench className="w-10 h-10" />
                    </div>
                    <h4 className="font-anton text-lg text-white uppercase tracking-widest mb-5 italic">Repairs</h4>
                    <ul className="text-zinc-300 space-y-2 text-xs sm:text-[13px] w-full max-w-[180px] mx-auto">
                      {['Diagnostics', 'Oil Changes', 'Brakes', 'Suspension', 'Tune-Ups', 'Batteries', 'Alternators', 'Starters'].map((item, i) => (
                        <li key={i} className="flex items-center gap-2.5">
                          <div className="w-1 h-1 rounded-full bg-zinc-400 shrink-0"></div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Detailing */}
                  <div className="flex flex-col items-center pt-8 sm:pt-0 sm:px-2">
                    <div className="text-zinc-300 mb-3 relative">
                      <CarFront className="w-10 h-10" />
                    </div>
                    <h4 className="font-anton text-lg text-white uppercase tracking-widest mb-5 italic">Detailing</h4>
                    <ul className="text-zinc-300 space-y-2 text-xs sm:text-[13px] w-full max-w-[180px] mx-auto">
                      {['Interior Detailing', 'Exterior Wash & Wax', 'Paint Enhancement', 'Ceramic Coatings'].map((item, i) => (
                        <li key={i} className="flex items-center gap-2.5">
                          <div className="w-1 h-1 rounded-full bg-zinc-400 shrink-0"></div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Membership Packages */}
                  <div className="flex flex-col items-center pt-8 sm:pt-0 sm:px-2">
                    <div className="text-zinc-300 mb-3">
                      <Shield className="w-10 h-10" />
                    </div>
                    <h4 className="font-anton text-lg text-white uppercase tracking-widest mb-5 italic text-center leading-tight">
                      Membership<br />Packages
                    </h4>
                    <ul className="text-zinc-300 space-y-3 text-xs sm:text-[13px] w-full max-w-[180px] mx-auto">
                      {['Monthly Vehicle Inspections', 'Scheduled Maintenance', 'Recurring Detailing', 'Priority Scheduling', 'Mobile or On-Site Service'].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-zinc-300 shrink-0 mt-0.5" />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Location */}
                <div className="mt-auto pt-6">
                  <div className="flex items-center justify-center gap-4 mb-5">
                    <div className="h-px bg-zinc-600 flex-1"></div>
                    <div className="bg-zinc-300 p-1.5 rounded-full flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-zinc-900" fill="currentColor" />
                    </div>
                    <div className="h-px bg-zinc-600 flex-1"></div>
                  </div>
                  <p className="text-center text-white font-anton text-lg sm:text-xl uppercase tracking-widest leading-relaxed">
                    3612 Broken Bow Dr,<br />Granbury, TX 76048
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Brand Story */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-zinc-700 text-xs font-semibold uppercase tracking-widest text-zinc-300">
              <HeartHandshake className="w-3.5 h-3.5 text-white" />
              <span>Built On Trust & Convenience</span>
            </div>

            <h2 className="font-anton text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide uppercase leading-tight">
              Honest Mobile Automotive Care Directly To Your Door
            </h2>

            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
              A1C Auto Services is a local mobile automotive company focused on bringing reliable repairs and vehicle care directly to customers in Granbury, Texas and surrounding areas. We believe automotive service should be convenient, honest, and built around long-term trust.
            </p>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Whether you need urgent diagnostic troubleshooting, a brake pad replacement in your driveway, or a full luxury foam detail before the weekend, our mobile unit arrives fully equipped. You avoid towing costs, rental car headaches, and wasting hours sitting in traditional shop waiting rooms.
            </p>

            {/* Core Values 4-Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 flex items-start gap-3">
                <div className="p-2 rounded bg-black text-white shrink-0 mt-1">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-anton text-base text-white uppercase tracking-wider">Maximum Convenience</h4>
                  <p className="text-xs text-zinc-400 mt-1">We come to your home, workplace, or jobsite so your day stays on track.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 flex items-start gap-3">
                <div className="p-2 rounded bg-black text-white shrink-0 mt-1">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-anton text-base text-white uppercase tracking-wider">Honest Recommendations</h4>
                  <p className="text-xs text-zinc-400 mt-1">No upselling or unnecessary repairs. Transparent digital vehicle inspections.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 flex items-start gap-3">
                <div className="p-2 rounded bg-black text-white shrink-0 mt-1">
                  <Wrench className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-anton text-base text-white uppercase tracking-wider">Quality Workmanship</h4>
                  <p className="text-xs text-zinc-400 mt-1">OE-grade parts, certified diagnostic equipment, and meticulous craftsmanship.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 flex items-start gap-3">
                <div className="p-2 rounded bg-black text-white shrink-0 mt-1">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-anton text-base text-white uppercase tracking-wider">Local Commitment</h4>
                  <p className="text-xs text-zinc-400 mt-1">Proudly serving Granbury, Pecan Plantation, DeCordova, Acton, Glen Rose & beyond.</p>
                </div>
              </div>
            </div>

            {/* Direct Contact Action */}
            <div className="pt-4 flex items-center gap-4">
              <a
                href="tel:6822399475"
                className="inline-flex items-center gap-2 px-6 py-3 rounded bg-white text-black font-anton text-sm tracking-wider uppercase hover:bg-zinc-200 transition-colors shadow-lg"
              >
                <Phone className="w-4 h-4" />
                <span>Speak With Technician: (682) 239-9475</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
