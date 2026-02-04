export default function WhyChooseUs() {
    const cards = [
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                    <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM17 14v3m0 0v3m0-3h3m-3 0h-3" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
                </svg>
            ),
            title: 'Seamless Scalability',
            desc: 'Our architecture grows with your business—handling traffic spikes and new features without missing a beat.',
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            title: 'Client-Focused Solutions',
            desc: 'We prioritize your goals—translating business needs into intuitive, user-friendly products.',
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            title: 'Professional & Creative Team',
            desc: 'Our expert team delivers creative solutions with a passion for elevating your brand.',
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                    <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
                </svg>
            ),
            title: 'Fully Bespoke Designs',
            desc: 'Every project is custom-crafted—no cookie-cutter templates, just solutions tailored to you.',
        },
    ]

    return (
        <section aria-label="Why Choose Us" className="bg-white">
            <div className="max-w-300 mx-auto px-4 py-24">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-4xl font-bold text-[#0A1F44]">Why Choose Us?</h2>
                    <p className="mt-3 text-[#6B7280]">
                        We build meaningful connections through tailored solutions, with a professional and creative team focused on
                        your success.
                    </p>
                </div>

                {/* Grid */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {cards.map((c) => (
                        <article
                            key={c.title}
                            className="h-full rounded-2xl bg-[#F1F5FF] border border-[#D6E0FF] p-6 shadow-sm flex flex-col transition-transform hover:-translate-y-1"
                        >
                            {/* Icon */}
                            <div className="w-12 h-12 rounded-xl bg-[#E0E7FF] flex items-center justify-center">
                                {c.icon}
                            </div>

                            {/* Title & description */}
                            <h3 className="mt-5 text-lg font-semibold text-[#0A1F44]">{c.title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">{c.desc}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
