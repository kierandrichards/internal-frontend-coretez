import React from 'react';
import { Mail, Globe } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { FadeIn, PageShell } from '../components/MotionHelpers';
import EnquiryForm from '../components/EnquiryForm';

export default function ContactPage() {
  return (
    <PageShell>
      <section className="bg-architectural-grid-fade border-b border-[#E2E8F0] py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-3xl mx-auto">
            <span className="page-kicker">
              START A CONVERSATION
            </span>
            <h1 className="page-heading">
              Book Your Free 1-Hour Introductory Consultancy & Cloud Review
            </h1>
            <p className="mt-4 text-lg text-[#64748B]">
              No sales pressure just a practical 1-hour architectural and cloud spend or optimisation session tailored to your goals.
            </p>
          </FadeIn>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: What to Expect */}
            <FadeIn className="lg:col-span-5">
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-7 sm:p-8 shadow-card">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0B0F19]">
                  What to Expect
                </h2>

                <div className="mt-6 space-y-6">
                  <div className="flex items-start gap-4">
                    <span className="text-lg font-extrabold text-[#2563EB] font-display">01</span>
                    <div>
                      <h3 className="text-base font-bold text-[#0B0F19]">
                        1-Hour Discovery & Cloud Review
                      </h3>
                      <p className="mt-1 text-sm text-[#64748B]">
                        We discuss your business objectives, current architecture, and where cloud spend or delivery bottlenecks are slowing you down.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="text-lg font-extrabold text-[#2563EB] font-display">02</span>
                    <div>
                      <h3 className="text-base font-bold text-[#0B0F19]">
                        Practical Optimisation Findings
                      </h3>
                      <p className="mt-1 text-sm text-[#64748B]">
                        Walk away with actionable FinOps, data platform, or AI architecture recommendations you can apply immediately even if your running legacy infrastructure.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="text-lg font-extrabold text-[#00B8D4] font-display">03</span>
                    <div>
                      <h3 className="text-base font-bold text-[#0B0F19]">
                        Clear Scope Options (If Needed)
                      </h3>
                      <p className="mt-1 text-sm text-[#64748B]">
                        If you want Coretez to partner on delivery, we follow up with a transparent Kanban sprint led delivery process, with roadmap and quote.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#F1F5F9] space-y-2.5 text-sm">
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="flex items-center gap-2.5 font-semibold text-[#0B0F19] hover:text-[#2563EB]"
                  >
                    <Mail className="w-4 h-4 text-[#2563EB]" />
                    {BRAND.email}
                  </a>
                  <div className="flex items-center gap-2.5 text-[#64748B]">
                    <Globe className="w-4 h-4 text-[#00B8D4]" />
                    {BRAND.domain} • United Kingdom
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Right: Unified Booking / Inquiry Card */}
            <FadeIn delay={0.1} className="lg:col-span-7">
              <EnquiryForm />
            </FadeIn>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
