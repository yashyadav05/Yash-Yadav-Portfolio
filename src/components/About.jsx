import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { links } from '../assets/links'

gsap.registerPlugin(ScrollTrigger)

const About = () => {
    const aboutRef = useRef(null)

    const profileSpecs = [
        { label: 'Role', value: 'Full-Stack & React Native Developer' },
        { label: 'Education', value: 'BCA · AKS University, Satna (MP)' },
        { label: 'Base', value: 'India (Open to Remote / Bengaluru / Indore)' },
        { label: 'Primary Stack', value: 'React, React Native, Node.js, TypeScript, C++' },
        { label: 'Backend & Infra', value: 'Express, MongoDB, MySQL, Redis, AWS, Docker' },
    ]

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.about-reveal', {
                y: 28,
                opacity: 0,
                duration: 0.75,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: aboutRef.current,
                    start: 'top 80%',
                    once: true,
                },
            })
        }, aboutRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            id='about'
            ref={aboutRef}
            className='w-full bg-[#0a0a0a] text-zinc-100 py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-zinc-900'
        >
            <div className='w-full max-w-[1180px] mx-auto'>
                {/* Section Header */}
                <div className='about-reveal mb-12 sm:mb-16 space-y-3'>
                    <div className='inline-flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider'>
                        <span className='text-amber-500'>03.</span>
                        <span>About Me</span>
                    </div>
                    <h2 className='text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-50'>
                        Engineering Background<span className='text-amber-500'>.</span>
                    </h2>
                </div>

                {/* 2-Column Content Grid */}
                <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start'>
                    
                    {/* Left: Narrative Bio */}
                    <div className='lg:col-span-7 space-y-5 text-sm sm:text-base text-zinc-400 leading-relaxed'>
                        <p className='about-reveal'>
                            I'm <span className='text-zinc-100 font-medium'>Yash Yadav</span>, a Full-Stack and React Native developer focused on building reliable web platforms and cross-platform mobile applications. I completed my <span className='text-zinc-200'>Bachelor of Computer Applications (BCA)</span> from AKS University, Satna, Madhya Pradesh.
                        </p>

                        <p className='about-reveal'>
                            My work sits across the entire product lifecycle—from crafting responsive interfaces in React and React Native to designing REST/WebSocket APIs, database schemas, caching layers, and cloud deployments with Node.js, MongoDB, MySQL, Redis, and AWS.
                        </p>

                        <p className='about-reveal'>
                            I care about clean architecture, predictable state management, and shipping software that solves real operational problems rather than just looking good in a demo.
                        </p>

                        <div className='about-reveal pt-3'>
                            <a
                                href={links.resume}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='inline-flex items-center gap-2.5 text-sm font-mono text-zinc-200 hover:text-amber-400 transition-colors group'
                            >
                                <span>View full resume</span>
                                <i className='fa-solid fa-arrow-right text-xs text-amber-500 transition-transform duration-200 group-hover:translate-x-1'></i>
                            </a>
                        </div>
                    </div>

                    {/* Right: Structured Spec Sheet */}
                    <div className='about-reveal lg:col-span-5 rounded-2xl bg-zinc-900/50 border border-zinc-800 overflow-hidden'>
                        <div className='px-5 py-3 border-b border-zinc-800 bg-zinc-900/80 flex items-center justify-between'>
                            <span className='text-xs font-mono text-zinc-400'>profile.spec.json</span>
                            <span className='inline-flex items-center gap-1.5 text-[11px] font-mono text-amber-500'>
                                <span className='h-1.5 w-1.5 rounded-full bg-amber-500'></span>
                                active
                            </span>
                        </div>

                        <div className='divide-y divide-zinc-800/70'>
                            {profileSpecs.map((spec) => (
                                <div
                                    key={spec.label}
                                    className='px-5 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1'
                                >
                                    <span className='text-xs font-mono text-zinc-500 uppercase'>
                                        {spec.label}
                                    </span>
                                    <span className='text-sm text-zinc-200 sm:text-right'>
                                        {spec.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default About