export type Post = {
    slug: string
    title: string
    excerpt: string
    image: string
    author: { name: string, role: string, avatar: string }
    date: string
    category: string
    tags: string[]
}

export const POSTS: Post[] = [
    {
        slug: 'scalable-cloud-architectures',
        title: 'Designing Scalable Cloud Architectures',
        excerpt: 'Patterns and practices for resilient, multi‑region deployments that grow with your product.',
        image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1600&auto=format&fit=crop',
        author: { name: 'Ava Patel', role: 'Principal Cloud Architect', avatar: 'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?q=80&w=200&auto=format&fit=crop' },
        date: 'Jan 24, 2026',
        category: 'Cloud',
        tags: ['architecture', 'resilience', 'devops'],
    },
    {
        slug: 'secure-devops-pipelines',
        title: 'Secure DevOps Pipelines',
        excerpt: 'Integrate security across CI/CD without slowing teams down.',
        image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1600&auto=format&fit=crop',
        author: { name: 'Noah Williams', role: 'Security Engineer', avatar: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=200&auto=format&fit=crop' },
        date: 'Jan 12, 2026',
        category: 'Security',
        tags: ['security', 'ci/cd', 'automation'],
    },
    {
        slug: 'ux-principles-enterprise',
        title: 'UX Principles for Enterprise Software',
        excerpt: 'Design strategies to reduce complexity and increase adoption in enterprise apps.',
        image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1600&auto=format&fit=crop',
        author: { name: 'Sophia Rivera', role: 'Head of Design', avatar: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=200&auto=format&fit=crop' },
        date: 'Dec 28, 2025',
        category: 'Design',
        tags: ['ui/ux', 'enterprise', 'product'],
    },
    {
        slug: 'react-performance',
        title: 'React Performance in Large Apps',
        excerpt: 'Profiling and optimization techniques for complex React frontends.',
        image: 'https://images.unsplash.com/photo-1551033406-611cf9a28f67?q=80&w=1600&auto=format&fit=crop',
        author: { name: 'Liam Chen', role: 'Frontend Lead', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop' },
        date: 'Dec 10, 2025',
        category: 'Frontend',
        tags: ['react', 'performance', 'optimization'],
    },
]