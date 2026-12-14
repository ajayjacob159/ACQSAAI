import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Sparkles, User } from 'lucide-react';
import { AI_SLOP_TELLS } from '../../data/growth100mData';

export const AiSlopSection100M: React.FC = () => {
  const [selectedTell, setSelectedTell] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'ai' | 'human'>('ai');

  const consequences = [
    {
      title: 'Poor organic engagement',
      detail: 'Buyers skim past synthetic phrasing inside 0.8 seconds—killing algorithmic dwell time before the second line.',
    },
    {
      title: 'Zero category differentiation',
      detail: 'When every founder prompts the same model for hooks, your voice merges into thousands of indistinguishable clones.',
    },
    {
      title: 'Inconsistent publishing streaks',
      detail: 'Staring at an empty doc after client firefighting kills weekly cadence inside three weeks.',
    },
    {
      title: 'Weak buyer & investor trust',
      detail: 'Senior enterprise VPs immediately doubt technical credibility when a CEO posts generic AI truisms.',
    },
    {
      title: 'Low-intent conversations',
      detail: 'Vague platitudes only attract engagement pods and peers—never decision-makers holding SaaS budgets.',
    },
  ];

  return (
    <section
      id="why"
      className="py-20 sm:py-28 text-[#020915] relative"
      style={{
        background:
          'linear-gradient(180deg, #e9e6f4 0%, #f1eff7 6%, #fdfcfa 20%, #faf8f4 80%, #f7f6fb 100%)',
      }}
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Sticky Editorial Navigation */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
          <div className="font-mono text-xs font-bold text-[#3e3799] tracking-wide">#1</div>

          <h2 className="font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.035em] leading-[1.04]">
            “AI slop” officially has <em className="italic text-[#3e3799]">its own Wikipedia page.</em>
          </h2>

          <p className="font-editorial-sans text-sm sm:text-base text-[#4b5163] leading-relaxed">
            Your buyers’ feed is flooded with automated noise. It has never been easier to command attention simply by sounding like an insightful human.
          </p>

          <ol className="space-y-3 pt-4 border-t border-[#e4e1f2] text-sm font-editorial-sans">
            <li className="flex items-baseline gap-2.5 text-[#020915] font-medium">
              <span className="font-mono text-xs text-[#3e3799]">1.1</span>
              <span>AI in your feed (The 6 tells)</span>
            </li>
            <li className="flex items-baseline gap-2.5 text-[#4b5163]">
              <span className="font-mono text-xs text-[#3e3799]">1.2</span>
              <span>Writing it yourself & why it stalls</span>
            </li>
            <li className="flex items-baseline gap-2.5 text-[#4b5163]">
              <span className="font-mono text-xs text-[#3e3799]">1.3</span>
              <span>The 30-second feed challenge</span>
            </li>
          </ol>
        </div>

        {/* Right Interactive Panels */}
        <div className="lg:col-span-8 space-y-8">
          {/* Card 1.1: Interactive AI Tell Dissector & AI vs Human Toggle */}
          <div
            className="bg-white border border-[#e4e1f2] rounded-[18px] p-6 sm:p-9 shadow-[0_18px_44px_rgba(2,9,21,0.08)] space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e1f2] pb-4">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase text-[#3e3799]">
                  1.1 Interactive Feed Audit
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#020915]">
                  Why buyers spot generic AI instantly
                </h3>
              </div>

              {/* AI vs Human Rewrite Switch */}
              <div className="inline-flex p-1 rounded-full bg-[#f7f6fb] border border-[#e4e1f2]">
                <button
                  type="button"
                  onClick={() => setViewMode('ai')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                    viewMode === 'ai'
                      ? 'bg-[#d64545]/15 text-[#a82424] font-semibold'
                      : 'text-[#4b5163]'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Generic AI Draft</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('human')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                    viewMode === 'human'
                      ? 'bg-[#685bff] text-white font-semibold'
                      : 'text-[#4b5163]'
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Voice-Extracted Human</span>
                </button>
              </div>
            </div>

            {viewMode === 'ai' ? (
              <div className="space-y-5">
                <div className="p-5 rounded-2xl bg-[#faf9fc] border border-[#e4e1f2] space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#e2ddf4] to-[#cdc5e8]" />
                    <div>
                      <div className="text-sm font-medium text-[#020915]">Any founder, any Tuesday</div>
                      <div className="text-xs text-[#4b5163]">Building in SaaS · 2h · 🌐</div>
                    </div>
                  </div>

                  <p className="text-base sm:text-lg leading-relaxed text-[#020915]">
                    <mark
                      onClick={() => setSelectedTell(1)}
                      className="cursor-pointer bg-[#d64545]/15 text-[#a82424] px-1 rounded"
                    >
                      🚀 Thrilled to share<sup className="ml-0.5 font-bold">1</sup>
                    </mark>{' '}
                    some exciting news!{' '}
                    <mark
                      onClick={() => setSelectedTell(2)}
                      className="cursor-pointer bg-[#d64545]/15 text-[#a82424] px-1 rounded"
                    >
                      Here&apos;s the thing<sup className="ml-0.5 font-bold">2</sup>
                    </mark>{' '}
                    <mark
                      onClick={() => setSelectedTell(3)}
                      className="cursor-pointer bg-[#d64545]/15 text-[#a82424] px-1 rounded"
                    >
                      —<sup className="ml-0.5 font-bold">3</sup>
                    </mark>{' '}
                    <mark
                      onClick={() => setSelectedTell(4)}
                      className="cursor-pointer bg-[#d64545]/15 text-[#a82424] px-1 rounded"
                    >
                      it&apos;s not about posting more, it&apos;s about posting better<sup className="ml-0.5 font-bold">4</sup>
                    </mark>
                    .{' '}
                    <mark
                      onClick={() => setSelectedTell(5)}
                      className="cursor-pointer bg-[#d64545]/15 text-[#a82424] px-1 rounded"
                    >
                      Let that sink in.<sup className="ml-0.5 font-bold">5</sup>
                    </mark>{' '}
                    <mark
                      onClick={() => setSelectedTell(6)}
                      className="cursor-pointer bg-[#d64545]/15 text-[#a82424] px-1 rounded"
                    >
                      👇<sup className="ml-0.5 font-bold">6</sup>
                    </mark>
                  </p>
                </div>

                {/* 6 Interactive Tell Callouts */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {AI_SLOP_TELLS.map((tell) => (
                    <button
                      type="button"
                      key={tell.num}
                      onClick={() => setSelectedTell(tell.num)}
                      className={`text-left p-2.5 rounded-xl border text-xs transition-all flex items-baseline gap-2 ${
                        selectedTell === tell.num
                          ? 'border-[#a82424] bg-[#d64545]/8 text-[#a82424]'
                          : 'border-[#e4e1f2] text-[#4b5163] hover:border-[#d64545]/40'
                      }`}
                    >
                      <span className="font-mono font-bold text-[#a82424]">{tell.num}</span>
                      <span>{tell.label}</span>
                    </button>
                  ))}
                </div>

                <div className="pt-2 border-t border-[#e4e1f2] flex items-center justify-between flex-wrap gap-2">
                  <span className="font-editorial text-xl text-[#020915]">
                    Six tells. Twenty-eight words. Not one of them yours.
                  </span>
                  <span className="text-xs font-mono text-[#a82424]">Click toggle above to inspect human rewrite →</span>
                </div>
              </div>
            ) : (
              <div className="p-5 rounded-2xl bg-[#f4f0ff]/60 border border-[#685bff]/35 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src="/rocky-jacob.jpg"
                      alt="Founder Author"
                      className="w-10 h-10 rounded-full object-cover border border-[#685bff]/30"
                    />
                    <div>
                      <div className="text-sm font-medium text-[#020915]">Founder Voice Capture · Extracted in 30 Min</div>
                      <div className="text-xs text-[#3e3799]">Specific story · Zero templates</div>
                    </div>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>

                <div className="space-y-2.5 text-sm sm:text-base text-[#020915] leading-relaxed">
                  <p>We lost a $64K ARR expansion deal on Tuesday afternoon because our onboarding took 19 days too long.</p>
                  <p>Not because our engineering broke—because we hid three setup steps behind an enterprise CSM call.</p>
                  <p>Removed the call on Thursday. Two self-serve pilot signups closed before Friday dinner.</p>
                </div>

                <div className="text-xs font-mono text-[#3e3799] pt-2 border-t border-[#e4e1f2]">
                  ✓ Concrete numbers, named tradeoff, zero synthetic idioms, real buyer pull.
                </div>
              </div>
            )}
          </div>

          {/* Card 1.2: Why DIY Stalls + 5 Consequences */}
          <div
            className="bg-white border border-[#e4e1f2] rounded-[18px] p-6 sm:p-9 shadow-[0_18px_44px_rgba(2,9,21,0.08)] space-y-6"
          >
            <div>
              <span className="text-[11px] font-mono font-bold uppercase text-[#3e3799]">1.2 Writing It Yourself</span>
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#020915] mt-1">
                So you open a blank draft yourself.
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-y border-[#e4e1f2] py-5">
              {[
                { day: 'DAY 1', w: '100%', text: 'Three posts. Three likes. Takes four hours.' },
                { day: 'DAY 7', w: '35%', text: 'Product fires hit. You ship one rushed post.' },
                { day: 'DAY 21', w: '5%', text: 'You stop posting completely. Pipeline dries.' },
              ].map((b) => (
                <div key={b.day} className="space-y-2.5">
                  <div className="font-mono text-[11px] font-bold tracking-[0.13em] text-[#3e3799]">{b.day}</div>
                  <div className="h-[3px] bg-[#e4e1f2] rounded-full overflow-hidden">
                    <div className="h-full bg-[#685bff]" style={{ width: b.w }} />
                  </div>
                  <p className="text-sm text-[#4b5163]">{b.text}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#4b5163]">
                The commercial cost of generic or inconsistent posting:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {consequences.map((c) => (
                  <div key={c.title} className="p-3 rounded-xl bg-[#faf9fc] border border-[#e4e1f2] flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-[#a82424] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold text-[#020915]">{c.title}</div>
                      <div className="text-xs text-[#4b5163] mt-0.5">{c.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 1.3: The 30-Second Challenge */}
          <div
            className="rounded-[18px] p-7 sm:p-10 text-white shadow-xl"
            style={{ background: 'linear-gradient(160deg, #685bff 0%, #3e3799 100%)' }}
          >
            <div className="text-xs font-mono uppercase tracking-widest text-white/75 mb-3">
              1.3 The Feed Reality Check
            </div>
            <p className="font-editorial text-2xl sm:text-3xl leading-snug">
              Open LinkedIn. Scroll for 30 seconds. Count the posts above 100 engagements.{' '}
              <em className="italic text-white/80 block mt-2">
                Decision-makers tune out predictable AI copy—authentic founder perspective wins every quarter.
              </em>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
