type LogoItem = { name: string; alt: string; url: string }

function toTitle(input: string) {
    // turn "tata-consultancy-services-1" into "Tata Consultancy Services"
    return input
        .replace(/\.[^/.]+$/, '')
        .replace(/[-_]+/g, ' ')
        .replace(/\b\d+\b/g, '')
        .replace(/\s{2,}/g, ' ')
        .trim()
        .replace(/\b([a-z])/g, (m) => m.toUpperCase())
}

export default function TrustedPartners() {
    // Eagerly import all SVG logos under src/assets/images
    const logoModules = import.meta.glob('/src/assets/images/*.svg', {
        eager: true,
        import: 'default',
    }) as Record<string, string>

    const logos: LogoItem[] = Object.entries(logoModules)
        .map(([path, url]) => {
            const filename = path.split('/').pop() || 'logo.svg'
            const name = filename.replace(/\.[^/.]+$/, '')
            return {
                name,
                alt: toTitle(name),
                url,
            }
        })
        // Keep the grid stable by sorting alphabetically by alt text
        .sort((a, b) => a.alt.localeCompare(b.alt))

    return (
        <section aria-label="Trusted by customers and clients" className="bg-white">
            <div className="max-w-300 mx-auto px-4 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-16 items-center">
                    {/* Left column: Text */}
                    <div className="text-left lg:text-left">
                        <h3 className="text-2xl font-semibold leading-relaxed text-[#0A1F44]">
                            Trusted by our customers & clients
                        </h3>
                    </div>

                    {/* Divider */}
                    <div className="hidden lg:block w-px h-full bg-[#D6E0FF]" aria-hidden />

                    {/* Right column: Logo grid */}
                    <div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-6 items-center">
                            {logos.map((logo) => (
                                <img
                                    key={logo.url}
                                    src={logo.url}
                                    alt={logo.alt}
                                    title={logo.alt}
                                    className="h-8 md:h-10 w-auto object-contain block"
                                    loading="lazy"
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
