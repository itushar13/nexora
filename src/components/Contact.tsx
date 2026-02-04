export default function Contact() {
    return (
        <main className="bg-[#0B1220] text-white">
            {/* Hero Header — Contact Us */}
            <section className="bg-linear-to-r from-[#0B1220] to-[#0F1A2E]">
                <div className="max-w-300 mx-auto px-4 py-20">
                    <div className="text-[#94A3B8] text-sm">Home / Contact</div>
                    <h1 className="mt-2 text-4xl md:text-6xl font-bold tracking-tight">Contact Us</h1>
                    <p className="mt-2 text-[#94A3B8]">We’d love to hear from you</p>
                </div>
            </section>

            {/* Main Content Grid */}
            <section className="py-20">
                <div className="max-w-300 mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    {/* Left: Contact Form Card */}
                    <div className="rounded-xl bg-[#0F1A2E] border border-[#1E293B] p-8 shadow-lg">
                        <span className="text-xs tracking-widest text-[#94A3B8] uppercase">Get In Touch</span>
                        <h2 className="mt-2 text-2xl md:text-3xl font-semibold">Send Us a Message</h2>
                        <form className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input className="rounded-xl bg-[#0B1220] border border-[#1E293B] px-4 py-3 text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#E11D48]" placeholder="Full Name" />
                            <input className="rounded-xl bg-[#0B1220] border border-[#1E293B] px-4 py-3 text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#E11D48]" placeholder="Email Address" />
                            <input className="rounded-xl bg-[#0B1220] border border-[#1E293B] px-4 py-3 text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#E11D48]" placeholder="Phone Number" />
                            <input className="rounded-xl bg-[#0B1220] border border-[#1E293B] px-4 py-3 text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#E11D48]" placeholder="Subject" />
                            <div className="md:col-span-2">
                                <textarea rows={6} className="w-full rounded-xl bg-[#0B1220] border border-[#1E293B] px-4 py-3 text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#E11D48]" placeholder="Message" />
                            </div>
                            <div className="md:col-span-2">
                                <button className="w-full rounded-full bg-[#E11D48] text-white px-6 py-3 font-semibold hover:bg-[#c91540] transition-colors">
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Right: Contact Info + Map stack */}
                    <div className="space-y-8">
                        {/* Contact Info */}
                        <div className="rounded-xl bg-[#0F1A2E] border border-[#1E293B] p-7 shadow-lg">
                            <h3 className="text-xl font-semibold">Contact Information</h3>
                            <div className="mt-4 space-y-4">
                                <div className="flex items-start gap-3">
                                    <span className="w-10 h-10 rounded-full bg-[#0B1220] border border-[#1E293B] grid place-items-center">
                                        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" stroke="#E11D48" strokeWidth="1.5" /></svg>
                                    </span>
                                    <div>
                                        <div className="text-sm uppercase tracking-wider text-[#94A3B8]">Office Address</div>
                                        <div className="text-white">2443 Oak Ridge, Omaha, QA 45065</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="w-10 h-10 rounded-full bg-[#0B1220] border border-[#1E293B] grid place-items-center">
                                        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5"><path d="M22 16.92v2a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.08 4.2 2 2 0 014.06 2h2a2 2 0 012 1.72c.12.9.3 1.78.57 2.63a2 2 0 01-.45 2.11L7.09 9.91a16 16 0 006 6l1.45-1.09a2 2 0 012.11-.45c.85.27 1.73.45 2.63.57A2 2 0 0122 16.92z" stroke="#E11D48" strokeWidth="1.5" /></svg>
                                    </span>
                                    <div>
                                        <div className="text-sm uppercase tracking-wider text-[#94A3B8]">Phone</div>
                                        <div className="text-white">+1 (234) 567-8901</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="w-10 h-10 rounded-full bg-[#0B1220] border border-[#1E293B] grid place-items-center">
                                        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5"><path d="M4 4h16v16H4z" stroke="#E11D48" strokeWidth="1.5" /><path d="M22 6l-10 7L2 6" stroke="#E11D48" strokeWidth="1.5" /></svg>
                                    </span>
                                    <div>
                                        <div className="text-sm uppercase tracking-wider text-[#94A3B8]">Email</div>
                                        <div className="text-white">support@example.com</div>
                                    </div>
                                </div>
                            </div>

                            {/* Socials */}
                            <div className="mt-6 flex items-center gap-3">
                                {[
                                    { label: 'Facebook', path: <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 5 3.66 9.13 8.44 9.88v-6.99H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.77l-.44 2.9h-2.33v6.99C18.34 21.13 22 17 22 12z" /> },
                                    { label: 'Twitter', path: <path d="M22 5.8a8.3 8.3 0 01-2.36.65A4.12 4.12 0 0021.4 4a8.23 8.23 0 01-2.6 1 4.11 4.11 0 00-7 3.75A11.66 11.66 0 013 4.9a4.1 4.1 0 001.27 5.49 4.07 4.07 0 01-1.86-.51v.05a4.12 4.12 0 003.3 4 4.14 4.14 0 01-1.85.07 4.12 4.12 0 003.84 2.85 8.26 8.26 0 01-5.11 1.76A8.43 8.43 0 012 19.4 11.66 11.66 0 008.29 21c7 0 10.87-5.8 10.87-10.85v-.5A7.6 7.6 0 0022 5.8z" /> },
                                    { label: 'LinkedIn', path: <path d="M4 3a2 2 0 110 4 2 2 0 010-4zM3 8h2v13H3zM9 8h2v2h.03A2.2 2.2 0 0113 9c2.2 0 3 1.45 3 3.33V21h-2v-7c0-1.33-.48-2-1.5-2S10 12.67 10 14v7H8V8h1z" /> },
                                    { label: 'Instagram', path: <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3h10zm-5 3a5 5 0 100 10 5 5 0 000-10zm6-2a1 1 0 110 2 1 1 0 010-2z" /> },
                                ].map((s) => (
                                    <a key={s.label} href="#" aria-label={s.label} className="w-11 h-11 rounded-full bg-[#0B1220] border border-[#1E293B] grid place-items-center hover:bg-[#E11D48] transition-colors">
                                        <svg viewBox="0 0 24 24" fill="#94A3B8" className="w-5 h-5 group-hover:fill-white">{s.path}</svg>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Map */}
                        <div className="rounded-xl bg-[#0F1A2E] border border-[#1E293B] p-2 shadow-lg">
                            <div className="overflow-hidden rounded-lg border border-[#1E293B]">
                                <iframe
                                    title="Office Location"
                                    className="w-full h-72"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    src="https://www.google.com/maps?q=London&output=embed"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
