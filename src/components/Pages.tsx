export default function Pages() {
    const pages = [
        {
            title: 'Company',
            desc: 'Learn about our story, mission, and values.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                    <path d="M3 21h18M3 7v1a3 3 0 003 3h12a3 3 0 003-3V7M21 7H3M6 21V11m12 10V11" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
        },
        {
            title: 'Careers',
            desc: 'Explore open roles and join our team.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                    <path d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
        },
        {
            title: 'Legal',
            desc: 'Terms of service and privacy policies.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
        },
        {
            title: 'Security',
            desc: 'How we protect your data and privacy.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
        },
        {
            title: 'Status',
            desc: 'Real-time system health and uptime.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
        },
        {
            title: 'Support',
            desc: 'Get help and contact our team.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                    <circle cx="12" cy="12" r="10" stroke="#1E3A8A" strokeWidth="2" />
                    <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
        },
    ]

    return (
        <main className="bg-white">
            <section className="max-w-300 mx-auto px-4 py-16">
                <h1 className="text-3xl md:text-4xl font-extrabold text-[#0A1F44]">Pages</h1>
                <p className="mt-3 text-[#6B7280] max-w-2xl">Browse key sections of our site—company info, policies, and support resources.</p>
                <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pages.map((p) => (
                        <li key={p.title} className="rounded-xl border border-[#D6E0FF] p-6 bg-[#F9FAFB] hover:bg-[#F1F5FF] transition-colors">
                            <div className="w-12 h-12 rounded-xl bg-[#E0E7FF] flex items-center justify-center">
                                {p.icon}
                            </div>
                            <h3 className="mt-4 text-lg font-semibold text-[#0A1F44]">{p.title}</h3>
                            <p className="mt-2 text-sm text-[#6B7280]">{p.desc}</p>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    )
}
