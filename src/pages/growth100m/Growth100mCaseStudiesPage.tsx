import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Linkedin } from 'lucide-react';
import { Growth100mNavbar } from '../../components/growth100m/Growth100mNavbar';
import { FinalCTA100M } from '../../components/growth100m/FAQAndFinalCTA100M';
import { Growth100mFooter } from '../../components/growth100m/Growth100mFooter';
import { CASE_STUDIES_100M } from '../../data/growth100mData';

export const Growth100mCaseStudiesPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const activeCase = slug ? CASE_STUDIES_100M.find((c) => c.slug === slug) : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = activeCase
      ? `${activeCase.company} Case Study (${activeCase.metric}) | ACQSA $100M`
      : 'Case Studies & Founder Results | ACQSA $100M';
  }, [activeCase, slug]);

  if (activeCase) {
    const currentIndex = CASE_STUDIES_100M.findIndex((c) => c.slug === activeCase.slug);
    const nextCase = CASE_STUDIES_100M[(currentIndex + 1) % CASE_STUDIES_100M.length];

    return (
      <div className="min-h-screen bg-[#f7f6fb] text-[#020915] font-editorial-sans flex flex-col">
        <Growth100mNavbar />

        <main className="flex-1 pt-28 pb-20">
          <article className="max-w-[920px] mx-auto px-4 sm:px-6 space-y-12">
            {/* Back breadcrumb */}
            <div className="flex items-center justify-between gap-4 border-b border-[#e4e1f2] pb-4 text-xs">
              <Link
                to="/100m/case-studies"
                className="inline-flex items-center gap-1.5 text-[#3e3799] hover:text-[#685bff] font-medium"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Case Studies</span>
              </Link>
              <span className="font-mono text-[#4b5163]">{activeCase.sourceLabel}</span>
            </div>

            {/* Header */}
            <header className="space-y-5">
              <div className="inline-block px-3 py-1 rounded-full bg-[#f4f0ff] border border-[#e4e1f2] text-[11px] font-mono font-bold text-[#3e3799]">
                {activeCase.category} · {activeCase.company.toUpperCase()}
              </div>
              <h1 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[-0.035em] leading-[1.06]">
                {activeCase.clientName}: {activeCase.metric}{' '}
                <em className="italic text-[#3e3799]">{activeCase.metricLabel}</em>
              </h1>
              <p className="text-lg text-[#4b5163] leading-relaxed">{activeCase.summary}</p>

              <div className="p-5 rounded-2xl bg-white border border-[#e4e1f2] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#f4f0ff] text-[#3e3799] font-editorial font-bold flex items-center justify-center">
                    {activeCase.avatarInitials}
                  </div>
                  <div>
                    <div className="font-medium text-sm text-[#020915]">{activeCase.clientName}</div>
                    <div className="text-xs text-[#4b5163]">
                      {activeCase.role}, {activeCase.company}
                    </div>
                  </div>
                </div>
                <a
                  href={activeCase.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-full border border-[#e4e1f2] hover:border-[#685bff] text-[#3e3799]"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>Inspect Public Profile</span>
                </a>
              </div>
            </header>

            {/* The Challenge & Approach */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-[#e4e1f2] rounded-2xl p-6 space-y-3">
                <h2 className="font-editorial text-2xl text-[#020915]">The Challenge</h2>
                <p className="text-sm text-[#4b5163] leading-relaxed">{activeCase.challenge}</p>
              </div>
              <div className="bg-white border border-[#e4e1f2] rounded-2xl p-6 space-y-3">
                <h2 className="font-editorial text-2xl text-[#020915]">Strategic Execution</h2>
                <ul className="space-y-2 text-sm text-[#4b5163]">
                  {activeCase.approach.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#685bff] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Transformation + Before/After Table */}
            <div className="bg-white border border-[#e4e1f2] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <h2 className="font-editorial text-3xl text-[#020915]">The Transformation</h2>
                <p className="text-sm sm:text-base text-[#4b5163] leading-relaxed">
                  {activeCase.transformation}
                </p>
              </div>

              <div className="overflow-x-auto border border-[#e4e1f2] rounded-xl">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[#faf9fc] border-b border-[#e4e1f2]">
                    <tr>
                      <th className="p-3.5 font-mono text-[#4b5163]">Metric</th>
                      <th className="p-3.5 font-mono text-[#4b5163]">Before</th>
                      <th className="p-3.5 font-mono text-[#3e3799]">Observed Outcome</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e4e1f2]">
                    {activeCase.beforeAfter.map((row) => (
                      <tr key={row.label}>
                        <td className="p-3.5 font-medium text-[#020915]">{row.label}</td>
                        <td className="p-3.5 text-[#4b5163]">{row.before}</td>
                        <td className="p-3.5 font-semibold text-[#3e3799]">{row.after}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Key Takeaways */}
            <div className="bg-[#f4f0ff]/60 border border-[#e4e1f2] rounded-2xl p-6 sm:p-8 space-y-3">
              <h3 className="font-editorial text-2xl text-[#020915]">Founder Takeaways</h3>
              <ul className="space-y-2 text-sm text-[#020915]">
                {activeCase.takeaways.map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <span className="text-[#685bff] font-bold">→</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Next Case Study */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#e4e1f2] pt-8">
              <div>
                <div className="text-xs font-mono text-[#4b5163]">NEXT CASE STUDY</div>
                <Link
                  to={`/100m/case-studies/${nextCase.slug}`}
                  className="font-editorial text-2xl text-[#020915] hover:text-[#685bff]"
                >
                  {nextCase.clientName} · {nextCase.company} ({nextCase.metric}) →
                </Link>
              </div>
              <Link
                to="/100m/book-a-call"
                className="px-6 py-3 rounded-full bg-[#685bff] text-white font-editorial text-base shrink-0"
              >
                Book a Strategy Call
              </Link>
            </div>
          </article>
        </main>

        <FinalCTA100M />
        <Growth100mFooter />
      </div>
    );
  }

  const categories = ['ALL', ...Array.from(new Set(CASE_STUDIES_100M.map((c) => c.category)))];
  const filtered =
    selectedCategory === 'ALL'
      ? CASE_STUDIES_100M
      : CASE_STUDIES_100M.filter((c) => c.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#f7f6fb] text-[#020915] font-editorial-sans flex flex-col">
      <Growth100mNavbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#3e3799]">
              PUBLIC BENCHMARKS &amp; RESULTS ARCHIVE
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[-0.035em] leading-[1.04]">
              The numbers, and <em className="italic text-[#3e3799]">who they belong to.</em>
            </h1>
            <p className="text-base sm:text-lg text-[#4b5163]">
              Ten verified public founder case benchmarks studied across executive branding, B2B SaaS pipeline, and outbound growth.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#685bff] text-white'
                    : 'bg-white border border-[#e4e1f2] text-[#4b5163] hover:text-[#020915]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((c) => (
              <Link
                key={c.slug}
                to={`/100m/case-studies/${c.slug}`}
                className="bg-white border border-[#e4e1f2] hover:border-[#685bff] rounded-2xl p-6 flex flex-col justify-between space-y-5 transition-all hover:-translate-y-1 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#3e3799]">
                    <span>{c.category}</span>
                    <span className="text-[#4b5163]">{c.company}</span>
                  </div>
                  <div className="pt-5 font-editorial text-4xl text-[#3e3799] tracking-[-0.035em]">
                    {c.metric}
                  </div>
                  <div className="text-sm font-medium text-[#020915]">{c.metricLabel}</div>
                  <p className="text-xs text-[#4b5163] mt-3 leading-relaxed border-t border-[#e4e1f2] pt-3">
                    {c.summary}
                  </p>
                </div>
                <div className="flex items-center justify-between text-xs font-medium text-[#020915]">
                  <span>{c.clientName}</span>
                  <span className="text-[#685bff] inline-flex items-center gap-1">
                    Read study <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <FinalCTA100M />
      <Growth100mFooter />
    </div>
  );
};
