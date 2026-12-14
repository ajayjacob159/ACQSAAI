import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PRICING_TIERS_100M } from '../../data/growth100mData';

export const PricingSection100M: React.FC = () => {
  const [showCompare, setShowCompare] = useState(false);

  const comparisonRows = [
    { feature: 'Inbound & Outbound Engagement', growth: true, outbound: false, os: true, ent: true },
    { feature: 'Dedicated Success Manager (Slack)', growth: true, outbound: true, os: true, ent: true },
    { feature: 'Buying-Signal ICP Prospecting', growth: false, outbound: true, os: true, ent: true },
    { feature: 'Weekly 30-min Founder Interview', growth: false, outbound: false, os: true, ent: true },
    { feature: 'Up to 5 Human-Written Posts / Week', growth: false, outbound: false, os: true, ent: true },
    { feature: 'Full Profile Rebuild & Optimization', growth: false, outbound: false, os: true, ent: true },
    { feature: 'DM Inbox Management & Meeting Booking', growth: false, outbound: true, os: true, ent: true },
    { feature: 'Multi-Founder Executive Coverage', growth: false, outbound: false, os: false, ent: true },
  ];

  return (
    <section id="plans" className="py-20 sm:py-28 bg-[#f7f6fb] text-[#020915]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 space-y-12">
        {/* Heading */}
        <div className="max-w-xl space-y-3">
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.035em] leading-[1.06]">
            Four ways to grow. <em className="italic text-[#3e3799]">Three clients a month.</em>
          </h2>
          <p className="font-editorial-sans text-sm sm:text-base text-[#4b5163] leading-relaxed">
            Choose the part of LinkedIn you want to scale. We cap monthly onboarding so our strategists know your business deeply enough to write in your real voice.
          </p>
        </div>

        {/* 4-Tier Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {PRICING_TIERS_100M.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-[18px] p-6 sm:p-7 flex flex-col justify-between bg-white transition-all relative ${
                tier.popular
                  ? 'border-2 border-[#685bff] shadow-[0_20px_50px_rgba(104,91,255,0.14)]'
                  : 'border border-[#e4e1f2] hover:border-[#685bff]/50 shadow-[0_12px_30px_rgba(2,9,21,0.04)]'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-[#685bff] text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                  MOST POPULAR
                </div>
              )}

              <div className="space-y-5">
                <div className="space-y-2">
                  <div className="font-mono text-xs font-bold tracking-wider text-[#3e3799] uppercase">
                    {tier.name}
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-editorial text-4xl sm:text-5xl tracking-[-0.035em] text-[#020915]">
                      {tier.price}
                    </span>
                    <span className="font-editorial-sans text-xs text-[#4b5163]">{tier.period}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4b5163] leading-relaxed min-h-[2.8rem]">
                    {tier.tagline}
                  </p>
                </div>

                <ul className="border-t border-[#e4e1f2] pt-4 space-y-2.5 text-xs sm:text-sm text-[#020915]">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#685bff] shrink-0 mt-1.5" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 space-y-2.5">
                <Link
                  to="/100m/book-a-call"
                  className={`w-full py-2.5 px-4 rounded-full font-editorial text-base text-center block transition-all ${
                    tier.popular
                      ? 'bg-[#685bff] hover:bg-[#3e3799] text-white shadow-md'
                      : 'border border-[#e4e1f2] hover:border-[#020915] text-[#020915]'
                  }`}
                >
                  {tier.ctaLabel}
                </Link>
                {(tier.id === 'growth' || tier.id === 'founder-os') && (
                  <Link
                    to={tier.id === 'growth' ? '/100m/growth-plan' : '/100m/founder-os'}
                    className="block text-center text-xs text-[#3e3799] hover:text-[#685bff] font-medium"
                  >
                    Learn more →
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Toggle Feature Comparison Table */}
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setShowCompare((prev) => !prev)}
            className="text-xs font-mono font-bold text-[#3e3799] hover:text-[#685bff] inline-flex items-center gap-1.5 border border-[#e4e1f2] bg-white px-4 py-2 rounded-full shadow-2xs"
          >
            <span>{showCompare ? 'Hide Package Comparison Matrix' : 'Compare Package Features Side-by-Side'}</span>
            <ArrowRight className={`w-3.5 h-3.5 transition-transform ${showCompare ? 'rotate-90' : ''}`} />
          </button>

          {showCompare && (
            <div className="mt-5 bg-white border border-[#e4e1f2] rounded-2xl overflow-x-auto shadow-sm">
              <table className="w-full text-left text-xs sm:text-sm min-w-[600px]">
                <thead>
                  <tr className="border-b border-[#e4e1f2] bg-[#faf9fc]">
                    <th className="p-4 font-editorial font-medium text-[#020915]">Deliverable / Scope</th>
                    <th className="p-4 font-mono text-center text-[#3e3799]">Growth ($650)</th>
                    <th className="p-4 font-mono text-center text-[#3e3799]">Outbound ($999)</th>
                    <th className="p-4 font-mono text-center text-[#685bff] font-bold">Founder OS ($3,999)</th>
                    <th className="p-4 font-mono text-center text-[#3e3799]">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e4e1f2]">
                  {comparisonRows.map((row) => (
                    <tr key={row.feature} className="hover:bg-[#f7f6fb]/60">
                      <td className="p-4 font-medium text-[#020915]">{row.feature}</td>
                      {[row.growth, row.outbound, row.os, row.ent].map((val, idx) => (
                        <td key={idx} className="p-4 text-center">
                          {val ? (
                            <Check className="w-4 h-4 text-[#685bff] mx-auto" />
                          ) : (
                            <span className="text-[#4b5163]/40">—</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
