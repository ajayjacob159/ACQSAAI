import React, { useState } from 'react';
import { Mic, Target, Zap, CheckCircle2, Sparkles } from 'lucide-react';
import { FOUR_STAGE_PROCESS, SPECIALIST_WRITERS } from '../../data/growth100mData';

export const MethodologySection100M: React.FC = () => {
  const [selectedIcp, setSelectedIcp] = useState<'ceo' | 'vp-sales' | 'cto'>('ceo');
  const [activeWriterIdx, setActiveWriterIdx] = useState(0);

  const icpProfiles = {
    ceo: {
      title: 'Series A–B B2B SaaS CEO',
      size: '$2M–$20M ARR · 15–120 employees',
      signals: ['Hiring founding AEs', 'Announced Seed/A raise', 'Posting about CAC payback'],
      pain: 'Founders lack time to write; demand inbound trust from enterprise buyers.',
    },
    'vp-sales': {
      title: 'VP of Sales / CRO',
      size: '50–300 employees · High-ACV outbound',
      signals: ['Cold email reply rates falling', 'Expanding SDR headcount', 'Evaluating ABM'],
      pain: 'Cold outbound fatigue forces teams toward warm executive social credibility.',
    },
    cto: {
      title: 'Technical Co-Founder / CTO',
      size: 'DevTools & AI Infrastructure',
      signals: ['Product-led adoption', 'Developer advocacy hiring', 'Enterprise security launches'],
      pain: 'Translating architectural tradeoffs into clear commercial value for CISOs & buyers.',
    },
  };

  return (
    <section id="process" className="py-20 sm:py-28 bg-[#f7f6fb] text-[#020915] border-y border-[#e4e1f2]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Sticky Overview */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
          <div className="font-mono text-xs font-bold text-[#3e3799] tracking-wide">#2</div>

          <h2 className="font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.035em] leading-[1.04]">
            Your brain, your voice, in the hands of a{' '}
            <em className="italic text-[#3e3799]">category specialist.</em>
          </h2>

          <p className="font-editorial-sans text-sm sm:text-base text-[#4b5163] leading-relaxed">
            Spend 30 minutes with your strategist and we translate your raw experience into weeks of authentic posts and signal-driven buyer conversations.
          </p>

          <ol className="space-y-3 pt-4 border-t border-[#e4e1f2] text-sm font-editorial-sans">
            {FOUR_STAGE_PROCESS.map((st) => (
              <li key={st.id} className="flex items-baseline gap-2.5 text-[#020915]">
                <span className="font-mono text-xs text-[#3e3799] font-semibold">{st.id}</span>
                <span>{st.shortLabel}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Right 4 Visual Stage Cards */}
        <div className="lg:col-span-8 space-y-7">
          {/* 2.1 Voice Research Dashboard */}
          <div
            className="bg-white border border-[#e4e1f2] rounded-[18px] p-6 sm:p-8 shadow-[0_18px_44px_rgba(2,9,21,0.07)] grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
          >
            <div className="md:col-span-6 space-y-3">
              <span className="text-xs font-mono font-bold text-[#3e3799]">2.1 UNDERSTAND THE FOUNDER&apos;S VOICE</span>
              <h3 className="font-editorial text-2xl sm:text-3xl leading-tight">
                {FOUR_STAGE_PROCESS[0].headline}
              </h3>
              <p className="text-sm text-[#4b5163] leading-relaxed">
                {FOUR_STAGE_PROCESS[0].description}
              </p>
              <div className="space-y-1.5 pt-2">
                {FOUR_STAGE_PROCESS[0].highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2 text-xs text-[#020915]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#685bff]" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Voice Corpus Archive Widget */}
            <div className="md:col-span-6 bg-[#faf9fc] border border-[#e4e1f2] rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-hand text-xl text-[#685bff]">“your online presence” ↘</span>
                <Mic className="w-4 h-4 text-[#685bff]" />
              </div>
              <div className="font-editorial text-3xl text-[#020915]">42 Sources Analyzed</div>
              <div className="divide-y divide-[#e4e1f2] text-xs">
                {[
                  { n: '01', s: 'SaaS Founder Podcast Ep. #48', t: 'Audio' },
                  { n: '02', s: 'Series A Announcement Memo', t: 'Press' },
                  { n: '03', s: 'YouTube Architecture Keynote', t: 'Video' },
                  { n: '04', s: 'Prior Top-10 Performing Posts', t: 'Feed' },
                ].map((item) => (
                  <div key={item.n} className="py-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 truncate">
                      <span className="font-mono text-[#685bff]">{item.n}</span>
                      <span className="font-editorial text-sm text-[#020915] truncate">{item.s}</span>
                    </div>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#f4f0ff] text-[#3e3799]">
                      {item.t}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2.2 Interactive ICP Research Card */}
          <div
            className="bg-white border border-[#e4e1f2] rounded-[18px] p-6 sm:p-8 shadow-[0_18px_44px_rgba(2,9,21,0.07)] grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
          >
            <div className="md:col-span-6 space-y-3">
              <span className="text-xs font-mono font-bold text-[#3e3799]">2.2 RESEARCH THE IDEAL CUSTOMER PROFILE</span>
              <h3 className="font-editorial text-2xl sm:text-3xl leading-tight">
                {FOUR_STAGE_PROCESS[1].headline}
              </h3>
              <p className="text-sm text-[#4b5163] leading-relaxed">
                {FOUR_STAGE_PROCESS[1].description}
              </p>

              {/* Interactive ICP Switcher */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {([
                  { id: 'ceo', label: 'SaaS CEO' },
                  { id: 'vp-sales', label: 'VP Sales' },
                  { id: 'cto', label: 'CTO / Technical' },
                ] as const).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedIcp(tab.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      selectedIcp === tab.id
                        ? 'bg-[#685bff] text-white'
                        : 'bg-[#f7f6fb] text-[#4b5163] border border-[#e4e1f2]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive ICP Target Card */}
            <div className="md:col-span-6 bg-[#faf9fc] border border-[#e4e1f2] rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-hand text-xl text-[#685bff]">↙ “your buyer”</span>
                <Target className="w-4 h-4 text-[#685bff]" />
              </div>

              <div className="p-4 rounded-xl bg-[#14141f] text-white space-y-1">
                <div className="text-xs font-mono text-[#a99cff]">ACTIVE TARGET PERSONA</div>
                <div className="font-editorial text-xl">{icpProfiles[selectedIcp].title}</div>
                <div className="text-xs text-white/75">{icpProfiles[selectedIcp].size}</div>
              </div>

              <div className="space-y-1.5">
                <div className="text-[11px] font-mono uppercase text-[#4b5163]">Verified Buying Signals:</div>
                <div className="flex flex-wrap gap-1.5">
                  {icpProfiles[selectedIcp].signals.map((sig) => (
                    <span
                      key={sig}
                      className="text-[11px] px-2.5 py-1 rounded-md bg-[#f4f0ff] text-[#3e3799] font-medium"
                    >
                      {sig}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#4b5163] border-t border-[#e4e1f2] pt-2.5">
                {icpProfiles[selectedIcp].pain}
              </p>
            </div>
          </div>

          {/* 2.3 Match with Specialist Writers */}
          <div
            className="bg-white border border-[#e4e1f2] rounded-[18px] p-6 sm:p-8 shadow-[0_18px_44px_rgba(2,9,21,0.07)] grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
          >
            <div className="md:col-span-5 space-y-3">
              <span className="text-xs font-mono font-bold text-[#3e3799]">2.3 MATCH WITH SPECIALIST WRITERS</span>
              <h3 className="font-editorial text-2xl sm:text-3xl leading-tight">
                {FOUR_STAGE_PROCESS[2].headline}
              </h3>
              <p className="text-sm text-[#4b5163] leading-relaxed">
                {FOUR_STAGE_PROCESS[2].description}
              </p>
              <p className="font-hand text-xl text-[#3e3799] pt-1">
                ↳ Click a strategist to inspect background
              </p>
            </div>

            <div className="md:col-span-7 space-y-2">
              {SPECIALIST_WRITERS.map((writer, idx) => (
                <button
                  key={writer.name}
                  type="button"
                  onClick={() => setActiveWriterIdx(idx)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center gap-3 ${
                    activeWriterIdx === idx
                      ? 'bg-[#f4f0ff] border-[#685bff] shadow-2xs'
                      : 'bg-[#faf9fc] border-[#e4e1f2] opacity-80 hover:opacity-100'
                  }`}
                >
                  {writer.avatar ? (
                    <img
                      src={writer.avatar}
                      alt={writer.name}
                      className="w-10 h-10 rounded-full object-cover border-2 border-[#685bff]"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#e4e1f2] text-[#3e3799] font-editorial font-bold text-xs flex items-center justify-center shrink-0">
                      {writer.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-editorial text-base text-[#020915]">{writer.name}</span>
                      <span className="font-hand text-lg text-[#685bff] shrink-0">
                        {activeWriterIdx === idx ? '✓ matched' : ''}
                      </span>
                    </div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#3e3799]">
                      {writer.specialty}
                    </div>
                    {activeWriterIdx === idx && (
                      <p className="text-xs text-[#4b5163] mt-1.5 leading-relaxed">{writer.background}</p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 2.4 Identify and Engage Potential Customers (Lead Intelligence Dashboard) */}
          <div
            className="bg-white border border-[#e4e1f2] rounded-[18px] p-6 sm:p-8 shadow-[0_18px_44px_rgba(2,9,21,0.07)] grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
          >
            <div className="md:col-span-6 space-y-3">
              <span className="text-xs font-mono font-bold text-[#3e3799]">2.4 SIGNAL-BASED OUTBOUND</span>
              <h3 className="font-editorial text-2xl sm:text-3xl leading-tight">
                {FOUR_STAGE_PROCESS[3].headline}
              </h3>
              <p className="text-sm text-[#4b5163] leading-relaxed">
                {FOUR_STAGE_PROCESS[3].description}
              </p>
              <div className="space-y-1.5 pt-2">
                {FOUR_STAGE_PROCESS[3].highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2 text-xs text-[#020915]">
                    <Zap className="w-3.5 h-3.5 text-[#685bff]" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Animated Signal Dashboard */}
            <div className="md:col-span-6 rounded-2xl border border-[#e4e1f2] p-4 bg-gradient-to-b from-[#fdfcff] to-[#f4f0ff]/60 space-y-3">
              <div className="bg-white rounded-xl p-3.5 border border-[#e4e1f2] space-y-2 shadow-2xs">
                <div className="flex items-center gap-2 text-xs font-medium text-[#020915]">
                  <Sparkles className="w-3.5 h-3.5 text-[#685bff] animate-pulse" />
                  <span>Scanning live buying signals...</span>
                </div>
                <div className="flex flex-wrap gap-1.5 text-[11px]">
                  <span className="px-2 py-0.5 rounded bg-[#f4f0ff] text-[#3e3799] font-medium">Series A–B SaaS</span>
                  <span className="px-2 py-0.5 rounded bg-[#f4f0ff] text-[#3e3799] font-medium">VP / C-Suite</span>
                  <span className="px-2 py-0.5 rounded bg-[#f4f0ff] text-[#3e3799] font-medium">Engaged w/ ICP Thread</span>
                </div>
              </div>

              <div className="space-y-2">
                {[
                  { name: 'Rachel D.', role: 'VP Revenue · CloudOps', match: '98% ICP match', signal: 'Commented on GTM thread' },
                  { name: 'Marcus K.', role: 'CEO · DevStack AI', match: '95% ICP match', signal: 'Visited profile 2× this week' },
                  { name: 'Hannah L.', role: 'Head of Growth · Ledgerly', match: '93% ICP match', signal: 'Downloaded Founder Brief' },
                ].map((lead) => (
                  <div
                    key={lead.name}
                    className="bg-white rounded-xl border border-[#e4e1f2] p-2.5 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-medium text-[#020915] truncate">{lead.name} · {lead.role}</div>
                      <div className="text-[11px] text-[#4b5163] truncate">{lead.signal}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-[#eaf6ef] text-[#1c7a4e] font-mono text-[10px] font-bold shrink-0">
                      {lead.match}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
