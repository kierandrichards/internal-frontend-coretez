import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Cloud,
  TrendingDown,
  Database,
  Cpu,
  Code2,
  Users,
  Building2,
  Scale,
  Rocket,
  FileText,
  BookOpen,
  GitBranch,
} from 'lucide-react';
import Logo from './Logo';
import { BRAND, SERVICES, SOLUTIONS } from '../data/siteData';
import { SERVICE_AREAS } from '../data/serviceAreas';

const iconMap = {
  Cloud,
  TrendingDown,
  Database,
  Cpu,
  Code2,
  Users,
};

const solutionIcons = {
  'public-sector': Building2,
  'legal-tech': Scale,
  'saas-scaleups': Rocket,
};

const insightLinks = [
  {
    to: '/insights/articles',
    title: 'Articles & Guides',
    desc: 'Deep-dive architecture, FinOps & AI engineering guides',
    icon: FileText,
  },
  {
    to: '/insights/resources',
    title: 'Resources & Checklists',
    desc: 'Whitepapers, HLD templates & cloud review checklists',
    icon: BookOpen,
  },
  {
    to: '/insights/open-source',
    title: 'Open Source & GitHub',
    desc: 'Reusable IaC modules, FinOps scripts & LLM benchmarks',
    icon: GitBranch,
  },
];

const dropdownVariants = {
  hidden: {
    opacity: 0,
    y: 10,
    scale: 0.98,
    transition: { duration: 0.16, ease: [0.22, 1, 0.36, 1] },
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.22,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.03,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.18 } },
};

function GitHubIcon({ className = 'w-[26px] h-[26px]' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'w-[26px] h-[26px]' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function Header() {
  const [hoveredNav, setHoveredNav] = useState(null);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setActiveDropdown(null);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'services', label: 'Services', to: '/services', hasDropdown: true },
    { id: 'solutions', label: 'Solutions', to: '/solutions', hasDropdown: true },
    { id: 'process', label: 'Process', to: '/process', hasDropdown: false },
    { id: 'work', label: 'Work', to: '/work', hasDropdown: false },
    { id: 'insights', label: 'Insights', to: '/insights/articles', hasDropdown: true },
    { id: 'about', label: 'About', to: '/about', hasDropdown: false },
  ];

  const isRouteActive = (item) => {
    if (item.id === 'insights') return location.pathname.startsWith('/insights');
    return location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-[#E2E8F0] shadow-[0_2px_20px_-6px_rgba(11,15,25,0.06)]'
          : 'bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]/80'
      }`}
      onMouseLeave={() => {
        setHoveredNav(null);
        setActiveDropdown(null);
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[76px]">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center group focus:outline-none"
            aria-label="Coretez Home"
          >
            <motion.div
              className="pt-6 pb-1"
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <Logo className="h-30 sm:h-32" />
            </motion.div>
          </Link>

          {/* Desktop Navigation with Shared-Layout Hover Pill & Smooth Dropdowns */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {navItems.map((item) => {
              const active = isRouteActive(item);
              const isHovered = hoveredNav === item.id;
              const isOpen = activeDropdown === item.id;

              return (
                <div
                  key={item.id}
                  className="relative"
                  onKeyDown={(event) => {
                    if (event.key === 'Escape') {
                      setActiveDropdown(null);
                      event.currentTarget.querySelector('a')?.focus();
                    }
                  }}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setActiveDropdown(null);
                  }}
                  onMouseEnter={() => {
                    setHoveredNav(item.id);
                    setActiveDropdown(item.hasDropdown ? item.id : null);
                  }}
                >
                  <Link
                    to={item.to}
                    onFocus={() => item.hasDropdown && setActiveDropdown(item.id)}
                    aria-expanded={item.hasDropdown ? isOpen : undefined}
                    className={`relative px-3.5 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-1 transition-colors duration-200 ${
                      active || isHovered
                        ? 'text-[#0B0F19]'
                        : 'text-[#64748B] hover:text-[#0B0F19]'
                    }`}
                  >
                    {/* Animated sliding hover background pill */}
                    {isHovered && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        className="absolute inset-0 rounded-lg bg-[#F1F5F9]/90 -z-10"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      />
                    )}

                    {/* Active route subtle bottom indicator */}
                    {active && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] rounded-full bg-gradient-to-r from-[#2563EB] to-[#00D8F6]"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      />
                    )}

                    <span>{item.label}</span>
                    {item.hasDropdown && (
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="inline-flex"
                      >
                        <ChevronDown className="w-3.5 h-3.5 text-[#64748B]" />
                      </motion.span>
                    )}
                  </Link>

                  {/* Dropdown Menus */}
                  <AnimatePresence>
                    {isOpen && item.id === 'services' && (
                      <motion.div
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[640px]"
                      >
                        <div className="max-h-[calc(100vh-7rem)] overflow-y-auto bg-white rounded-2xl shadow-dropdown p-5 border border-[#E2E8F0]">
                          <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-[#F1F5F9]">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#00B8D4]">
                              Core Engineering Capabilities
                            </span>
                            <Link
                              to="/services"
                              className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] inline-flex items-center gap-1"
                            >
                              View all services <ArrowRight className="w-3 h-3" />
                            </Link>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            {SERVICES.map((svc) => {
                              const Icon = iconMap[svc.icon] || Cloud;
                              return (
                                <motion.div key={svc.slug} variants={itemVariants}>
                                  <Link
                                    to={`/services/${svc.slug}`}
                                    className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#F8FAFC] transition-colors border border-transparent hover:border-[#E2E8F0]"
                                  >
                                    <div className="mt-0.5 p-2 rounded-lg bg-[#EFF6FF] text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                                      <Icon className="w-4 h-4" />
                                    </div>
                                    <div>
                                      <div className="text-sm font-semibold text-[#0B0F19] group-hover:text-[#2563EB] transition-colors">
                                        {svc.title}
                                      </div>
                                      <div className="text-xs text-[#64748B] mt-0.5 line-clamp-1">
                                        {svc.tagline}
                                      </div>
                                    </div>
                                  </Link>
                                  {SERVICE_AREAS[svc.slug]?.length > 0 && (
                                    <details className="group/sub ml-3 mr-3 mb-2">
                                      <summary className="cursor-pointer list-none rounded-lg px-3 py-2 text-xs font-semibold text-[#2563EB] hover:bg-[#EFF6FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2563EB]">
                                        <span className="flex items-center justify-between">Explore {svc.shortTitle}<ChevronDown className="h-3.5 w-3.5 transition-transform group-open/sub:rotate-180" aria-hidden="true" /></span>
                                      </summary>
                                      <ul className="ml-3 mt-1 space-y-1 border-l border-[#E2E8F0] pl-2">
                                        {SERVICE_AREAS[svc.slug].map((area) => (
                                          <li key={area.slug}>
                                            <Link to={`/services/${svc.slug}/${area.slug}`} onClick={() => setActiveDropdown(null)} className="block rounded-md px-3 py-2 text-xs text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#2563EB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2563EB]">{area.title}</Link>
                                          </li>
                                        ))}
                                      </ul>
                                    </details>
                                  )}
                                </motion.div>
                              );
                            })}
                          </div>
                          <div className="mt-4 pt-3 border-t border-[#F1F5F9] flex items-center justify-between bg-[#F8FAFC] -mx-5 -mb-5 px-5 py-3.5 rounded-b-2xl">
                            <span className="text-xs text-[#64748B]">
                              Not sure where to start? Claim a{' '}
                              <strong className="text-[#0B0F19]">free 1-hour cloud spend & architecture review</strong>.
                            </span>
                            <Link
                              to="/contact"
                              className="text-xs font-semibold text-[#2563EB] hover:underline whitespace-nowrap ml-3"
                            >
                              Book Now →
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {isOpen && item.id === 'solutions' && (
                      <motion.div
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[380px]"
                      >
                        <div className="bg-white rounded-2xl shadow-dropdown p-4 border border-[#E2E8F0]">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[#00B8D4] px-2 mb-2">
                            Solutions by Vertical
                          </div>
                          <div className="space-y-1">
                            {SOLUTIONS.map((sol) => {
                              const Icon = solutionIcons[sol.slug] || Building2;
                              return (
                                <motion.div key={sol.slug} variants={itemVariants}>
                                  <Link
                                    to={`/solutions/${sol.slug}`}
                                    className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#F8FAFC] transition-colors border border-transparent hover:border-[#E2E8F0]"
                                  >
                                    <div className="mt-0.5 p-2 rounded-lg bg-[#ECFEFF] text-[#0891B2] group-hover:bg-[#0B0F19] group-hover:text-[#00D8F6] transition-colors">
                                      <Icon className="w-4 h-4" />
                                    </div>
                                    <div>
                                      <div className="text-sm font-semibold text-[#0B0F19] group-hover:text-[#2563EB] transition-colors">
                                        {sol.title}
                                      </div>
                                      <div className="text-xs text-[#64748B] mt-0.5 line-clamp-2">
                                        {sol.summary}
                                      </div>
                                    </div>
                                  </Link>
                                </motion.div>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {isOpen && item.id === 'insights' && (
                      <motion.div
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[360px]"
                      >
                        <div className="bg-white rounded-2xl shadow-dropdown p-4 border border-[#E2E8F0]">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[#00B8D4] px-2 mb-2">
                            Engineering Authority
                          </div>
                          <div className="space-y-1">
                            {insightLinks.map((ins) => {
                              const Icon = ins.icon;
                              return (
                                <motion.div key={ins.to} variants={itemVariants}>
                                  <Link
                                    to={ins.to}
                                    className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#F8FAFC] transition-colors border border-transparent hover:border-[#E2E8F0]"
                                  >
                                    <div className="mt-0.5 p-2 rounded-lg bg-[#EFF6FF] text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                                      <Icon className="w-4 h-4" />
                                    </div>
                                    <div>
                                      <div className="text-sm font-semibold text-[#0B0F19] group-hover:text-[#2563EB] transition-colors">
                                        {ins.title}
                                      </div>
                                      <div className="text-xs text-[#64748B] mt-0.5">
                                        {ins.desc}
                                      </div>
                                    </div>
                                  </Link>
                                </motion.div>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Top-Right: GitHub, LinkedIn & Primary CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="flex items-center gap-1 pr-2 border-r border-[#E2E8F0]">
              <motion.a
                href={BRAND.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Coretez on GitHub"
                whileHover={{ y: -2, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-lg text-[#0B0F19] hover:text-[#2563EB] hover:bg-[#F1F5F9] transition-colors"
              >
                <GitHubIcon />
              </motion.a>
              <motion.a
                href={BRAND.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Coretez on LinkedIn"
                whileHover={{ y: -2, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-lg text-[#0B0F19] hover:text-[#2563EB] hover:bg-[#F1F5F9] transition-colors"
              >
                <LinkedInIcon />
              </motion.a>
            </div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] shadow-sm hover:shadow-[0_6px_20px_-4px_rgba(37,99,235,0.5)] transition-all"
              >
                {BRAND.ctaPrimary}
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={BRAND.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 text-[#0B0F19] hover:text-[#2563EB]"
            >
              <GitHubIcon />
            </a>
            <a
              href={BRAND.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 text-[#0B0F19] hover:text-[#2563EB]"
            >
              <LinkedInIcon />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 rounded-lg text-[#0B0F19] hover:bg-[#F1F5F9]"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-white border-t border-[#E2E8F0]"
          >
            <div className="max-h-[calc(100dvh-76px)] overflow-y-auto px-4 pt-3 pb-6 space-y-2">
              {navItems.map((item) => item.id === 'services' ? (
                <div key={item.id}>
                  <div className="flex items-center justify-between">
                    <Link to="/services" className="flex-1 rounded-lg px-3 py-2.5 text-base font-medium text-[#0B0F19] hover:bg-[#F8FAFC]">Services</Link>
                    <button type="button" aria-label="Toggle service categories" aria-expanded={mobileServicesOpen} aria-controls="mobile-service-categories" onClick={() => setMobileServicesOpen((open) => !open)} className="rounded-lg p-3 text-[#2563EB] hover:bg-[#EFF6FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2563EB]">
                      <ChevronDown className={`h-5 w-5 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                  </div>
                  {mobileServicesOpen && (
                    <div id="mobile-service-categories" className="ml-3 space-y-2 border-l border-[#E2E8F0] pl-3">
                      {SERVICES.map((svc) => (
                        <details key={svc.slug} className="rounded-lg bg-[#F8FAFC]">
                          <summary className="cursor-pointer px-3 py-3 text-sm font-semibold text-[#0B0F19]">{svc.title}</summary>
                          <ul className="space-y-1 px-3 pb-3">
                            <li><Link to={`/services/${svc.slug}`} className="block rounded-md px-3 py-2 text-xs font-semibold text-[#2563EB]">Service overview</Link></li>
                            {(SERVICE_AREAS[svc.slug] || []).map((area) => (
                              <li key={area.slug}><Link to={`/services/${svc.slug}/${area.slug}`} className="block rounded-md px-3 py-2 text-sm text-[#64748B] hover:text-[#2563EB]">{area.title}</Link></li>
                            ))}
                          </ul>
                        </details>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.id}
                  to={item.to}
                  className="block px-3 py-2.5 rounded-lg text-base font-medium text-[#0B0F19] hover:bg-[#F8FAFC] hover:text-[#2563EB]"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-[#E2E8F0]">
                <Link
                  to="/contact"
                  className="block w-full text-center px-5 py-3 rounded-full text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8]"
                >
                  {BRAND.ctaHero}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
