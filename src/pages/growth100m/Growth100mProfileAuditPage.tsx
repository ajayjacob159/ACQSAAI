import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, CheckCircle2, Copy, ArrowRight, Sparkles } from 'lucide-react';
import { Growth100mNavbar } from '../../components/growth100m/Growth100mNavbar';
import { FinalCTA100M } from '../../components/growth100m/FAQAndFinalCTA100M';
import { Growth100mFooter } from '../../components/growth100m/Growth100mFooter';
import { LINKEDIN_AUDIT_PROMPT } from '../../data/growth100mData';
import { addSubscriber } from '../../lib/supabase';

const AUDIT_CHECKS = [
  'My headline states exactly who I help + measurable commercial outcome (not just CEO @ Company).',
  'My cover banner visually confirms my category positioning and value proposition.',
  'My profile photo is sharp, well-lit, approachable, and eye-level.',
  'My Featured section links directly to 1 clear booking call, lead magnet, or flagship proof study.',
  'My About opener hooks buyers on their pain inside 2 lines (above "see more").',
  'My Experience section showcases product/company proof rather than old resume duties.',
  'My last 5 posts sound distinctly human with specific numbers—zero AI clichés.',
  'Decision-makers in my ICP can understand what we sell in under 5 seconds.',
  'My activity section shows thoughtful comments inside target buyer threads.',
];

export const Growth100mProfileAuditPage: React.FC = () => {
  const [checked, setChecked] = useState<boolean[]>(Array(9).fill(false));
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [email, setEmail] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Free LinkedIn Profile Audit Toolkit | ACQSA $100M';
    window.scrollTo(0, 0);
  }, []);

  const score = checked.filter(Boolean).length;

  const toggleCheck = (idx: number) => {
    setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(LINKEDIN_AUDIT_PROMPT).then(() => {
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2500);
    });
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    try {
      await addSubscriber(email, '100m_profile_audit_toolkit');
      setUnlocked(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f6fb] text-[#020915] font-editorial-sans flex flex-col">
      <Growth100mNavbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 space-y-14">
          {/* Header */}
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#3e3799]">
              INTERACTIVE TOOL · PROFILE CONVERSION SCORECARD
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[-0.035em] leading-[1.04]">
              LinkedIn Profile Audit <em className="italic text-[#3e3799]">with AI</em>
            </h1>
            <p className="text-base sm:text-lg text-[#4b5163] leading-relaxed">
              See what an enterprise buyer learns from your profile inside five seconds—and spot where qualified pipeline leaks out before booking.
            </p>
          </div>

          {/* Example Before / After Audit Card */}
          <div className="bg-white border border-[#e4e1f2] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-[#e4e1f2] pb-3">
              <span className="text-xs font-mono font-bold text-[#3e3799]">EXAMPLE AI AUDIT FINDING · HEADLINE</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#d64545]/15 text-[#a82424] font-mono text-xs font-bold">
                Score: 4 / 10
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div className="p-4 rounded-xl bg-[#faf9fc] border border-[#e4e1f2] space-y-1.5">
                <div className="text-xs font-mono text-[#a82424] font-bold">WHAT BUYERS SEE TODAY</div>
                <div className="font-medium text-[#020915]">&ldquo;Founder | Advisor | Helping companies scale&rdquo;</div>
                <p className="text-xs text-[#4b5163]">
                  Buyer gap: Cannot tell which companies you serve or what concrete commercial metric improves.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#f4f0ff]/70 border border-[#685bff]/35 space-y-1.5">
                <div className="text-xs font-mono text-[#3e3799] font-bold">SUGGESTED HUMAN REWRITE</div>
                <div className="font-medium text-[#020915]">
                  &ldquo;I help Series A–B B2B SaaS teams fix enterprise onboarding handoffs so new customers hit value inside 7 days.&rdquo;
                </div>
                <p className="text-xs text-[#3e3799]">
                  Immediate ICP fit + specific problem + crisp conversion clarity.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive 9-Area Self-Scorer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white border border-[#e4e1f2] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#020915]">
                9-Area Profile Scorecard
              </h2>
              <p className="text-xs sm:text-sm text-[#4b5163]">
                Check every statement that accurately reflects your live LinkedIn profile today:
              </p>

              <div className="space-y-2.5 pt-2">
                {AUDIT_CHECKS.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleCheck(idx)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 text-xs sm:text-sm ${
                      checked[idx]
                        ? 'bg-[#f4f0ff] border-[#685bff] text-[#020915]'
                        : 'bg-[#faf9fc] border-[#e4e1f2] text-[#4b5163] hover:border-[#685bff]/40'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                        checked[idx]
                          ? 'bg-[#685bff] border-[#685bff] text-white'
                          : 'bg-white border-[#e4e1f2]'
                      }`}
                    >
                      {checked[idx] && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <span className="leading-snug">{item}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Live Score & Prompt Toolkit Card */}
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
              <div className="bg-[#0a0a16] text-white rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
                <div className="text-xs font-mono text-[#a99cff]">LIVE PROFILE SCORE</div>
                <div className="flex items-baseline gap-2">
                  <span className="font-editorial text-6xl text-white">{score}</span>
                  <span className="font-editorial text-2xl text-[#ffffff61]">/ 9</span>
                </div>
                <p className="text-xs sm:text-sm text-[#ffffff9e] leading-relaxed">
                  {score <= 4
                    ? 'High Leakage: Buyers visiting your profile likely bounce before booking. Fix Headline, Banner, and Featured CTA first.'
                    : score <= 7
                      ? 'Solid Base: Sharpen your About proof and human voice specifics to double demo clickthrough.'
                      : 'Conversion-Ready Profile: Focus next on 3–5×/week voice-extracted posts and signal outbound.'}
                </p>

                <div className="pt-2 border-t border-white/15">
                  {!unlocked ? (
                    <form onSubmit={handleUnlock} className="space-y-2.5">
                      <label className="text-xs text-[#a99cff] font-mono block">
                        Email to save full scorecard &amp; AI audit prompt:
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-[#a99cff]"
                      />
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-2.5 rounded-full bg-[#685bff] hover:bg-[#5346eb] text-white font-editorial text-base transition-colors"
                      >
                        {submitting ? 'Unlocking...' : 'Unlock Full AI Audit Prompt'}
                      </button>
                    </form>
                  ) : (
                    <div className="text-xs text-emerald-300 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Toolkit unlocked &amp; saved. Copy your AI prompt below!</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Copyable AI Audit Prompt */}
              <div className="bg-white border border-[#e4e1f2] rounded-2xl p-6 space-y-3 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#3e3799] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#685bff]" />
                    <span>PASTE-READY AI AUDIT PROMPT</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyPrompt}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4f0ff] hover:bg-[#685bff] hover:text-white text-[#3e3799] text-xs font-medium transition-colors"
                  >
                    {copiedPrompt ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedPrompt ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="p-3.5 rounded-xl bg-[#faf9fc] border border-[#e4e1f2] text-[11px] font-mono whitespace-pre-wrap text-[#4b5163] max-h-60 overflow-y-auto">
                  {LINKEDIN_AUDIT_PROMPT}
                </pre>
                <Link
                  to="/100m/book-a-call"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#685bff] hover:underline pt-1"
                >
                  <span>Bring your score to a free 30-min strategy call</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <FinalCTA100M />
      <Growth100mFooter />
    </div>
  );
};
