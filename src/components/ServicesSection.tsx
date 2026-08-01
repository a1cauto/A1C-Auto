import React, { useState } from 'react';
import {
  Wrench,
  Sparkles,
  Cpu,
  Disc,
  Droplet,
  Zap,
  ShieldCheck,
  ThermometerSnowflake,
  Activity,
  BatteryCharging,
  Hammer,
  Maximize2,
  Wind,
  Award,
  Repeat,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';
import { REPAIR_SERVICES, DETAILING_SERVICES } from '../data/servicesData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onOpenSchedule: (initialService?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenSchedule }) => {
  const [activeTab, setActiveTab] = useState<'repair' | 'detailing'>('repair');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu': return <Cpu className="w-6 h-6" />;
      case 'Disc': return <Disc className="w-6 h-6" />;
      case 'Droplet': return <Droplet className="w-6 h-6" />;
      case 'Wrench': return <Wrench className="w-6 h-6" />;
      case 'Zap': return <Zap className="w-6 h-6" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
      case 'ThermometerSnowflake': return <ThermometerSnowflake className="w-6 h-6" />;
      case 'Activity': return <Activity className="w-6 h-6" />;
      case 'BatteryCharging': return <BatteryCharging className="w-6 h-6" />;
      case 'Hammer': return <Hammer className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      case 'Maximize2': return <Maximize2 className="w-6 h-6" />;
      case 'Wind': return <Wind className="w-6 h-6" />;
      case 'Award': return <Award className="w-6 h-6" />;
      case 'Repeat': return <Repeat className="w-6 h-6" />;
      default: return <Wrench className="w-6 h-6" />;
    }
  };

  const currentServices = activeTab === 'repair' ? REPAIR_SERVICES : DETAILING_SERVICES;

  return (
    <section id="services" className="py-24 bg-[#0d0d0f] relative overflow-hidden border-t border-zinc-800">
      {/* Background accents */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-zinc-800/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-zinc-700 text-xs font-semibold uppercase tracking-widest text-zinc-300 mb-4">
            <span>Direct To Your Driveway Or Worksite</span>
          </div>
          <h2 className="font-anton text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide uppercase mb-6">
            Mobile Repair & Detailing Services
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
            Skip the stressful shop wait times and tow trucks. A1C Auto Services delivers factory-grade mechanical repairs and high-end automotive detailing directly to your location in Granbury, TX.
          </p>

          {/* Category Switcher Tabs */}
          <div className="mt-10 inline-flex p-1.5 rounded-lg bg-zinc-950 border border-zinc-800 shadow-2xl max-w-md w-full">
            <button
              onClick={() => setActiveTab('repair')}
              className={`flex-1 py-3 px-6 rounded-md font-anton text-base tracking-wider uppercase transition-all cursor-pointer flex items-center justify-center gap-2 ${
                activeTab === 'repair'
                  ? 'bg-white text-black shadow-lg'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Wrench className="w-4 h-4" />
              <span>Auto Repair ({REPAIR_SERVICES.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('detailing')}
              className={`flex-1 py-3 px-6 rounded-md font-anton text-base tracking-wider uppercase transition-all cursor-pointer flex items-center justify-center gap-2 ${
                activeTab === 'detailing'
                  ? 'bg-white text-black shadow-lg'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Mobile Detailing ({DETAILING_SERVICES.length})</span>
            </button>
          </div>
        </div>

        {/* Featured Category Banner */}
        {activeTab === 'repair' ? (
          <div className="mb-12 p-8 rounded-xl bg-gradient-to-r from-zinc-900 via-[#141417] to-zinc-900 border border-zinc-800 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-xl">
            <div className="md:col-span-8 space-y-3">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Category Overview</span>
              <h3 className="font-anton text-3xl text-white tracking-wide uppercase">Precision Mobile Auto Repair</h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Equipped with advanced electronic diagnostics, specialized mechanical tools, and high-quality OEM or upgraded replacement parts. Every repair comes backed by our commitment to honest recommendations and professional workmanship.
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-semibold text-zinc-300 uppercase pt-2">
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-white" /> Zero Towing Cost</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-white" /> Upfront Written Estimates</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-white" /> Certified Technicians</span>
              </div>
            </div>
            <div className="md:col-span-4 flex justify-end">
              <button
                onClick={() => onOpenSchedule('repair')}
                className="w-full sm:w-auto px-6 py-3.5 rounded bg-white text-black font-anton text-sm tracking-wider uppercase hover:bg-zinc-200 transition-all shadow-lg active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Schedule Repair Visit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="mb-12 p-8 rounded-xl bg-gradient-to-r from-zinc-900 via-[#141417] to-zinc-900 border border-zinc-800 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-xl overflow-hidden relative">
            <div className="md:col-span-8 space-y-3 relative z-10">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Category Overview</span>
              <h3 className="font-anton text-3xl text-white tracking-wide uppercase">Premium Mobile Detailing & Paint Care</h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                This is not a basic drive-through car wash. We utilize pH-balanced foam cannons, scratch-free microfiber methods, leather conditioning, steam sanitation, and ceramic paint sealants to preserve your vehicle's value.
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-semibold text-zinc-300 uppercase pt-2">
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-white" /> pH-Neutral Foam Baths</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-white" /> Leather Conditioning</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-white" /> Hydrophobic Paint Protection</span>
              </div>
            </div>
            <div className="md:col-span-4 flex justify-end relative z-10">
              <button
                onClick={() => onOpenSchedule('detailing')}
                className="w-full sm:w-auto px-6 py-3.5 rounded bg-white text-black font-anton text-sm tracking-wider uppercase hover:bg-zinc-200 transition-all shadow-lg active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Book Mobile Detail</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <img
              src="/src/assets/images/detailing_foam_wash_1785613176166.jpg"
              alt="A1C Mobile Detailing"
              className="absolute right-0 top-0 bottom-0 w-1/3 object-cover opacity-20 hidden md:block"
              referrerPolicy="no-referrer"
            />
          </div>
        )}

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentServices.map((service) => (
            <div
              key={service.id}
              className={`bg-[#121215] border rounded-xl p-6 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 ${
                service.popular
                  ? 'border-zinc-500 shadow-xl shadow-white/5 relative'
                  : 'border-zinc-800/90 hover:border-zinc-700'
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3 right-6 bg-white text-black font-anton text-[10px] tracking-widest uppercase px-3 py-0.5 rounded-full shadow-md font-bold">
                  Most Requested
                </div>
              )}

              <div>
                {/* Icon & Title */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-white group-hover:bg-white group-hover:text-black transition-colors">
                    {getIcon(service.iconName)}
                  </div>
                  <div>
                    <h3 className="font-anton text-xl text-white tracking-wide uppercase">
                      {service.name}
                    </h3>
                    {service.estimatedTime && (
                      <span className="flex items-center gap-1 text-[11px] text-zinc-400 font-mono mt-0.5">
                        <Clock className="w-3 h-3 text-zinc-400" />
                        Est: {service.estimatedTime}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-zinc-300 text-sm mb-6 leading-relaxed">
                  {service.fullDesc}
                </p>

                {/* Service Feature Highlights */}
                <ul className="space-y-2 mb-6 border-t border-zinc-800/80 pt-4 text-xs text-zinc-300">
                  {service.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-zinc-400 font-bold">•</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Action Button */}
              <button
                onClick={() => onOpenSchedule(service.id)}
                className="w-full py-2.5 px-4 rounded bg-zinc-900 hover:bg-white text-zinc-200 hover:text-black border border-zinc-800 hover:border-white transition-all font-anton text-xs tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book This Service</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Callout */}
        <div className="mt-16 text-center bg-zinc-900/60 border border-zinc-800 rounded-xl p-8 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h4 className="font-anton text-xl text-white uppercase tracking-wide">
              Have a custom repair or multiple vehicles?
            </h4>
            <p className="text-xs text-zinc-400 mt-1">
              Give us a call or send a text for direct phone consultations and custom fleet quotes.
            </p>
          </div>
          <a
            href="tel:6822399475"
            className="px-6 py-3 rounded bg-white text-black font-anton text-sm tracking-wider uppercase hover:bg-zinc-200 transition-colors shrink-0"
          >
            Call (682) 239-9475
          </a>
        </div>

      </div>
    </section>
  );
};
