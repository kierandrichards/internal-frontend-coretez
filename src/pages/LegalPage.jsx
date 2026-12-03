import React from 'react';
import { PageShell, FadeIn } from '../components/MotionHelpers';
import { BRAND } from '../data/siteData';

const legalContent = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'December 2026',
    sections: [
      {
        heading: '1. Overview',
        body: 'Coretez respects your privacy and handles personal data in accordance with UK GDPR and the Data Protection Act 2018. We only collect information you voluntarily provide when booking an introductory consultancy session or contacting us.',
      },
      {
        heading: '2. Information We Collect',
        body: 'Contact details such as your name, work email address, organisation name, and project inquiry details submitted via our contact forms or direct email.',
      },
      {
        heading: '3. How We Use Your Data',
        body: 'We use your details solely to respond to your inquiry, schedule your free 1-hour introductory consultancy and cloud review, and deliver agreed consultancy services. We never sell or rent your data to third parties.',
      },
      {
        heading: '4. Contact & Data Rights',
        body: `You may request access to, correction of, or deletion of your personal data at any time by emailing ${BRAND.email}.`,
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'December 2026',
    sections: [
      {
        heading: '1. Website Use',
        body: 'The content published on coretez.io is provided for general informational purposes regarding Coretez consultancy and engineering services.',
      },
      {
        heading: '2. Consultancy Engagements',
        body: 'All paid advisory, architecture, software delivery, and secondment engagements are governed by a separate written Statement of Work (SoW) and Master Services Agreement agreed between Coretez and the client.',
      },
      {
        heading: '3. Intellectual Property',
        body: 'All brand assets, wordmarks, diagrams, and written materials on this site remain the property of Coretez unless explicitly released under an open-source licence on GitHub.',
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    updated: 'December 2026',
    sections: [
      {
        heading: '1. Minimal Cookie Approach',
        body: 'Coretez operates a privacy-first website. We use only strictly necessary cookies required for basic site functionality and security.',
      },
      {
        heading: '2. Managing Preferences',
        body: 'You can configure your browser settings at any time to block or delete cookies.',
      },
    ],
  },
  accessibility: {
    title: 'Accessibility & Security',
    updated: 'December 2026',
    sections: [
      {
        heading: '1. Accessibility Commitment',
        body: 'Coretez is committed to ensuring digital accessibility in line with WCAG 2.1 AA standards, using high-contrast typography, semantic HTML, and keyboard-navigable controls.',
      },
      {
        heading: '2. Security Posture',
        body: 'This website is hosted on Microsoft Azure Static Web Apps with enforced HTTPS, strict HTTP security headers, and zero unnecessary client-side data storage.',
      },
      {
        heading: '3. Reporting Issues',
        body: `If you encounter an accessibility barrier or wish to disclose a security concern, please contact ${BRAND.email}.`,
      },
    ],
  },
};

export default function LegalPage({ type = 'privacy' }) {
  const doc = legalContent[type] || legalContent.privacy;

  return (
    <PageShell>
      <section className="bg-architectural-grid-fade border-b border-[#E2E8F0] py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">
              LEGAL & GOVERNANCE
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0B0F19]">
              {doc.title}
            </h1>
            <p className="mt-2 text-xs text-[#64748B]">Last updated: {doc.updated}</p>

            <div className="mt-8 bg-white rounded-2xl border border-[#E2E8F0] p-7 sm:p-9 shadow-card space-y-6">
              {doc.sections.map((sec) => (
                <div key={sec.heading}>
                  <h2 className="text-base font-bold text-[#0B0F19]">{sec.heading}</h2>
                  <p className="mt-2 text-sm text-[#64748B] leading-relaxed">{sec.body}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </PageShell>
  );
}
