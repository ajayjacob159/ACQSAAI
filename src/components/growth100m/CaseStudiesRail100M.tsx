import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Linkedin } from 'lucide-react';
import { CASE_STUDIES_100M } from '../../data/growth100mData';

export const CaseStudiesRail100M: React.FC = () => {
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(1);

  const scrollRail = (direction: 'prev' | 'next') => {
    if (!railRef.current) return;
    const step = 300;
    railRef.current.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const handleScrollUpdate = () => {
    if (!railRef.current) return;
    const { scrollLeft } = railRef.current;
    const idx = Math.min(CASE_STUDIES_100M.length, Math.max(1, Math.round(scrollLeft / 280) + 1));
    setActiveIndex(idx);
  };

  return (
    <section
      id="work"
      className="py-20 sm:py-28 text-[#020915] overflow-hidden relative"
      style={{
        background:
          'radial-gradient(70% 90% at 4% 0, rgba(104,91,255,0.10), transparent 60%), linear-gradient(170deg, #f3f1fb 0%, #efedf8 50%, #e9e6f4 100%)',
      }}
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Sticky Editorial Header */}
        <div className="lg:col-span-4 space-y-5">
          <div className="flex items-center gap-2.5 text-xs font-mono tracking-[0.12em] text-[#4b5163]">
            <span className="text-[#3e3799] font-bold">
              {String(activeIndex).padStart(2, '0')}
            </span>
            <span className="w-9 h-[1px] bg-[#d9d4ee]" />
            <span>{String(CASE_STUDIES_100M.length).padStart(2, '0')}</span>
          </div>

          <h2 className="font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.035em] leading-[1.04]">
            People who made money <em className="italic text-[#3e3799]">being human</em> on LinkedIn
          </h2>

          <p className="font-editorial-sans text-sm sm:text-base text-[#4b5163] leading-relaxed">
            Writing your content, publishing consistently, positioning your voice, and engaging target buyers—we run the whole engine from one weekly call.
          </p>

          <p className="text-[11px] font-mono text-[#4b5163]/80 bg-white/60 border border-[#e4e1f2] rounded-xl px-3 py-2">
            Public Reference Benchmarks: Published founder growth outcomes studied across leading B2B LinkedIn programs.
          </p>

          {/* Horizontal Controls */}
          <div className="flex items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => scrollRail('prev')}
              aria-label="Scroll case studies left"
              className="w-10 h-10 rounded-full bg-white border border-[#e4e1f2] hover:border-[#685bff] flex items-center justify-center text-[#020915] hover:text-[#685bff] transition-colors shadow-2xs"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail('next')}
              aria-label="Scroll case studies right"
              className="w-10 h-10 rounded-full bg-white border border-[#e4e1f2] hover:border-[#685bff] flex items-center justify-center text-[#020915] hover:text-[#685bff] transition-colors shadow-2xs"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/100m/case-studies"
              className="ml-2 text-xs font-editorial-sans font-medium text-[#3e3799] hover:text-[#685bff] underline underline-offset-4"
            >
              All case studies →
            </Link>
          </div>
        </div>

        {/* Right Horizontal Scrolling Rail */}
        <div className="lg:col-span-8 min-w-0">
          <div
            ref={railRef}
            onScroll={handleScrollUpdate}
            className="flex items-stretch gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-thin"
          >
            {CASE_STUDIES_100M.map((study) => (
              <div
                key={study.slug}
                className="flex-none w-[262px] sm:w-[272px] snap-start bg-white border border-[#e4e1f2] hover:border-[#685bff]/50 rounded-[14px] p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-[0_10px_26px_rgba(2,9,21,0.06)] hover:shadow-[0_18px_40px_rgba(2,9,21,0.11)]"
              >
                <div>
                  {/* Card Top Header */}
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-[#f4f0ff] border border-[#e4e1f2] text-[#3e3799] font-editorial font-semibold text-xs flex items-center justify-center shrink-0">
                      {study.avatarInitials}
                    </div>
                    <div className="min-w-0">
                      <div className="font-editorial-sans font-medium text-sm text-[#020915] truncate">
                        {study.clientName}
                      </div>
                      <div className="font-editorial-sans text-xs text-[#4b5163] truncate">
                        {study.company}
                      </div>
                    </div>
                    <a
                      href={study.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto text-[#4b5163] hover:text-[#685bff] transition-colors p-1"
                      aria-label={`${study.clientName} LinkedIn`}
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Hero Metric */}
                  <div className="pt-6 pb-1 font-editorial text-4xl font-normal tracking-[-0.04em] text-[#3e3799]">
                    {study.metric}
                  </div>
                  <div className="font-editorial-sans text-sm text-[#020915] pb-4 leading-snug">
                    {study.metricLabel}
                  </div>

                  {/* Support description */}
                  <p className="border-t border-[#e4e1f2] pt-3 text-xs text-[#4b5163] leading-relaxed min-h-[4.2rem]">
                    {study.summary}
                  </p>
                </div>

                {/* Action Link */}
                <div className="pt-4">
                  <Link
                    to={`/100m/case-studies/${study.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-editorial-sans font-medium text-[#3e3799] hover:text-[#685bff] group"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}

            {/* 10+ Summary End Card */}
            <div
              className="flex-none w-[262px] sm:w-[272px] snap-start rounded-[14px] p-5 flex flex-col justify-end text-white shadow-lg"
              style={{ background: 'linear-gradient(165deg, #685bff 0%, #3e3799 100%)' }}
            >
              <div className="font-editorial text-4xl tracking-[-0.04em] pb-1">185+</div>
              <div className="font-editorial-sans text-sm text-white pb-4">
                founders benchmarked across high-signal B2B categories
              </div>
              <p className="border-t border-white/25 pt-3 text-xs text-white/80 leading-relaxed">
                We cap active client engagements to keep strategy and writing senior-led.
              </p>
              <div className="pt-4">
                <Link
                  to="/100m/case-studies"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-white hover:underline"
                >
                  <span>See every case study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
