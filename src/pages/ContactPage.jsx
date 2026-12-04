import React, { useState } from 'react';
import { Mail, Globe, CheckCircle2, Calendar, MessageSquare } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { FadeIn, PageShell } from '../components/MotionHelpers';

export default function ContactPage() {
  const [mode, setMode] = useState('review'); // 'review' | 'inquiry'
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    organisation: '',
    focus: 'Cloud Spend & Optimisation Review',
    brief: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, mode }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || 'Unable to send your enquiry. Please try again.');
      }

      setSubmitted(true);
      setForm({
        name: '',
        email: '',
        organisation: '',
        focus: 'Cloud Spend & Optimisation Review',
        brief: '',
      });
    } catch (error) {
      setSubmitError(error.message || 'Unable to send your enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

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
              No sales pressure—just a practical 1-hour architectural and cloud spend or optimisation session tailored to your goals.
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
                        Walk away with actionable FinOps, data platform, or AI architecture recommendations you can apply immediately.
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
                        If you want Coretez to partner on delivery, we follow up with a transparent Kanban roadmap and commercial quote.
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
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-7 sm:p-8 shadow-card">
                <div className="flex p-1 bg-[#F1F5F9] rounded-xl mb-6">
                  <button
                    type="button"
                    onClick={() => {
                      setMode('review');
                      setSubmitted(false);
                    }}
                    className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                      mode === 'review'
                        ? 'bg-white text-[#0B0F19] shadow-sm'
                        : 'text-[#64748B] hover:text-[#0B0F19]'
                    }`}
                  >
                    <Calendar className="w-4 h-4 text-[#2563EB]" />
                    Free 1-Hr Cloud Review
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('inquiry');
                      setSubmitted(false);
                    }}
                    className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                      mode === 'inquiry'
                        ? 'bg-white text-[#0B0F19] shadow-sm'
                        : 'text-[#64748B] hover:text-[#0B0F19]'
                    }`}
                  >
                    <MessageSquare className="w-4 h-4 text-[#00B8D4]" />
                    General Inquiry
                  </button>
                </div>

                {submitted ? (
                  <div className="py-12 text-center">
                    <CheckCircle2 className="w-12 h-12 text-[#2563EB] mx-auto" />
                    <h3 className="mt-4 text-xl font-extrabold text-[#0B0F19]">
                      Request Received
                    </h3>
                    <p className="mt-2 text-sm text-[#64748B] max-w-md mx-auto">
                      Thanks, {form.name || 'there'}. We’ll be in touch at{' '}
                      <strong className="text-[#0B0F19]">{form.email || 'your email'}</strong> within 1 business day to confirm your session.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-sm font-semibold text-[#2563EB] hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#0B0F19] mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Jane Smith"
                          className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#0B0F19] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#0B0F19] mb-1.5">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="jane@organisation.co.uk"
                          className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#0B0F19] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#0B0F19] mb-1.5">
                          Organisation
                        </label>
                        <input
                          type="text"
                          value={form.organisation}
                          onChange={(e) => setForm({ ...form, organisation: e.target.value })}
                          placeholder="Organisation Name"
                          className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#0B0F19] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#0B0F19] mb-1.5">
                          Area of Focus
                        </label>
                        <select
                          value={form.focus}
                          onChange={(e) => setForm({ ...form, focus: e.target.value })}
                          className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#0B0F19] bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]"
                        >
                          <option>Cloud Spend & Optimisation Review</option>
                          <option>Cloud Architecture & Migration</option>
                          <option>Data Engineering (Databricks / PowerBI)</option>
                          <option>AI Adoption & Local Models</option>
                          <option>Custom Software Development</option>
                          <option>Virtual CTO / Technical Secondment</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#0B0F19] mb-1.5">
                        Project Brief or Goals *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={form.brief}
                        onChange={(e) => setForm({ ...form, brief: e.target.value })}
                        placeholder={
                          mode === 'review'
                            ? 'Tell us a little about your cloud environment, spend goals, or upcoming project...'
                            : 'How can we help?'
                        }
                        className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#0B0F19] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]"
                      />
                    </div>

                    {submitError && (
                      <p className="text-red-500 text-sm mt-2">
                        {submitError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 rounded-full text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 disabled:cursor-not-allowed shadow-md transition-all"
                    >
                      {submitting
                        ? 'Submitting...'
                        : mode === 'review'
                        ? 'Request Free 1-Hr Intro & Cloud Review'
                        : 'Send Inquiry'}
                    </button>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
