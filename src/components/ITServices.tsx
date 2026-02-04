export default function ITServices() {
    const cards = [
        {
            no: '01.',
            title: 'IT Infrastructure Services',
            desc:
                'Design, manage, and optimize scalable IT infrastructure to ensure high availability, performance, and business continuity.',
        },
        {
            no: '02.',
            title: 'Cloud Solutions',
            desc:
                'Secure and flexible cloud services including migration, deployment, and management for modern digital operations.',
        },
        {
            no: '03.',
            title: 'Software Development',
            desc:
                'Custom software solutions built to streamline workflows, enhance productivity, and drive business growth.',
        },
        {
            no: '04.',
            title: 'Cybersecurity',
            desc:
                'Advanced security solutions to protect systems, data, and networks from evolving cyber threats.',
        },
    ]

    return (
        <section aria-label="IT Services" className="w-full">
            <div className="max-w-6xl mx-auto px-4">
                <div className="rounded-3xl px-6 md:px-12 py-14 bg-[linear-gradient(90deg,#070F2B_0%,#0A1F44_100%)] text-white">
                    {/* Header */}
                    <div className="flex items-end gap-6 mb-10">
                        <div>
                            <div className="uppercase tracking-widest text-xs text-blue-200/90">OUR CORE SERVICES</div>
                            <h3 className="mt-2 text-3xl md:text-4xl font-extrabold leading-tight">
                                <span>Reliable IT Services,</span>
                                <br />
                                <span>Built for Modern Businesses</span>
                            </h3>
                        </div>
                        <div className="hidden md:block flex-1 h-px bg-blue-200/30" />
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {cards.map((c) => (
                            <div
                                key={c.no}
                                className="rounded-2xl p-6 bg-[#1B2A4E] shadow-lg ring-1 ring-white/5 flex flex-col min-h-60"
                            >
                                <div className="text-sm font-semibold text-blue-200/80">{c.no}</div>
                                <div className="mt-2 text-white font-bold text-lg leading-snug">{c.title}</div>
                                <p className="mt-4 text-[#CBD5E1] text-sm leading-relaxed">{c.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
