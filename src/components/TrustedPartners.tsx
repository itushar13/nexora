export default function TrustedPartners() {
    const logos: { name: string; url: string; alt: string }[] = [
        // Row 1
        { name: 'Google', url: 'https://logo.clearbit.com/google.com', alt: 'Google' },
        { name: 'Prismic', url: 'https://logo.clearbit.com/prismic.io', alt: 'Prismic' },
        { name: 'Netlify', url: 'https://logo.clearbit.com/netlify.com', alt: 'Netlify' },
        { name: 'Lattice', url: 'https://logo.clearbit.com/lattice.com', alt: 'Lattice' },
        // Row 2
        { name: 'Attio', url: 'https://logo.clearbit.com/attio.com', alt: 'Attio' },
        { name: 'Clearbit', url: 'https://logo.clearbit.com/clearbit.com', alt: 'Clearbit' },
        { name: 'Hotjar', url: 'https://logo.clearbit.com/hotjar.com', alt: 'Hotjar' },
        { name: 'Draftbit', url: 'https://logo.clearbit.com/draftbit.com', alt: 'Draftbit' },
        // Row 3
        { name: 'Gem', url: 'https://logo.clearbit.com/gem.com', alt: 'Gem' },
        { name: 'Hopin', url: 'https://logo.clearbit.com/hopin.com', alt: 'Hopin' },
        { name: 'Outline', url: 'https://logo.clearbit.com/getoutline.com', alt: 'Outline' },
        { name: 'HelpScout', url: 'https://logo.clearbit.com/helpscout.com', alt: 'HelpScout' },
    ]

    return (
        <section aria-label="Trusted Partners" className="bg-white">
            <div className="max-w-300 mx-auto px-4 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-16 items-center">
                    {/* Left column: Text */}
                    <div className="text-left lg:text-left">
                        <h3 className="text-2xl font-semibold leading-relaxed text-[#0A1F44]">
                            Trusted by our customers & partners
                        </h3>
                    </div>

                    {/* Divider */}
                    <div className="hidden lg:block w-px h-full bg-[#D6E0FF]" aria-hidden />

                    {/* Right column: Logo grid */}
                    <div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 items-center">
                            {logos.map((logo) => (
                                <div key={logo.name} className="flex items-center justify-center">
                                    <img
                                        src={logo.url}
                                        alt={`${logo.alt} logo`}
                                        className="h-8 w-auto opacity-80 hover:opacity-100 transition-opacity"
                                        loading="lazy"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
