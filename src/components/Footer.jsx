import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { BRAND, SERVICES, SOLUTIONS } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E2E8F0]">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Coretez Home">
              <Logo className="h-30 sm:h-32" showTagline />
            </Link>
            <p className="mt-4 text-sm text-[#64748B] leading-relaxed max-w-sm">
              UK cloud, data, AI, and software engineering consultancy. Side-by-side delivery from first idea to full operational handover.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={BRAND.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#0B0F19] hover:text-[#2563EB] px-3 py-1.5 rounded-md border border-[#E2E8F0] hover:border-[#2563EB]/40 transition-colors"
              >
                GitHub
              </a>
              <a
                href={BRAND.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#0B0F19] hover:text-[#2563EB] px-3 py-1.5 rounded-md border border-[#E2E8F0] hover:border-[#2563EB]/40 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="text-xs font-semibold text-[#2563EB] hover:underline ml-1"
              >
                {BRAND.email}
              </a>
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B0F19] mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#64748B]">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="hover:text-[#2563EB] transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B0F19] mb-4">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-sm text-[#64748B]">
              {SOLUTIONS.map((sol) => (
                <li key={sol.slug}>
                  <Link
                    to={`/solutions/${sol.slug}`}
                    className="hover:text-[#2563EB] transition-colors"
                  >
                    {sol.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/work" className="hover:text-[#2563EB] transition-colors">
                  Case Studies
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Insights */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B0F19] mb-4">
              Company & Insights
            </h3>
            <ul className="space-y-2.5 text-sm text-[#64748B]">
              <li>
                <Link to="/process" className="hover:text-[#2563EB] transition-colors">
                  Kanban Delivery Process
                </Link>
              </li>
              <li>
                <Link to="/insights/articles" className="hover:text-[#2563EB] transition-colors">
                  Technical Articles & Guides
                </Link>
              </li>
              <li>
                <Link to="/insights/resources" className="hover:text-[#2563EB] transition-colors">
                  Whitepapers & Checklists
                </Link>
              </li>
              <li>
                <Link to="/insights/open-source" className="hover:text-[#2563EB] transition-colors">
                  Open Source Tools
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#2563EB] transition-colors">
                  About Coretez
                </Link>
              </li>
              <li>
                <Link to="/contact" className="font-semibold text-[#2563EB] hover:underline">
                  Free 1-Hr Cloud Review →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Compliance Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <div>
            © {new Date().getFullYear()} Coretez. All rights reserved. • Idea • Design • Delivery • Continual Support
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-[#0B0F19] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="hover:text-[#0B0F19] transition-colors">
              Terms of Service
            </Link>
            <Link to="/cookie-policy" className="hover:text-[#0B0F19] transition-colors">
              Cookie Policy
            </Link>
            <Link to="/accessibility-security" className="hover:text-[#0B0F19] transition-colors">
              Accessibility & Security
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
