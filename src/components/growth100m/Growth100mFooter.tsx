import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Linkedin, Mail, Twitter } from 'lucide-react';
import { addSubscriber } from '../../lib/supabase';
import logo100mLight from '../../assets/100m-logo-light.png';

export const Growth100mFooter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await addSubscriber(email, '100m_footer');
      setSubscribed(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-[#0a0a16] text-white border-t border-[#ffffff1a] font-editorial-sans">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-16 space-y-14">
        {/* Newsletter & Identity Top Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#ffffff17] items-center">
          <div className="lg:col-span-6 space-y-4">
            <Link
              to="/100m"
              className="inline-block group"
              aria-label="$100M MOVEMENT Home"
            >
              <img
                src={logo100mLight}
                alt="$100M MOVEMENT"
                width={212}
                height={52}
                className="h-11 sm:h-13 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
              />
            </Link>
            <p className="text-sm text-[#ffffff9e] max-w-md leading-relaxed">
              Human-crafted LinkedIn strategy, executive ghostwriting, and buying-signal outbound for B2B founders who want measurable pipeline without the AI accent.
            </p>
          </div>

          <div className="lg:col-span-6">
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-[#a99cff] block">
                  Executive Dispatch · Weekly B2B LinkedIn Breakdowns
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="founder@company.com"
                    className="flex-1 bg-[#ffffff0a] border border-[#ffffff24] rounded-full px-4 py-3 text-sm text-white placeholder:text-[#ffffff61] focus:outline-none focus:border-[#a99cff]"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-3 rounded-full bg-[#685bff] hover:bg-[#5346eb] text-white font-editorial text-base transition-colors flex items-center justify-center gap-2 shrink-0"
                  >
                    <span>{loading ? 'Joining...' : 'Subscribe'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-4 rounded-2xl bg-[#685bff]/15 border border-[#a99cff]/40 flex items-center gap-2.5 text-sm text-[#a99cff]">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>You are subscribed to the executive dispatch.</span>
              </div>
            )}
          </div>
        </div>

        {/* 4-Column Structured Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          {/* Column 1: COMPANY */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#a99cff]">Company</h3>
            <ul className="space-y-2.5 text-[#ffffff9e]">
              <li><Link to="/100m/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/100m/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link to="/100m/resources" className="hover:text-white transition-colors">Resources</Link></li>
              <li><Link to="/100m/case-studies" className="hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link to="/100m#testimonials" className="hover:text-white transition-colors">Testimonials</Link></li>
              <li><Link to="/100m/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/100m/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Column 2: SERVICES */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#a99cff]">Services</h3>
            <ul className="space-y-2.5 text-[#ffffff9e]">
              <li><Link to="/100m/growth-plan" className="hover:text-white transition-colors">LinkedIn Growth ($650/mo)</Link></li>
              <li><Link to="/100m/pricing" className="hover:text-white transition-colors">LinkedIn Outbound ($999/mo)</Link></li>
              <li><Link to="/100m/founder-os" className="hover:text-white transition-colors">Founder OS ($3,999/mo)</Link></li>
              <li><Link to="/100m/founder-os" className="hover:text-white transition-colors">Personal Branding & Voice</Link></li>
              <li><Link to="/100m/tools/profile-audit" className="hover:text-white transition-colors">Profile Optimization Audit</Link></li>
            </ul>
          </div>

          {/* Column 3: RESOURCES */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#a99cff]">Resources</h3>
            <ul className="space-y-2.5 text-[#ffffff9e]">
              <li><Link to="/100m/resources/guides" className="hover:text-white transition-colors">Guides & How-Tos</Link></li>
              <li><Link to="/100m/resources/templates" className="hover:text-white transition-colors">Templates & Checklists</Link></li>
              <li><Link to="/100m/resources/buying-guides" className="hover:text-white transition-colors">Buying Guides</Link></li>
              <li><Link to="/100m/resources/insights" className="hover:text-white transition-colors">Blog & Insights</Link></li>
              <li><Link to="/100m/tools/profile-audit" className="hover:text-white transition-colors">Profile Audit Toolkit</Link></li>
            </ul>
          </div>

          {/* Column 4: CONTACT & LEGAL */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#a99cff]">Contact</h3>
            <ul className="space-y-2.5 text-[#ffffff9e]">
              <li>
                <a href="mailto:ceo@acqsaai.com" className="hover:text-white transition-colors inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#a99cff]" />
                  <span>ceo@acqsaai.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/rockyjacob159/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#a99cff]" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <Twitter className="w-3.5 h-3.5 text-[#a99cff]" />
                  <span>X (Twitter)</span>
                </a>
              </li>
              <li><Link to="/100m/book-a-call" className="text-[#a99cff] hover:text-white font-medium transition-colors">Book a Strategy Call →</Link></li>
            </ul>
          </div>
        </div>

        {/* Signature Footer Logo Showcase */}
        <div className="py-4 border-t border-[#ffffff17] flex justify-center">
          <img
            src={logo100mLight}
            alt="$100M MOVEMENT"
            width={260}
            height={64}
            className="h-14 sm:h-16 w-auto object-contain opacity-95"
          />
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-6 border-t border-[#ffffff17] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#ffffff61]">
          <div>
            © {new Date().getFullYear()} ACQSA AI · $100M Growth Practice. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link to="/100m/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/100m/terms" className="hover:text-white transition-colors">Terms and Conditions</Link>
            <Link to="/" className="hover:text-white transition-colors">ACQSA AI Main</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
