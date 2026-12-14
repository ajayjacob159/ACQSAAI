import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Growth100mNavbar } from '../../components/growth100m/Growth100mNavbar';
import { PricingSection100M } from '../../components/growth100m/PricingSection100M';
import { FAQSection100M, FinalCTA100M } from '../../components/growth100m/FAQAndFinalCTA100M';
import { Growth100mFooter } from '../../components/growth100m/Growth100mFooter';
import { FOUNDER_OS_MODULES } from '../../data/growth100mData';

export const Growth100mPricingPage: React.FC<{ focusPlan?: 'growth' | 'founder-os' }> = ({ focusPlan }) => {
  useEffect(() => {
    document.title =
      focusPlan === 'founder-os'
        ? 'Founder OS ($3,999/mo) | ACQSA $100M'
        : focusPlan === 'growth'
          ? 'Growth Distribution Plan ($650/mo) | ACQSA $100M'
          : 'Pricing & Service Packages | ACQSA $100M';
    window.scrollTo(0, 0);
  }, [focusPlan]);

  return (
    <div className="min-h-screen bg-[#f7f6fb] text-[#020915] font-editorial-sans flex flex-col">
      <Growth100mNavbar />

      <main className="flex-1 pt-28">
        {!focusPlan && (
          <section className="max-w-[1120px] mx-auto px-4 sm:px-6 pb-4 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#3e3799]">
              TRANSPARENT MONTHLY PRICING
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[-0.035em] leading-[1.04]">
              Plans built for <em className="italic text-[#3e3799]">compound B2B ROI.</em>
            </h1>
          </section>
        )}

        {focusPlan === 'founder-os' && (
          <section className="max-w-[1120px] mx-auto px-4 sm:px-6 pb-16 space-y-10">
            <div className="space-y-4 max-w-3xl">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#3e3799]">
                FOUNDER OS · FULL MANAGED CHANNEL ($3,999/MO)
              </span>
              <h1 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[-0.035em] leading-[1.04]">
                LinkedIn management services for <em className="italic text-[#3e3799]">busy founders.</em>
              </h1>
              <p className="text-base sm:text-lg text-[#4b5163] leading-relaxed">
                Founder OS turns a 30-minute weekly interview into 5 high-conviction posts per week, complete profile conversion architecture, signal-driven ICP outreach, and full inbox management. You retain total editorial approval.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/100m/book-a-call"
                  className="px-6 py-3.5 rounded-full bg-[#685bff] hover:bg-[#3e3799] text-white font-editorial text-base inline-flex items-center gap-2"
                >
                  <span>Book a Strategy Call</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {FOUNDER_OS_MODULES.map((m) => (
                <div key={m.num} className="bg-white border border-[#e4e1f2] rounded-2xl p-6 space-y-2.5">
                  <div className="flex justify-between text-xs font-mono text-[#685bff] font-bold">
                    <span>STAGE {m.num}</span>
                    <span>{m.state}</span>
                  </div>
                  <h3 className="font-editorial text-2xl text-[#020915]">{m.title}</h3>
                  <p className="text-sm text-[#4b5163] leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {focusPlan === 'growth' && (
          <section className="max-w-[1120px] mx-auto px-4 sm:px-6 pb-16 space-y-8">
            <div className="space-y-4 max-w-3xl">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#3e3799]">
                GROWTH · DISTRIBUTION LAYER ($650/MO)
              </span>
              <h1 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[-0.035em] leading-[1.04]">
                You already write. <em className="italic text-[#3e3799]">Almost nobody sees it.</em>
              </h1>
              <p className="text-base sm:text-lg text-[#4b5163] leading-relaxed">
                Growth puts the posts you already publish in front of relevant buyers through targeted outbound engagement, active thread distribution, a dedicated Slack success manager, and monthly analytics—with zero added writing lift on your week.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-2xl">
                {[
                  'Inbound engagement amplification on your active posts',
                  'Strategic outbound engagement in target ICP buyer feeds',
                  'Dedicated Slack communication channel',
                  'Monthly reach & decision-maker analytics review',
                ].map((f) => (
                  <div key={f} className="p-3.5 rounded-xl bg-white border border-[#e4e1f2] flex items-start gap-2 text-xs sm:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#685bff] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <PricingSection100M />
        <FAQSection100M />
        <FinalCTA100M />
      </main>

      <Growth100mFooter />
    </div>
  );
};
