import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HERO_CLIENT_LOGOS } from '../../data/growth100mData';
import logo100m from '../../assets/100m-logo.png';

export const Growth100mHero: React.FC = () => {
  return (
    <section className="relative min-h-[92vh] sm:min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#10131c] text-[#fff8f0]">
      {/* Atmospheric photographic horizon */}
      <div className="absolute inset-0 z-0">
        <img
          src="/100m-hero-bg.jpg"
          alt="Dusk minimalist horizon landscape"
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,12,20,0.48) 0%, rgba(12,16,24,0.34) 45%, rgba(12,16,24,0.68) 82%, #f3f1fb 100%)',
          }}
        />
      </div>

      {/* Main Centered Editorial Copy */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-32 pb-16 max-w-4xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0.9, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="inline-flex flex-col items-center gap-3"
        >
          <div className="rounded-2xl bg-[#001123]/90 border border-white/20 px-4 py-2 backdrop-blur-md shadow-xl">
            <img
              src={logo100m}
              alt="$100M MOVEMENT"
              className="h-9 sm:h-11 w-auto object-contain"
            />
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-[11px] font-mono uppercase tracking-widest text-[#fff8f0]/90">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a99cff]" />
            <span>Human-Led Executive LinkedIn Growth Engine</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0.95, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="font-editorial text-5xl sm:text-6xl lg:text-[5.15rem] font-normal tracking-[-0.035em] leading-[1.02] text-[#fff8f0]"
        >
          Your LinkedIn brand. <br />
          <em className="italic font-light text-[#f3efff]">Without the AI accent.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0.95, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="font-editorial-sans text-base sm:text-xl text-[#fff8f0]/90 max-w-2xl leading-relaxed"
        >
          You talk for 30 minutes. We capture your voice, write every word, engage your buyers, manage outbound, and fill your calendar.
        </motion.p>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0.95, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto"
        >
          <Link
            to="/100m/book-a-call"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#fff8f0] hover:bg-white text-[#14181f] font-editorial text-lg font-medium shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2"
          >
            <span>Book a Strategy Call</span>
            <ArrowRight className="w-4 h-4 text-[#3e3799]" />
          </Link>

          <Link
            to="/100m/pricing"
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#14181f]/55 hover:bg-[#14181f]/75 border border-white/25 text-[#fff8f0] font-editorial-sans text-sm font-medium backdrop-blur-md transition-all inline-flex items-center justify-center gap-2"
          >
            <span>Compare Plans ($650–$3,999/mo)</span>
          </Link>
        </motion.div>
      </div>

      {/* Bottom Frosted Logo Dock */}
      <motion.div
        initial={{ opacity: 0.95, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 w-[min(780px,calc(100%-2rem))] mx-auto pb-10 sm:pb-12"
      >
        <div
          className="rounded-[20px] border border-[#fff8f0]/20 px-4 py-3 shadow-2xl"
          style={{
            background: 'rgba(20, 24, 31, 0.62)',
            backdropFilter: 'blur(22px)',
          }}
        >
          <div className="text-[10px] font-mono uppercase tracking-widest text-center text-[#fff8f0]/55 pb-2">
            Category Benchmark & Client Case Architectures Studied
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 items-center text-center">
            {HERO_CLIENT_LOGOS.map((brand) => (
              <div
                key={brand}
                className="py-1.5 px-2 text-xs sm:text-sm font-editorial font-medium tracking-wide text-[#fff8f0]/85 hover:text-white transition-colors"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
