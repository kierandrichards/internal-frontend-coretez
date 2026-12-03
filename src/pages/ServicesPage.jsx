import React from 'react';
import { Link } from 'react-router-dom';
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
import { SERVICES, BRAND } from '../data/siteData';
import { FadeIn, PageShell } from '../components/MotionHelpers';

const iconMap = { Cloud, TrendingDown, Database, Cpu, Code2, Users };

const engagementModels = [
  {
    num: '01',
    title: 'Advisory & Architecture Sprint',
    points: [
      'Free 1-hour intro & cloud spend review',
      'HLD / LLD architecture specifications',
      'FinOps audits & AI feasibility roadmaps',
    ],
    featured: false,
  },
  {
    num: '02',
    title: 'End-to-End Kanban Build',
    points: [
      'Azure / AWS Landing Zones & Kubernetes',
      'Databricks DataLakes & PowerBI analytics',
      'Custom React/C#/Python & local AI delivery',
    ],
    featured: true,
  },
  {
    num: '03',
    title: 'Training, Handover & Retainer',
    points: [
      'Operational runbooks & troubleshooting guides',
      'Hands-on internal team enablement workshops',
      'Embedded virtual CTO & continual optimisation',
    ],
    featured: false,
  },
];

export default function ServicesPage() {
  return (
    <PageShell>
      <section className="bg-architectural-grid-fade border-b border-[#E2E8F0] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">
              CORE CAPABILITIES • END-TO-END DELIVERY
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-[#0B0F19]">
              Enterprise Engineering, Tailored to Your Team
            </h1>
            <p className="mt-4 text-lg text-[#64748B]">
              {BRAND.slogan}
            </p>
          </FadeIn>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc, idx) => {
              const Icon = iconMap[svc.icon] || Cloud;
              return (
                <FadeIn key={svc.slug} delay={idx * 0.05}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="group h-full flex flex-col justify-between bg-white rounded-2xl p-7 border border-[#E2E8F0] hover:border-[#2563EB]/50 shadow-card hover:shadow-card-hover transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="p-2.5 rounded-xl bg-[#EFF6FF] text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold text-[#64748B]">
                          {svc.number}
                        </span>
                      </div>
                      <h2 className="mt-5 text-xl font-extrabold text-[#0B0F19] group-hover:text-[#2563EB] transition-colors">
                        {svc.title}
                      </h2>
                      <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed">
                        {svc.summary}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#F1F5F9] inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB]">
                      Explore capability <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">
              HOW WE WORK TOGETHER
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B0F19]">
              Flexible Engagement Models, Side-by-Side Delivery
            </h2>
          </FadeIn>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {engagementModels.map((model, idx) => (
              <FadeIn key={model.num} delay={idx * 0.08}>
                <div
                  className={`h-full bg-white rounded-2xl p-7 border shadow-card ${
                    model.featured
                      ? 'border-[#2563EB] border-t-4'
                      : 'border-[#E2E8F0]'
                  }`}
                >
                  <div className="text-sm font-extrabold text-[#2563EB]">{model.num}</div>
                  <h3 className="mt-2 text-xl font-extrabold text-[#0B0F19]">
                    {model.title}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {model.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-[#64748B]">
                        <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] shadow-md transition-all"
            >
              {BRAND.ctaHero}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
