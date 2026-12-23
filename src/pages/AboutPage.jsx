import React from 'react';
import { ArrowDown, Globe, MapPin, ShieldCheck, Layers, Handshake, Mail } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { FadeIn, PageShell } from '../components/MotionHelpers';
import EnquiryForm from '../components/EnquiryForm';

const principles = [
	{
		icon: Handshake,
		title: 'Boutique, Principal-Led Attention',
		desc: 'You work directly with senior architects and engineers',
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
						<div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full border border-[#CFF4FA] bg-[#ECFEFF]/70 px-4 py-2 text-xs font-medium text-[#0E7490]">
							<span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Cheltenham, UK</span>
							<span className="inline-flex items-center gap-1.5"><Globe className="h-3.5 w-3.5" aria-hidden="true" /> Available remotely &amp; on-site</span>
						</div>
						<h1 className="page-heading">{BRAND.slogan}</h1>
						<p className="mt-5 text-lg text-[#64748B] leading-relaxed">
							Coretez is an independent UK technology consultancy bridging the gap
							between high-level cloud strategy and hands-on engineering delivery
							across public-sector organisations, Legal-Tech, and private-sector
							businesses.
						</p>
					</FadeIn>

					<FadeIn className="mt-14 sm:mt-16">
						<div className="grid gap-8 rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-card sm:p-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12">
							<div className="border-b border-[#E2E8F0] pb-6 md:border-b-0 md:border-r md:pb-0 md:pr-8">
								<span className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">Meet the Owner</span>
								<h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B0F19] sm:text-4xl">Hi, I’m Kieran.</h2>
								<p className="mt-4 text-sm font-semibold text-[#0B0F19]">Founder &amp; Principal Architect</p>
								<div className="mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-[#2563EB] to-[#00D8F6]" />
								<a href="#enquiry" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]">Start a conversation <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
							</div>
							<div>
								<p className="text-base leading-relaxed text-[#475569]">I founded Coretez to offer a direct partnership with experienced technical specialists & business leaders, combining clear advice with hands-on engineering and delivery.</p>
								<p className="mt-4 text-sm leading-relaxed text-[#64748B]">More businesses are looking to build AI applications that integrate with their own systems and make better use of their data. I started Coretez to help organisations navigate that journey, from shaping the right strategy and preparing their data to building practical solutions their teams can own.</p>
								<h3 className="mt-6 text-lg font-extrabold text-[#0B0F19]">Based in Cheltenham, working globally.</h3>
								<p className="mt-3 text-sm leading-relaxed text-[#64748B]">Whether you’re local to Gloucestershire or working further afield, we collaborate remotely and on-site to help your team move from strategy to practical delivery.</p>
							</div>
						</div>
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

				</div>
			</section>
			<section id="enquiry" aria-labelledby="enquiry-heading" className="scroll-mt-24 bg-white py-20 sm:py-24">
				<div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-8 px-4 sm:px-6 md:grid-cols-5 lg:px-8">
					<FadeIn className="md:col-span-2">
						<span className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">Let’s work together</span>
						<h2 id="enquiry-heading" className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B0F19] sm:text-4xl">Start a conversation.</h2>
						<p className="mt-4 text-base leading-relaxed text-[#64748B]">Tell us what you’re working on or book a free one-hour introductory consultancy and cloud review. We’ll discuss your goals and explore how we can help.</p>
						<a href={`mailto:${BRAND.email}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline"><Mail className="h-4 w-4" aria-hidden="true" />{BRAND.email}</a>
					</FadeIn>
					<FadeIn delay={0.1} className="md:col-span-3"><EnquiryForm /></FadeIn>
				</div>
			</section>
		</PageShell>
	);
}
