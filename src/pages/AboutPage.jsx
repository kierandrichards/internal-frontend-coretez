import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Layers, Handshake } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { FadeIn, PageShell } from '../components/MotionHelpers';

const principles = [
  {
    icon: Handshake,
    title: 'Boutique, Principal-Led Attention',
    desc: 'You work directly with senior architects and engineers—never handed off to junior teams after the sales pitch.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Least-Privilege First',
    desc: 'Strict tenant isolation, Entra ID governance, and Infrastructure as Code are built in from day one, not bolted on later.',
  },
  {
    icon: Layers,
    title: 'Built for Full Handover',
    desc: 'Every platform ships with clean HLD/LLD specifications, runbooks, and team training so you own your technology stack.',
  },
];

export default function AboutPage() {
  return (
    <PageShell>
      <section className="bg-architectural-grid-fade border-b border-[#E2E8F0] py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">
              ABOUT CORETEZ
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-[#0B0F19]">
              {BRAND.slogan}
            </h1>
            <p className="mt-5 text-lg text-[#64748B] leading-relaxed">
              Coretez is an independent UK technology consultancy bridging the gap between high-level cloud strategy and hands-on engineering delivery across public-sector organisations, legal tech, and growing SaaS businesses.
            </p>
          </FadeIn>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {principles.map((p, idx) => {
              const Icon = p.icon;
              return (
                <FadeIn key={p.title} delay={idx * 0.08}>
                  <div className="h-full bg-white rounded-2xl border border-[#E2E8F0] p-7 shadow-card">
                    <div className="p-2.5 inline-flex rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="mt-4 text-lg font-extrabold text-[#0B0F19]">
                      {p.title}
                    </h2>
                    <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>

          <FadeIn delay={0.2} className="mt-12 bg-white rounded-2xl border border-[#E2E8F0] p-8 shadow-card">
            <h2 className="text-2xl font-extrabold text-[#0B0F19]">
              Credentials & Core Stack
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#64748B] leading-relaxed">
              Backed by Microsoft Certified Azure Solutions Architect Expert (AZ-305) and Azure Administrator (AZ-104) expertise, alongside deep production delivery in AWS, Terraform, Bicep, Kubernetes, Databricks, Microsoft Fabric, PowerBI, Entra ID, C#, Python, and React.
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
