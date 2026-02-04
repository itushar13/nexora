import { Link, useParams } from 'react-router-dom'
import { POSTS } from '../data/posts'

export default function BlogDetail() {
    const { slug } = useParams<{ slug: string }>()
    const post = POSTS.find(p => p.slug === slug) ?? POSTS[0]

    return (
        <main className="bg-[#0B1220] text-white">
            {/* Hero */}
            <section className="bg-linear-to-r from-[#0B1220] to-[#0F1A2E]">
                <div className="max-w-300 mx-auto px-4 py-20">
                    <div className="text-[#94A3B8] text-sm">Home / Blog / {post.title}</div>
                    <h1 className="mt-2 text-4xl md:text-[56px] font-bold tracking-tight max-w-4xl">{post.title}</h1>
                    <div className="mt-4 flex items-center gap-3">
                        <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full object-cover" />
                        <div>
                            <div className="text-white font-medium">{post.author.name}</div>
                            <div className="text-[#94A3B8] text-sm">{post.author.role} • {post.date}</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Cover image */}
            <section className="py-10">
                <div className="max-w-300 mx-auto px-4">
                    <div className="rounded-2xl overflow-hidden">
                        <img src={post.image} alt={post.title} className="w-full h-auto object-cover" />
                    </div>
                </div>
            </section>

            {/* Article */}
            <section className="py-10">
                <div className="max-w-225 mx-auto px-4">
                    <article className="prose prose-invert max-w-none">
                        <p className="text-[#94A3B8] text-lg leading-relaxed">{post.excerpt}</p>
                        <h2 className="mt-8 text-2xl font-semibold">Overview</h2>
                        <p className="text-[#94A3B8] mt-2">This is a sample detail view. Replace with CMS-driven content as needed. Include headings, lists, images, and quotes to enrich the narrative.</p>
                        <ul className="list-disc list-inside text-[#94A3B8] mt-3">
                            <li>Key concept one</li>
                            <li>Key concept two</li>
                            <li>Key concept three</li>
                        </ul>
                        <blockquote className="mt-6 border-l-4 border-[#1E3A8A] pl-4 text-[#94A3B8]">Design systems and solid engineering practices enable teams to scale with confidence.</blockquote>
                    </article>
                    <div className="mt-10 flex flex-wrap gap-2">
                        {post.tags.map(tag => (
                            <span key={tag} className="text-xs px-3 py-1 rounded-full border border-[#1E293B] text-[#94A3B8] bg-[#0F1A2E]">#{tag}</span>
                        ))}
                    </div>
                    <div className="mt-8">
                        <Link to="/blog" className="inline-flex px-4 py-2 rounded-full bg-[#0A1F44] text-white hover:opacity-90">Back to Blog</Link>
                    </div>
                </div>
            </section>
        </main>
    )
}
