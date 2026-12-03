import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES, BRAND } from '../data/siteData';
import { FadeIn, PageShell } from '../components/MotionHelpers';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <PageShell>
      <section className="bg-architectural-grid-fade border-b border-[#E2E8F0] py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#64748B] hover:text-[#2563EB] mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to all services
          </Link>

          <FadeIn>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">
              SERVICE PILLAR {service.number} • CORETEZ
            </span>
            <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-[#0B0F19]">
              {service.title}
            </h1>
            <p className="mt-4 text-lg text-[#64748B] leading-relaxed max-w-3xl">
              {service.summary}
            </p>
          </FadeIn>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <FadeIn delay={0.08}>
              <div className="h-full bg-white rounded-2xl border border-[#E2E8F0] p-7 shadow-card">
                <h2 className="text-lg font-extrabold text-[#0B0F19]">
                  What We Deliver
                </h2>
                <ul className="mt-4 space-y-3">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#64748B]">
                      <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={0.14}>
              <div className="h-full bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-7 shadow-card">
                <h2 className="text-lg font-extrabold text-[#0B0F19]">
                  Expected Outcomes
                </h2>
                <ul className="mt-4 space-y-3">
                  {service.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#0B0F19]/85">
                      <CheckCircle2 className="w-4 h-4 text-[#00B8D4] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} className="mt-10 bg-white rounded-2xl border border-[#E2E8F0] p-7 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-card">
            <div>
              <h3 className="text-lg font-bold text-[#0B0F19]">
                Want to discuss {service.shortTitle.toLowerCase()} for your organisation?
              </h3>
              <p className="text-sm text-[#64748B] mt-1">
                Start with a free 1-hour introductory consultancy session and cloud spend/optimisation review.
              </p>
            </div>
            <Link
              to="/contact"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8]"
            >
              {BRAND.ctaPrimary} <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageShell>
  );
}
