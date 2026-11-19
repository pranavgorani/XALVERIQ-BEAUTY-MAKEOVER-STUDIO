import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Lock, Mail, Clock } from 'lucide-react';
import { siteContent } from '@/data/content';

export const metadata = {
  title: 'Privacy Policy — ELLARA STUDIO',
  description: 'How ELLARA STUDIO collects, utilizes, and protects your personal consultation and booking inquiry details.',
};

export default function PrivacyPage() {
  const { meta } = siteContent;

  return (
    <main className="min-h-screen bg-cream-100 text-espresso-900 pt-16 pb-24">
      {/* Top Navigation Bar */}
      <div className="max-w-4xl mx-auto px-6 sm:px-8 mb-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury font-medium text-espresso-900 hover:text-terracotta-600 transition-colors py-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Studio</span>
        </Link>
      </div>

      {/* Main Privacy Document */}
      <article className="max-w-4xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <header className="border-b border-stone-300 pb-10 mb-12">
          <div className="text-xs uppercase tracking-wideeyebrow text-terracotta-600 font-medium mb-3">
            Atelier Governance & Compliance
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso-950 font-light tracking-tight">
            Privacy <span className="italic font-normal">Notice</span>
          </h1>
          <p className="mt-4 text-sm text-espresso-800/80 font-light">
            Effective Date: November 2026 • Last Updated: Season 2026/2027
          </p>
        </header>

        {/* Policy Body */}
        <div className="prose prose-stone max-w-none space-y-10 text-espresso-900 font-light leading-relaxed">
          {/* Section 1 */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-espresso-950 font-normal flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-terracotta-600" />
              <span>1. Overview & Commitment</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-espresso-850">
              At <strong>ELLARA STUDIO</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the Studio&rdquo;), we treat your personal information with the same discretion, consideration, and refined care that defines our beauty artistry. This Privacy Notice outlines how we collect, use, and safeguard the information you provide when requesting consultations, browsing our atelier portfolio, or inquiring about bridal and occasion services.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-espresso-950 font-normal flex items-center gap-3">
              <Lock className="w-6 h-6 text-terracotta-600" />
              <span>2. Information We Collect</span>
            </h2>
            <p className="text-sm sm:text-base text-espresso-850">
              When you submit a consultation or appointment inquiry through our website, we may collect the following information:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-espresso-800">
              <li><strong>Contact Identifiers:</strong> Your full name, telephone number, and email address.</li>
              <li><strong>Event Specifications:</strong> Event date, venue or destination city, and desired styling services (e.g. Bridal Makeup, Hair Styling).</li>
              <li><strong>Personalized Notes:</strong> Skin sensitivities, styling moodboards, bridal party headcount, or aesthetic preferences shared voluntarily.</li>
              <li><strong>Technical Data:</strong> Aggregated, anonymized browsing metrics such as device type, browser version, and approximate location solely to improve website performance and accessibility.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-espresso-950 font-normal">
              3. Purpose & Use of Your Data
            </h2>
            <p className="text-sm sm:text-base text-espresso-850">
              The details you provide are processed exclusively for:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-espresso-800">
              <li>Evaluating artist calendar availability and preparing tailored proposals.</li>
              <li>Scheduling direct bridal consultations and preview appointments.</li>
              <li>Providing transparent logistical estimates for destination or outstation assignments.</li>
              <li>Communicating important event updates and day-of beauty preparation guides.</li>
            </ul>
            <p className="text-sm text-espresso-800 italic bg-cream-200/60 p-4 border border-stone-200">
              <strong>Notice:</strong> We do not sell, rent, monetize, or trade your personal or contact details with third-party advertisers or data brokers under any circumstances.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-espresso-950 font-normal">
              4. Demo Mode & Data Retention
            </h2>
            <p className="text-sm sm:text-base text-espresso-850">
              On this public preview edition of the ELLARA STUDIO website, the booking inquiry form operates in <em>Interactive Demonstration Mode</em>. When you press &ldquo;Try Booking Request&rdquo;, your input is processed client-side to demonstrate the interface and is neither recorded to a permanent database nor transmitted to external mailing lists.
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-espresso-950 font-normal">
              5. Cookies & Local Storage
            </h2>
            <p className="text-sm sm:text-base text-espresso-850">
              Our site employs only essential session cookies and standard browser caching necessary to render high-resolution images swiftly, maintain layout responsiveness, and support user preferences such as reduced motion settings.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-espresso-950 font-normal">
              6. Your Rights & Atelier Inquiries
            </h2>
            <p className="text-sm sm:text-base text-espresso-850">
              You maintain full authority over your personal information. At any point, you may request access to, correction of, or complete deletion of any communications sent to our studio.
            </p>
            <div className="bg-cream-50 p-6 border border-stone-300 mt-4 space-y-2 text-sm">
              <div className="font-medium uppercase tracking-wider text-xs text-terracotta-600">
                Direct Inquiries Contact:
              </div>
              <div className="flex items-center gap-2 text-espresso-900">
                <Mail className="w-4 h-4 text-terracotta-500" />
                <span>Concierge: {meta.email}</span>
              </div>
              <div className="flex items-center gap-2 text-espresso-900">
                <Clock className="w-4 h-4 text-terracotta-500" />
                <span>Operating Atelier: {meta.address}</span>
              </div>
            </div>
          </section>
        </div>

        {/* Return Button */}
        <div className="mt-16 pt-8 border-t border-stone-300 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-espresso-950 text-cream-50 hover:bg-terracotta-600 text-xs uppercase tracking-luxury font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Ellara Studio Home</span>
          </Link>
        </div>
      </article>
    </main>
  );
}
