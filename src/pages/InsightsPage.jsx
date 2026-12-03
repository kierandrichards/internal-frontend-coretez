import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, FileText, BookOpen, GitBranch } from 'lucide-react';
import {
  INSIGHTS_ARTICLES,
  INSIGHTS_RESOURCES,
  OPEN_SOURCE_REPOS,
  BRAND,
} from '../data/siteData';
import { FadeIn, PageShell } from '../components/MotionHelpers';

export default function InsightsPage({ tab = 'articles' }) {
  const tabs = [
    { id: 'articles', label: 'Technical Articles & Guides', to: '/insights/articles', icon: FileText },
    { id: 'resources', label: 'Whitepapers & Checklists', to: '/insights/resources', icon: BookOpen },
    { id: 'open-source', label: 'Open Source (GitHub)', to: '/insights/open-source', icon: GitBranch },
  ];

  return (
    <PageShell>
      <section className="bg-architectural-grid-fade border-b border-[#E2E8F0] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">
              INSIGHTS & OPEN SOURCE
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-[#0B0F19]">
              Practical Engineering Notes & Reusable Tooling
            </h1>
            <p className="mt-4 text-lg text-[#64748B]">
              Real-world lessons from enterprise cloud migrations, Databricks lakehouses, FinOps audits, and local AI deployments.
            </p>
          </FadeIn>

          {/* Sub-navigation Tabs */}
          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <Link
                  key={t.id}
                  to={t.to}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border transition-all ${
                    active
                      ? 'bg-[#0B0F19] text-white border-[#0B0F19]'
                      : 'bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#2563EB] hover:text-[#0B0F19]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {t.label}
                </Link>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="mt-12">
            {tab === 'articles' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {INSIGHTS_ARTICLES.map((art, idx) => (
                  <FadeIn key={art.title} delay={idx * 0.06}>
                    <div className="h-full bg-white rounded-2xl border border-[#E2E8F0] p-7 shadow-card flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span className="text-[#0891B2]">{art.category}</span>
                          <span className="text-[#64748B] font-medium">{art.readTime}</span>
                        </div>
                        <h2 className="mt-3 text-lg font-extrabold text-[#0B0F19] leading-snug">
                          {art.title}
                        </h2>
                        <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
                          {art.excerpt}
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-[#F1F5F9] flex items-center justify-between text-xs text-[#64748B]">
                        <span>{art.date}</span>
                        <Link to="/contact" className="font-semibold text-[#2563EB] hover:underline">
                          Discuss topic →
                        </Link>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            )}

            {tab === 'resources' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {INSIGHTS_RESOURCES.map((res, idx) => (
                  <FadeIn key={res.title} delay={idx * 0.06}>
                    <div className="h-full bg-white rounded-2xl border border-[#E2E8F0] p-7 shadow-card flex flex-col justify-between">
                      <div>
                        <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-bold bg-[#EFF6FF] text-[#2563EB]">
                          {res.type}
                        </span>
                        <h2 className="mt-4 text-lg font-extrabold text-[#0B0F19]">
                          {res.title}
                        </h2>
                        <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed">
                          {res.description}
                        </p>
                      </div>
                      <div className="mt-6">
                        <Link
                          to="/contact"
                          className="text-sm font-semibold text-[#2563EB] hover:underline"
                        >
                          Request copy in your intro session →
                        </Link>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            )}

            {tab === 'open-source' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {OPEN_SOURCE_REPOS.map((repo, idx) => (
                  <FadeIn key={repo.name} delay={idx * 0.06}>
                    <a
                      href={BRAND.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group h-full bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#2563EB]/50 p-7 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#0891B2]">{repo.language}</span>
                          <ExternalLink className="w-4 h-4 text-[#64748B] group-hover:text-[#2563EB]" />
                        </div>
                        <h2 className="mt-3 text-base font-extrabold font-mono text-[#0B0F19] group-hover:text-[#2563EB] break-all">
                          {repo.name}
                        </h2>
                        <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
                          {repo.description}
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-[#F1F5F9] text-xs font-semibold text-[#0B0F19]">
                        {repo.stars} • View on GitHub
                      </div>
                    </a>
                  </FadeIn>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
