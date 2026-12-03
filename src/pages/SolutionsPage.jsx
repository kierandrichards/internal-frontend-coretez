import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SOLUTIONS, BRAND } from '../data/siteData';
import { FadeIn, PageShell } from '../components/MotionHelpers';

export default function SolutionsPage() {
  const { slug } = useParams();
  const activeSolutions = slug
    ? SOLUTIONS.filter((s) => s.slug === slug)
    : SOLUTIONS;

  const list = activeSolutions.length > 0 ? activeSolutions : SOLUTIONS;

  return (
    <PageShell>
      <section className="bg-architectural-grid-fade border-b border-[#E2E8F0] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">
              SOLUTIONS BY VERTICAL
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-[#0B0F19]">
              {slug && list.length === 1
                ? list[0].headline
                : 'Proven Architecture Across Public & Private Sectors'}
            </h1>
            <p className="mt-4 text-lg text-[#64748B]">
              {BRAND.slogan}
            </p>
          </FadeIn>

          {/* Vertical filter pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            <Link
              to="/solutions"
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                !slug
                  ? 'bg-[#0B0F19] text-white border-[#0B0F19]'
                  : 'bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#2563EB]'
              }`}
            >
              All Verticals
            </Link>
            {SOLUTIONS.map((sol) => (
              <Link
                key={sol.slug}
                to={`/solutions/${sol.slug}`}
                className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                  slug === sol.slug
                    ? 'bg-[#2563EB] text-white border-[#2563EB]'
                    : 'bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#2563EB]'
                }`}
              >
                {sol.title}
              </Link>
            ))}
          </div>

          <div className="mt-12 space-y-8">
            {list.map((sol, idx) => (
              <FadeIn key={sol.slug} delay={idx * 0.08}>
                <div className="bg-white rounded-2xl border border-[#E2E8F0] p-7 sm:p-10 shadow-card">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-7">
                      <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#ECFEFF] text-[#0891B2]">
                        {sol.badge}
                      </span>
                      <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#0B0F19]">
                        {sol.headline}
                      </h2>
                      <p className="mt-3 text-sm sm:text-base text-[#64748B] leading-relaxed">
                        {sol.summary}
                      </p>
                      <ul className="mt-6 space-y-3">
                        {sol.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5 text-sm text-[#0B0F19]/85">
                            <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-5 bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-6">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-4">
                        Key Outcomes
                      </div>
                      <div className="grid grid-cols-3 gap-3 text-center">
                        {sol.metrics.map((m) => (
                          <div key={m.label} className="bg-white rounded-xl p-3 border border-[#E2E8F0]">
                            <div className="text-lg sm:text-xl font-extrabold text-[#2563EB]">
                              {m.value}
                            </div>
                            <div className="mt-1 text-[11px] font-medium text-[#64748B]">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-6">
                        <Link
                          to="/contact"
                          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-colors"
                        >
                          Book Free 1-Hr {sol.title} Review <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
