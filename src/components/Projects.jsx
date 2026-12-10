import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PlatePal from '../assets/images/PlatePal.png'
import NeuraBlog from '../assets/images/NeuraBlog.png'
import { VideoPlayer } from './VideoPlayer'
import { Icons } from '../assets/Data/Icons.js'
import StudyNotion from '../assets/images/Screenshot 2026-09-24 194120.png'
import CollaborativeCompiler from '../assets/images/Screenshot 2026-09-24 194057.png'

gsap.registerPlugin(ScrollTrigger)

const Projects = () => {
    const sectionRef = useRef(null)

    const projects = [
        {
            title: 'StudyNotion',
            category: 'EdTech · MERN Stack',
            description:
                'Full-stack online learning platform connecting students and instructors through role-based course management. Instructors can create and publish structured courses while students enroll, track progress, and consume content through a fast Redux-backed interface.',
            previewImage: StudyNotion,
            techstack: [
                { name: 'React', icon: Icons.reactIcon },
                { name: 'JavaScript', icon: Icons.jsIcon },
                { name: 'Node.js', icon: Icons.nodeIcon },
                { name: 'Express', icon: Icons.expressIcon },
                { name: 'MongoDB', icon: Icons.mongodbIcon },
                { name: 'Redux', icon: Icons.reduxIcon },
                { name: 'Tailwind', icon: Icons.tailwindtIcon },
                { name: 'CSS', icon: Icons.cssIcon },
            ],
            githubLink: 'https://github.com/yashyadav05/StudyNotion',
            liveLink: 'https://yashyadav-studynotion.vercel.app/',
        },
        {
            title: 'Collaborative Compiler',
            category: 'Real-Time IDE · WebSockets',
            description:
                'Real-time collaborative online code editor enabling multiple developers to write and run code simultaneously. Combines Monaco Editor with WebSockets for low-latency room synchronization and Judge0 for sandboxed multi-language execution.',
            previewImage: CollaborativeCompiler,
            techstack: [
                { name: 'React', icon: Icons.reactIcon },
                { name: 'JavaScript', icon: Icons.jsIcon },
                { name: 'Node.js', icon: Icons.nodeIcon },
                { name: 'Express', icon: Icons.expressIcon },
                { name: 'Tailwind', icon: Icons.tailwindtIcon },
            ],
            githubLink: 'https://github.com/yashyadav05/collaborative-Compiler',
            liveLink: 'https://yash-collabrative-compiler.vercel.app/',
        },
        {
            title: 'NeuraBlog',
            category: 'AI Publishing · Next.js',
            description:
                'AI-assisted publishing platform built with Next.js and TypeScript. Empowers writers and content teams to draft, manage, and publish articles with automated AI writing assistance and ImageKit media delivery.',
            previewImage: NeuraBlog,
            techstack: [
                { name: 'Next.js', icon: Icons.reactIcon },
                { name: 'TypeScript', icon: Icons.jsIcon },
                { name: 'Express', icon: Icons.expressIcon },
                { name: 'Node.js', icon: Icons.nodeIcon },
                { name: 'ImageKit', icon: Icons.imagekiticon },
                { name: 'Context API', icon: Icons.restAPiIcon },
                { name: 'Tailwind', icon: Icons.tailwindtIcon },
                { name: 'CSS', icon: Icons.cssIcon },
            ],
            githubLink: 'https://github.com/yashyadav05/NeuraBlog',
            liveLink: 'https://neura-blog.vercel.app/',
        },
        {
            title: 'PlatePal',
            category: 'Food Ordering · Full-Stack',
            description:
                'Full-stack food discovery and ordering application built with React, Node.js, Express, and MongoDB. Features Firebase Authentication, ImageKit media optimization, and a streamlined menu-to-order workflow.',
            previewImage: PlatePal,
            techstack: [
                { name: 'React', icon: Icons.reactIcon },
                { name: 'MongoDB', icon: Icons.mongodbIcon },
                { name: 'Node.js', icon: Icons.nodeIcon },
                { name: 'Tailwind', icon: Icons.tailwindtIcon },
                { name: 'CSS', icon: Icons.cssIcon },
                { name: 'Firebase', icon: Icons.firebaseIcon },
                { name: 'ImageKit', icon: Icons.imagekiticon },
            ],
            liveLink: 'https://plate-pal-ten.vercel.app/',
            githubLink: 'https://github.com/yashyadav05/PlatePal',
        },
    ]

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.utils.toArray('.project-card').forEach((card) => {
                gsap.from(card, {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: card,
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
            id='projects'
            ref={sectionRef}
            className='w-full bg-[#0a0a0a] text-zinc-100 py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-zinc-900'
        >
            <div className='w-full max-w-[1180px] mx-auto'>
                {/* Section Header */}
                <div className='mb-14 sm:mb-20 space-y-3'>
                    <div className='inline-flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider'>
                        <span className='text-amber-500'>02.</span>
                        <span>Selected Work</span>
                    </div>
                    <h2 className='text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-50'>
                        Featured Projects<span className='text-amber-500'>.</span>
                    </h2>
                    <p className='text-sm sm:text-base text-zinc-400 max-w-2xl'>
                        Production-focused web applications built across real-time systems, full-stack architectures, and modern frontend frameworks.
                    </p>
                </div>

                {/* Projects List */}
                <div className='flex flex-col gap-20 sm:gap-28'>
                    {projects.map((project, index) => (
                        <article
                            key={project.title}
                            className={`project-card grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center`}
                        >
                            {/* Media / Browser Window Frame */}
                            <div
                                className={`lg:col-span-7 ${
                                    index % 2 !== 0 ? 'lg:order-2' : 'lg:order-1'
                                }`}
                            >
                                <div className='group rounded-2xl bg-zinc-900/70 border border-zinc-800 overflow-hidden shadow-2xl hover:border-zinc-700 transition-colors duration-300'>
                                    {/* Minimal Window Bar */}
                                    <div className='flex items-center justify-between px-4 py-2.5 bg-zinc-900/90 border-b border-zinc-800/80'>
                                        <div className='flex items-center gap-1.5'>
                                            <span className='w-2.5 h-2.5 rounded-full bg-zinc-700'></span>
                                            <span className='w-2.5 h-2.5 rounded-full bg-zinc-700'></span>
                                            <span className='w-2.5 h-2.5 rounded-full bg-zinc-700'></span>
                                        </div>
                                        <span className='text-[11px] font-mono text-zinc-500 truncate max-w-[220px] sm:max-w-xs'>
                                            {project.liveLink?.replace(/^https?:\/\//, '')}
                                        </span>
                                        <span className='text-[11px] font-mono text-zinc-600'>
                                            0{index + 1}
                                        </span>
                                    </div>

                                    {/* Preview Content */}
                                    {project.videoLink ? (
                                        <div className='min-h-[300px] max-h-[440px] flex items-center justify-center bg-zinc-950'>
                                            <VideoPlayer link={project.videoLink} />
                                        </div>
                                    ) : (
                                        <div
                                            onClick={() => window.open(project.liveLink, '_blank')}
                                            className='relative aspect-[16/10] w-full overflow-hidden bg-zinc-950 cursor-pointer'
                                        >
                                            <img
                                                src={project.previewImage}
                                                alt={project.title}
                                                className='w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out'
                                            />
                                            <div className='absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-300' />
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Project Details */}
                            <div
                                className={`lg:col-span-5 space-y-6 ${
                                    index % 2 !== 0 ? 'lg:order-1' : 'lg:order-2'
                                }`}
                            >
                                <div className='space-y-2'>
                                    <p className='text-xs font-mono text-amber-500 uppercase tracking-wider'>
                                        {project.category}
                                    </p>
                                    <h3 className='text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50'>
                                        {project.title}
                                    </h3>
                                </div>

                                <p className='text-sm sm:text-base text-zinc-400 leading-relaxed'>
                                    {project.description}
                                </p>

                                {/* Tech Stack Chips */}
                                <div className='flex flex-wrap gap-2 pt-1'>
                                    {project.techstack.map((tech, techIdx) => (
                                        <span
                                            key={techIdx}
                                            className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-900/90 border border-zinc-800 text-xs font-mono text-zinc-300 hover:border-zinc-600 transition-colors'
                                        >
                                            {tech.icon && (
                                                <img
                                                    src={tech.icon}
                                                    alt={tech.name}
                                                    className='w-3.5 h-3.5 object-contain'
                                                />
                                            )}
                                            {tech.name}
                                        </span>
                                    ))}
                                </div>

                                {/* Action Buttons */}
                                <div className='flex flex-wrap items-center gap-3 pt-2'>
                                    {project.liveLink && (
                                        <a
                                            href={project.liveLink}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            className='px-5 py-2.5 rounded-lg bg-zinc-100 text-zinc-950 font-medium text-sm flex items-center gap-2 hover:bg-amber-400 transition-colors duration-200'
                                        >
                                            <i className='fa-solid fa-arrow-up-right-from-square text-xs'></i>
                                            Live Demo
                                        </a>
                                    )}

                                    {project.githubLink && (
                                        <a
                                            href={project.githubLink}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            className='px-5 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 font-mono text-sm flex items-center gap-2 hover:border-zinc-600 hover:bg-zinc-800/80 transition-colors duration-200'
                                        >
                                            <i className='fa-brands fa-github'></i>
                                            Source
                                        </a>
                                    )}

                                    {project.videoLink && (
                                        <a
                                            href={project.videoLink}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            className='px-5 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 font-mono text-sm flex items-center gap-2 hover:border-zinc-600 hover:bg-zinc-800/80 transition-colors duration-200'
                                        >
                                            <i className='fa-solid fa-circle-play text-amber-500'></i>
                                            Demo
                                        </a>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects