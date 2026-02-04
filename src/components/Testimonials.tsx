export default function Testimonials() {
    const people = [
        {
            img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop&bw=1',
            quote: 'Their IT solutions accelerated our delivery timelines while keeping security airtight.',
            name: 'Alex Morgan',
            role: 'CTO, FinTech Labs',
        },
        {
            img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop&bw=1',
            quote: 'We trust their cloud and DevOps expertise for mission‑critical workloads.',
            name: 'Jordan Lee',
            role: 'Head of Engineering, NovaChain',
        },
        {
            img: 'https://images.unsplash.com/photo-1524661135-25fdcfc3b3d9?q=80&w=800&auto=format&fit=crop&bw=1',
            quote: 'A reliable team that delivers scalable software and outstanding support.',
            name: 'Taylor Kim',
            role: 'VP Product, BlockSphere',
        },
    ]

    return (
        <section aria-label="Testimonials" className="bg-linear-to-r from-[#070F2B] via-[#0A1F44] to-[#102A63]">
            <div className="max-w-300 mx-auto px-4 py-16">
                <div className="rounded-3xl bg-[#102A63] px-8 md:px-12 py-12">
                    {/* Header */}
                    <div className="max-w-160">
                        <h2 className="font-extrabold leading-tight text-4xl text-white">
                            <span className="block">WHAT THE</span>
                            <span className="block bg-linear-to-r from-[#1E3A8A] to-[#102A63] bg-clip-text text-transparent">BIGGEST</span>
                            <span className="block bg-linear-to-r from-[#1E3A8A] to-[#102A63] bg-clip-text text-transparent">CRYPTO LEADERS</span>
                            <span className="block">SAYS</span>
                            <span className="block">ABOUT INFOTEK</span>
                        </h2>
                        <p className="mt-4 text-[#CBD5E1]">
                            We build secure, scalable, and high‑performance solutions trusted by industry leaders across cloud, DevOps, and software engineering.
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {people.map((p) => (
                            <div key={p.name} className="rounded-2xl bg-[#EAF0FF] shadow-sm p-6 flex items-start gap-4">
                                {/* Image */}
                                <img src={p.img} alt={p.name} className="w-20 h-24 object-cover rounded-lg" />
                                {/* Content */}
                                <div className="flex-1">
                                    <div className="text-3xl leading-none text-[#0A1F44]">“</div>
                                    <p className="mt-2 text-[#0A1F44]">{p.quote}</p>
                                    <div className="mt-4">
                                        <div className="font-semibold text-[#0A1F44]">{p.name}</div>
                                        <div className="text-[#6B7280] text-sm">{p.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Dots */}
                    <div className="mt-8 flex justify-end gap-2">
                        {[0, 1, 2, 3].map((i) => (
                            <span key={i} className={`inline-block w-2.5 h-2.5 rounded-full ${i === 1 ? 'bg-[#1E3A8A]' : 'bg-white/40'}`} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
