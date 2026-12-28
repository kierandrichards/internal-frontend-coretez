import React from 'react';
import { ArrowDown, ArrowRight, Cloud, Database, FileText, Layers, Radio, Send, ShieldCheck, Sparkles, Workflow } from 'lucide-react';

const medallionSources = [
  { title: 'SaaS Open APIs', description: 'Connect supported APIs from your SaaS platforms.', icon: Cloud },
  { title: 'Structured data', description: 'Ingest databases, tables and other structured records.', icon: Database },
  { title: 'Unstructured data', description: 'Bring in documents, files and messages.', icon: FileText },
];

const medallionLayers = [
  { title: 'Bronze', label: 'Raw', description: 'Preserve source data and useful metadata for traceability and replay.', streamingDescription: 'Capture preserves source activity as raw events.', color: 'border-[#E9C6A5] bg-[#FFF7ED] text-[#9A3412]', icon: Database },
  { title: 'Silver', label: 'Cleaned & enriched', description: 'Validate, standardise and join data to make it usable and consistent.', streamingDescription: 'Transform validates and enriches data in motion.', color: 'border-[#CBD5E1] bg-[#F1F5F9] text-[#334155]', icon: Layers },
  { title: 'Gold', label: 'Business-ready', description: 'Publish curated datasets and metrics for analytics, applications and AI.', streamingDescription: 'Transform and serve make business-ready results available immediately.', color: 'border-[#FDE047] bg-[#FEFCE8] text-[#854D0E]', icon: Sparkles },
];

const streamhousePillars = [
  { title: 'Capture', description: 'Detect source events and changes as they occur.', icon: Radio },
  { title: 'Transport', description: 'Move and retain events as durable, ordered streams.', icon: Workflow },
  { title: 'Transform', description: 'Clean and enrich data in motion, including business-ready outputs.', icon: Sparkles },
  { title: 'Govern', description: 'Apply schemas, quality rules, access controls and lineage.', icon: ShieldCheck },
  { title: 'Serve', description: 'Deliver fresh, trusted data to AI agents, apps and people.', icon: Send },
];

function MedallionLayers({ streaming = false }) {
  return (
    <ol className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
      {medallionLayers.map(({ title, label, description, streamingDescription, color, icon: Icon }, index) => (
        <li key={title} className="relative min-w-0">
          <div className={`h-full rounded-xl border p-4 ${color}`}>
            <div className="flex items-center gap-2">
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <h4 className="text-base font-extrabold">{title}</h4>
            </div>
            <p className="mt-2 text-sm font-bold">{label}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#334155]">{streaming ? streamingDescription : description}</p>
          </div>
          {index < medallionLayers.length - 1 && (
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-3 left-1/2 z-10 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#2563EB] md:-right-5 md:bottom-auto md:left-auto md:top-1/2 md:-translate-y-1/2 md:translate-x-0">
              <ArrowDown className="h-3.5 w-3.5 md:hidden" />
              <ArrowRight className="hidden h-3.5 w-3.5 md:block" />
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}

function MedallionDiagram() {
  return (
    <section aria-labelledby="medallion-diagram-heading" className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-card sm:p-8">
      <span className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">Architecture at a glance</span>
      <h2 id="medallion-diagram-heading" className="mt-2 text-2xl font-extrabold text-[#0B0F19]">From source ingestion to business-ready data</h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#64748B] sm:text-base">We use Databricks and Microsoft Fabric together to connect your sources to Bronze, then refine the data through Silver and Gold. The flow below shows how each layer adds value.</p>

      <div className="mt-6">
        <h3 className="text-sm font-bold text-[#0B0F19]">01 / Source ingestion</h3>
        <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {medallionSources.map(({ title, description, icon: Icon }) => (
            <li key={title} className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
              <div>
                <h4 className="text-sm font-bold text-[#0B0F19]">{title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="my-4 flex items-center justify-center gap-2 text-xs font-semibold text-[#2563EB]">
        <ArrowDown className="h-4 w-4" aria-hidden="true" /> Ingest into Bronze
      </div>

      <div>
        <h3 className="text-sm font-bold text-[#0B0F19]">02 / Medallion layers</h3>
        <MedallionLayers />
      </div>

      <p className="mt-6 border-t border-[#E2E8F0] pt-4 text-sm leading-relaxed text-[#64748B]"><strong className="text-[#0B0F19]">Governance across every layer:</strong> we plan access controls, quality checks and lineage as part of the architecture, not as an afterthought.</p>
    </section>
  );
}

function StreamhouseDiagram() {
  return (
    <section aria-labelledby="streamhouse-diagram-heading" className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-card sm:p-8">
      <span className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">Continuous processing / architecture at a glance</span>
      <h2 id="streamhouse-diagram-heading" className="mt-2 text-2xl font-extrabold text-[#0B0F19]">Five pillars, one continuous flow</h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#64748B] sm:text-base">Events are captured and refined in flight rather than left waiting between scheduled batch jobs. Each new event can update the current state of the business and give AI agents fresh, trusted context while it still matters.</p>

      <div className="mt-6">
        <h3 className="text-sm font-bold text-[#0B0F19]">From batch stages to live refinement with Databricks and Microsoft Fabric</h3>
        <MedallionLayers streaming />
      </div>

      <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {streamhousePillars.map(({ title, description, icon: Icon }, index) => (
          <li key={title} className="relative min-w-0">
            <div className="h-full rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="flex items-center gap-2 text-[#2563EB]">
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="text-xs font-bold">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="mt-3 text-base font-extrabold text-[#0B0F19]">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{description}</p>
            </div>
            {index < streamhousePillars.length - 1 && (
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-3 left-1/2 z-10 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-[#BFDBFE] bg-white text-[#2563EB] sm:hidden xl:-right-5 xl:bottom-auto xl:left-auto xl:top-1/2 xl:flex xl:-translate-y-1/2 xl:translate-x-0">
                <ArrowDown className="h-3.5 w-3.5 xl:hidden" />
                <ArrowRight className="hidden h-3.5 w-3.5 xl:block" />
              </div>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-4">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-[#334155]"><strong className="text-[#0B0F19]">Governance runs throughout the flow:</strong> schemas, quality, access and lineage are applied continuously, not after the fact. All five pillars work together so data stays controlled and trustworthy as it updates.</p>
      </div>
    </section>
  );
}

export default function ServiceArchitectureDiagram({ type }) {
  if (type === 'medallion') return <MedallionDiagram />;
  if (type === 'streamhouse') return <StreamhouseDiagram />;
  throw new Error(`Unsupported service architecture diagram: ${type}`);
}
