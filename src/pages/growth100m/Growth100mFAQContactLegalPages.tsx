import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, ArrowRight, Mail } from 'lucide-react';
import { Growth100mNavbar } from '../../components/growth100m/Growth100mNavbar';
import { FAQSection100M, FinalCTA100M } from '../../components/growth100m/FAQAndFinalCTA100M';
import { Growth100mFooter } from '../../components/growth100m/Growth100mFooter';
import { submitLead } from '../../lib/supabase';

export const Growth100mFAQPage: React.FC = () => {
  useEffect(() => {
    document.title = 'FAQ | ACQSA $100M LinkedIn Growth';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f6fb] text-[#020915] font-editorial-sans flex flex-col">
      <Growth100mNavbar />
      <main className="flex-1 pt-28">
        <section className="max-w-[1120px] mx-auto px-4 sm:px-6 pb-2 space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#3e3799]">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal tracking-[-0.03em]">
            Clear answers <em className="italic text-[#3e3799]">before your strategy call.</em>
          </h1>
        </section>
        <FAQSection100M />
        <FinalCTA100M />
      </main>
      <Growth100mFooter />
    </div>
  );
};

export const Growth100mBookingContactPage: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    linkedinUrl: '',
    tier: 'Founder OS ($3,999/month)',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = 'Book a Strategy Call & Contact | ACQSA $100M';
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitLead({
        name: form.name,
        email: form.email,
        company: form.company,
        linkedinUrl: form.linkedinUrl,
        packageInterest: form.tier,
        stage: form.notes,
        source: '100m_book_a_call',
      });
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f6fb] text-[#020915] font-editorial-sans flex flex-col">
      <Growth100mNavbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Call Breakdown */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#3e3799]">
              STRATEGY CALL · CONTACT
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-normal tracking-[-0.035em] leading-[1.06]">
              Thirty minutes, and <em className="italic text-[#3e3799]">a straight answer.</em>
            </h1>
            <p className="text-sm sm:text-base text-[#4b5163] leading-relaxed">
              A candid working session about your buyer market, your existing voice, and whether our team is the right partner to run your channel.
            </p>

            <div className="space-y-4 pt-2 border-t border-[#e4e1f2]">
              {[
                { n: '01', t: 'We audit your profile first', d: 'Before we get on Zoom, so we do not spend your time reading your own headline.' },
                { n: '02', t: 'You walk through what you sell', d: 'ICP buyers, current bottlenecks, and prior content wins or stalls.' },
                { n: '03', t: 'An honest recommendation', d: 'If Growth ($650/mo) is enough, we say so. If Founder OS is premature, we tell you upfront.' },
              ].map((s) => (
                <div key={s.n} className="flex items-start gap-3">
                  <span className="font-mono text-xs font-bold text-[#685bff] mt-0.5">{s.n}</span>
                  <div>
                    <div className="text-sm font-medium text-[#020915]">{s.t}</div>
                    <div className="text-xs text-[#4b5163] mt-0.5">{s.d}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#e4e1f2] space-y-3">
              <div className="text-xs font-mono font-bold text-[#3e3799]">DIRECT CALENDAR BOOKING</div>
              <a
                href="https://calendly.com/rockyjacob-ai/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 rounded-full bg-[#685bff] hover:bg-[#3e3799] text-white font-editorial text-base flex items-center justify-center gap-2 transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>Open Live Calendly Scheduler</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <div className="text-xs text-[#4b5163] flex items-center gap-1.5 pt-1">
                <Mail className="w-3.5 h-3.5 text-[#685bff]" />
                <span>Prefer email? Write <a href="mailto:ceo@acqsaai.com" className="underline text-[#020915]">ceo@acqsaai.com</a></span>
              </div>
            </div>
          </div>

          {/* Right Intake Form */}
          <div className="lg:col-span-7 bg-white border border-[#e4e1f2] rounded-2xl p-6 sm:p-10 shadow-sm">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="font-editorial text-2xl sm:text-3xl text-[#020915]">Request Your Profile Review &amp; Slot</h2>
                  <p className="text-xs text-[#4b5163] mt-1">Takes 60 seconds. Stored securely and reviewed personally before our call.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-mono font-bold text-[#4b5163] block mb-1">FULL NAME *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Alex Rivera"
                      className="w-full bg-[#faf9fc] border border-[#e4e1f2] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#685bff]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono font-bold text-[#4b5163] block mb-1">WORK EMAIL *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full bg-[#faf9fc] border border-[#e4e1f2] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#685bff]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-mono font-bold text-[#4b5163] block mb-1">COMPANY NAME *</label>
                    <input
                      type="text"
                      required
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Acme Cloud Inc."
                      className="w-full bg-[#faf9fc] border border-[#e4e1f2] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#685bff]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono font-bold text-[#4b5163] block mb-1">LINKEDIN PROFILE URL *</label>
                    <input
                      type="url"
                      required
                      value={form.linkedinUrl}
                      onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
                      placeholder="https://linkedin.com/in/..."
                      className="w-full bg-[#faf9fc] border border-[#e4e1f2] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#685bff]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-mono font-bold text-[#4b5163] block mb-1">SERVICE TIER OF INTEREST</label>
                  <select
                    value={form.tier}
                    onChange={(e) => setForm({ ...form, tier: e.target.value })}
                    className="w-full bg-[#faf9fc] border border-[#e4e1f2] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#685bff]"
                  >
                    <option>Growth ($650/month)</option>
                    <option>LinkedIn Outbound ($999/month)</option>
                    <option>Founder OS ($3,999/month)</option>
                    <option>Enterprise (Multi-Founder Custom)</option>
                    <option>Not sure yet — advise me on the call</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-mono font-bold text-[#4b5163] block mb-1">WHO DO YOU SELL TO &amp; WHAT IS STALLED?</label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="e.g., Series A FinTech selling to CFOs; posting once a month with low pipeline..."
                    className="w-full bg-[#faf9fc] border border-[#e4e1f2] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#685bff]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-full bg-[#685bff] hover:bg-[#3e3799] text-white font-editorial text-lg transition-colors shadow-md"
                >
                  {loading ? 'Submitting Inquiry...' : 'Submit Inquiry & Proceed to Calendar →'}
                </button>
              </form>
            ) : (
              <div className="py-8 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-editorial text-3xl text-[#020915]">Inquiry Received</h3>
                <p className="text-sm text-[#4b5163] max-w-md mx-auto">
                  We have saved your details and profile URL. Lock in your preferred time directly on Calendly below:
                </p>
                <a
                  href="https://calendly.com/rockyjacob-ai/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#685bff] text-white font-editorial text-base"
                >
                  <span>Pick Calendar Slot on Calendly</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </main>

      <Growth100mFooter />
    </div>
  );
};

export const Growth100mLegalPage: React.FC<{ docType: 'privacy' | 'terms' }> = ({ docType }) => {
  useEffect(() => {
    document.title = docType === 'privacy' ? 'Privacy Policy | ACQSA $100M' : 'Terms & Conditions | ACQSA $100M';
    window.scrollTo(0, 0);
  }, [docType]);

  const sections =
    docType === 'privacy'
      ? [
          { h: '1. Information We Collect', b: 'When you submit a form, request an audit toolkit, or engage our services, we collect your name, work email, LinkedIn profile details, and campaign goals solely to deliver requested services and insights.' },
          { h: '2. Account Management & Security', b: 'When operating a client’s LinkedIn presence under an active engagement, we isolate credentials via encrypted password vaults, honor two-factor authentication, and restrict profile operations strictly to authorized strategists.' },
          { h: '3. Data Sharing & Confidentiality', b: 'We treat all interview recordings, unpublished strategies, revenue context, and account analytics as confidential. We never sell client or subscriber contact details to third parties.' },
          { h: '4. Your Rights & Opt-Out', b: 'Subscribers may unsubscribe in one click or email ceo@acqsaai.com to inspect, update, or erase stored personal records.' },
        ]
      : [
          { h: '1. Digital Subscription Deliverables', b: 'All services (Growth, LinkedIn Outbound, Founder OS, and Enterprise scopes) are bespoke digital professional services billed monthly in USD unless customized in writing.' },
          { h: '2. Editorial Ownership & Approval Control', b: 'Clients retain 100% intellectual property ownership over approved posts, brand playbooks, and written essays produced under paid retainers. No draft is published without client review and approval rules agreed during onboarding.' },
          { h: '3. Cancellation Policy', b: 'Ongoing retainers operate month-to-month after any agreed pilot window. Written cancellation notices may be emailed to ceo@acqsaai.com at least 14 days prior to the next billing date.' },
          { h: '4. No-Guarantee Commercial Good Faith', b: 'While we engineer high-signal voice content and outbound campaigns grounded in proven B2B practice, platform reach algorithms and buyer close timelines remain outside deterministic guarantees.' },
        ];

  return (
    <div className="min-h-screen bg-[#f7f6fb] text-[#020915] font-editorial-sans flex flex-col">
      <Growth100mNavbar />
      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-2 border-b border-[#e4e1f2] pb-6">
            <span className="text-xs font-mono font-bold text-[#3e3799] uppercase">LEGAL DOCUMENTATION</span>
            <h1 className="font-editorial text-4xl sm:text-5xl text-[#020915]">
              {docType === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
            </h1>
            <p className="text-xs font-mono text-[#4b5163]">ACQSA AI · $100M Growth Practice · Effective 2026</p>
          </div>

          <div className="bg-white border border-[#e4e1f2] rounded-2xl p-6 sm:p-10 space-y-6">
            {sections.map((s) => (
              <section key={s.h} className="space-y-2">
                <h2 className="font-editorial text-2xl text-[#020915]">{s.h}</h2>
                <p className="text-sm sm:text-base text-[#4b5163] leading-relaxed">{s.b}</p>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Growth100mFooter />
    </div>
  );
};
