import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Copy, Search, BookOpen, FileText, Scale, Lightbulb, Wrench } from 'lucide-react';
import { Growth100mNavbar } from '../../components/growth100m/Growth100mNavbar';
import { FinalCTA100M } from '../../components/growth100m/FAQAndFinalCTA100M';
import { Growth100mFooter } from '../../components/growth100m/Growth100mFooter';
import { RESOURCES_100M } from '../../data/growth100mData';

export const Growth100mResourcesPage: React.FC = () => {
  const { category, slug } = useParams<{ category?: string; slug?: string }>();
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeArticle = slug ? RESOURCES_100M.find((r) => r.slug === slug) : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = activeArticle
      ? `${activeArticle.title} | ACQSA $100M Resources`
      : category
        ? `${category.replace('-', ' ')} | ACQSA $100M Resources`
        : 'Resources Library | ACQSA $100M';
  }, [activeArticle, category, slug]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2200);
    });
  };

  if (activeArticle) {
    if (activeArticle.category === 'tools') {
      // Tools item points to interactive tool
    }
    return (
      <div className="min-h-screen bg-[#f7f6fb] text-[#020915] font-editorial-sans flex flex-col">
        <Growth100mNavbar />

        <main className="flex-1 pt-28 pb-20">
          <article className="max-w-[820px] mx-auto px-4 sm:px-6 space-y-10">
            <div className="flex items-center justify-between border-b border-[#e4e1f2] pb-4 text-xs">
              <Link
                to={`/100m/resources/${activeArticle.category}`}
                className="inline-flex items-center gap-1.5 text-[#3e3799] hover:text-[#685bff] font-medium"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to {activeArticle.categoryLabel}</span>
              </Link>
              <span className="font-mono text-[#4b5163]">{activeArticle.date} · {activeArticle.readTime}</span>
            </div>

            <header className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#f4f0ff] border border-[#e4e1f2] text-[11px] font-mono font-bold text-[#3e3799]">
                {activeArticle.categoryLabel.toUpperCase()}
              </span>
              <h1 className="font-editorial text-4xl sm:text-5xl font-normal tracking-[-0.03em] leading-[1.08]">
                {activeArticle.title}
              </h1>
              <p className="text-lg text-[#4b5163] leading-relaxed">{activeArticle.description}</p>
            </header>

            {activeArticle.copyableTemplate && (
              <div className="bg-white border-2 border-[#685bff]/40 rounded-2xl p-6 space-y-3 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-mono font-bold text-[#3e3799]">COPYABLE TEMPLATE</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(activeArticle.copyableTemplate!, activeArticle.slug)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#685bff] hover:bg-[#3e3799] text-white text-xs font-medium transition-colors"
                  >
                    {copiedId === activeArticle.slug ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Template</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 rounded-xl bg-[#faf9fc] border border-[#e4e1f2] text-xs font-mono whitespace-pre-wrap text-[#020915] leading-relaxed">
                  {activeArticle.copyableTemplate}
                </pre>
              </div>
            )}

            <div className="bg-white border border-[#e4e1f2] rounded-2xl p-6 sm:p-10 space-y-7">
              {activeArticle.sections.map((sec) => (
                <section key={sec.heading} className="space-y-2.5">
                  <h2 className="font-editorial text-2xl sm:text-3xl text-[#020915]">{sec.heading}</h2>
                  <p className="text-sm sm:text-base text-[#4b5163] leading-relaxed">{sec.body}</p>
                </section>
              ))}
            </div>
          </article>
        </main>

        <FinalCTA100M />
        <Growth100mFooter />
      </div>
    );
  }

  const categories = [
    { id: 'all', label: 'All Resources', to: '/100m/resources', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'guides', label: 'Guides & How-Tos', to: '/100m/resources/guides', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'templates', label: 'Templates & Checklists', to: '/100m/resources/templates', icon: <FileText className="w-4 h-4" /> },
    { id: 'buying-guides', label: 'Buying Guides & Comparisons', to: '/100m/resources/buying-guides', icon: <Scale className="w-4 h-4" /> },
    { id: 'insights', label: 'Blog & Insights', to: '/100m/resources/insights', icon: <Lightbulb className="w-4 h-4" /> },
    { id: 'tools', label: 'Tools', to: '/100m/resources/tools', icon: <Wrench className="w-4 h-4" /> },
  ];

  const activeCategory = category || 'all';
  const filtered = RESOURCES_100M.filter((item) => {
    const matchesCat = activeCategory === 'all' || item.category === activeCategory;
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#f7f6fb] text-[#020915] font-editorial-sans flex flex-col">
      <Growth100mNavbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#3e3799]">
              THE $100M RESOURCE LIBRARY
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[-0.035em] leading-[1.04]">
              Build your knowledge. <em className="italic text-[#3e3799]">Put it to work.</em>
            </h1>
            <p className="text-base sm:text-lg text-[#4b5163]">
              Practical guides, copy-and-paste templates, agency cost comparisons, insights, and interactive audit tools built for B2B founders.
            </p>
          </div>

          {/* Search & Category Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-y border-[#e4e1f2] py-5">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <Link
                    key={cat.id}
                    to={cat.to}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-[#685bff] text-white shadow-2xs'
                        : 'bg-white border border-[#e4e1f2] text-[#4b5163] hover:text-[#020915]'
                    }`}
                  >
                    {cat.icon}
                    <span>{cat.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#4b5163] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search playbooks, templates..."
                className="w-full bg-white border border-[#e4e1f2] rounded-full pl-10 pr-4 py-2 text-xs text-[#020915] focus:outline-none focus:border-[#685bff]"
              />
            </div>
          </div>

          {/* Featured Tools Callout when in Tools or All */}
          {(activeCategory === 'tools' || activeCategory === 'all') && (
            <div className="rounded-2xl p-6 sm:p-8 bg-white border-2 border-[#685bff]/40 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
              <div className="space-y-1.5 max-w-2xl">
                <div className="text-xs font-mono font-bold text-[#685bff]">INTERACTIVE FREE TOOL</div>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#020915]">
                  LinkedIn Profile Audit &amp; 9-Area Scorecard
                </h2>
                <p className="text-sm text-[#4b5163]">
                  Score your headline, banner, Featured funnel, and About copy in 3 minutes and grab our AI positioning prompt.
                </p>
              </div>
              <Link
                to="/100m/tools/profile-audit"
                className="px-6 py-3 rounded-full bg-[#685bff] hover:bg-[#3e3799] text-white font-editorial text-base shrink-0 inline-flex items-center gap-2 transition-colors"
              >
                <span>Launch Audit Tool</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}

          {/* Resource Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item) => {
              const targetUrl =
                item.category === 'tools'
                  ? '/100m/tools/profile-audit'
                  : `/100m/resources/article/${item.slug}`;
              return (
                <Link
                  key={item.slug}
                  to={targetUrl}
                  className="bg-white border border-[#e4e1f2] hover:border-[#685bff] rounded-2xl p-6 flex flex-col justify-between space-y-5 transition-all hover:-translate-y-1 shadow-2xs"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#3e3799]">
                      <span className="font-bold">{item.categoryLabel}</span>
                      <span className="text-[#4b5163]">{item.readTime}</span>
                    </div>
                    <h3 className="font-editorial text-xl sm:text-2xl text-[#020915] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4b5163] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#e4e1f2] flex items-center justify-between text-xs font-medium text-[#685bff]">
                    <span>{item.date}</span>
                    <span className="inline-flex items-center gap-1">
                      Open <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="p-10 text-center bg-white border border-[#e4e1f2] rounded-2xl text-sm text-[#4b5163]">
              No resources match &ldquo;{searchTerm}&rdquo;. Try clearing filters.
            </div>
          )}
        </div>
      </main>

      <FinalCTA100M />
      <Growth100mFooter />
    </div>
  );
};
