import React, { useId, useState } from 'react';
import { Calendar, CheckCircle2, MessageSquare } from 'lucide-react';

const initialForm = {
  name: '',
  email: '',
  organisation: '',
  focus: 'Cloud Spend & Optimisation Review',
  brief: '',
};

const inputClass = 'w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#0B0F19] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]';
const labelClass = 'block text-xs font-semibold text-[#0B0F19] mb-1.5';

export default function EnquiryForm() {
  const id = useId();
  const [mode, setMode] = useState('review');
  const [form, setForm] = useState(initialForm);
  const [submittedContact, setSubmittedContact] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setSubmitError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, mode }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.ok !== true) {
        throw new Error(result.error || 'Unable to send your enquiry. Please try again.');
      }
      setSubmittedContact({ name: form.name, email: form.email, mode });
      setForm(initialForm);
    } catch (error) {
      setSubmitError(error.message || 'Unable to send your enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const changeMode = (nextMode) => {
    setMode(nextMode);
    setSubmittedContact(null);
    setSubmitError('');
  };

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-card sm:p-8">
      <div role="group" aria-label="Enquiry type" className="mb-6 flex rounded-xl bg-[#F1F5F9] p-1">
        <button type="button" disabled={submitting} aria-pressed={mode === 'review'} onClick={() => changeMode('review')} className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-2 py-2.5 text-xs font-semibold transition-colors disabled:opacity-60 sm:text-sm ${mode === 'review' ? 'bg-white text-[#0B0F19] shadow-sm' : 'text-[#64748B] hover:text-[#0B0F19]'}`}>
          <Calendar className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" /> Free 1-Hr Cloud Review
        </button>
        <button type="button" disabled={submitting} aria-pressed={mode === 'inquiry'} onClick={() => changeMode('inquiry')} className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-2 py-2.5 text-xs font-semibold transition-colors disabled:opacity-60 sm:text-sm ${mode === 'inquiry' ? 'bg-white text-[#0B0F19] shadow-sm' : 'text-[#64748B] hover:text-[#0B0F19]'}`}>
          <MessageSquare className="h-4 w-4 shrink-0 text-[#00B8D4]" aria-hidden="true" /> General Inquiry
        </button>
      </div>

      {submittedContact ? (
        <div role="status" className="py-12 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-[#2563EB]" aria-hidden="true" />
          <h3 className="mt-4 text-xl font-extrabold text-[#0B0F19]">Request Received</h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#64748B]">
            Thanks, {submittedContact.name}. We’ll be in touch at <strong className="text-[#0B0F19]">{submittedContact.email}</strong> within 1 business day{submittedContact.mode === 'review' ? ' to confirm your session' : ''}.
          </p>
          <button type="button" onClick={() => setSubmittedContact(null)} className="mt-6 text-sm font-semibold text-[#2563EB] hover:underline">Send another message</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div><label htmlFor={`${id}-name`} className={labelClass}>Full Name *</label><input id={`${id}-name`} type="text" required maxLength={100} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Smith" className={inputClass} /></div>
            <div><label htmlFor={`${id}-email`} className={labelClass}>Work Email *</label><input id={`${id}-email`} type="email" required maxLength={254} autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jane@organisation.co.uk" className={inputClass} /></div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div><label htmlFor={`${id}-organisation`} className={labelClass}>Organisation</label><input id={`${id}-organisation`} type="text" maxLength={150} autoComplete="organization" value={form.organisation} onChange={(e) => setForm({ ...form, organisation: e.target.value })} placeholder="Organisation Name" className={inputClass} /></div>
            <div>
              <label htmlFor={`${id}-focus`} className={labelClass}>Area of Focus</label>
              <select id={`${id}-focus`} value={form.focus} onChange={(e) => setForm({ ...form, focus: e.target.value })} className={`${inputClass} bg-white`}>
                <option>Cloud Spend &amp; Optimisation Review</option>
                <option>Cloud Architecture &amp; Migration</option>
                <option>Data Engineering (Databricks / PowerBI)</option>
                <option>AI Adoption &amp; Local Models</option>
                <option>Custom Software Development</option>
                <option>Virtual CTO / Technical Secondment</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor={`${id}-brief`} className={labelClass}>Project Brief or Goals *</label>
            <textarea id={`${id}-brief`} rows={4} required maxLength={5000} value={form.brief} onChange={(e) => setForm({ ...form, brief: e.target.value })} placeholder={mode === 'review' ? 'Tell us a little about your cloud environment, spend goals, or upcoming project...' : 'How can we help?'} className={inputClass} />
          </div>
          {submitError && <p role="alert" className="text-sm text-red-600">{submitError}</p>}
          <button type="submit" disabled={submitting} className="w-full rounded-full bg-[#2563EB] py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60">
            {submitting ? 'Submitting...' : mode === 'review' ? 'Request Free 1-Hr Intro & Cloud Review' : 'Send Inquiry'}
          </button>
        </form>
      )}
    </div>
  );
}