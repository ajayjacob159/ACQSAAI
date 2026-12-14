import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  FileText,
  Scale,
  Lightbulb,
  Wrench,
} from 'lucide-react';
import logo100mLight from '../../assets/100m-logo-light.png';
import logo100mDark from '../../assets/100m-logo-dark.png';

interface Growth100mNavbarProps {
  transparentOverHero?: boolean;
}

export const Growth100mNavbar: React.FC<Growth100mNavbarProps> = ({ transparentOverHero = false }) => {
  const [scrolled, setScrolled] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setResourcesOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  useEffect(() => {
    setResourcesOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  const isLightOverlay = transparentOverHero && !scrolled;

  const resourceLinks = [
    {
      label: 'Guides & How-Tos',
      desc: 'Step-by-step LinkedIn & B2B growth playbooks',
      to: '/100m/resources/guides',
      icon: <BookOpen className="w-4 h-4 text-[#685bff]" />,
    },
    {
      label: 'Templates & Checklists',
      desc: 'Copyable content briefs, calendars & scopes',
      to: '/100m/resources/templates',
      icon: <FileText className="w-4 h-4 text-[#685bff]" />,
    },
    {
      label: 'Buying Guides & Comparisons',
      desc: 'Agency scope, ghostwriter vs DIY & cost math',
      to: '/100m/resources/buying-guides',
      icon: <Scale className="w-4 h-4 text-[#685bff]" />,
    },
    {
      label: 'Blog & Insights',
      desc: 'Founder authority, dark social & editorial POVs',
      to: '/100m/resources/insights',
      icon: <Lightbulb className="w-4 h-4 text-[#685bff]" />,
    },
    {
      label: 'Tools',
      desc: 'Interactive LinkedIn Profile Audit Toolkit',
      to: '/100m/tools/profile-audit',
      icon: <Wrench className="w-4 h-4 text-[#685bff]" />,
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-editorial-sans ${
        isLightOverlay
          ? 'bg-[#0a0c14]/45 backdrop-blur-md border-b border-white/15 text-[#fff8f0]'
          : 'bg-[#f7f6fb]/95 backdrop-blur-xl border-b border-[#e4e1f2] text-[#020915] shadow-sm'
      }`}
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4">
        {/* Left: Back to Main Site + Editorial $100M Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/"
            className={`hidden sm:inline-flex items-center gap-1 text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full border transition-colors ${
              isLightOverlay
                ? 'border-white/20 text-white/80 hover:bg-white/10 hover:text-white'
                : 'border-[#e4e1f2] bg-white text-[#4b5163] hover:text-[#020915]'
            }`}
            title="Return to ACQSA AI Main Homepage"
          >
            <ArrowLeft className="w-3 h-3" />
            <span>Main</span>
          </Link>

          <Link
            to="/100m"
            className="flex items-center group"
            aria-label="$100M Movement Home"
          >
            <img
              src={isLightOverlay ? logo100mLight : logo100mDark}
              alt="$100M MOVEMENT"
              width={147}
              height={36}
              className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </Link>
        </div>

        {/* Desktop Primary Navigation */}
        <nav aria-label="Primary $100M Navigation" className="hidden lg:flex items-center gap-6">
          <Link
            to="/100m/about"
            className={`text-sm font-medium transition-colors ${
              isLightOverlay ? 'text-[#fff8f0]/85 hover:text-white' : 'text-[#4b5163] hover:text-[#020915]'
            }`}
          >
            About Us
          </Link>

          <Link
            to="/100m/pricing"
            className={`text-sm font-medium transition-colors ${
              isLightOverlay ? 'text-[#fff8f0]/85 hover:text-white' : 'text-[#4b5163] hover:text-[#020915]'
            }`}
          >
            Pricing
          </Link>

          {/* Resources Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setResourcesOpen((prev) => !prev)}
              aria-expanded={resourcesOpen}
              className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors py-1.5 ${
                isLightOverlay ? 'text-[#fff8f0]/85 hover:text-white' : 'text-[#4b5163] hover:text-[#020915]'
              }`}
            >
              <span>Resources</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  resourcesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {resourcesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className="absolute left-1/2 -translate-x-1/2 mt-3 w-[380px] rounded-2xl bg-white border border-[#e4e1f2] p-2.5 shadow-2xl text-[#020915] z-50"
                >
                  <div className="px-3 py-2 flex items-center justify-between border-b border-[#e4e1f2] mb-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#4b5163]">
                      Resource Collections
                    </span>
                    <Link
                      to="/100m/resources"
                      className="text-xs font-medium text-[#3e3799] hover:text-[#685bff] inline-flex items-center gap-1"
                    >
                      <span>View all</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>

                  <div className="space-y-0.5">
                    {resourceLinks.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#f4f0ff] transition-colors group"
                      >
                        <div className="p-2 rounded-lg bg-[#f7f6fb] border border-[#e4e1f2] group-hover:bg-white shrink-0">
                          {item.icon}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-[#020915] group-hover:text-[#3e3799]">
                            {item.label}
                          </div>
                          <div className="text-xs text-[#4b5163]">{item.desc}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/100m/case-studies"
            className={`text-sm font-medium transition-colors ${
              isLightOverlay ? 'text-[#fff8f0]/85 hover:text-white' : 'text-[#4b5163] hover:text-[#020915]'
            }`}
          >
            Case Studies
          </Link>

          <Link
            to="/100m/faq"
            className={`text-sm font-medium transition-colors ${
              isLightOverlay ? 'text-[#fff8f0]/85 hover:text-white' : 'text-[#4b5163] hover:text-[#020915]'
            }`}
          >
            FAQ
          </Link>
        </nav>

        {/* Right Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/100m/book-a-call"
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-editorial font-medium transition-all ${
              isLightOverlay
                ? 'border border-white/30 bg-white/10 hover:bg-[#fff8f0] hover:text-[#020915] text-[#fff8f0] backdrop-blur-md'
                : 'bg-[#685bff] hover:bg-[#3e3799] text-white shadow-sm'
            }`}
          >
            Book a Strategy Call
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden p-2 rounded-xl border transition-colors ${
              isLightOverlay
                ? 'border-white/25 text-white bg-white/10'
                : 'border-[#e4e1f2] text-[#020915] bg-white'
            }`}
            aria-label="Toggle $100M menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white text-[#020915] border-b border-[#e4e1f2] shadow-xl overflow-hidden"
          >
            <div className="px-5 py-5 space-y-4 max-h-[82vh] overflow-y-auto">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#4b5163] hover:text-[#020915]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to ACQSA AI Main Page</span>
              </Link>

              <div className="flex flex-col divide-y divide-[#e4e1f2] text-sm font-medium">
                <Link to="/100m" className="py-3">Overview (/100m)</Link>
                <Link to="/100m/about" className="py-3">About Us</Link>
                <Link to="/100m/pricing" className="py-3">Pricing</Link>
                <Link to="/100m/case-studies" className="py-3">Case Studies</Link>
                <Link to="/100m/faq" className="py-3">FAQ</Link>
              </div>

              <div className="space-y-2 pt-2 border-t border-[#e4e1f2]">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#4b5163]">
                  Resources
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {resourceLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#f7f6fb] text-xs font-medium text-[#020915]"
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to="/100m/book-a-call"
                className="w-full py-3 rounded-full bg-[#685bff] text-white font-editorial text-base flex items-center justify-center gap-2"
              >
                <span>Book a Strategy Call</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
