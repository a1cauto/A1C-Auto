import React from 'react';
import { Check, Star, Shield, Crown, Sparkles, ChevronRight, Gift } from 'lucide-react';
import { A1C_MEMBERSHIPS } from '../data/servicesData';

interface MembershipsSectionProps {
  onOpenSchedule: (membershipTier?: string) => void;
}

export const MembershipsSection: React.FC<MembershipsSectionProps> = ({ onOpenSchedule }) => {
  return (
    <section id="memberships" className="py-24 bg-[#09090b] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-zinc-800/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-zinc-700 text-xs font-semibold uppercase tracking-widest text-zinc-300 mb-4">
            <Crown className="w-3.5 h-3.5 text-white" />
            <span>VIP Monthly Vehicle Care</span>
          </div>
          <h2 className="font-anton text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide uppercase mb-4">
            A1C Auto Care Memberships
          </h2>
          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed font-sans">
            Keep your vehicle looking show-ready and running reliably with routine monthly maintenance, mobile detailing & exclusive member discounts.
          </p>
        </div>

        {/* Founders Club Callout Banner */}
        <div className="mb-12 p-6 rounded-xl bg-gradient-to-r from-zinc-900 via-zinc-950 to-zinc-900 border border-zinc-700/80 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-white text-black shrink-0 font-anton text-xl font-bold">
              50
            </div>
            <div>
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block font-semibold">Founders Club Bonus</span>
              <h4 className="font-anton text-xl text-white tracking-wide uppercase">First 50 Members Exclusive Perks</h4>
              <p className="text-xs text-zinc-300 mt-1">Includes Official A1C T-Shirt, Hat, Lifetime Locked-In Pricing, & Custom Member ID Number.</p>
            </div>
          </div>
          <button
            onClick={() => onOpenSchedule('Founders Club Membership')}
            className="px-6 py-2.5 rounded bg-white text-black font-anton text-xs tracking-wider uppercase hover:bg-zinc-200 transition-colors shrink-0 shadow-lg cursor-pointer"
          >
            Claim Founder Spot
          </button>
        </div>

        {/* Pricing Cards Grid - 4 A1C Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {A1C_MEMBERSHIPS.map((tier) => {
            const isHighlighted = tier.popular;

            return (
              <div
                key={tier.id}
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative ${
                  isHighlighted
                    ? 'bg-gradient-to-b from-[#18181b] to-[#121215] border-2 border-white shadow-2xl shadow-white/10 -translate-y-1'
                    : 'bg-[#111114] border border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {/* Popular Badge */}
                {isHighlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-white text-black font-anton text-[11px] tracking-widest uppercase px-4 py-1 rounded-full shadow-lg font-bold flex items-center gap-1 shrink-0 whitespace-nowrap">
                    <Star className="w-3 h-3 fill-black" />
                    <span>Most Popular</span>
                  </div>
                )}

                <div>
                  {/* Header */}
                  <div className="border-b border-zinc-800/80 pb-5 mb-5">
                    <h3 className="font-anton text-2xl text-white tracking-wide uppercase mb-1.5">
                      {tier.name}
                    </h3>
                    <p className="text-xs text-zinc-400 h-10 leading-relaxed">
                      {tier.description}
                    </p>

                    {/* Price */}
                    <div className="mt-5 flex items-baseline gap-1">
                      <span className="font-anton text-4xl sm:text-5xl text-white tracking-tight">
                        {tier.price}
                      </span>
                      <span className="text-xs text-zinc-400 font-mono">
                        {tier.period}
                      </span>
                    </div>

                    {/* Best For Note */}
                    <div className="mt-3 text-[11px] font-medium text-zinc-300 bg-zinc-900/90 border border-zinc-800 px-3 py-1.5 rounded">
                      <span className="text-zinc-400 font-bold">Best for: </span>
                      {tier.bestFor}
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3 mb-8">
                    <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-widest block font-semibold">
                      What's Included:
                    </span>
                    <ul className="space-y-2.5">
                      {tier.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                          <div className={`p-0.5 rounded-full mt-0.5 shrink-0 ${isHighlighted ? 'bg-white text-black' : 'bg-zinc-800 text-zinc-200'}`}>
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                          <span className="leading-tight">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => onOpenSchedule(`Membership: ${tier.name}`)}
                  className={`w-full py-3 px-4 rounded font-anton text-xs tracking-wider uppercase transition-all shadow-md active:scale-95 cursor-pointer flex items-center justify-center gap-2 ${
                    isHighlighted
                      ? 'bg-white text-black hover:bg-zinc-200 font-bold'
                      : 'bg-zinc-900 text-white hover:bg-white hover:text-black border border-zinc-700'
                  }`}
                >
                  <span>Select {tier.name}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Comparison Footer */}
        <div className="mt-16 bg-[#121215] border border-zinc-800 rounded-2xl p-8 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-zinc-800">
            <div className="px-4 py-2">
              <Shield className="w-6 h-6 text-zinc-300 mx-auto mb-2" />
              <h5 className="font-anton text-base text-white uppercase">No Long Term Lock-In</h5>
              <p className="text-xs text-zinc-400 mt-1">Flexible month-to-month plans. Pause or cancel anytime with simple notice.</p>
            </div>
            <div className="px-4 py-2">
              <Sparkles className="w-6 h-6 text-zinc-300 mx-auto mb-2" />
              <h5 className="font-anton text-base text-white uppercase">100% Mobile To You</h5>
              <p className="text-xs text-zinc-400 mt-1">We service your vehicle at home, at your office, or on the job site in Granbury.</p>
            </div>
            <div className="px-4 py-2">
              <Gift className="w-6 h-6 text-zinc-300 mx-auto mb-2" />
              <h5 className="font-anton text-base text-white uppercase">Member Savings</h5>
              <p className="text-xs text-zinc-400 mt-1">Exclusive discounts on labor, parts, ceramic coatings, and additional detailing.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
