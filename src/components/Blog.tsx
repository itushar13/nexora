import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { POSTS } from '../data/posts'

const CATEGORIES = ['All', 'Cloud', 'Security', 'Design', 'Frontend']
const TAGS = ['architecture', 'resilience', 'devops', 'security', 'ci/cd', 'automation', 'ui/ux', 'enterprise', 'product', 'react', 'performance', 'optimization']

export default function Blog() {
    const [category, setCategory] = useState<string>('All')
    const [activeTags, setActiveTags] = useState<string[]>([])

    const filtered = useMemo(() => {
        return POSTS.filter(p => (category === 'All' || p.category === category) && (activeTags.length === 0 || activeTags.every(t => p.tags.includes(t))))
    }, [category, activeTags])

    const toggleTag = (t: string) => {
        setActiveTags(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t])
    }

    const featured = POSTS[0]

    return (
        <main className="bg-[#0B1220] text-white">
            {/* Blog Hero */}
            <section className="bg-linear-to-r from-[#0B1220] to-[#0F1A2E]">
                <div className="max-w-300 mx-auto px-4 py-20">
                    <div className="text-[#94A3B8] text-sm">Home / Blog</div>
                    <h1 className="mt-2 text-4xl md:text-[56px] font-bold tracking-tight">Insights & Articles</h1>
                    <p className="mt-2 text-[#94A3B8]">Thoughts, ideas, and stories from our team</p>
                </div>
            </section>

            {/* Featured post */}
            <section className="py-16">
                <div className="max-w-300 mx-auto px-4">
                    <Link to={`/blog/${featured.slug}`} className="group block relative h-90 rounded-2xl overflow-hidden">
                        <img src={featured.image} alt={featured.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                        <div className="absolute inset-0" style={{ background: 'linear-gradient(0deg, rgba(11,18,32,0.85) 0%, rgba(11,18,32,0.65) 50%, rgba(11,18,32,0.35) 100%)' }} />
                        <div className="relative z-10 p-6 md:p-8 h-full flex flex-col justify-end">
                            <span className="inline-block bg-[#1E3A8A] text-white text-xs font-semibold px-3 py-1 rounded-full">Featured</span>
                            <h2 className="mt-3 text-2xl md:text-3xl font-bold">{featured.title}</h2>
                            <p className="mt-2 text-[#94A3B8] max-w-2xl">{featured.excerpt}</p>
                        </div>
                    </Link>
                </div>
            </section>

            {/* Categories & Tags */}
            <section>
                <div className="max-w-300 mx-auto px-4">
                    <div className="flex flex-wrap items-center gap-3">
                        {CATEGORIES.map(c => (
                            <button key={c} onClick={() => setCategory(c)} className={`px-4 py-2 rounded-full border ${category === c ? 'border-[#1E3A8A] text-white' : 'border-[#1E293B] text-[#94A3B8]'} bg-[#0F1A2E] hover:bg-[#111C33]`}>{c}</button>
                        ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                        {TAGS.map(t => (
                            <button key={t} onClick={() => toggleTag(t)} className={`text-xs px-3 py-1 rounded-full border ${activeTags.includes(t) ? 'border-[#1E3A8A] text-white' : 'border-[#1E293B] text-[#94A3B8]'} bg-[#0F1A2E] hover:bg-[#111C33]`}>{t}</button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Posts grid */}
            <section className="py-16">
                <div className="max-w-300 mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map(p => (
                        <article key={p.slug} className="rounded-2xl bg-[#0F1A2E] border border-[#1E293B] overflow-hidden shadow-lg transition-transform hover:-translate-y-0.5">
                            <Link to={`/blog/${p.slug}`} className="block">
                                <div className="aspect-video relative">
                                    <img src={p.image} alt={p.title} className="absolute inset-0 w-full h-full object-cover" />
                                    <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(11,18,32,0.0) 0%, rgba(11,18,32,0.75) 100%)' }} />
                                </div>
                                <div className="p-5">
                                    <div className="flex items-center justify-between">
                                        <span className="inline-block text-xs rounded-full border border-[#1E293B] px-2.5 py-1 text-[#94A3B8]">{p.category}</span>
                                        <span className="text-xs text-[#94A3B8]">{p.date}</span>
                                    </div>
                                    <h3 className="mt-3 font-semibold text-white group-hover:text-[#1E3A8A]">{p.title}</h3>
                                    <p className="mt-2 text-sm text-[#94A3B8]">{p.excerpt}</p>
                                    <div className="mt-4 flex items-center gap-3">
                                        <img src={p.author.avatar} alt={p.author.name} className="w-8 h-8 rounded-full object-cover" />
                                        <div className="text-sm">
                                            <div className="text-white font-medium">{p.author.name}</div>
                                            <div className="text-[#94A3B8]">{p.author.role}</div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    )
}
