import { useState, useRef, useEffect } from 'react'
import type { FocusEvent as ReactFocusEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Header.css'
import logoHeader from '../assets/images/logoheader.png'

type ServiceItem = {
    title: string
    description: string
}

const services: ServiceItem[] = [
    { title: 'Web Development', description: 'Modern, performant websites and web apps.' },
    { title: 'Mobile App Development', description: 'Native and cross-platform mobile solutions.' },
    { title: 'Digital Marketing', description: 'SEO, PPC, and social campaigns that convert.' },
    { title: 'UI/UX Design', description: 'Intuitive interfaces and delightful experiences.' },
    { title: 'Cloud Solutions', description: 'Scalable infrastructure on leading cloud providers.' },
    { title: 'IT Consulting', description: 'Strategy, audits, and technology roadmaps.' },
]

export default function Header() {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [servicesOpen, setServicesOpen] = useState(false)
    const [active, setActive] = useState<string>('home')
    const servicesRef = useRef<HTMLDivElement | null>(null)
    const closeTimer = useRef<number | null>(null)

    // Helper to create URL-safe slugs for service pages
    const slugify = (s: string) => s
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')

    // Close dropdown when clicking outside (desktop)
    useEffect(() => {
        const onDocClick = (e: MouseEvent) => {
            if (!servicesRef.current) return
            if (servicesRef.current.contains(e.target as Node)) return
            setServicesOpen(false)
        }
        document.addEventListener('click', onDocClick)
        return () => document.removeEventListener('click', onDocClick)
    }, [])

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        const prev = document.body.style.overflow
        document.body.style.overflow = mobileOpen ? 'hidden' : prev || ''
        return () => {
            document.body.style.overflow = prev
        }
    }, [mobileOpen])

    const location = useLocation()
    // Track active link from pathname and hash
    useEffect(() => {
        // Path-based
        if (location.pathname === '/about') { setActive('about'); return }
        if (location.pathname.startsWith('/blog')) { setActive('blog'); return }
        if (location.pathname.startsWith('/services')) { setActive('services'); return }
        if (location.pathname === '/careers') { setActive('careers'); return }
        if (location.pathname === '/contact') { setActive('contact'); return }
        if (location.pathname === '/pages') { setActive('pages'); return }
        if (location.pathname === '/' || location.pathname === '') {
            // Hash-based within home
            const hash = (window.location.hash || '#home').replace('#', '')
            const serviceHashes = [
                'web-development',
                'mobile-app-development',
                'digital-marketing',
                'ui/ux-design',
                'cloud-solutions',
                'it-consulting',
            ]
            if (serviceHashes.includes(hash)) { setActive('services'); return }
            switch (hash) {
                case 'home': setActive('home'); break
                case 'careers': setActive('careers'); break
                case 'contact': setActive('contact'); break
                case 'blog': setActive('blog'); break
                default: setActive('home')
            }
        }
    }, [location])

    const handleBlur = (e: ReactFocusEvent<HTMLDivElement>) => {
        // Close only if focus moved outside the services container
        const next = e.relatedTarget as Node | null
        if (next && servicesRef.current && servicesRef.current.contains(next)) return
        setServicesOpen(false)
    }

    return (
        <header className="site-header" aria-label="Primary">
            <div className="nav-bar">
                <Link className="brand" to="/" aria-label="Home" onClick={() => setActive('home')}>
                    <img src={logoHeader} alt="Company logo" className="brand-logo" />
                    <span className="ml-2 font-extrabold text-[#0A1F44]">infotek</span>
                </Link>

                <nav className="nav-links" aria-label="Main navigation">
                    <Link className={`nav-link nav-home ${active === 'home' ? 'active' : ''}`} to="/" aria-current={active === 'home' ? 'page' : undefined} onClick={() => setActive('home')}>Home</Link>

                    <div className="nav-item has-dropdown" ref={servicesRef}
                        onMouseEnter={() => {
                            if (closeTimer.current) { window.clearTimeout(closeTimer.current); closeTimer.current = null }
                            setServicesOpen(true)
                        }}
                        onMouseLeave={() => {
                            if (closeTimer.current) { window.clearTimeout(closeTimer.current) }
                            closeTimer.current = window.setTimeout(() => {
                                setServicesOpen(false)
                                closeTimer.current = null
                            }, 120)
                        }}
                        onBlur={handleBlur}
                        onKeyDown={(e) => { if ((e as unknown as KeyboardEvent).key === 'Escape') setServicesOpen(false) }}>
                        <button
                            className={`nav-link dropdown-trigger ${servicesOpen || active === 'services' ? 'active' : ''}`}
                            aria-haspopup="true"
                            aria-expanded={servicesOpen}
                            onClick={() => { setServicesOpen(v => !v); setActive('services') }}
                            onFocus={() => setServicesOpen(true)}
                        >
                            Services
                            <span className="chevron" aria-hidden>▾</span>
                        </button>

                        <div className={`dropdown ${servicesOpen ? 'open' : ''}`} role="menu">
                            <div className="dropdown-grid">
                                {services.map((s) => (
                                    <Link key={s.title} className="dropdown-tile" to={`/services/${slugify(s.title)}`} onClick={() => { setActive('services'); setServicesOpen(false) }}>
                                        <div className="tile-title">{s.title}</div>
                                        <div className="tile-desc">{s.description}</div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    <Link className={`nav-link ${active === 'about' ? 'active' : ''}`} to="/about" aria-current={active === 'about' ? 'page' : undefined} onClick={() => setActive('about')}>About Us</Link>
                    <Link className={`nav-link ${active === 'careers' ? 'active' : ''}`} to="/careers" aria-current={active === 'careers' ? 'page' : undefined} onClick={() => setActive('careers')}>Careers</Link>
                    <Link className={`nav-link ${active === 'pages' ? 'active' : ''}`} to="/pages" aria-current={active === 'pages' ? 'page' : undefined} onClick={() => setActive('pages')}>Pages</Link>
                    <Link className={`nav-link ${active === 'blog' ? 'active' : ''}`} to="/blog" aria-current={active === 'blog' ? 'page' : undefined} onClick={() => setActive('blog')}>Blog</Link>
                    <Link className={`nav-link ${active === 'contact' ? 'active' : ''}`} to="/contact" aria-current={active === 'contact' ? 'page' : undefined} onClick={() => setActive('contact')}>Contact</Link>
                </nav>

                {/* Right CTA */}
                <a href="#quote" className="hidden md:inline-flex bg-[#0A1F44] text-white rounded-full px-4 py-2 font-semibold">
                    Get A Quote
                </a>

                <button
                    className="hamburger"
                    aria-label="Open menu"
                    aria-controls="mobile-drawer"
                    aria-expanded={mobileOpen}
                    onClick={() => setMobileOpen(true)}
                >
                    <span />
                    <span />
                    <span />
                </button>
            </div>

            {/* Mobile drawer */}
            <div
                id="mobile-drawer"
                className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}
                aria-hidden={!mobileOpen}
                role="dialog"
                aria-label="Mobile navigation"
            >
                <button className="drawer-close" aria-label="Close menu" onClick={() => setMobileOpen(false)}>×</button>
                <div className="drawer-content">
                    <Link className={`drawer-link nav-home ${active === 'home' ? 'active' : ''}`} to="/" onClick={() => { setMobileOpen(false); setActive('home') }}>Home</Link>
                    <details className="drawer-details" open={active === 'services'}>
                        <summary className={active === 'services' ? 'active' : ''}>Services</summary>
                        <div className="drawer-services">
                            {services.map((s) => (
                                <Link key={s.title} className="drawer-tile" to={`/services/${slugify(s.title)}`} onClick={() => { setMobileOpen(false); setActive('services') }}>
                                    <div className="tile-title">{s.title}</div>
                                    <div className="tile-desc">{s.description}</div>
                                </Link>
                            ))}
                        </div>
                    </details>
                    <Link className={`drawer-link ${active === 'about' ? 'active' : ''}`} to="/about" onClick={() => { setMobileOpen(false); setActive('about') }}>About Us</Link>
                    <Link className={`drawer-link ${active === 'careers' ? 'active' : ''}`} to="/careers" onClick={() => { setMobileOpen(false); setActive('careers') }}>Careers</Link>
                    <Link className={`drawer-link ${active === 'pages' ? 'active' : ''}`} to="/pages" onClick={() => { setMobileOpen(false); setActive('pages') }}>Pages</Link>
                    <Link className={`drawer-link ${active === 'blog' ? 'active' : ''}`} to="/blog" onClick={() => { setMobileOpen(false); setActive('blog') }}>Blog</Link>
                    <Link className={`drawer-link ${active === 'contact' ? 'active' : ''}`} to="/contact" onClick={() => { setMobileOpen(false); setActive('contact') }}>Contact</Link>
                    <a className="drawer-link" href="#quote" onClick={() => setMobileOpen(false)}>Get A Quote</a>
                </div>
            </div>

            {/* Backdrop */}
            <div
                className={`backdrop ${mobileOpen ? 'show' : ''}`}
                onClick={() => setMobileOpen(false)}
                aria-hidden={!mobileOpen}
            />
        </header>
    )
}
