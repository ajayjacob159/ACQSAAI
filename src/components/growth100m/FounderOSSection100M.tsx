import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { FOUNDER_OS_MODULES } from '../../data/growth100mData';

export const FounderOSSection100M: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section
      id="what"
      className="relative py-24 sm:py-32 bg-[#0a0a16] text-white overflow-hidden"
    >
      {/* Subtle violet ambient aura */}
      <div
        className="absolute -top-40 left-1/4 w-[680px] h-[520px] rounded-full blur-[90px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(104,91,255,0.22) 0%, transparent 70%)' }}
      />

      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 relative z-10 space-y-20">
        {/* Pull Quote Opener */}
        <div
          className="max-w-4xl space-y-6 border-b border-[#ffffff17] pb-16"
        >
          <blockquote className="font-editorial text-3xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-[-0.035em] leading-[1.08] text-white">
            &ldquo;Consistent, voice-accurate founder posts turned LinkedIn from an afterthought into{' '}
            <em className="italic text-[#a99cff]">enterprise pipeline within 60 days.</em>&rdquo;
          </blockquote>
          <div className="flex items-center gap-3 text-sm text-[#ffffff80]">
            <img
              src="/rocky-jacob.jpg"
              alt="Rocky Jacob"
              className="w-10 h-10 rounded-full object-cover border border-white/20"
            />
            <div>
              <div className="text-white font-medium">ACQSA $100M Flagship Standard</div>
              <div className="text-xs text-[#ffffff80]">Voice extraction · Distribution · Pipeline conversion</div>
            </div>
          </div>
        </div>

        {/* Flagship Founder OS 6-Stage Showcase */}
        <div className="space-y-12">
          <div className="space-y-3">
            <div className="font-mono text-xs text-[#a99cff] tracking-wider">#3 FOUNDER OS</div>
            <h2 className="font-editorial text-4xl sm:text-6xl lg:text-[4.5rem] font-normal tracking-[-0.04em] leading-[0.98]">
              Founder OS
            </h2>
            <p className="font-editorial-sans text-lg sm:text-xl text-[#ffffff9e] max-w-2xl">
              One 30-minute conversation a week from you. Every stage below is handled by our senior editorial &amp; outbound team.
            </p>
          </div>

          {/* Interactive Progress Indicator Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-[11px] font-mono text-[#a99cff]">
              <span>STAGE {FOUNDER_OS_MODULES[activeStage].num} OF 06 · {FOUNDER_OS_MODULES[activeStage].state}</span>
              <span>CLICK STAGE TO INSPECT WORKFLOW</span>
            </div>
            <div className="h-[2px] w-full bg-[#ffffff1f] rounded-full overflow-hidden">
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${((activeStage + 1) / FOUNDER_OS_MODULES.length) * 100}%`,
                  background: 'linear-gradient(90deg, #685bff, #a99cff)',
                }}
              />
            </div>
          </div>

          {/* 6-Stage Modules Timeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
            {FOUNDER_OS_MODULES.map((mod, idx) => {
              const isSelected = idx <= activeStage;
              return (
                <button
                  key={mod.num}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`text-left py-5 border-b border-[#ffffff17] flex items-start gap-4 transition-all group ${
                    isSelected ? 'opacity-100' : 'opacity-55 hover:opacity-90'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono shrink-0 mt-1 border transition-colors ${
                      idx === activeStage
                        ? 'bg-[#685bff] border-[#a99cff] text-white'
                        : isSelected
                          ? 'bg-[#a99cff]/20 border-[#a99cff]/40 text-[#a99cff]'
                          : 'border-white/20 text-white/50'
                    }`}
                  >
                    {idx < activeStage ? <Check className="w-3.5 h-3.5" /> : mod.num}
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-editorial-sans font-medium text-lg sm:text-xl text-white group-hover:text-[#a99cff] transition-colors">
                        {mod.title}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#a99cff]/80">
                        {mod.state}
                      </span>
                    </div>
                    <p className="text-sm text-[#ffffff80] leading-relaxed">{mod.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Price & CTA Footer */}
          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-baseline gap-2">
              <span className="font-editorial text-4xl sm:text-5xl tracking-[-0.035em] text-white">
                $3,999
              </span>
              <span className="font-editorial-sans text-sm text-[#ffffff80]">/month · Month-to-month</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/100m/book-a-call"
                className="px-7 py-3.5 rounded-full bg-[#685bff] hover:bg-[#5446eb] text-white font-editorial text-lg shadow-xl transition-all hover:scale-[1.02] inline-flex items-center gap-2"
              >
                <span>Book a Strategy Call</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/100m/founder-os"
                className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-editorial-sans text-sm font-medium transition-colors"
              >
                Inspect Founder OS Breakdown
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
