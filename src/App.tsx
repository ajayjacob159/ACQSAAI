import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CountryProvider } from './context/CountryContext';
import { HomePage } from './pages/HomePage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { Growth100mLandingPage } from './pages/growth100m/Growth100mLandingPage';
import { Growth100mAboutPage } from './pages/growth100m/Growth100mAboutPage';
import { Growth100mPricingPage } from './pages/growth100m/Growth100mPricingPage';
import { Growth100mCaseStudiesPage } from './pages/growth100m/Growth100mCaseStudiesPage';
import { Growth100mResourcesPage } from './pages/growth100m/Growth100mResourcesPage';
import { Growth100mProfileAuditPage } from './pages/growth100m/Growth100mProfileAuditPage';
import {
  Growth100mFAQPage,
  Growth100mBookingContactPage,
  Growth100mLegalPage,
} from './pages/growth100m/Growth100mFAQContactLegalPages';

export function App() {
  return (
    <CountryProvider>
      <BrowserRouter>
        <Routes>
          {/* Main Landing Page */}
          <Route path="/" element={<HomePage />} />

          {/* Blogs Directory / Index */}
          <Route path="/blog" element={<BlogIndexPage />} />
          <Route path="/blogs" element={<BlogIndexPage />} />

          {/* Individual Shareable Blog Post Pages */}
          <Route path="/blog/:slug" element={<BlogDetailPage />} />

          {/* $100M Windmill-Architecture Multi-Page Growth System */}
          <Route path="/100m" element={<Growth100mLandingPage />} />
          <Route path="/100m/about" element={<Growth100mAboutPage />} />
          <Route path="/100m/pricing" element={<Growth100mPricingPage />} />
          <Route path="/100m/growth-plan" element={<Growth100mPricingPage focusPlan="growth" />} />
          <Route path="/100m/founder-os" element={<Growth100mPricingPage focusPlan="founder-os" />} />
          <Route path="/100m/case-studies" element={<Growth100mCaseStudiesPage />} />
          <Route path="/100m/case-studies/:slug" element={<Growth100mCaseStudiesPage />} />
          <Route path="/100m/resources" element={<Growth100mResourcesPage />} />
          <Route path="/100m/resources/article/:slug" element={<Growth100mResourcesPage />} />
          <Route path="/100m/resources/:category" element={<Growth100mResourcesPage />} />
          <Route path="/100m/tools/profile-audit" element={<Growth100mProfileAuditPage />} />
          <Route path="/100m/linkedin-profile-audit" element={<Growth100mProfileAuditPage />} />
          <Route path="/100m/faq" element={<Growth100mFAQPage />} />
          <Route path="/100m/book-a-call" element={<Growth100mBookingContactPage />} />
          <Route path="/100m/contact" element={<Growth100mBookingContactPage />} />
          <Route path="/100m/privacy-policy" element={<Growth100mLegalPage docType="privacy" />} />
          <Route path="/100m/terms" element={<Growth100mLegalPage docType="terms" />} />

          {/* Catch-all fallback redirect to Home */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </CountryProvider>
  );
}

export default App;
