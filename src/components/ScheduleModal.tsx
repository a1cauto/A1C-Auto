import React, { useState, useEffect } from 'react';
import { X, Calendar, Check, Send, Phone, MessageSquare, Wrench, Sparkles, Crown } from 'lucide-react';
import { REPAIR_SERVICES, DETAILING_SERVICES, PRIMARY_MEMBERSHIPS, FULL_CLUB_MEMBERSHIPS } from '../data/servicesData';

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSelection?: string;
}

export const ScheduleModal: React.FC<ScheduleModalProps> = ({
  isOpen,
  onClose,
  initialSelection = '',
}) => {
  const [category, setCategory] = useState<'repair' | 'detailing' | 'membership'>('repair');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Form State
  const [vehicleYear, setVehicleYear] = useState('');
  const [vehicleMake, setVehicleMake] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [serviceAddress, setServiceAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (8am - 12pm)');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialSelection) {
      if (initialSelection.toLowerCase().includes('membership')) {
        setCategory('membership');
        setSelectedServices([initialSelection]);
      } else if (
        DETAILING_SERVICES.some(
          (d) => d.id === initialSelection || d.name.toLowerCase() === initialSelection.toLowerCase()
        )
      ) {
        setCategory('detailing');
        setSelectedServices([initialSelection]);
      } else {
        setCategory('repair');
        setSelectedServices([initialSelection]);
      }
    }
  }, [initialSelection]);

  if (!isOpen) return null;

  const toggleService = (id: string) => {
    if (category === 'membership') {
      setSelectedServices([id]);
    } else {
      if (selectedServices.includes(id)) {
        setSelectedServices(selectedServices.filter((s) => s !== id));
      } else {
        setSelectedServices([...selectedServices, id]);
      }
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#111114] border border-zinc-800 rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl my-8">
        {/* Close Button */}
        <button
          onClick={resetAndClose}
          className="absolute top-6 right-6 p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white focus:outline-none cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Header */}
            <div className="mb-6 border-b border-zinc-800 pb-4">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block">
                A1C Mobile Dispatch • Granbury, TX
              </span>
              <h3 className="font-anton text-2xl sm:text-3xl text-white tracking-wide uppercase">
                Schedule Service Visit
              </h3>
            </div>

            {/* Step Indicators */}
            <div className="flex items-center gap-2 mb-6">
              <button
                onClick={() => setStep(1)}
                className={`flex-1 py-1.5 rounded text-center font-anton text-xs uppercase transition-all ${
                  step === 1 ? 'bg-white text-black font-bold' : 'bg-zinc-900 text-zinc-400'
                }`}
              >
                1. Service Selection
              </button>
              <button
                onClick={() => selectedServices.length > 0 && setStep(2)}
                disabled={selectedServices.length === 0}
                className={`flex-1 py-1.5 rounded text-center font-anton text-xs uppercase transition-all ${
                  step === 2 ? 'bg-white text-black font-bold' : 'bg-zinc-900 text-zinc-400 disabled:opacity-40'
                }`}
              >
                2. Vehicle & Location
              </button>
            </div>

            {/* STEP 1: Select Category & Services */}
            {step === 1 && (
              <div className="space-y-6">
                {/* Category Selector */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => {
                      setCategory('repair');
                      setSelectedServices([]);
                    }}
                    className={`p-3 rounded font-anton text-xs uppercase tracking-wider border flex items-center justify-center gap-2 cursor-pointer ${
                      category === 'repair'
                        ? 'bg-white text-black border-white font-bold'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                    }`}
                  >
                    <Wrench className="w-4 h-4" />
                    <span>Auto Repair</span>
                  </button>
                  <button
                    onClick={() => {
                      setCategory('detailing');
                      setSelectedServices([]);
                    }}
                    className={`p-3 rounded font-anton text-xs uppercase tracking-wider border flex items-center justify-center gap-2 cursor-pointer ${
                      category === 'detailing'
                        ? 'bg-white text-black border-white font-bold'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Mobile Detail</span>
                  </button>
                  <button
                    onClick={() => {
                      setCategory('membership');
                      setSelectedServices([]);
                    }}
                    className={`p-3 rounded font-anton text-xs uppercase tracking-wider border flex items-center justify-center gap-2 cursor-pointer ${
                      category === 'membership'
                        ? 'bg-white text-black border-white font-bold'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                    }`}
                  >
                    <Crown className="w-4 h-4" />
                    <span>Membership</span>
                  </button>
                </div>

                {/* Service Checklist */}
                <div className="max-h-60 overflow-y-auto pr-1 space-y-2">
                  {category === 'repair' &&
                    REPAIR_SERVICES.map((s) => {
                      const isSelected = selectedServices.includes(s.id);
                      return (
                        <div
                          key={s.id}
                          onClick={() => toggleService(s.id)}
                          className={`p-3 rounded-lg border transition-all cursor-pointer flex items-center justify-between ${
                            isSelected
                              ? 'bg-zinc-800 border-white text-white'
                              : 'bg-zinc-900/80 border-zinc-800/80 text-zinc-300 hover:border-zinc-700'
                          }`}
                        >
                          <div>
                            <h4 className="font-anton text-sm uppercase">{s.name}</h4>
                            <p className="text-xs text-zinc-400">{s.shortDesc}</p>
                          </div>
                          <div
                            className={`w-5 h-5 rounded border flex items-center justify-center ${
                              isSelected ? 'bg-white text-black border-white' : 'border-zinc-600'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </div>
                      );
                    })}

                  {category === 'detailing' &&
                    DETAILING_SERVICES.map((s) => {
                      const isSelected = selectedServices.includes(s.id);
                      return (
                        <div
                          key={s.id}
                          onClick={() => toggleService(s.id)}
                          className={`p-3 rounded-lg border transition-all cursor-pointer flex items-center justify-between ${
                            isSelected
                              ? 'bg-zinc-800 border-white text-white'
                              : 'bg-zinc-900/80 border-zinc-800/80 text-zinc-300 hover:border-zinc-700'
                          }`}
                        >
                          <div>
                            <h4 className="font-anton text-sm uppercase">{s.name}</h4>
                            <p className="text-xs text-zinc-400">{s.shortDesc}</p>
                          </div>
                          <div
                            className={`w-5 h-5 rounded border flex items-center justify-center ${
                              isSelected ? 'bg-white text-black border-white' : 'border-zinc-600'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </div>
                      );
                    })}

                  {category === 'membership' &&
                    [...PRIMARY_MEMBERSHIPS, ...FULL_CLUB_MEMBERSHIPS].map((m) => {
                      const isSelected = selectedServices.includes(m.id) || selectedServices.includes(m.name);
                      return (
                        <div
                          key={m.id}
                          onClick={() => toggleService(m.id)}
                          className={`p-3 rounded-lg border transition-all cursor-pointer flex items-center justify-between ${
                            isSelected
                              ? 'bg-zinc-800 border-white text-white'
                              : 'bg-zinc-900/80 border-zinc-800/80 text-zinc-300 hover:border-zinc-700'
                          }`}
                        >
                          <div>
                            <h4 className="font-anton text-sm uppercase">
                              {m.name} ({m.price}{m.period})
                            </h4>
                            <p className="text-xs text-zinc-400">{m.bestFor}</p>
                          </div>
                          <div
                            className={`w-5 h-5 rounded border flex items-center justify-center ${
                              isSelected ? 'bg-white text-black border-white' : 'border-zinc-600'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </div>
                      );
                    })}
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => setStep(2)}
                    disabled={selectedServices.length === 0}
                    className="px-6 py-3 rounded bg-white text-black font-anton text-sm uppercase tracking-wider hover:bg-zinc-200 transition-all disabled:opacity-40 cursor-pointer"
                  >
                    Next: Vehicle & Location &rarr;
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Vehicle, Contact & Schedule Form */}
            {step === 2 && (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Year"
                    value={vehicleYear}
                    onChange={(e) => setVehicleYear(e.target.value)}
                    className="bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Make"
                    value={vehicleMake}
                    onChange={(e) => setVehicleMake(e.target.value)}
                    className="bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Model"
                    value={vehicleModel}
                    onChange={(e) => setVehicleModel(e.target.value)}
                    className="bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                  />
                </div>

                <input
                  type="text"
                  required
                  placeholder="Granbury / Surrounding Service Address"
                  value={serviceAddress}
                  onChange={(e) => setServiceAddress(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                  />
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                  >
                    <option value="Morning (8am - 12pm)">Morning (8am - 12pm)</option>
                    <option value="Afternoon (12pm - 4pm)">Afternoon (12pm - 4pm)</option>
                    <option value="Late Afternoon (4pm - 6pm)">Late Afternoon (4pm - 6pm)</option>
                  </select>
                </div>

                <textarea
                  rows={2}
                  placeholder="Any extra notes or symptoms..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                />

                <div className="pt-3 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs text-zinc-400 hover:text-white font-anton uppercase"
                  >
                    &larr; Back
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded bg-white text-black font-anton text-sm uppercase tracking-wider hover:bg-zinc-200 transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Send className="w-4 h-4 text-black" />
                    <span>Confirm Dispatch Request</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>
            <h3 className="font-anton text-2xl text-white uppercase tracking-wide">
              Request Received!
            </h3>
            <p className="text-xs text-zinc-300 max-w-sm mx-auto">
              We have dispatched your appointment request. An A1C technician will contact you at <span className="text-white font-bold">{customerPhone}</span> to confirm arrival time.
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <a
                href="tel:6822399475"
                className="w-full py-2.5 rounded bg-white text-black font-anton text-xs uppercase text-center"
              >
                Call Technician: (682) 239-9475
              </a>
              <button
                onClick={resetAndClose}
                className="w-full py-2.5 rounded bg-zinc-900 text-zinc-400 font-anton text-xs uppercase text-center hover:text-white"
              >
                Close Window
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
