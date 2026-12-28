import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  TrendingDown,
  Database,
  Cpu,
  Code2,
  Users,
} from 'lucide-react';
import {
  BRAND,
  PROOF_METRICS,
  SERVICES,
  SOLUTIONS,
  PROCESS_STAGES,
} from '../data/siteData';
import { FadeIn, PageShell } from '../components/MotionHelpers';

const iconMap = {
  Cloud,
  TrendingDown,
  Database,
  Cpu,
  Code2,
  Users,
};

export default function HomePage() {
  return (
    <PageShell>
      {/* Hero Section */}
      <section className="relative bg-architectural-grid-fade border-b border-[#E2E8F0] overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20 sm:pt-28 sm:pb-24 text-center">
          <FadeIn>
            <div className="inline-grid grid-cols-[42px_auto_42px] items-center gap-3 sm:gap-4">
              <span className="h-px bg-gradient-to-r from-transparent to-[#2563EB]/40" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#475569]">
                <span>Boutique attention</span>
                <span className="mx-2 text-[#00B8D4]" aria-hidden="true">•</span>
                <span>Enterprise-grade engineering</span>
              </p>
              <span className="h-px bg-gradient-to-l from-transparent to-[#00D8F6]/50" aria-hidden="true" />
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#0B0F19] leading-[1.1] tracking-tight">
              <span className="block">From Idea</span>
              <span className="mt-1 block">to Reality</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.14}>
            <p className="mt-6 text-lg sm:text-xl text-[#64748B] max-w-2xl mx-auto leading-relaxed">
              {BRAND.heroSubcopy}
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] shadow-md hover:shadow-[0_10px_25px_-5px_rgba(37,99,235,0.45)] transition-all"
                >
                  {BRAND.ctaHero}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold text-[#0B0F19] bg-white border border-[#E2E8F0] hover:border-[#2563EB]/40 hover:bg-[#F8FAFC] transition-all"
              >
                Explore Track Record
              </Link>
            </div>
          </FadeIn>

          {/* ROI Proof Bar */}
          <FadeIn delay={0.26}>
            <div className="mt-16 bg-white rounded-2xl border border-[#E2E8F0] shadow-card grid grid-cols-2 lg:grid-cols-4">
              {PROOF_METRICS.map((metric, index) => (
                <div
                  key={metric.label}
                  className={`min-h-[148px] px-4 sm:px-5 py-6 text-center flex flex-col justify-center ${
                    index % 2 !== 0 ? 'border-l border-[#E2E8F0]' : ''
                  } ${index > 1 ? 'border-t lg:border-t-0' : ''} ${
                    index > 0 ? 'lg:border-l lg:border-[#E2E8F0]' : ''
                  }`}
                >
                  <div className={`text-3xl sm:text-4xl font-extrabold font-display ${metric.color}`}>
                    {metric.value}
                  </div>
                  <div className="mt-1.5 text-sm font-bold text-[#0B0F19]">
                    {metric.label}
                  </div>
                  <div className="mt-1 text-xs text-[#64748B]">{metric.detail}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Services Summary & Solutions by Vertical */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Services Summary (Left 7 cols) */}
            <FadeIn className="lg:col-span-7 flex flex-col">
              <div className="h-full bg-white rounded-2xl border border-[#E2E8F0] p-7 sm:p-8 shadow-card">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#00B8D4]">
                      Core Capabilities
                    </span>
                    <h2 className="mt-1 text-2xl font-extrabold text-[#0B0F19]">
                      Services Summary
                    </h2>
                  </div>
                  <Link
                    to="/services"
                    className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] inline-flex items-center gap-1"
                  >
                    All Services <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {SERVICES.map((svc) => {
                    const Icon = iconMap[svc.icon] || Cloud;
                    return (
                      <Link
                        key={svc.slug}
                        to={`/services/${svc.slug}`}
                        className="group p-4 rounded-xl border border-[#E2E8F0] hover:border-[#2563EB]/40 hover:bg-[#F8FAFC] transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-[#EFF6FF] text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="text-sm font-bold text-[#0B0F19] group-hover:text-[#2563EB] transition-colors">
                            {svc.shortTitle}
                          </span>
                        </div>
                        <p className="mt-2.5 text-xs text-[#64748B] leading-relaxed">
                          {svc.tagline}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </FadeIn>

            {/* Solutions by Vertical (Right 5 cols) */}
            <FadeIn delay={0.1} className="lg:col-span-5 flex flex-col">
              <div className="h-full bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-7 sm:p-8 shadow-card flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                    Sector Specialisms
                  </span>
                  <h2 className="mt-1 text-2xl font-extrabold text-[#0B0F19]">
                    Solutions by Vertical
                  </h2>
                  <p className="mt-2 text-sm text-[#64748B]">
                    Proven architecture patterns tailored for regulated and high-growth environments.
                  </p>

                  <div className="mt-6 space-y-3.5">
                    {SOLUTIONS.map((sol) => (
                      <Link
                        key={sol.slug}
                        to={`/solutions/${sol.slug}`}
                        className="group block bg-white p-4 rounded-xl border border-[#E2E8F0] hover:border-[#00D8F6] hover:shadow-card-hover transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-[#00D8F6]" />
                            <span className="text-base font-bold text-[#0B0F19] group-hover:text-[#2563EB] transition-colors">
                              {sol.title}
                            </span>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition-all" />
                        </div>
                        <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed">
                          {sol.summary}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 4-Stage Kanban Delivery Strip */}
      <section className="py-20 bg-architectural-grid border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">
              OUR METHODOLOGY • KANBAN, SPENT LED PROJECT MANAGEMENT
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B0F19]">
              Idea • Design • Delivery • Continual Support
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Transparent weekly progress, clear architectural documentation, and full knowledge transfer to your internal team.
            </p>
          </FadeIn>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STAGES.map((stage, idx) => (
              <FadeIn key={stage.step} delay={idx * 0.06}>
                <div
                  className={`h-full bg-white rounded-2xl p-6 border shadow-card ${
                    stage.featured
                      ? 'border-[#2563EB] border-t-4'
                      : 'border-[#E2E8F0]'
                  }`}
                >
                  <div
                    className={`text-sm font-extrabold font-display ${
                      stage.featured ? 'text-[#2563EB]' : 'text-[#00B8D4]'
                    }`}
                  >
                    {stage.step}
                  </div>
                  <h3 className="mt-1 text-lg font-extrabold text-[#0B0F19]">
                    {stage.title}
                  </h3>
                  <div className="text-xs font-medium text-[#64748B] mb-4">
                    {stage.subtitle}
                  </div>
                  <ul className="space-y-2.5">
                    {stage.items.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs text-[#0B0F19]/85 leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.2} className="mt-10 text-center">
            <Link
              to="/process"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              See how our Kanban delivery works <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Bottom Free 1-Hour Cloud Review CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="rounded-3xl bg-[#0B0F19] text-white p-8 sm:p-12 text-center relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 85% 20%, #00D8F6 0%, transparent 45%), radial-gradient(circle at 15% 85%, #2563EB 0%, transparent 45%)',
                }}
              />
              <div className="relative z-10">
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#00D8F6]">
                  COMPLIMENTARY INTRODUCTORY SESSION
                </span>
                <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold">
                  Claim Your Free 1-Hour Consultancy & Cloud Spend Review
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
                  Whether you want to cut recurring Azure/AWS spend, plan a lakehouse using Databricks and Microsoft Fabric together, or evaluate local AI models—let’s spend an hour reviewing your architecture with zero obligation.
                </p>
                <div className="mt-8">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold bg-[#2563EB] hover:bg-[#3B82F6] text-white transition-all shadow-lg"
                  >
                    {BRAND.ctaHero}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageShell>
  );
}
