import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES, BRAND } from '../data/siteData';
import { FadeIn, PageShell } from '../components/MotionHelpers';

export default function WorkPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <PageShell>
      <section className="bg-architectural-grid-fade border-b border-[#E2E8F0] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-3xl mx-auto">
            <span className="page-kicker">
              PROVEN OUTCOMES • PUBLIC & PRIVATE SECTOR
            </span>
            <h1 className="page-heading">
              Measurable Impact Across Cloud, Data & AI
            </h1>
            <p className="mt-4 text-lg text-[#64748B]">
              {BRAND.slogan}
            </p>
          </FadeIn>

          <div className="mt-14 space-y-8">
            {CASE_STUDIES.map((cs, idx) => (
              <FadeIn key={cs.slug} delay={idx * 0.08}>
                <article id={cs.slug} className="scroll-mt-28 bg-white rounded-2xl border border-[#E2E8F0] p-7 sm:p-9 shadow-card hover:shadow-card-hover transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                        cs.sectorColor === 'cyan'
                          ? 'bg-[#ECFEFF] text-[#0891B2]'
                          : 'bg-[#EFF6FF] text-[#2563EB]'
                      }`}
                    >
                      {cs.sector}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {cs.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold text-[#0B0F19]">
                    {cs.title}
                  </h2>

                  {/* Outcome Metrics */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {cs.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-5 py-4 text-center"
                      >
                        <div className="text-2xl font-extrabold text-[#2563EB] font-display">
                          {m.value}
                        </div>
                        <div className="mt-1 text-xs font-semibold text-[#0B0F19]">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Use Case -> Challenge -> Solution */}
                  <div className="mt-7 pt-7 border-t border-[#F1F5F9] grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0B0F19] mb-2">
                        Use Case
                      </h3>
                      <p className="text-sm text-[#64748B] leading-relaxed">{cs.useCase}</p>
                    </div>
                    <div>
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0B0F19] mb-2">
                        Challenge
                      </h3>
                      <p className="text-sm text-[#64748B] leading-relaxed">{cs.challenge}</p>
                    </div>
                    <div>
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#2563EB] mb-2">
                        Solution
                      </h3>
                      <p className="text-sm text-[#0B0F19]/85 leading-relaxed">{cs.solution}</p>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.2} className="mt-12 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] shadow-md"
            >
              {BRAND.ctaHero} <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageShell>
  );
}
