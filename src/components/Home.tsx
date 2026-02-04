import ITServices from './ITServices'
import WhyChooseUs from './WhyChooseUs'
import Testimonials from './Testimonials'
import TrustedPartners from './TrustedPartners'
import CTASection from './CTASection'

export default function Home() {
    const heroImg = 'https://images.unsplash.com/photo-1529336953121-bfc93f03cb48?q=80&w=1600&auto=format&fit=crop'

    return (
        <div id="home">
            {/* Hero Section */}
            <section aria-label="Hero" className="relative bg-linear-to-r from-[#0A1F44] to-[#102A63]">
                <div className="relative max-w-300 mx-auto px-4 md:px-6 min-h-[85vh] grid md:grid-cols-2 items-center gap-8">
                    {/* Left: Text content */}
                    <div className="motion-safe:animate-[fade-up_0.6s_ease-out_120ms]">
                        <div className="uppercase text-white/90 text-xs tracking-widest font-medium">Best IT Company</div>
                        <h1 className="mt-3 text-white font-extrabold leading-tight text-4xl md:text-6xl">
                            Get Our Business
                            <br />
                            <span>This Is IT Solution</span>
                        </h1>
                        <p className="mt-5 text-[#D1D5DB] max-w-xl">
                            We deliver modern IT services and digital solutions—web, mobile, cloud, and design—to grow your business with secure, scalable, and user‑centric technology.
                        </p>
                        <div className="mt-7 flex flex-wrap gap-3">
                            <a href="#services" className="inline-flex bg-[#0A1F44] text-white rounded-full px-6 py-3 font-semibold shadow">Explore More</a>
                            <a href="#contact" className="inline-flex rounded-full px-6 py-3 font-semibold border border-white text-white">Contact Us</a>
                        </div>
                    </div>

                    {/* Right: Image with overlay and accents */}
                    <div className="relative flex items-center justify-center motion-safe:animate-[fade-up_0.6s_ease-out_240ms]">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <img src={heroImg} alt="Professional working on laptop" className="block w-140 max-w-[90vw] h-auto" />
                            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0A1F44]/40 to-transparent" />
                        </div>
                        {/* Accent dot */}
                        <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-linear-to-br from-[#1E3A8A] to-[#102A63] shadow-xl" aria-hidden />
                        {/* Abstract shapes */}
                        <div className="absolute top-6 right-24 w-6 h-6 rounded-full bg-[#1E3A8A]/50" aria-hidden />
                        <div className="absolute top-14 right-40 w-3 h-3 rounded-full bg-[#102A63]/50" aria-hidden />
                    </div>
                </div>

                {/* Bottom white wave */}
                <div className="absolute left-0 right-0 bottom-0">
                    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-30">
                        <path d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z" fill="#fff" />
                    </svg>
                </div>
            </section>

            {/* About Company Section */}
            <section aria-label="About Company" className="bg-white">
                <div className="max-w-300 mx-auto px-4 py-24">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                        {/* Left: Image Collage */}
                        <div className="relative motion-safe:animate-[fade-up_0.6s_ease-out_100ms]">
                            <div className="relative inline-block">
                                {/* Top image */}
                                <div className="relative z-10 shadow-xl rounded-2xl overflow-hidden">
                                    <img
                                        src="https://images.unsplash.com/photo-1529336953121-bfc93f03cb48?q=80&w=1200&auto=format&fit=crop"
                                        alt="Team working in modern office"
                                        className="w-full aspect-16/10 object-cover"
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
                                        className="w-full aspect-16/10 object-cover"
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
                    <div className="max-w-300 mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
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

            {/* IT Services Cards */}
            <ITServices />
            <WhyChooseUs />
            <Testimonials />
            <TrustedPartners />
            <CTASection />
        </div>
    )
}
