import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import devfolioIcon from '../assets/icons/devfolio.png'
import bookIcon from '../assets/icons/icons8-book-48.png'
import speakingIcon from '../assets/icons/icons8-public-speaking-40.png'

gsap.registerPlugin(ScrollTrigger)

export const Interests = () => {
    const sectionRef = useRef(null)

    const interests = [
        {
            id: '01',
            name: 'Coding',
            tag: 'Systems & DSA',
            icon: 'fa-solid fa-code',
            iconType: 'font',
            description: 'Building clean, maintainable software and sharpening problem-solving skills.',
        },
        {
            id: '02',
            name: 'Hackathons',
            tag: 'Rapid Prototyping',
            icon: devfolioIcon,
            iconType: 'image',
            description: 'Shipping working products under tight deadlines with collaborative teams.',
        },
        {
            id: '03',
            name: 'Books',
            tag: 'Continuous Learning',
            icon: bookIcon,
            iconType: 'image',
            description: 'Reading across software engineering, mindset, and long-term craft.',
        },
        {
            id: '04',
            name: 'Public Speaking',
            tag: 'Community',
            icon: speakingIcon,
            iconType: 'image',
            description: 'Sharing technical learnings, demos, and ideas clearly with an audience.',
        },
    ]

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.interest-card',
                { y: 28, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 92%',
                        once: true,
                    },
                }
            )
        }, sectionRef)

        const handleLoad = () => ScrollTrigger.refresh()
        window.addEventListener('load', handleLoad)
        const timer = setTimeout(() => ScrollTrigger.refresh(), 300)

        return () => {
            window.removeEventListener('load', handleLoad)
            clearTimeout(timer)
            ctx.revert()
        }
    }, [])

    return (
        <section
            id='interests'
            ref={sectionRef}
            className='w-full bg-[#0a0a0a] text-zinc-100 py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-zinc-900'
        >
            <div className='w-full max-w-[1180px] mx-auto'>
                {/* Section Header */}
                <div className='mb-12 sm:mb-16 space-y-3'>
                    <div className='inline-flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider'>
                        <span className='text-amber-500'>//</span>
                        <span>Beyond The IDE</span>
                    </div>
                    <h2 className='text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-50'>
                        Interests<span className='text-amber-500'>.</span>
                    </h2>
                    <p className='text-sm sm:text-base text-zinc-400 max-w-xl'>
                        Things that keep me sharp outside of day-to-day product engineering.
                    </p>
                </div>

                {/* 4-Column Carbon Grid */}
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
                    {interests.map((interest) => (
                        <div
                            key={interest.id}
                            className='interest-card group relative rounded-2xl bg-zinc-900/40 border border-zinc-800 p-6 flex flex-col justify-between gap-8 hover:border-amber-500/40 hover:bg-zinc-900/70 transition-all duration-300'
                        >
                            {/* Top Row: Icon + Index */}
                            <div className='flex items-start justify-between'>
                                <div className='w-12 h-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center group-hover:border-amber-500/40 transition-colors'>
                                    {interest.iconType === 'font' ? (
                                        <i className={`${interest.icon} text-lg text-amber-500`}></i>
                                    ) : (
                                        <img
                                            src={interest.icon}
                                            alt={interest.name}
                                            className='w-6 h-6 object-contain brightness-90 group-hover:brightness-110 transition-all'
                                        />
                                    )}
                                </div>
                                <span className='text-xs font-mono text-zinc-600 group-hover:text-amber-500 transition-colors'>
                                    {interest.id}
                                </span>
                            </div>

                            {/* Bottom Content */}
                            <div className='space-y-2'>
                                <p className='text-[11px] font-mono uppercase tracking-wider text-zinc-500'>
                                    {interest.tag}
                                </p>
                                <h3 className='text-lg font-semibold text-zinc-100 group-hover:text-white transition-colors'>
                                    {interest.name}
                                </h3>
                                <p className='text-sm text-zinc-400 leading-relaxed'>
                                    {interest.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}