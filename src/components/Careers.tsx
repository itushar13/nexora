import { useState } from 'react'

type Job = {
    id: string
    title: string
    type: string
    location: string
    salary?: string
}

const jobs: Job[] = [
    { id: 'uiux-designer', title: 'UI/UX Designer', type: 'Full Time · Remote', location: 'Remote', salary: '$50k–$70k' },
    { id: 'frontend-dev', title: 'Frontend Developer', type: 'Full Time', location: 'India', salary: '$45k–$65k' },
    { id: 'backend-dev', title: 'Backend Developer', type: 'Remote', location: 'Remote', salary: '$55k–$85k' },
    { id: 'product-manager', title: 'Product Manager', type: 'Full Time', location: 'UK', salary: '$65k–$95k' },
    { id: 'graphic-designer', title: 'Graphic Designer', type: 'Contract', location: 'Remote', salary: '$30/hr' },
]

export default function Careers() {
    const [selectedJob, setSelectedJob] = useState<Job | null>(null)
    const [showModal, setShowModal] = useState(false)

    const openJob = (job: Job) => { setSelectedJob(job); setShowModal(true) }
    const closeJob = () => { setShowModal(false); setSelectedJob(null) }

    return (
        <main className="bg-[#0B1220] text-white">
            {/* Hero Header */}
            <section className="bg-linear-to-r from-[#0B1220] to-[#0F1A2E]">
                <div className="max-w-300 mx-auto px-4 py-20">
                    <div className="text-[#94A3B8] text-sm">Home / Careers</div>
                    <h1 className="mt-2 text-4xl md:text-6xl font-bold tracking-tight">Careers</h1>
                    <p className="mt-2 text-[#94A3B8]">Build the future with us</p>
                </div>
            </section>

            {/* Open Positions */}
            <section className="py-20">
                <div className="max-w-300 mx-auto px-4">
                    <h2 className="text-2xl md:text-3xl font-semibold">Open Positions</h2>
                    <p className="mt-2 text-[#94A3B8]">Explore roles that match your skills</p>

                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {jobs.map((job) => (
                            <article
                                key={job.id}
                                className="rounded-xl bg-[#0F1A2E] border border-[#1E293B] p-6 shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#111C33]"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <h3 className="text-lg font-semibold">{job.title}</h3>
                                        <div className="mt-1 text-sm text-[#94A3B8]">{job.type}</div>
                                        <div className="mt-1 text-sm text-[#94A3B8]">Location: {job.location}</div>
                                        {job.salary && <div className="mt-1 text-sm text-[#94A3B8]">Salary: {job.salary}</div>}
                                    </div>
                                    <button
                                        onClick={() => openJob(job)}
                                        className="inline-flex items-center gap-2 rounded-full bg-[#0A1F44] text-white px-4 py-2 text-sm font-medium hover:bg-[#07172E] transition-colors"
                                        aria-label="View Role"
                                    >
                                        View Role
                                        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4"><path d="M5 12h14M13 5l7 7-7 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Job Description Modal */}
            {showModal && selectedJob && (
                <div className="fixed inset-0 z-60">
                    <div className="absolute inset-0 bg-black/50" onClick={closeJob} aria-hidden />
                    <div role="dialog" aria-label="Job Description" className="relative max-w-225 mx-auto my-10 rounded-xl bg-[#0F1A2E] border border-[#1E293B] shadow-2xl">
                        <div className="px-6 py-4 flex items-center justify-between">
                            <h3 className="text-xl font-bold">{selectedJob.title}</h3>
                            <button onClick={closeJob} aria-label="Close" className="rounded-full bg-[#111C33] w-9 h-9 grid place-items-center">✕</button>
                        </div>
                        <div className="px-6">
                            <div className="grid sm:grid-cols-2 gap-4 text-sm text-[#94A3B8]">
                                <div>Location: {selectedJob.location}</div>
                                <div>Type: {selectedJob.type}</div>
                                <div>Experience: 3+ years</div>
                                <div>Salary: {selectedJob.salary || 'Competitive'}</div>
                            </div>
                            <hr className="my-4 border-[#1E293B]" />
                            <div className="space-y-4 text-[#94A3B8]">
                                <div>
                                    <h4 className="text-white font-semibold">About the Role</h4>
                                    <p className="mt-1">We’re looking for a passionate professional to join our team and help deliver secure, scalable, and user‑centric solutions.</p>
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold">Responsibilities</h4>
                                    <ul className="mt-1 list-disc pl-5 space-y-1">
                                        <li>Collaborate with cross‑functional teams to ship features.</li>
                                        <li>Write clean, maintainable, and testable code.</li>
                                        <li>Participate in code reviews and architecture discussions.</li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold">Requirements</h4>
                                    <ul className="mt-1 list-disc pl-5 space-y-1">
                                        <li>Strong foundations in your discipline.</li>
                                        <li>Experience with modern tooling and workflows.</li>
                                        <li>Excellent communication and problem‑solving skills.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="px-6 py-4">
                            <a href="#apply" className="inline-flex rounded-full bg-[#0A1F44] text-white px-6 py-3 font-semibold hover:bg-[#07172E] transition-colors">Apply Now</a>
                        </div>
                    </div>
                </div>
            )}

            {/* Apply Now Form */}
            <section id="apply" className="py-20">
                <div className="max-w-300 mx-auto px-4">
                    <h2 className="text-2xl md:text-3xl font-semibold">Apply Now</h2>
                    <div className="mt-6 rounded-xl bg-[#0F1A2E] border border-[#1E293B] p-6 shadow-lg">
                        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input className="rounded-xl bg-[#0B1220] border border-[#1E293B] px-4 py-3 text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1E3A8A]" placeholder="Full Name" />
                            <input className="rounded-xl bg-[#0B1220] border border-[#1E293B] px-4 py-3 text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1E3A8A]" placeholder="Email Address" />
                            <input className="rounded-xl bg-[#0B1220] border border-[#1E293B] px-4 py-3 text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1E3A8A]" placeholder="Phone Number" />
                            <input className="rounded-xl bg-[#0B1220] border border-[#1E293B] px-4 py-3 text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1E3A8A]" placeholder="Location" />
                            <input className="rounded-xl bg-[#0B1220] border border-[#1E293B] px-4 py-3 text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1E3A8A]" placeholder="Current Role" />
                            <select className="rounded-xl bg-[#0B1220] border border-[#1E293B] px-4 py-3 text-white focus:outline-none focus:border-[#1E3A8A]">
                                <option value="">Years of Experience</option>
                                {[...Array(11)].map((_, i) => <option key={i} value={i}>{i}+</option>)}
                            </select>
                            <div className="md:col-span-2">
                                <input type="file" className="w-full rounded-xl bg-[#0B1220] border border-[#1E293B] px-4 py-3 text-white focus:outline-none focus:border-[#1E3A8A]" />
                            </div>
                            <div className="md:col-span-2">
                                <textarea rows={5} className="w-full rounded-xl bg-[#0B1220] border border-[#1E293B] px-4 py-3 text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1E3A8A]" placeholder="Cover Letter" />
                            </div>
                            <div className="md:col-span-2">
                                <button className="w-full rounded-full bg-[#0A1F44] text-white px-6 py-3 font-semibold hover:bg-[#07172E] transition-colors">Submit Application</button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    )
}
