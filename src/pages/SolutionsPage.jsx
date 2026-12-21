import React, { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SOLUTIONS, CASE_STUDIES, BRAND } from '../data/siteData';
import { FadeIn, PageShell } from '../components/MotionHelpers';
import ProjectExperienceCard from '../components/ProjectExperienceCard';

const projectsFor = (slug) => CASE_STUDIES.filter((project) => project.solutionSlugs?.includes(slug));

export default function SolutionsPage() {
  const { slug } = useParams();
  const { hash } = useLocation();
  const [activeSection, setActiveSection] = useState('');
  const activeSolutions = slug
    ? SOLUTIONS.filter((s) => s.slug === slug)
    : SOLUTIONS;

  const list = activeSolutions.length > 0 ? activeSolutions : SOLUTIONS;

  useEffect(() => {
    setActiveSection(`vertical-${list[0].slug}`);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting);
      if (visible.length) {
        visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        setActiveSection(visible[0].target.id);
      }
    }, { rootMargin: '-100px 0px -55% 0px', threshold: 0 });
    document.querySelectorAll('[data-solutions-section]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [slug]);

  useEffect(() => {
    if (!hash) return;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(hash.slice(1));
      target?.scrollIntoView({ behavior: 'instant', block: 'start' });
      target?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, slug]);

  const sectionLink = (solution, id) => (
    list.some((item) => item.slug === solution.slug) ? `#${id}` : `/solutions/${solution.slug}#${id}`
  );

  return (
    <PageShell>
      <section className="bg-architectural-grid-fade border-b border-[#E2E8F0] py-16 sm:py-24" style={{ overflow: 'clip' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-3xl mx-auto">
            <span className="page-kicker">
              SOLUTIONS BY VERTICAL
            </span>
            <h1 className="page-heading">
              {slug && list.length === 1
                ? list[0].headline
                : 'Proven Architecture Across Public & Private Sectors'}
            </h1>
            <p className="mt-4 text-lg text-[#64748B]">
              {BRAND.slogan}
            </p>
          </FadeIn>

          <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)] xl:gap-10">
            <aside className="min-w-0 lg:sticky lg:top-24">
              <nav aria-label="Solutions and project delivery experience" className="rounded-2xl border border-[#E2E8F0] bg-white/95 p-4 shadow-card backdrop-blur-sm lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
                <p className="px-3 pt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748B]">Explore Our Experience</p>
                <Link to="/solutions" className="mt-3 flex items-center justify-between rounded-lg px-3 py-2.5 text-xs font-semibold text-[#2563EB] hover:bg-[#EFF6FF]">
                  All Verticals <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <ul className="mt-2 space-y-4 border-t border-[#E2E8F0] pt-4">
                  {SOLUTIONS.map((solution) => (
                    <li key={solution.slug}>
                      <Link
                        to={sectionLink(solution, `vertical-${solution.slug}`)}
                        aria-current={activeSection === `vertical-${solution.slug}` ? 'location' : undefined}
                        className={`block rounded-lg px-3 py-2 text-sm font-bold transition-colors ${activeSection === `vertical-${solution.slug}` ? 'bg-[#EFF6FF] text-[#2563EB]' : 'text-[#0B0F19] hover:bg-[#F8FAFC]'}`}
                      >
                        {solution.title}
                      </Link>
                      <ul className="ml-3 mt-1 space-y-1 border-l border-[#E2E8F0] pl-2">
                        {projectsFor(solution.slug).map((project) => (
                          <li key={project.slug}>
                            <Link
                              to={sectionLink(solution, `project-${project.slug}`)}
                              aria-current={activeSection === `project-${project.slug}` ? 'location' : undefined}
                              className={`block rounded-r-lg border-l-2 px-3 py-2 text-xs leading-relaxed transition-colors ${activeSection === `project-${project.slug}` ? 'border-[#2563EB] bg-[#EFF6FF] font-semibold text-[#2563EB]' : 'border-transparent text-[#64748B] hover:border-[#00B8D4] hover:bg-[#F8FAFC] hover:text-[#0B0F19]'}`}
                            >
                              {project.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
            <div className="min-w-0 space-y-12">
            {list.map((sol, idx) => (
              <div key={sol.slug} className="space-y-5">
                <div id={`vertical-${sol.slug}`} data-solutions-section tabIndex={-1} className="scroll-mt-28">
              <FadeIn delay={idx * 0.04}>
                <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-card">
                  <div className="grid grid-cols-1 gap-8 items-start">
                    <div>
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

                    <div className="bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-4">
                        Key Outcomes
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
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
                          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm text-center font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-colors"
                        >
                          Book Free 1-Hr {sol.title} Review <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
                </div>
                {projectsFor(sol.slug).map((project) => (
                  <ProjectExperienceCard key={project.slug} project={project} />
                ))}
              </div>
            ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
