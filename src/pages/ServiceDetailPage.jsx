import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES, BRAND } from '../data/siteData';
import { SERVICE_AREAS } from '../data/serviceAreas';
import { FadeIn, PageShell } from '../components/MotionHelpers';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const featuredArea = SERVICE_AREAS[service.slug]?.find((area) => area.featured);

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
            <span className="page-kicker">
              SERVICE PILLAR {service.number} • CORETEZ
            </span>
            <h1 className="page-heading">
              {service.title}
            </h1>
            <p className="mt-4 text-lg text-[#64748B] leading-relaxed max-w-3xl">
              {service.summary}
            </p>
          </FadeIn>

          {SERVICE_AREAS[service.slug]?.length > 0 && (
            <section aria-labelledby="service-areas-heading" className="mt-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">How we can help</span>
              <h2 id="service-areas-heading" className="mt-2 text-2xl font-extrabold text-[#0B0F19]">Explore {service.title}</h2>
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {SERVICE_AREAS[service.slug].map((area) => (
                  <Link key={area.slug} to={`/services/${service.slug}/${area.slug}`} className="group flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-card transition-colors hover:border-[#2563EB]/50">
                    <h3 className="text-lg font-extrabold text-[#0B0F19] group-hover:text-[#2563EB]">{area.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#64748B]">{area.intro}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB]">Explore service <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {featuredArea && (
            <section aria-labelledby="featured-service-heading" className="mt-8 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">Real-time data architecture</span>
              <h2 id="featured-service-heading" className="mt-2 text-2xl font-extrabold text-[#0B0F19]">{featuredArea.title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#64748B]">{featuredArea.featureDescription}</p>
              <Link to={`/services/${service.slug}/${featuredArea.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline">
                Explore {featuredArea.title} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </section>
          )}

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
