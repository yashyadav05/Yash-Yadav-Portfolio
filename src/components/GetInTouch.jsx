import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Footer } from './Footer'
import { links } from '../assets/links'

gsap.registerPlugin(ScrollTrigger)

const GetInTouch = () => {
    const sectionRef = useRef(null)
    const [copied, setCopied] = useState(false)

    const email = 'iamyashyadav07@gmail.com'

    const socialLinks = [
        {
            name: 'Email',
            handle: email,
            icon: 'fa-solid fa-envelope',
            href: `mailto:${email}`,
            external: false,
        },
        {
            name: 'LinkedIn',
            handle: 'Connect professionally',
            icon: 'fa-brands fa-linkedin-in',
            href: links.linkedin,
            external: true,
        },
        {
            name: 'GitHub',
            handle: 'Explore repositories',
            icon: 'fa-brands fa-github',
            href: links.github,
            external: true,
        },
        {
            name: 'X / Twitter',
            handle: 'Follow updates',
            icon: 'fa-brands fa-x-twitter',
            href: links.x,
            external: true,
        },
    ]

    const handleCopyEmail = () => {
        navigator.clipboard?.writeText(email)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.contact-reveal', {
                y: 28,
                opacity: 0,
                duration: 0.75,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                    once: true,
                },
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            id='getintouch'
            ref={sectionRef}
            className='w-full bg-[#0a0a0a] text-zinc-100 border-t border-zinc-900'
        >
            <div className='w-full max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28'>
                {/* Section Header */}
                <div className='contact-reveal mb-12 sm:mb-16 space-y-3'>
                    <div className='inline-flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider'>
                        <span className='text-amber-500'>04.</span>
                        <span>Contact</span>
                    </div>
                    <h2 className='text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-50'>
                        Get in Touch<span className='text-amber-500'>.</span>
                    </h2>
                </div>

                {/* Main 2-Column Layout */}
                <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start'>
                    
                    {/* Left: Direct CTA & Email Box */}
                    <div className='lg:col-span-7 space-y-6'>
                        <h3 className='contact-reveal text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100 leading-snug'>
                            Open to full-stack roles, freelance builds, and engineering collaborations.
                        </h3>

                        <p className='contact-reveal text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl'>
                            Have a role that fits my stack or an idea worth building? Drop an email directly or reach out on LinkedIn—I usually respond within a day.
                        </p>

                        {/* Terminal-style Direct Email Bar */}
                        <div className='contact-reveal flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 max-w-xl'>
                            <div className='flex items-center gap-3 min-w-0'>
                                <span className='h-2 w-2 rounded-full bg-amber-500 shrink-0'></span>
                                <a
                                    href={`mailto:${email}`}
                                    className='font-mono text-sm text-zinc-200 hover:text-amber-400 transition-colors truncate'
                                >
                                    {email}
                                </a>
                            </div>

                            <button
                                onClick={handleCopyEmail}
                                className='px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300 hover:border-zinc-600 hover:text-zinc-100 transition-colors shrink-0 cursor-pointer flex items-center justify-center gap-2'
                            >
                                <i
                                    className={`fa-regular ${
                                        copied ? 'fa-circle-check text-amber-500' : 'fa-copy'
                                    }`}
                                ></i>
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>

                        {/* Primary Action */}
                        <div className='contact-reveal pt-2 flex flex-wrap items-center gap-3.5'>
                            <a
                                href={`mailto:${email}`}
                                className='group px-6 py-3 rounded-lg bg-zinc-100 text-zinc-950 font-medium text-sm flex items-center gap-2.5 hover:bg-amber-400 transition-colors duration-200'
                            >
                                <i className='fa-solid fa-envelope text-xs'></i>
                                Start a Conversation
                                <i className='fa-solid fa-arrow-right text-xs transition-transform duration-200 group-hover:translate-x-1'></i>
                            </a>

                            <a
                                href={links.resume}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='px-6 py-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 font-mono text-sm flex items-center gap-2 hover:border-zinc-600 hover:bg-zinc-800/80 transition-colors duration-200'
                            >
                                <i className='fa-regular fa-file-lines text-amber-500'></i>
                                resume.pdf
                            </a>
                        </div>
                    </div>

                    {/* Right: Minimal Social Channels List */}
                    <div className='contact-reveal lg:col-span-5 rounded-2xl bg-zinc-900/40 border border-zinc-800 overflow-hidden'>
                        <div className='px-5 py-3 border-b border-zinc-800 bg-zinc-900/70 flex items-center justify-between'>
                            <span className='text-xs font-mono text-zinc-400'>channels.json</span>
                            <span className='text-[11px] font-mono text-zinc-500'>04 links</span>
                        </div>

                        <div className='divide-y divide-zinc-800/70'>
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target={social.external ? '_blank' : undefined}
                                    rel={social.external ? 'noopener noreferrer' : undefined}
                                    className='group flex items-center justify-between px-5 py-4 hover:bg-zinc-900/80 transition-colors duration-200'
                                >
                                    <div className='flex items-center gap-4 min-w-0'>
                                        <div className='w-10 h-10 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center text-zinc-300 group-hover:border-amber-500/50 group-hover:text-amber-400 transition-colors shrink-0'>
                                            <i className={`${social.icon} text-base`}></i>
                                        </div>
                                        <div className='min-w-0'>
                                            <p className='text-sm font-medium text-zinc-100 group-hover:text-white'>
                                                {social.name}
                                            </p>
                                            <p className='text-xs font-mono text-zinc-500 truncate'>
                                                {social.handle}
                                            </p>
                                        </div>
                                    </div>

                                    <i className='fa-solid fa-arrow-up-right-from-square text-xs text-zinc-600 group-hover:text-amber-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0'></i>
                                </a>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            <Footer />
        </section>
    )
}

export default GetInTouch