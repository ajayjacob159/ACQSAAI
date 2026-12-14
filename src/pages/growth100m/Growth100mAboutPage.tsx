import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe, Linkedin, MapPin } from 'lucide-react';
import { Growth100mNavbar } from '../../components/growth100m/Growth100mNavbar';
import { FinalCTA100M } from '../../components/growth100m/FAQAndFinalCTA100M';
import { Growth100mFooter } from '../../components/growth100m/Growth100mFooter';
import { SPECIALIST_WRITERS } from '../../data/growth100mData';

export const Growth100mAboutPage: React.FC = () => {
  useEffect(() => {
    document.title = 'About Us | ACQSA $100M LinkedIn Growth Practice';
    window.scrollTo(0, 0);
  }, []);

  const howWeWork = [
    {
      num: '01',
      title: 'Start with your real experience',
      body: 'We extract the client wins, product tradeoffs, hiring scars, and market views behind your company in one structured 30-minute conversation.',
    },
    {
      num: '02',
      title: 'Write strictly in your voice',
      body: 'Human editorial strategists shape your insights into concise, zero-cliché posts. You review drafts cleanly in Slack or Notion before anything goes live.',
    },
    {
      num: '03',
      title: 'Convert visibility into buyers',
      body: 'We unite profile conversion architecture, strategic commenting, buying-signal outreach, and DM inbox handling so organic attention turns into qualified meetings.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f7f6fb] text-[#020915] font-editorial-sans flex flex-col">
      <Growth100mNavbar />

      <main className="flex-1 pt-28 pb-20 space-y-20">
        {/* Intro Hero */}
        <section className="max-w-[1120px] mx-auto px-4 sm:px-6 space-y-6">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#3e3799]">
            ABOUT ACQSA $100M PRACTICE
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[-0.035em] leading-[1.04] max-w-4xl">
            About us. <em className="italic text-[#3e3799]">Built around your voice.</em>
          </h1>
          <p className="text-base sm:text-xl text-[#4b5163] max-w-2xl leading-relaxed">
            Founded by Rocky Jacob, the ACQSA $100M practice unites executive ghostwriting, category positioning, profile conversion, and signal-driven outbound for US, UK, and global B2B founders.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/100m/book-a-call"
              className="px-6 py-3 rounded-full bg-[#685bff] hover:bg-[#3e3799] text-white font-editorial text-base transition-colors inline-flex items-center gap-2"
            >
              <span>Book a Strategy Call</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/100m/founder-os"
              className="px-6 py-3 rounded-full bg-white border border-[#e4e1f2] hover:border-[#020915] text-[#020915] font-editorial text-base transition-colors"
            >
              Explore Founder OS
            </Link>
          </div>
        </section>

        {/* Founder Section */}
        <section className="max-w-[1120px] mx-auto px-4 sm:px-6">
          <div className="bg-white border border-[#e4e1f2] rounded-[20px] p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-sm">
            <div className="lg:col-span-5 space-y-4">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-[#e4e1f2] bg-[#f4f0ff]">
                <img
                  src="/rocky-jacob.jpg"
                  alt="Rocky Jacob — Founder & Executive Strategist"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-[#4b5163]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#020915]">
                  <MapPin className="w-3.5 h-3.5 text-[#685bff]" />
                  <span>India-based · US/UK SaaS Focus</span>
                </span>
                <a
                  href="https://www.linkedin.com/in/rockyjacob159/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#3e3799] hover:text-[#685bff] font-medium"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="text-xs font-mono font-bold text-[#3e3799]">01 / MEET THE FOUNDER</div>
              <h2 className="font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.03em]">
                Meet Rocky Jacob.
              </h2>
              <p className="text-sm sm:text-base text-[#4b5163] leading-relaxed">
                Personal branding split into two failing extremes: bloated agencies charging $6,000–$10,000/month while delegating writing to junior generalists, or automated AI wrappers spamming hollow clichés onto executive feeds.
              </p>
              <p className="text-sm sm:text-base text-[#4b5163] leading-relaxed">
                Operating with lean architectural discipline and direct founder stewardship, Rocky built ACQSA AI so Series A–B founders get senior strategy, high-fidelity human copy, and disciplined signal outbound—without surrendering their voice or calendar.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-4 rounded-xl bg-[#faf9fc] border border-[#e4e1f2]">
                  <Globe className="w-4 h-4 text-[#685bff] mb-1.5" />
                  <div className="text-sm font-medium text-[#020915]">Senior-Led Roster Cap</div>
                  <div className="text-xs text-[#4b5163] mt-0.5">
                    Capped onboarding ensures strategists remain close to your business and tone.
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[#faf9fc] border border-[#e4e1f2]">
                  <CheckCircle2 className="w-4 h-4 text-[#685bff] mb-1.5" />
                  <div className="text-sm font-medium text-[#020915]">B2B SaaS Fluency</div>
                  <div className="text-xs text-[#4b5163] mt-0.5">
                    Deep command of ARR economics, enterprise sales objections, and PLG motions.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How We Work */}
        <section className="max-w-[1120px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-2">
            <div className="text-xs font-mono font-bold text-[#3e3799]">02 / HOW WE WORK</div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.03em]">
              Good content starts with getting to know you.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {howWeWork.map((step) => (
              <div key={step.num} className="bg-white border border-[#e4e1f2] rounded-2xl p-6 space-y-3">
                <span className="font-mono text-xs font-bold text-[#685bff]">{step.num}</span>
                <h3 className="font-editorial text-2xl text-[#020915]">{step.title}</h3>
                <p className="text-sm text-[#4b5163] leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Editorial Team Bench */}
        <section className="max-w-[1120px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-2">
            <div className="text-xs font-mono font-bold text-[#3e3799]">03 / SPECIALIST BENCH</div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.03em]">
              Writers &amp; outbound architects matched by vertical.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SPECIALIST_WRITERS.map((w) => (
              <div key={w.name} className="bg-white border border-[#e4e1f2] rounded-2xl p-5 space-y-3">
                <div className="text-xs font-mono text-[#685bff] font-bold">{w.specialty}</div>
                <div className="font-editorial text-2xl text-[#020915]">{w.name}</div>
                <div className="text-xs font-medium text-[#3e3799]">{w.role}</div>
                <p className="text-xs text-[#4b5163] leading-relaxed border-t border-[#e4e1f2] pt-3">
                  {w.background}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <FinalCTA100M />
      <Growth100mFooter />
    </div>
  );
};
