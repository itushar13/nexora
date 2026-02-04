export default function Pages() {
    return (
        <main className="bg-white">
            <section className="max-w-300 mx-auto px-4 py-16">
                <h1 className="text-3xl md:text-4xl font-extrabold text-[#0A1F44]">Pages</h1>
                <p className="mt-3 text-[#6B7280] max-w-2xl">A starter hub for site pages. Replace with your actual sections or sub-pages.</p>
                <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {['Company', 'Careers', 'Legal', 'Security', 'Status', 'Support'].map((t) => (
                        <li key={t} className="rounded-xl border border-[#D6E0FF] p-5 text-[#0A1F44] font-semibold bg-white">
                            {t}
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    )
}
