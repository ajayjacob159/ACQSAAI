import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { VERIFIED_TESTIMONIALS_100M } from '../../data/growth100mData';

export const TestimonialsSection100M: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const prev = () => setActiveSlide((p) => (p === 0 ? VERIFIED_TESTIMONIALS_100M.length - 1 : p - 1));
  const next = () => setActiveSlide((p) => (p === VERIFIED_TESTIMONIALS_100M.length - 1 ? 0 : p + 1));

  return (
    <section
      id="testimonials"
      className="py-20 sm:py-28 text-white relative"
      style={{
        background: 'linear-gradient(180deg, #0a0a16 0%, #101022 65%, #f7f6fb 100%)',
      }}
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 space-y-12">
        {/* Header + Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffffff0a] border border-[#ffffff20] text-xs font-mono text-[#a99cff]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>VERIFIED CLIENT FEEDBACK</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.035em] leading-[1.06]">
              Nobody on your executive team has time{' '}
              <em className="italic text-[#a99cff]">to guess LinkedIn.</em>
            </h2>
            <p className="text-sm text-[#ffffff85] leading-relaxed">
              Verified client outcomes across B2B SaaS, creative direction, and executive outbound systems delivered by the ACQSA AI team.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Highlight Carousel Banner (Desktop/Mobile Focus) */}
        <div className="p-7 sm:p-10 rounded-2xl bg-[#ffffff0a] border border-[#ffffff20] backdrop-blur-md space-y-6">
          <div className="inline-block px-3 py-1 rounded-full bg-[#685bff]/25 border border-[#a99cff]/40 text-xs font-mono text-[#a99cff]">
            {VERIFIED_TESTIMONIALS_100M[activeSlide].metric}
          </div>
          <blockquote className="font-editorial text-2xl sm:text-3xl leading-snug text-white">
            &ldquo;{VERIFIED_TESTIMONIALS_100M[activeSlide].quote}&rdquo;
          </blockquote>
          <div className="flex items-center justify-between flex-wrap gap-4 border-t border-white/10 pt-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#685bff] text-white font-editorial font-semibold text-sm flex items-center justify-center">
                {VERIFIED_TESTIMONIALS_100M[activeSlide].name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div>
                <div className="text-sm font-medium text-white">
                  {VERIFIED_TESTIMONIALS_100M[activeSlide].name}
                </div>
                <div className="text-xs text-[#ffffff80]">
                  {VERIFIED_TESTIMONIALS_100M[activeSlide].title}, {VERIFIED_TESTIMONIALS_100M[activeSlide].company}
                </div>
              </div>
            </div>
            <div className="flex gap-1.5">
              {VERIFIED_TESTIMONIALS_100M.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Select testimonial ${i + 1}`}
                  onClick={() => setActiveSlide(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === activeSlide ? 'w-6 bg-[#a99cff]' : 'w-2 bg-white/25'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Responsive 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {VERIFIED_TESTIMONIALS_100M.map((item, idx) => (
            <div
              key={item.name}
              onClick={() => setActiveSlide(idx)}
              className="cursor-pointer rounded-[16px] p-6 bg-[#131424]/95 border border-[#ffffff1a] hover:border-[#a99cff]/60 transition-all flex flex-col justify-between space-y-5 shadow-lg"
            >
              <div className="space-y-3">
                <span className="text-[11px] font-mono text-[#a99cff] block">
                  ✓ {item.metric}
                </span>
                <p className="text-sm text-white/85 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3 border-t border-white/10 pt-3">
                <div className="w-8 h-8 rounded-full bg-[#685bff]/30 border border-[#a99cff]/40 text-xs font-editorial flex items-center justify-center text-white">
                  {item.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <div className="text-xs font-medium text-white">{item.name}</div>
                  <div className="text-[11px] text-white/60">
                    {item.title}, {item.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
