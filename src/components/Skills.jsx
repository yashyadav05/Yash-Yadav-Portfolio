import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Icons } from '../assets/Data/Icons.js'

gsap.registerPlugin(ScrollTrigger)

const {
    reactIcon,
    nodeIcon,
    tailwindtIcon,
    mongodbIcon,
    htmlIcon,
    cssIcon,
    jsIcon,
    pythonIcon,
    firebaseIcon,
    javaIcon,
    nextjsIcon,
    githubIcon,
    gitIcon,
    leetcodeIcon,
    tsIcon,
    reduxIcon,
    restAPiIcon,
    expressIcon,
    jwtIcon,
    socketIcon,
    liveBlocksIcon,
    cloudinaryIcon,
    mysqlIcon,
} = Icons

const Skills = () => {
    const sectionRef = useRef(null)

    const skillGroups = [
        {
            category: 'Frontend',
            file: 'frontend.config.ts',
            items: [
                { skill: 'Next.js', icon: nextjsIcon, link: 'https://nextjs.org/' },
                { skill: 'React.js', icon: reactIcon, link: 'https://react.dev/' },
                { skill: 'TypeScript', icon: tsIcon, link: 'https://www.typescriptlang.org/' },
                { skill: 'JavaScript', icon: jsIcon, link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
                { skill: 'Tailwind CSS', icon: tailwindtIcon, link: 'https://tailwindcss.com/' },
                { skill: 'Redux', icon: reduxIcon, link: 'https://redux-toolkit.js.org/' },
                { skill: 'HTML5', icon: htmlIcon, link: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
                { skill: 'CSS3', icon: cssIcon, link: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
            ],
        },
        {
            category: 'Backend & Data',
            file: 'backend.config.ts',
            items: [
                { skill: 'Node.js', icon: nodeIcon, link: 'https://nodejs.org/en' },
                { skill: 'Express.js', icon: expressIcon, link: 'https://expressjs.com/' },
                { skill: 'REST API', icon: restAPiIcon, link: 'https://developer.mozilla.org/en-US/docs/Glossary/REST' },
                { skill: 'MongoDB', icon: mongodbIcon, link: 'https://www.mongodb.com/' },
                { skill: 'MySQL', icon: mysqlIcon, link: 'https://www.mysql.com/' },
                { skill: 'Socket.io', icon: socketIcon, link: 'https://socket.io/' },
                { skill: 'JWT', icon: jwtIcon, link: 'https://jwt.io/' },
                { skill: 'Firebase', icon: firebaseIcon, link: 'https://firebase.google.com/' },
                { skill: 'Cloudinary', icon: cloudinaryIcon, link: 'https://cloudinary.com/' },
                { skill: 'LiveBlocks', icon: liveBlocksIcon, link: 'https://liveblocks.io/' },
            ],
        },
        {
            category: 'Languages & Tooling',
            file: 'tooling.config.ts',
            items: [
                { skill: 'Git', icon: gitIcon, link: 'https://git-scm.com/' },
                { skill: 'GitHub', icon: githubIcon, link: 'https://github.com/yashyadav05' },
                { skill: 'Python', icon: pythonIcon, link: 'https://www.python.org/' },
                { skill: 'Java', icon: javaIcon, link: 'https://www.oracle.com/java/technologies/' },
                { skill: 'Problem Solving', icon: leetcodeIcon, link: 'https://leetcode.com/u/yashyadav05/' },
            ],
        },
    ]

    const totalSkills = skillGroups.reduce((acc, group) => acc + group.items.length, 0)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.skill-group-card', {
                y: 32,
                opacity: 0,
                duration: 0.75,
                stagger: 0.12,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 78%',
                    once: true,
                },
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            id='skills'
            ref={sectionRef}
            className='w-full bg-[#0a0a0a] text-zinc-100 py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-zinc-900'
        >
            <div className='w-full max-w-[1180px] mx-auto'>
                {/* Section Header */}
                <div className='flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16'>
                    <div className='space-y-3'>
                        <div className='inline-flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider'>
                            <span className='text-amber-500'>01.</span>
                            <span>Technical Stack</span>
                        </div>
                        <h2 className='text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-50'>
                            Skills & Technologies<span className='text-amber-500'>.</span>
                        </h2>
                    </div>

                    {/* Compact Monospace Metric Bar */}
                    <div className='inline-flex items-center gap-6 px-4 py-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 font-mono text-xs self-start md:self-auto'>
                        <div>
                            <span className='text-amber-500 font-semibold'>{totalSkills}+</span>{' '}
                            <span className='text-zinc-400'>Technologies</span>
                        </div>
                        <span className='h-3.5 w-px bg-zinc-800'></span>
                        <div>
                            <span className='text-zinc-100 font-semibold'>{skillGroups.length}</span>{' '}
                            <span className='text-zinc-400'>Domains</span>
                        </div>
                    </div>
                </div>

                {/* Bento Grid: Top 2 Main Columns + Full-Width Tooling Row */}
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                    {skillGroups.map((group, groupIndex) => (
                        <div
                            key={group.category}
                            className={`skill-group-card rounded-2xl bg-zinc-900/40 border border-zinc-800 overflow-hidden hover:border-zinc-700 transition-colors duration-300 ${
                                groupIndex === 2 ? 'lg:col-span-2' : ''
                            }`}
                        >
                            {/* Terminal-style Card Header */}
                            <div className='flex items-center justify-between px-5 py-3.5 border-b border-zinc-800/80 bg-zinc-900/70'>
                                <div className='flex items-center gap-2.5'>
                                    <span className='h-2 w-2 rounded-full bg-amber-500'></span>
                                    <h3 className='text-sm sm:text-base font-medium text-zinc-100'>
                                        {group.category}
                                    </h3>
                                </div>
                                <span className='text-[11px] font-mono text-zinc-500'>
                                    {group.file} · {String(group.items.length).padStart(2, '0')}
                                </span>
                            </div>

                            {/* Skills Grid */}
                            <div
                                className={`p-5 sm:p-6 grid gap-3 ${
                                    groupIndex === 2
                                        ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
                                        : 'grid-cols-2 sm:grid-cols-3'
                                }`}
                            >
                                {group.items.map((item) => (
                                    <a
                                        key={item.skill}
                                        href={item.link}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        className='group flex items-center gap-3 px-3.5 py-3 rounded-xl bg-zinc-950/80 border border-zinc-800/90 hover:border-amber-500/50 hover:bg-zinc-900/90 transition-all duration-200'
                                    >
                                        <div className='w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 p-1.5 group-hover:border-zinc-700 transition-colors'>
                                            <img
                                                src={item.icon}
                                                alt={item.skill}
                                                className='w-full h-full object-contain'
                                            />
                                        </div>
                                        <span className='text-xs sm:text-sm font-medium text-zinc-300 group-hover:text-zinc-50 truncate transition-colors'>
                                            {item.skill}
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills