import aboutcomimg from '../assets/images/aboutcomimg.jpg'

export default function AboutUs() {
    return (
        <main className="bg-[#07172E] text-white">
            {/* Hero / Intro */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={aboutcomimg}
                        alt="Team collaboration"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-b from-[#07172E]/80 via-[#07172E]/80 to-[#07172E]/90" />
                </div>
                <div className="relative max-w-300 mx-auto px-4 py-24 text-center">
                    <span className="inline-block rounded-full bg-white/10 text-[#9CA3AF] px-4 py-1 text-xs tracking-widest font-semibold">
                        ABOUT US
                    </span>
                    <h1 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight">
                        Introduction to Our Digital & IT Solutions Company
                    </h1>
                    <p className="mt-4 max-w-3xl mx-auto text-[#9CA3AF]">
                        We are a modern technology partner delivering secure, scalable, and human‑centered digital solutions—
                        from cloud and cybersecurity to product design and enterprise software.
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20">
                <div className="max-w-300 mx-auto px-4 grid md:grid-cols-2 gap-10 items-start">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold">Our Purpose</h2>
                        <p className="mt-3 text-[#9CA3AF] max-w-xl">
                            We partner with organizations to build meaningful products, accelerate digital transformation, and
                            unlock new business value with emerging technologies.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                        <div className="rounded-xl bg-[#0F2A52] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
                            <div className="w-10 h-10 rounded-full bg-[#2563EB]/20 flex items-center justify-center">
                                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#2563EB"><path d="M12 3l2.09 6.26H21l-5.17 3.76L17.91 21 12 16.98 6.09 21l2.08-7.98L3 9.26h6.91z" /></svg>
                            </div>
                            <h3 className="mt-4 font-semibold text-lg">Our Mission</h3>
                            <p className="mt-2 text-sm text-[#9CA3AF]">
                                Deliver secure, scalable, and innovative IT solutions that drive growth, reduce risk, and empower teams to build with confidence.
                            </p>
                        </div>
                        <div className="rounded-xl bg-[#0F2A52] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
                            <div className="w-10 h-10 rounded-full bg-[#2563EB]/20 flex items-center justify-center">
                                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#2563EB"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 10h5l-6 6V6l6 6h-5z" /></svg>
                            </div>
                            <h3 className="mt-4 font-semibold text-lg">Our Vision</h3>
                            <p className="mt-2 text-sm text-[#9CA3AF]">
                                Become a trusted global technology partner recognized for excellence in engineering, design, and security.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-20">
                <div className="max-w-300 mx-auto px-4">
                    <h2 className="text-center text-2xl md:text-3xl font-bold">Our Core Values</h2>
                    <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            {
                                title: 'Integrity & Transparency',
                                desc: 'Open communication and ethical practices guide every decision and delivery.',
                            },
                            {
                                title: 'Innovation First',
                                desc: 'We experiment, iterate, and adopt modern tech to keep you ahead.',
                            },
                            {
                                title: 'Customer-Centric Approach',
                                desc: 'We design with users in mind, focusing on outcomes and value.',
                            },
                            {
                                title: 'Security & Reliability',
                                desc: 'We build resilient systems with security best practices by default.',
                            },
                        ].map((v) => (
                            <div key={v.title} className="rounded-2xl p-6 bg-linear-to-br from-[#0F2A52] to-[#07172E] shadow-lg">
                                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                                    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#2563EB"><circle cx="12" cy="12" r="10" /></svg>
                                </div>
                                <h3 className="mt-4 font-semibold">{v.title}</h3>
                                <p className="mt-2 text-sm text-[#9CA3AF]">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership Team */}
            <section className="py-20">
                <div className="max-w-300 mx-auto px-4">
                    <h2 className="text-center text-2xl md:text-3xl font-bold">Leadership Team</h2>
                    <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { name: 'Ava Patel', role: 'CEO & Founder' },
                            { name: 'Liam Chen', role: 'CTO' },
                            { name: 'Sophia Rivera', role: 'Head of Engineering' },
                            { name: 'Noah Williams', role: 'Head of Cybersecurity' },
                        ].map((p) => (
                            <article key={p.name} className="rounded-2xl bg-[#0F2A52] p-6 text-center shadow-lg transition-transform hover:-translate-y-1">
                                <img
                                    src={`https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=400&auto=format&fit=crop`}
                                    alt={p.name}
                                    className="mx-auto w-24 h-24 rounded-full object-cover"
                                />
                                <h3 className="mt-4 font-semibold">{p.name}</h3>
                                <span className="mt-2 inline-block text-xs tracking-wide rounded-full bg-white/10 px-3 py-1 text-[#9CA3AF]">
                                    {p.role}
                                </span>
                                <div className="mt-4 flex items-center justify-center gap-3">
                                    <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                                        <svg viewBox="0 0 24 24" fill="#9CA3AF" className="w-4 h-4"><path d="M4 3a2 2 0 110 4 2 2 0 010-4zM3 8h2v13H3zM9 8h2v2h.03A2.2 2.2 0 0113 9c2.2 0 3 1.45 3 3.33V21h-2v-7c0-1.33-.48-2-1.5-2S10 12.67 10 14v7H8V8h1z" /></svg>
                                    </a>
                                    <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                                        <svg viewBox="0 0 24 24" fill="#9CA3AF" className="w-4 h-4"><path d="M22 5.8a8.3 8.3 0 01-2.36.65A4.12 4.12 0 0021.4 4a8.23 8.23 0 01-2.6 1 4.11 4.11 0 00-7 3.75A11.66 11.66 0 013 4.9a4.1 4.1 0 001.27 5.49 4.07 4.07 0 01-1.86-.51v.05a4.12 4.12 0 003.3 4 4.14 4.14 0 01-1.85.07 4.12 4.12 0 003.84 2.85 8.26 8.26 0 01-5.11 1.76A8.43 8.43 0 012 19.4 11.66 11.66 0 008.29 21c7 0 10.87-5.8 10.87-10.85v-.5A7.6 7.6 0 0022 5.8z" /></svg>
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-20">
                <div className="max-w-300 mx-auto px-4">
                    <h2 className="text-center text-2xl md:text-3xl font-bold">Company Timeline</h2>
                    <div className="relative mt-10">
                        <div className="absolute left-1/2 -translate-x-1/2 h-full w-1 bg-[#2563EB]/40" aria-hidden />
                        <ol className="space-y-12">
                            {[
                                { year: '2018', title: 'Company Founded', desc: 'We started with a mission to bring secure, modern engineering to every team.' },
                                { year: '2019', title: 'First Enterprise Client', desc: 'Delivered our first enterprise engagement with measurable ROI.' },
                                { year: '2021', title: 'Cloud & Cybersecurity Expansion', desc: 'Expanded services with cloud migration and managed security.' },
                                { year: '2023', title: 'Global Client Base Reached', desc: 'Grew to a diverse global portfolio across industries.' },
                                { year: '2025', title: 'AI & Automation Solutions Launched', desc: 'Introduced AI-driven workflows and automation at scale.' },
                            ].map((t, i) => (
                                <li key={t.year} className="relative grid md:grid-cols-2 gap-6 items-center">
                                    {/* Dot - centered on the timeline */}
                                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#2563EB] ring-4 ring-[#2563EB]/20 z-10" aria-hidden />
                                    {/* Left or Right card */}
                                    <div className={`${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:order-2 md:pl-12'}`}>
                                        <div className="inline-block rounded-xl bg-[#0F2A52] px-5 py-4 shadow-lg">
                                            <div className="text-[#2563EB] text-sm font-semibold">{t.year}</div>
                                            <div className="mt-1 font-semibold text-white">{t.title}</div>
                                            <p className="mt-2 text-sm text-[#9CA3AF] max-w-md">{t.desc}</p>
                                        </div>
                                    </div>
                                    <div className={`${i % 2 === 0 ? 'md:order-2 md:pl-12' : 'md:pr-12'}`} />
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>
        </main>
    )
}
