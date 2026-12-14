import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, X, ArrowRight } from 'lucide-react';
import { FAQS_100M } from '../../data/growth100mData';

export const FAQSection100M: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="py-20 sm:py-28 bg-[#f7f6fb] text-[#020915] border-t border-[#e4e1f2]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Sticky Header */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.035em] leading-[1.06]">
            Everything founders ask <em className="italic text-[#3e3799]">before the first call.</em>
          </h2>
          <p className="font-editorial-sans text-sm text-[#4b5163] leading-relaxed">
            If yours isn&apos;t here, ask us directly. You speak with the strategist who runs your account, never a generic script.
          </p>
          <div className="pt-2 space-y-3">
            <Link
              to="/100m/book-a-call"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#685bff] hover:bg-[#3e3799] text-white font-editorial text-base shadow-sm transition-colors"
            >
              <span>Book a Strategy Call</span>
            </Link>
            <div>
              <a
                href="mailto:ceo@acqsaai.com"
                className="text-xs font-mono text-[#4b5163] hover:text-[#020915] underline underline-offset-4"
              >
                ceo@acqsaai.com
              </a>
            </div>
          </div>
        </div>

        {/* Right Interactive Accordion */}
        <div className="lg:col-span-8 divide-y divide-[#e4e1f2] border-y border-[#e4e1f2]">
          {FAQS_100M.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.num} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left group"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#3e3799] font-semibold shrink-0">
                      {item.num}
                    </span>
                    <span className="font-editorial text-xl sm:text-2xl text-[#020915] group-hover:text-[#3e3799] transition-colors">
                      {item.q}
                    </span>
                  </div>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#685bff] text-white'
                        : 'border border-[#e4e1f2] text-[#4b5163] bg-white'
                    }`}
                  >
                    {isOpen ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 pl-8 pr-8 text-sm text-[#4b5163] leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const FinalCTA100M: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-[#0a0a16] text-white relative overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[360px] blur-[100px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(104,91,255,0.22) 0%, transparent 70%)' }}
      />
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 relative z-10 text-center space-y-6">
        <h2 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[-0.035em] leading-[1.04]">
          Your next post can sound <em className="italic text-[#a99cff]">like you.</em>
        </h2>
        <p className="font-editorial-sans text-sm sm:text-lg text-[#ffffff85] max-w-xl mx-auto leading-relaxed">
          One conversation, and we take the channel from there. If our model is not the right fit for your stage, we will tell you honestly on the call.
        </p>
        <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            to="/100m/book-a-call"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#685bff] hover:bg-[#5346eb] text-white font-editorial text-lg shadow-xl inline-flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
          >
            <span>Book a Strategy Call</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/100m/tools/profile-audit"
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-editorial-sans text-sm font-medium transition-colors"
          >
            Free LinkedIn Profile Audit Toolkit →
          </Link>
        </div>
      </div>
    </section>
  );
};
