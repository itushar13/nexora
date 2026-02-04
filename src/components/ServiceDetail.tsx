import { useMemo } from 'react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'

// Shared design tokens via Tailwind classes
// Dark navy theme per spec.

type ServiceData = {
    slug: string
    name: string
    valueProp: string
    about: string[]
    bannerImage: string
    benefits: { icon: ReactNode, title: string, desc: string }[]
    faqs: { q: string, a: string }[]
}

const DOT = (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="#E11D48" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="6" />
    </svg>
)

const serviceMap: Record<string, ServiceData> = {
    'web-development': {
        slug: 'web-development',
        name: 'Web Development',
        valueProp: 'High-performance websites and web apps built for scale and reliability.',
        bannerImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1600&auto=format&fit=crop',
        about: [
            'We build modern, resilient websites and web applications tailored to your business goals.',
            'From landing pages to complex platforms, our engineering focuses on speed, accessibility, and maintainability.',
            'Our approach ensures SEO-friendly builds, robust CI/CD, and observability baked in.'
        ],
        benefits: [
            { icon: DOT, title: 'Faster Delivery', desc: 'Iterative releases with CI/CD and feature flags.' },
            { icon: DOT, title: 'Scalable Architecture', desc: 'Micro frontends and modular backends when needed.' },
            { icon: DOT, title: 'Cost Efficiency', desc: 'Optimize infra and CDN usage to cut hosting costs.' },
            { icon: DOT, title: 'Security & Compliance', desc: 'OWASP best practices and automated audits.' },
            { icon: DOT, title: 'Expert Support', desc: 'SLA-backed maintenance and incident response.' },
            { icon: DOT, title: 'Modern Stack', desc: 'React, Node, serverless, and edge rendering.' },
        ],
        faqs: [
            { q: 'How long does this service take?', a: 'Typical projects range from 4–12 weeks depending on scope and integrations.' },
            { q: 'What industries do you serve?', a: 'We work across fintech, SaaS, healthcare, retail, and more.' },
            { q: 'Do you offer post-launch support?', a: 'Yes, we provide ongoing maintenance, monitoring, and optimization.' },
            { q: 'How is pricing structured?', a: 'Fixed-scope or retainer models based on complexity and timelines.' },
        ],
    },
    'mobile-app-development': {
        slug: 'mobile-app-development',
        name: 'Mobile App Development',
        valueProp: 'Native and cross-platform mobile solutions that users love.',
        bannerImage: 'https://images.unsplash.com/photo-1512496015851-a3071e59a7a2?q=80&w=1600&auto=format&fit=crop',
        about: [
            'We create mobile experiences with strong performance, offline capability, and delightful UX.',
            'Our teams ship iOS and Android apps using native or cross-platform frameworks as appropriate.',
            'We focus on analytics, crash reporting, and secure backend integrations.'
        ],
        benefits: [
            { icon: DOT, title: 'Rapid Iteration', desc: 'Automated builds and beta distribution.' },
            { icon: DOT, title: 'Scalable Backend', desc: 'Secure APIs and push notification pipelines.' },
            { icon: DOT, title: 'Cost Efficiency', desc: 'Shared codebases when suitable to reduce cost.' },
            { icon: DOT, title: 'Security & Privacy', desc: 'Encrypted storage and secure auth flows.' },
            { icon: DOT, title: 'Expert Support', desc: 'Release planning and app store guidance.' },
            { icon: DOT, title: 'Modern Stack', desc: 'Swift/Kotlin, React Native, Flutter.' },
        ],
        faqs: [
            { q: 'How long does this service take?', a: 'MVPs ship in 6–10 weeks; complex apps may take longer.' },
            { q: 'Do you handle app store submission?', a: 'Yes, we manage submission, review fixes, and updates.' },
            { q: 'Do you support analytics?', a: 'We integrate analytics, A/B testing, and crash reporting.' },
            { q: 'How is pricing structured?', a: 'Fixed scope for MVPs, retainer for ongoing feature delivery.' },
        ],
    },
    'digital-marketing': {
        slug: 'digital-marketing',
        name: 'Digital Marketing',
        valueProp: 'Growth strategies across SEO, PPC, and social to drive measurable results.',
        bannerImage: 'https://images.unsplash.com/photo-1504270997636-07ddfbd48945?q=80&w=1600&auto=format&fit=crop',
        about: [
            'We design data-driven marketing campaigns that convert and scale.',
            'From SEO foundations to paid acquisition and social content, we align with revenue goals.',
            'We implement dashboards for ongoing insights and optimization.'
        ],
        benefits: [
            { icon: DOT, title: 'Faster Results', desc: 'Rapid experimentation and funnel optimization.' },
            { icon: DOT, title: 'Scalable Campaigns', desc: 'Automation and audience segmentation.' },
            { icon: DOT, title: 'Cost Efficiency', desc: 'ROAS tracking and budget control.' },
            { icon: DOT, title: 'Compliance', desc: 'Ad policies and privacy regulations.' },
            { icon: DOT, title: 'Expert Support', desc: 'Creative strategy and content ops.' },
            { icon: DOT, title: 'Modern Tools', desc: 'GA4, Looker, ad platforms, CDPs.' },
        ],
        faqs: [
            { q: 'How fast will we see impact?', a: 'Early signals within weeks; sustained growth over months.' },
            { q: 'Do you work with small budgets?', a: 'Yes, we tailor strategies to budget and growth stage.' },
            { q: 'Do you provide reporting?', a: 'Automated, transparent reporting on KPIs and ROI.' },
            { q: 'How is pricing structured?', a: 'Monthly retainers with clear deliverables.' },
        ],
    },
    'ui/ux-design': {
        slug: 'ui/ux-design',
        name: 'UI/UX Design',
        valueProp: 'Intuitive interfaces and research-led experiences that users trust.',
        bannerImage: 'https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?q=80&w=1600&auto=format&fit=crop',
        about: [
            'We design interfaces grounded in research, accessibility, and brand expression.',
            'Deliverables include user flows, wireframes, high-fidelity designs, and design systems.',
            'We collaborate closely with engineering to ensure smooth handoff and implementation.'
        ],
        benefits: [
            { icon: DOT, title: 'Research-Driven', desc: 'User interviews and usability testing.' },
            { icon: DOT, title: 'Design Systems', desc: 'Reusable components and tokens.' },
            { icon: DOT, title: 'Cost Efficiency', desc: 'Reduce rework with clear specs.' },
            { icon: DOT, title: 'Accessibility', desc: 'WCAG-compliant experiences.' },
            { icon: DOT, title: 'Expert Support', desc: 'Design critiques and iteration.' },
            { icon: DOT, title: 'Modern Tools', desc: 'Figma, tokens, prototyping.' },
        ],
        faqs: [
            { q: 'Do you provide prototypes?', a: 'Yes, interactive prototypes for stakeholder feedback.' },
            { q: 'Do you support design systems?', a: 'We create scalable systems with documentation.' },
            { q: 'Can you work with our brand?', a: 'We adapt to your brand or help evolve it.' },
            { q: 'How is pricing structured?', a: 'Project-based or retainer for continuous design work.' },
        ],
    },
    'cloud-solutions': {
        slug: 'cloud-solutions',
        name: 'Cloud Solutions',
        valueProp: 'Reliable, scalable cloud infrastructure on leading providers.',
        bannerImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
        about: [
            'We architect and operate cloud platforms with reliability and cost control.',
            'Workloads include containerized services, serverless, data pipelines, and observability.',
            'We emphasize security, IaC, backups, and multi-region resilience.'
        ],
        benefits: [
            { icon: DOT, title: 'Resilience', desc: 'Multi-AZ, multi-region designs.' },
            { icon: DOT, title: 'Observability', desc: 'Logs, metrics, and traces unified.' },
            { icon: DOT, title: 'Cost Efficiency', desc: 'Rightsizing and savings plans.' },
            { icon: DOT, title: 'Security & Compliance', desc: 'Policies, IAM, encryption.' },
            { icon: DOT, title: 'Expert Support', desc: 'Automation and SRE practices.' },
            { icon: DOT, title: 'Modern Stack', desc: 'Kubernetes, serverless, IaC.' },
        ],
        faqs: [
            { q: 'Do you support hybrid cloud?', a: 'Yes, we integrate on-prem with cloud providers securely.' },
            { q: 'Do you use IaC?', a: 'Terraform or Bicep with CI/CD is standard practice.' },
            { q: 'Do you manage costs?', a: 'Budgets, alerts, and ongoing optimization reviews.' },
            { q: 'How is pricing structured?', a: 'Engagements scoped with clear milestones.' },
        ],
    },
    'it-consulting': {
        slug: 'it-consulting',
        name: 'IT Consulting',
        valueProp: 'Strategic guidance, audits, and roadmaps to align technology with business.',
        bannerImage: 'https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=1600&auto=format&fit=crop',
        about: [
            'We assess current systems, identify risks, and recommend pragmatic improvements.',
            'Engagements include architecture reviews, security audits, and modernization plans.',
            'We work with teams to prioritize initiatives and ensure measurable outcomes.'
        ],
        benefits: [
            { icon: DOT, title: 'Clarity', desc: 'Objective analysis and clear recommendations.' },
            { icon: DOT, title: 'Roadmaps', desc: 'Prioritized plans with timelines.' },
            { icon: DOT, title: 'Cost Efficiency', desc: 'Focus on value and risk reduction.' },
            { icon: DOT, title: 'Compliance', desc: 'Security and regulatory alignment.' },
            { icon: DOT, title: 'Expert Support', desc: 'Workshops and stakeholder alignment.' },
            { icon: DOT, title: 'Modernization', desc: 'Legacy migration strategies.' },
        ],
        faqs: [
            { q: 'Do you provide documentation?', a: 'Yes, comprehensive reports and architecture artifacts.' },
            { q: 'Can you assist implementation?', a: 'We support or partner for delivery phases.' },
            { q: 'Do you train teams?', a: 'Workshops and enablement are part of our offering.' },
            { q: 'How is pricing structured?', a: 'Fixed-price assessments or ongoing advisory.' },
        ],
    },
}

export default function ServiceDetail() {
    const { slug } = useParams<{ slug: string }>()
    const data = useMemo(() => serviceMap[slug ?? ''] ?? serviceMap['web-development'], [slug])

    return (
        <main className="bg-[#0B1220] text-white">
            {/* Hero / Banner */}
            <section className="bg-linear-to-r from-[#0B1220] to-[#0F1A2E]">
                <div className="max-w-300 mx-auto px-4 py-16 md:py-20">
                    <div className="text-[#94A3B8] text-sm">Home / Services / {data.name}</div>
                    <div className="mt-3 inline-flex items-center gap-2">
                        <span className="inline-block h-2 w-2 rounded-full bg-[#E11D48]" />
                        <span className="text-[#94A3B8] text-sm">Premium Service</span>
                    </div>
                    <div className="mt-3 grid grid-cols-1 md:grid-cols-[1fr,420px] gap-6 items-center">
                        <div>
                            <h1 className="text-[52px] md:text-[56px] font-bold leading-tight">{data.name}</h1>
                            <p className="mt-2 text-[#94A3B8] text-lg max-w-2xl">{data.valueProp}</p>
                            <div className="mt-6 flex gap-3">
                                <Link to="/contact" className="inline-flex px-5 py-2.5 rounded-full bg-[#E11D48] text-white font-semibold">Get a Quote</Link>
                            </div>
                        </div>
                        <div className="relative h-60 md:h-75 rounded-2xl overflow-hidden">
                            <img src={data.bannerImage} alt={data.name} className="absolute inset-0 w-full h-full object-cover" />
                            <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(11,18,32,0.0) 0%, rgba(11,18,32,0.75) 100%)' }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Detailed Description */}
            <section className="py-20">
                <div className="max-w-300 mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                    <div>
                        <div className="text-[#94A3B8] uppercase tracking-wide text-xs">About This Service</div>
                        <h2 className="mt-2 text-[36px] md:text-[40px] font-semibold">What We Deliver</h2>
                        <div className="mt-4 space-y-4 text-[#94A3B8] leading-relaxed">
                            {data.about.map((para, idx) => (
                                <p key={idx}>{para}</p>
                            ))}
                        </div>
                    </div>
                    <div className="rounded-2xl overflow-hidden bg-[#111C33] border border-[#1E293B] h-70 md:h-90">
                        <img src={data.bannerImage} alt={data.name} className="w-full h-full object-cover opacity-80" />
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="py-20">
                <div className="max-w-300 mx-auto px-4">
                    <h2 className="text-[36px] md:text-[40px] font-semibold">Benefits</h2>
                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {data.benefits.map((b, idx) => (
                            <div key={idx} className="rounded-2xl bg-[#0F1A2E] border border-[#1E293B] p-6 transition-transform hover:-translate-y-0.5 hover:border-[#334155]">
                                <div className="h-10 w-10">{b.icon}</div>
                                <div className="mt-3 text-lg font-semibold">{b.title}</div>
                                <div className="mt-1 text-[#94A3B8]">{b.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Flow */}
            <section className="py-20">
                <div className="max-w-300 mx-auto px-4">
                    <h2 className="text-[36px] md:text-[40px] font-semibold">Our Process</h2>
                    <div className="mt-8 grid grid-cols-1 lg:grid-cols-6 gap-6">
                        {[
                            'Discovery & Requirement Analysis',
                            'Planning & Strategy',
                            'Design & Architecture',
                            'Development & Implementation',
                            'Testing & Quality Assurance',
                            'Deployment & Support',
                        ].map((step, i) => (
                            <div key={step} className="flex flex-col items-center text-center">
                                <div className="relative">
                                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#111C33] border border-[#1E293B]">
                                        <span className="font-bold text-[#E11D48]">{i + 1}</span>
                                    </div>
                                </div>
                                <div className="mt-3 text-sm font-medium">{step}</div>
                            </div>
                        ))}
                    </div>
                    {/* connecting lines on desktop */}
                    <div className="hidden lg:block mt-6">
                        <div className="h-0.5 bg-[#1E293B]" />
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20">
                <div className="max-w-200 mx-auto px-4">
                    <h2 className="text-[32px] md:text-[36px] font-semibold text-center">Frequently Asked Questions</h2>
                    <div className="mt-8 divide-y divide-[#1E293B] rounded-2xl overflow-hidden bg-[#0F1A2E] border border-[#1E293B]">
                        {data.faqs.map((f, idx) => (
                            <details key={idx} className="group">
                                <summary className="list-none cursor-pointer p-5 flex items-center justify-between">
                                    <span className="font-semibold">{f.q}</span>
                                    <span className="text-[#94A3B8] group-open:text-[#E11D48]">▾</span>
                                </summary>
                                <div className="px-5 pb-5 text-[#94A3B8]">
                                    {f.a}
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-[#090E1A]">
                <div className="max-w-300 mx-auto px-4 text-center">
                    <h2 className="text-[32px] md:text-[36px] font-semibold">Ready to Get Started with {data.name}?</h2>
                    <p className="mt-2 text-[#94A3B8]">Tell us about your goals — we\'ll craft a plan that fits.</p>
                    <div className="mt-6 flex items-center justify-center gap-4">
                        <Link to="/contact" className="inline-flex px-5 py-2.5 rounded-full bg-[#E11D48] text-white font-semibold">Contact Us</Link>
                        <Link to="/contact" className="inline-flex px-5 py-2.5 rounded-full border border-[#E11D48] text-[#E11D48] font-semibold">Request a Quote</Link>
                    </div>
                </div>
            </section>
        </main>
    )
}
