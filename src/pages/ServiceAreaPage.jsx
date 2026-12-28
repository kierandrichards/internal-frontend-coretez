import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { SERVICE_AREAS } from '../data/serviceAreas';
import { FadeIn, PageShell } from '../components/MotionHelpers';
import ServiceArchitectureDiagram from '../components/ServiceArchitectureDiagram';

export default function ServiceAreaPage() {
  const { slug, areaSlug } = useParams();
  const service = SERVICES.find((item) => item.slug === slug);
  const area = SERVICE_AREAS[slug]?.find((item) => item.slug === areaSlug || item.aliases?.includes(areaSlug));

  if (!service) return <Navigate to="/services" replace />;
  if (!area) return <Navigate to={`/services/${service.slug}`} replace />;
  if (area.slug !== areaSlug) return <Navigate to={`/services/${service.slug}/${area.slug}`} replace />;

  const related = SERVICE_AREAS[slug].filter((item) => item.slug !== area.slug);

  return (
    <PageShell>
      <section className="bg-architectural-grid-fade border-b border-[#E2E8F0] py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm font-medium text-[#64748B]">
            <Link to="/services" className="hover:text-[#2563EB]">Services</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/services/${service.slug}`} className="hover:text-[#2563EB]">{service.title}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-[#0B0F19]">{area.title}</span>
          </nav>

          <FadeIn className="max-w-4xl">
            <span className="page-kicker">{service.title} • CONSULTANCY & DELIVERY</span>
            <h1 className="page-heading">{area.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#64748B]">{area.intro}</p>
          </FadeIn>

          {area.diagram && (
            <FadeIn className="mt-10">
              <ServiceArchitectureDiagram type={area.diagram} />
            </FadeIn>
          )}

          <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_290px]">
            <div className="space-y-5">
              {area.sections.map((section, index) => (
                <FadeIn key={section.title} delay={index * 0.06}>
                  <article className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-card sm:p-8">
                    <span className="text-xs font-bold tracking-wider text-[#00B8D4]">{String(index + 1).padStart(2, '0')} / HOW WE CAN HELP</span>
                    <h2 className="mt-3 text-xl font-extrabold text-[#0B0F19] sm:text-2xl">{section.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">{section.description}</p>
                    <ul className="mt-5 space-y-3">
                      {section.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#0B0F19]/85">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </FadeIn>
              ))}
              {area.relatedService && (
                <article className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 shadow-card sm:p-8">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">{area.relatedService.kicker}</span>
                  <h2 className="mt-3 text-xl font-extrabold text-[#0B0F19] sm:text-2xl">{area.relatedService.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">{area.relatedService.description}</p>
                  <Link to={`/services/${service.slug}/${area.relatedService.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline">
                    Explore {area.relatedService.title} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              )}
            </div>

            <aside className="space-y-5">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-card">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">Side by side</p>
                <h2 className="mt-3 text-lg font-extrabold text-[#0B0F19]">Let’s discuss your goals</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#64748B]">Tell us what you are working on. We can provide advice, hands-on delivery or support for your existing team.</p>
                <Link to="/contact" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]">
                  Start a conversation <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              {related.length > 0 && (
                <nav aria-label={`More ${service.title} services`} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Explore this service</h2>
                  <ul className="mt-3 space-y-1">
                    {related.map((item) => (
                      <li key={item.slug}>
                        <Link to={`/services/${service.slug}/${item.slug}`} className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0B0F19] hover:bg-white hover:text-[#2563EB]">
                          {item.title}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
              <Link to={`/services/${service.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to {service.title}
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </PageShell>
  );
}