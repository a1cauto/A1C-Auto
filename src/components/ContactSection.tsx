import React, { useState } from 'react';
import { Phone, MessageSquare, Calendar, MapPin, Clock, Send, CheckCircle2, ShieldCheck, Mail, AlertCircle } from 'lucide-react';
import { SERVICE_AREAS, REPAIR_SERVICES, DETAILING_SERVICES } from '../data/servicesData';
import { AppointmentFormData } from '../types';

interface ContactSectionProps {
  onOpenSchedule: (initialService?: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenSchedule }) => {
  const [formData, setFormData] = useState<AppointmentFormData>({
    serviceCategory: 'repair',
    specificServices: [],
    vehicleYear: '',
    vehicleMake: '',
    vehicleModel: '',
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    serviceAddress: '',
    preferredDate: '',
    preferredTimeWindow: 'Morning (8am - 12pm)',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#09090b] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-zinc-700 text-xs font-semibold uppercase tracking-widest text-zinc-300 mb-4">
            <Phone className="w-3.5 h-3.5 text-white" />
            <span>Fast Phone, Text & Online Dispatch</span>
          </div>
          <h2 className="font-anton text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide uppercase mb-6">
            Get In Touch & Schedule Visit
          </h2>
          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
            Need urgent mobile auto repair or want to schedule a full detail at your driveway in Granbury, TX? Contact us directly by call, text, or submit your request below.
          </p>
        </div>

        {/* Quick Contact Action Bar */}
        <div className="mb-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <a
            href="tel:6822399475"
            className="p-6 rounded-xl bg-white text-black hover:bg-zinc-200 transition-all font-anton text-lg tracking-wider uppercase flex flex-col items-center justify-center gap-2 shadow-xl active:scale-95 text-center group cursor-pointer"
          >
            <Phone className="w-7 h-7 text-black group-hover:scale-110 transition-transform" />
            <span>Call Now</span>
            <span className="text-xs font-mono font-normal tracking-tight text-zinc-800">(682) 239-9475</span>
          </a>

          <a
            href="sms:6822399475?body=Hi%20A1C%20Auto%20Services%2C%20I%20would%20like%20to%20request%20mobile%20service."
            className="p-6 rounded-xl bg-zinc-900 border border-zinc-700 text-white hover:bg-zinc-800 transition-all font-anton text-lg tracking-wider uppercase flex flex-col items-center justify-center gap-2 text-center active:scale-95 cursor-pointer group"
          >
            <MessageSquare className="w-7 h-7 text-zinc-300 group-hover:scale-110 transition-transform" />
            <span>Text Now</span>
            <span className="text-xs font-mono font-normal tracking-tight text-zinc-400">Direct SMS Dispatch</span>
          </a>

          <button
            onClick={() => onOpenSchedule()}
            className="p-6 rounded-xl bg-zinc-950 border border-zinc-700 text-white hover:border-white transition-all font-anton text-lg tracking-wider uppercase flex flex-col items-center justify-center gap-2 text-center active:scale-95 cursor-pointer group"
          >
            <Calendar className="w-7 h-7 text-zinc-300 group-hover:scale-110 transition-transform" />
            <span>Schedule Online</span>
            <span className="text-xs font-mono font-normal tracking-tight text-zinc-400">Select Date & Time</span>
          </button>
        </div>

        {/* Contact Page Grid: Left Info & Service Area, Right Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Business Info & Service Area */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Direct Contact Card */}
            <div className="p-8 rounded-2xl bg-[#111114] border border-zinc-800 space-y-6">
              <h3 className="font-anton text-2xl text-white tracking-wide uppercase border-b border-zinc-800 pb-4">
                A1C Business Contact
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded bg-zinc-900 border border-zinc-800 text-white shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-zinc-400 uppercase block">Phone / Direct Text</span>
                    <a href="tel:6822399475" className="font-anton text-xl text-white hover:underline">
                      (682) 239-9475
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded bg-zinc-900 border border-zinc-800 text-white shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-zinc-400 uppercase block">Location / Mobile Coverage</span>
                    <span className="font-semibold text-white block">3612 Broken Bow Dr</span>
                    <span className="font-semibold text-white">Granbury, TX 76048</span>
                    <p className="text-xs text-zinc-400 mt-0.5">We operate as a fully equipped mobile unit coming directly to your driveway.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded bg-zinc-900 border border-zinc-800 text-white shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-zinc-400 uppercase block">Operating Hours</span>
                    <div className="text-xs text-zinc-300 space-y-1 mt-1">
                      <div className="flex justify-between gap-4"><span>Monday - Friday:</span> <span className="font-semibold text-white">7:30 AM - 6:00 PM</span></div>
                      <div className="flex justify-between gap-4"><span>Saturday:</span> <span className="font-semibold text-white">8:00 AM - 4:00 PM</span></div>
                      <div className="flex justify-between gap-4"><span>Sunday:</span> <span className="text-zinc-400">Emergency & Appt Only</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Area Grid */}
            <div className="p-8 rounded-2xl bg-[#111114] border border-zinc-800">
              <h3 className="font-anton text-xl text-white tracking-wide uppercase mb-4 flex items-center justify-between">
                <span>Granbury & Nearby Service Areas</span>
                <span className="text-xs font-mono font-normal text-zinc-400 uppercase">Texas Coverage</span>
              </h3>

              <div className="grid grid-cols-2 gap-2 text-xs">
                {SERVICE_AREAS.map((area, idx) => (
                  <div key={idx} className="p-2.5 rounded bg-zinc-900/90 border border-zinc-800 flex items-center justify-between">
                    <span className="font-medium text-white">{area.name}</span>
                    <span className="text-[10px] text-zinc-400 font-mono">{area.zipCodes[0]}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Appointment Booking Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-[#111114] border border-zinc-800 shadow-2xl">
              
              {submitted ? (
                <div className="text-center py-12 space-y-6">
                  <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center mx-auto shadow-2xl">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-anton text-3xl text-white uppercase tracking-wide">
                    Appointment Request Received!
                  </h3>
                  <p className="text-zinc-300 text-sm max-w-md mx-auto">
                    Thank you for contacting A1C Auto Services. A technician will review your vehicle details and call or text you shortly at <span className="text-white font-bold">{formData.customerPhone || '(682) 239-9475'}</span> to confirm your time slot.
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
                    <a
                      href="tel:6822399475"
                      className="px-6 py-3 rounded bg-white text-black font-anton text-sm uppercase tracking-wider"
                    >
                      Need Urgent Help? Call (682) 239-9475
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-3 rounded bg-zinc-900 border border-zinc-700 text-zinc-300 font-anton text-sm uppercase tracking-wider"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="border-b border-zinc-800 pb-4">
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block">Online Dispatch</span>
                    <h3 className="font-anton text-2xl text-white tracking-wide uppercase">Request A Mobile Visit</h3>
                  </div>

                  {/* Service Type Selection */}
                  <div>
                    <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                      1. Select Service Category
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, serviceCategory: 'repair' })}
                        className={`py-3 px-2 rounded font-anton text-xs tracking-wider uppercase border transition-all cursor-pointer ${
                          formData.serviceCategory === 'repair'
                            ? 'bg-white text-black border-white font-bold'
                            : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                        }`}
                      >
                        Auto Repair
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, serviceCategory: 'detailing' })}
                        className={`py-3 px-2 rounded font-anton text-xs tracking-wider uppercase border transition-all cursor-pointer ${
                          formData.serviceCategory === 'detailing'
                            ? 'bg-white text-black border-white font-bold'
                            : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                        }`}
                      >
                        Detailing
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, serviceCategory: 'membership' })}
                        className={`py-3 px-2 rounded font-anton text-xs tracking-wider uppercase border transition-all cursor-pointer ${
                          formData.serviceCategory === 'membership'
                            ? 'bg-white text-black border-white font-bold'
                            : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                        }`}
                      >
                        Membership
                      </button>
                    </div>
                  </div>

                  {/* Vehicle Information */}
                  <div>
                    <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                      2. Vehicle Details
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Year (e.g. 2021)"
                        value={formData.vehicleYear}
                        onChange={(e) => setFormData({ ...formData, vehicleYear: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Make (Ford, Chevy)"
                        value={formData.vehicleMake}
                        onChange={(e) => setFormData({ ...formData, vehicleMake: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Model (F-150, Tahoe)"
                        value={formData.vehicleModel}
                        onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white"
                      />
                    </div>
                  </div>

                  {/* Customer Contact */}
                  <div>
                    <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                      3. Your Name & Contact Information
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                      <input
                        type="text"
                        required
                        placeholder="Full Name"
                        value={formData.customerName}
                        onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white"
                      />
                      <input
                        type="tel"
                        required
                        placeholder="Phone Number (e.g. 682-555-0199)"
                        value={formData.customerPhone}
                        onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white"
                      />
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="Service Address in Granbury / Surrounding Area"
                      value={formData.serviceAddress}
                      onChange={(e) => setFormData({ ...formData, serviceAddress: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white"
                    />
                  </div>

                  {/* Date & Preferred Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                        Time Window
                      </label>
                      <select
                        value={formData.preferredTimeWindow}
                        onChange={(e) => setFormData({ ...formData, preferredTimeWindow: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white"
                      >
                        <option value="Morning (8am - 12pm)">Morning (8:00 AM - 12:00 PM)</option>
                        <option value="Afternoon (12pm - 4pm)">Afternoon (12:00 PM - 4:00 PM)</option>
                        <option value="Late Afternoon (4pm - 6pm)">Late Afternoon (4:00 PM - 6:00 PM)</option>
                      </select>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                      Symptoms or Specific Request
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Describe what your vehicle needs or any symptoms (e.g. squealing brakes, check engine light on, full detail needed)..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded bg-white text-black font-anton text-base tracking-wider uppercase hover:bg-zinc-200 transition-all shadow-xl active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5 text-black" />
                    <span>Submit Service Request</span>
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
