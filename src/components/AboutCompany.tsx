export default function AboutCompany() {
    return (
        <section aria-label="About Company" className="bg-white">
            <div className="max-w-[1200px] mx-auto px-4 py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                    {/* Left: Image Collage */}
                    <div className="relative motion-safe:animate-[fade-up_0.6s_ease-out_100ms]">
                        <div className="relative inline-block">
                            {/* Top image */}
                            <div className="relative z-10 shadow-xl rounded-2xl overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1529336953121-bfc93f03cb48?q=80&w=1200&auto=format&fit=crop"
                                    alt="Team working in modern office"
                                    className="w-full aspect-[16/10] object-cover"
                                />
                                {/* Experience badge */}
                                <div className="absolute -top-4 -right-4 bg-[#0A1F44] text-white rounded-2xl px-6 py-4 text-center shadow-lg">
                                    <div className="text-3xl font-extrabold">25+</div>
                                    <div className="mt-1 text-[11px] tracking-widest font-medium">YEARS OF EXPERIENCE</div>
                                </div>
                            </div>
                            {/* Bottom image, overlapping */}
                            <div className="mt-6 ml-12 shadow-xl rounded-2xl overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"
                                    alt="Collaborative meeting"
                                    className="w-full aspect-[16/10] object-cover"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right: Content */}
                    <div className="motion-safe:animate-[fade-up_0.6s_ease-out_220ms]">
                        <div className="uppercase tracking-widest text-[#0A1F44] font-medium text-sm">COMPANY ABOUT</div>
                        <h2 className="mt-3 text-[#0A1F44] leading-tight font-extrabold text-4xl md:text-5xl">
                            One of the fastest way to gain
                            <br />
                            <span className="italic font-serif text-[#0A1F44]">business success</span>
                        </h2>
                        <p className="mt-5 text-gray-600 max-w-md">
                            We are a digital agency empowering startups to enterprises with web development, mobile apps, cloud solutions, and strategic design. Our experienced team delivers secure, scalable, and user‑centric products.
                        </p>

                        <div className="mt-8">
                            <div className="text-[#0A1F44] font-semibold">Development Special Services</div>
                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    'Emergency solutions anytime',
                                    'Affordable price upto 2 years',
                                    'How to improve business',
                                    'Reliable & experienced team',
                                ].map((item) => (
                                    <div key={item} className="flex items-center gap-3">
                                        <span className="inline-flex w-9 h-9 rounded-full bg-[#0A1F44] items-center justify-center">
                                            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                                                <path d="M20 6L9 17l-5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </span>
                                        <span className="text-gray-700">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <a href="#quote" className="mt-8 inline-flex bg-[#0A1F44] text-white rounded-full px-6 py-3 font-medium">
                            GET A QUOTE
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom stats bar */}
            <div className="bg-[#0A1F44] py-10">
                <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
                    {[
                        { num: '40+', label: 'Years of Experience' },
                        { num: '200+', label: 'Complete project' },
                        { num: '68+', label: 'Team Members' },
                        { num: '99+', label: 'Total Award Wins' },
                    ].map((s) => (
                        <div key={s.label} className="flex flex-col items-center gap-2">
                            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                                <path d="M4 12h16" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                            <div className="text-2xl font-bold">{s.num}</div>
                            <div className="text-gray-300 text-sm">{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
