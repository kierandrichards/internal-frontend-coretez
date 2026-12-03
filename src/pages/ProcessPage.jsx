import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROCESS_STAGES, BRAND } from '../data/siteData';
import { FadeIn, PageShell } from '../components/MotionHelpers';

export default function ProcessPage() {
  return (
    <PageShell>
      <section className="bg-architectural-grid-fade border-b border-[#E2E8F0] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">
              OUR METHODOLOGY • KANBAN PROJECT MANAGEMENT
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-[#0B0F19]">
              Side-by-Side Delivery, From Idea to Continual Support
            </h1>
            <p className="mt-4 text-lg text-[#64748B]">
              {BRAND.slogan}
            </p>
          </FadeIn>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STAGES.map((stage, idx) => (
              <FadeIn key={stage.step} delay={idx * 0.08}>
                <div
                  className={`h-full bg-white rounded-2xl p-7 border shadow-card ${
                    stage.featured
                      ? 'border-[#2563EB] border-t-4'
                      : 'border-[#E2E8F0]'
                  }`}
                >
                  <div
                    className={`text-lg font-extrabold font-display ${
                      stage.featured ? 'text-[#2563EB]' : 'text-[#0B0F19]'
                    }`}
                  >
                    {stage.step}
                  </div>
                  <h2 className="mt-1 text-xl font-extrabold uppercase tracking-tight text-[#0B0F19]">
                    {stage.title}
                  </h2>
                  <p className="text-xs font-semibold text-[#0891B2] mt-1 mb-5">
                    {stage.subtitle}
                  </p>
                  <ul className="space-y-3">
                    {stage.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#64748B]">
                        <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.25} className="mt-12 bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 text-center shadow-card">
            <p className="text-base sm:text-lg font-bold text-[#0B0F19]">
              Transparent Weekly Kanban Reviews • Full HLD/LLD & Runbook Handover
            </p>
            <p className="mt-2 text-sm text-[#64748B] max-w-2xl mx-auto">
              We never hold knowledge hostage. Every engagement includes structured documentation and hands-on workshops so your engineers can run the platform with complete confidence.
            </p>
            <div className="mt-6">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8]"
              >
                {BRAND.ctaHero} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageShell>
  );
}
