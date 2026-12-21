import React from 'react';

export default function ProjectExperienceCard({ project }) {
  return (
    <article
      id={`project-${project.slug}`}
      data-solutions-section
      aria-labelledby={`project-title-${project.slug}`}
      tabIndex={-1}
      className="scroll-mt-28 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-card sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
        <span className="text-[#64748B]">Project Delivery Experience</span>
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#00B8D4]" />
        <span className="text-[#0891B2]">{project.sector}</span>
      </div>
      <h3 id={`project-title-${project.slug}`} className="mt-3 text-xl font-extrabold leading-snug text-[#0B0F19] sm:text-2xl">
        {project.title}
      </h3>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {project.metrics.map((metric) => (
          <div key={metric.label} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-4">
            <div className="font-display text-xl font-extrabold text-[#2563EB]">{metric.value}</div>
            <div className="mt-1 text-xs font-medium leading-relaxed text-[#64748B]">{metric.label}</div>
          </div>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E2E8F0] pt-6 sm:grid-cols-2">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B0F19]">Use Case</h4>
          <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{project.useCase}</p>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B0F19]">Challenge</h4>
          <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{project.challenge}</p>
        </div>
        <div className="sm:col-span-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">What We Delivered</h4>
          <p className="mt-2 text-sm leading-relaxed text-[#0B0F19]/85">{project.solution}</p>
        </div>
      </div>
      <ul aria-label="Project technologies and practices" className="mt-6 flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <li key={technology} className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-medium text-[#64748B]">
            {technology}
          </li>
        ))}
      </ul>
    </article>
  );
}