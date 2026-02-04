import workingImg from '../assets/images/wrking.jpg'

type HeroProps = { imageSrc?: string }

export default function Hero({ imageSrc }: HeroProps) {
    // Prefer local bundled asset; allow override via prop
    const img = imageSrc || workingImg

    return (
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
                        <img src={img} alt="Professional working on laptop" className="block w-140 max-w-[90vw] h-auto" />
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
    )
}
