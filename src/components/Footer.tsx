export default function Footer() {
    return (
        <footer aria-label="Site Footer" className="bg-[#F5F7FB]">
            {/* Newsletter CTA (floating look) */}
            <div className="max-w-275 mx-auto px-4">
                <div className="relative -mt-12">
                    <div className="rounded-2xl bg-[#07172E] shadow-2xl px-14 py-10 mx-auto">
                        <div className="flex flex-col lg:flex-row items-center gap-6 justify-between">
                            {/* Left: Text */}
                            <div className="text-center lg:text-left max-w-xl">
                                <h3 className="text-2xl font-semibold text-white">Subscribe for the daily Updates</h3>
                                <p className="mt-2 text-sm text-[#AFC4E6]">
                                    Get product news, tips, and insights delivered to your inbox. We send useful updates—not spam.
                                </p>
                            </div>

                            {/* Right: Input group */}
                            <form className="w-full lg:w-auto">
                                <div className="flex items-center bg-white rounded-full overflow-hidden shadow-sm max-w-xl">
                                    <input
                                        type="email"
                                        required
                                        aria-label="Email"
                                        placeholder="Enter your email"
                                        className="flex-1 px-5 py-3 outline-none text-[#0A1F44] placeholder-[#6B7280]"
                                    />
                                    <button type="submit" className="m-1 rounded-full bg-[#1E3A8A] text-white px-5 py-2 font-medium hover:bg-[#193277] transition-colors">
                                        Subscribe
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main footer content */}
            <div className="bg-white">
                <div className="max-w-300 mx-auto px-6 lg:px-24 py-20">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
                        {/* Brand info */}
                        <div>
                            <div className="text-2xl font-bold text-[#0A1F44]">Infotek</div>
                            <p className="mt-3 text-sm text-[#6B7280] max-w-xs">
                                Modern IT solutions for teams—from infrastructure to apps—built for reliability, security, and scale.
                            </p>
                            <div className="mt-5 flex items-center gap-3">
                                {/* Social icons */}
                                <a aria-label="Facebook" href="#" className="w-9 h-9 rounded-full bg-[#F5F7FB] grid place-items-center text-[#0A1F44]">
                                    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5"><path d="M15 3h3v3h-3v3h3v12h-3v-6h-3v6h-3V9H6V6h3V3h3v3h3V3Z" stroke="currentColor" strokeWidth="1.5" /></svg>
                                </a>
                                <a aria-label="Twitter" href="#" className="w-9 h-9 rounded-full bg-[#F5F7FB] grid place-items-center text-[#0A1F44]">
                                    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5"><path d="M22 5.8c-.7.3-1.5.6-2.3.7.8-.5 1.4-1.2 1.7-2.2-.8.5-1.7.9-2.6 1.1A4.2 4.2 0 0 0 12 8.6c0 .3 0 .6.1.9A11.9 11.9 0 0 1 3.2 5.3a4.2 4.2 0 0 0 1.3 5.6c-.6 0-1.2-.2-1.7-.5v.1c0 2 1.4 3.8 3.4 4.2-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.6 2 2.8 3.8 2.8A8.5 8.5 0 0 1 2 19a12 12 0 0 0 6.5 1.9c7.8 0 12.1-6.5 12.1-12.1v-.6c.8-.5 1.4-1.2 1.8-2z" stroke="currentColor" strokeWidth="1.5" /></svg>
                                </a>
                                <a aria-label="Instagram" href="#" className="w-9 h-9 rounded-full bg-[#F5F7FB] grid place-items-center text-[#0A1F44]">
                                    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" /><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" /><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" /></svg>
                                </a>
                            </div>
                        </div>

                        {/* Platform */}
                        <div>
                            <div className="font-semibold text-[#0A1F44]">Platform</div>
                            <ul className="mt-4 space-y-2 text-sm text-[#6B7280]">
                                {['How it Works', 'Checkout', 'Fraud', 'Protection', 'Payments', 'Accounts'].map(i => (
                                    <li key={i}><a href="#" className="hover:text-[#0A1F44]">{i}</a></li>
                                ))}
                            </ul>
                        </div>

                        {/* Learn */}
                        <div>
                            <div className="font-semibold text-[#0A1F44]">Learn</div>
                            <ul className="mt-4 space-y-2 text-sm text-[#6B7280]">
                                {['Resources', 'Blog', 'FAQs', 'ThinkShop'].map(i => (
                                    <li key={i}><a href="#" className="hover:text-[#0A1F44]">{i}</a></li>
                                ))}
                            </ul>
                        </div>

                        {/* About */}
                        <div>
                            <div className="font-semibold text-[#0A1F44]">About</div>
                            <ul className="mt-4 space-y-2 text-sm text-[#6B7280]">
                                {['Careers', 'Team', 'Partners', 'Contact Us', 'News & Press'].map(i => (
                                    <li key={i}><a href="#" className="hover:text-[#0A1F44]">{i}</a></li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact */}
                        <div>
                            <div className="font-semibold text-[#0A1F44]">Contact Us</div>
                            <button className="mt-4 inline-flex rounded-full bg-[#0A1F44] text-white px-5 py-2 font-medium hover:bg-[#07172E] transition-colors">
                                Get in touch
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Copyright bar */}
            <div className="bg-[#07172E] py-4">
                <div className="max-w-300 mx-auto px-6 text-center text-sm text-[#AFC4E6]">
                    © Copyright Infotek. All rights reserved
                </div>
            </div>
        </footer>
    )
}
