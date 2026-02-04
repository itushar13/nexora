export default function WhyChooseUs() {
    const cards = [
        {
            title: 'Scalability Issues',
            desc:
                'As the site grows, generating HTML files can become time-consuming, leading to a poor developer experience.',
        },
        {
            title: 'Developer-Centric',
            desc: 'These tools require coding skills, limiting access for non-developers.',
        },
        {
            title: 'Professional and Creative Team',
            desc:
                'Our expert team delivers creative solutions with a passion for elevating your brand.',
        },
        {
            title: 'Template Limitations',
            desc:
                "Many static site generators don’t come with pre-built templates, requiring developers to create them from scratch.",
        },
    ]

    return (
        <section aria-label="Why Choose Us" className="bg-white">
            <div className="max-w-300 mx-auto px-4 py-24">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-4xl font-bold text-[#0A1F44]">Why Choose Us ?</h2>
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
                            className="h-full rounded-2xl bg-[#F1F5FF] border border-[#D6E0FF] p-6 shadow-sm flex flex-col"
                        >
                            {/* Mock visual */}
                            <div className="rounded-xl h-28 bg-linear-to-br from-[#102A63]/15 to-[#1E3A8A]/10 relative overflow-hidden">
                                <div className="absolute inset-0">
                                    <div className="absolute left-4 top-4 h-3 w-16 rounded bg-[#102A63]/20" />
                                    <div className="absolute left-4 top-8 h-3 w-24 rounded bg-[#1E3A8A]/15" />
                                    <div className="absolute right-6 bottom-6 h-10 w-28 rounded-lg bg-[#102A63]/10" />
                                </div>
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
