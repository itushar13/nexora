export default function CTASection() {
    const avatars = [
        { src: 'https://images.unsplash.com/photo-1531123414780-f94f14cceb3b?q=80&w=256&auto=format&fit=crop', alt: 'Avatar 1', cls: 'top-[-18px] left-[-18px]' },
        { src: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=256&auto=format&fit=crop', alt: 'Avatar 2', cls: 'top-[-18px] right-[-18px]' },
        { src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&auto=format&fit=crop', alt: 'Avatar 3', cls: 'top-1/2 -translate-y-1/2 left-[-28px]' },
        { src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=256&auto=format&fit=crop', alt: 'Avatar 4', cls: 'top-1/2 -translate-y-1/2 right-[-28px]' },
        { src: 'https://images.unsplash.com/photo-1524661135-25fdcfc3b3d9?q=80&w=256&auto=format&fit=crop', alt: 'Avatar 5', cls: 'bottom-[-18px] left-[-18px]' },
        { src: 'https://images.unsplash.com/photo-1544005313-3b8b1f5f00fd?q=80&w=256&auto=format&fit=crop', alt: 'Avatar 6', cls: 'bottom-[-18px] right-[-18px]' },
    ]

    return (
        <section aria-label="Ready to get started CTA" className="bg-linear-to-br from-[#E9F0FF] to-[#F1F5FF] py-28">
            <div className="max-w-300 mx-auto px-4">
                <div className="relative mx-auto max-w-275 rounded-3xl bg-[#F8FAFF] px-20 py-16 shadow-2xl">
                    {/* Heading & Description */}
                    <div className="text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44]">Ready to get started?</h2>
                        <p className="mt-4 text-sm md:text-base text-[#64748B] max-w-160 mx-auto">
                            Partner with our expert team to design, build, and scale secure digital solutions. We help you move faster with confidence—web, mobile, cloud, and DevOps.
                        </p>
                        <a
                            href="#get-started"
                            className="mt-8 inline-flex rounded-full bg-[#102A63] text-white px-6 md:px-8 py-3 font-medium hover:bg-[#0A1F44] transition-colors"
                        >
                            Get Started →
                        </a>
                    </div>

                    {/* Avatars around card */}
                    <div className="pointer-events-none absolute inset-0">
                        {avatars.map((a, i) => (
                            <img
                                key={i}
                                src={a.src}
                                alt={a.alt}
                                className={`hidden md:block absolute ${a.cls} w-12 h-12 md:w-14 md:h-14 rounded-full object-cover shadow-lg`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
