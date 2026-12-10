import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Experience = () => {
    const sectionRef = useRef(null)

    const experiences = [
        {
            role: 'Junior Full-Stack Developer',
            company: 'Aayur Care Enterprises',
            period: 'Feb 2026 — Aug 2026',
            type: 'Full-Time',
            summary:
                'Architected and shipped an end-to-end OPD healthcare and insurance reimbursement mobile app alongside a web admin portal.',
            highlights: [
                'Built cross-platform mobile workflows in React Native and an internal operations dashboard in React.js.',
                'Designed RESTful backend services using Node.js, Express.js, MySQL, and Prisma ORM with Redis caching.',
                'Integrated BSNL SMS Gateway for OTP-based authentication and AWS S3 for secure medical document storage.',
            ],
            stack: ['React Native', 'React.js', 'Node.js', 'Express', 'MySQL', 'Prisma', 'Redis', 'AWS S3'],
        },
        {
            role: 'Software Engineer Intern',
            company: 'Gill Instruments Pvt Ltd',
            period: '3 Months · Internship',
            type: 'Internship',
            summary:
                'Developed internal cross-platform mobile tooling and web frontend modules for connected hardware operations.',
            highlights: [
                'Built a cross-platform mobile application for internal operations using React Native and Expo.',
                'Implemented real-time IoT device communication and telemetry integration over MQTT.',
                'Delivered reusable React.js frontend components to streamline internal monitoring workflows.',
            ],
            stack: ['React Native', 'Expo', 'React.js', 'MQTT', 'JavaScript'],
        },
    ]

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.utils.toArray('.exp-item').forEach((item) => {
                gsap.from(item, {
                    y: 30,
                    opacity: 0,
                    duration: 0.75,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 82%',
                        once: true,
                    },
                })
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            id='experience'
            ref={sectionRef}
            className='w-full bg-[#0a0a0a] text-zinc-100 py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-zinc-900'
        >
            <div className='w-full max-w-[1180px] mx-auto'>
                {/* Section Header */}
                <div className='mb-14 sm:mb-20 space-y-3'>
                    <div className='inline-flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider'>
                        <span className='text-amber-500'>//</span>
                        <span>Career Timeline</span>
                    </div>
                    <h2 className='text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-50'>
                        Work Experience<span className='text-amber-500'>.</span>
                    </h2>
                    <p className='text-sm sm:text-base text-zinc-400 max-w-2xl'>
                        Production engineering across full-stack web platforms, cross-platform mobile apps, and real-time systems.
                    </p>
                </div>

                {/* Timeline List */}
                <div className='relative space-y-8 sm:space-y-10'>
                    {/* Vertical Rail (Desktop) */}
                    <div className='hidden lg:block absolute left-[33.333%] top-2 bottom-2 w-px bg-zinc-800/80' />

                    {experiences.map((exp, index) => (
                        <div
                            key={exp.company}
                            className='exp-item relative grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-start'
                        >
                            {/* Left Column: Period & Company Meta */}
                            <div className='lg:col-span-4 lg:pr-8 lg:text-right space-y-1.5 pt-1'>
                                <p className='text-xs font-mono text-amber-500 uppercase tracking-wider'>
                                    {exp.period}
                                </p>
                                <h3 className='text-lg sm:text-xl font-semibold text-zinc-100'>
                                    {exp.company}
                                </h3>
                                <span className='inline-block px-2.5 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-400'>
                                    {exp.type}
                                </span>
                            </div>

                            {/* Center Timeline Node (Desktop) */}
                            <div className='hidden lg:flex absolute left-[33.333%] -translate-x-1/2 top-2.5 w-3 h-3 rounded-full bg-[#0a0a0a] border-2 border-amber-500 z-10' />

                            {/* Right Column: Role Details Card */}
                            <div className='lg:col-span-8 lg:pl-4'>
                                <div className='rounded-2xl bg-zinc-900/40 border border-zinc-800 p-6 sm:p-7 hover:border-zinc-700 transition-colors duration-300 space-y-5'>
                                    <div className='flex flex-wrap items-center justify-between gap-2'>
                                        <h4 className='text-xl sm:text-2xl font-semibold tracking-tight text-zinc-50'>
                                            {exp.role}
                                        </h4>
                                        <span className='text-xs font-mono text-zinc-600'>
                                            0{index + 1}
                                        </span>
                                    </div>

                                    <p className='text-sm sm:text-base text-zinc-300 leading-relaxed'>
                                        {exp.summary}
                                    </p>

                                    {/* Key Contributions */}
                                    <ul className='space-y-2.5'>
                                        {exp.highlights.map((point, idx) => (
                                            <li
                                                key={idx}
                                                className='flex items-start gap-3 text-sm text-zinc-400 leading-relaxed'
                                            >
                                                <span className='mt-2 h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0'></span>
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Tech Stack Strip */}
                                    <div className='pt-3 border-t border-zinc-800/80 flex flex-wrap gap-2'>
                                        {exp.stack.map((tech) => (
                                            <span
                                                key={tech}
                                                className='px-2.5 py-1 rounded-md bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300'
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience