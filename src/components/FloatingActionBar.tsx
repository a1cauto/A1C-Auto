import React from 'react';
import { Phone, MessageSquare, Calendar } from 'lucide-react';

interface FloatingActionBarProps {
  onOpenSchedule: () => void;
}

export const FloatingActionBar: React.FC<FloatingActionBarProps> = ({ onOpenSchedule }) => {
  return (
    <div className="md:hidden fixed bottom-4 inset-x-4 z-40">
      <div className="bg-[#0f0f12]/95 backdrop-blur-lg border border-zinc-700/90 rounded-2xl p-2 shadow-2xl flex items-center justify-between gap-2">
        <a
          href="tel:6822399475"
          className="flex-1 py-3 px-2 rounded-xl bg-zinc-900 border border-zinc-700 text-white font-anton text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 active:scale-95 text-center"
        >
          <Phone className="w-4 h-4 text-zinc-300" />
          <span>Call</span>
        </a>

        <a
          href="sms:6822399475?body=Hi%20A1C%20Auto%20Services%2C%20I%20would%20like%20to%20inquire%20about%20mobile%20service."
          className="flex-1 py-3 px-2 rounded-xl bg-zinc-900 border border-zinc-700 text-white font-anton text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 active:scale-95 text-center"
        >
          <MessageSquare className="w-4 h-4 text-zinc-300" />
          <span>Text</span>
        </a>

        <button
          onClick={onOpenSchedule}
          className="flex-1 py-3 px-2 rounded-xl bg-white text-black font-anton text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 active:scale-95 font-bold shadow-lg cursor-pointer"
        >
          <Calendar className="w-4 h-4 text-black" />
          <span>Schedule</span>
        </button>
      </div>
    </div>
  );
};
