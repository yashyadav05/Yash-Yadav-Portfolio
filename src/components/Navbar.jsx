import React, { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Link } from 'react-scroll'
import { links } from '../assets/links'

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const navRef = useRef(null)

    const navItems = [
        { label: 'Skills', to: 'skills', icon: 'fa-solid fa-code' },
        { label: 'Work', to: 'projects', icon: 'fa-solid fa-terminal' },
        { label: 'About', to: 'about', icon: 'fa-regular fa-user' },
        { label: 'Experience', to: 'experience', icon: 'fa-solid fa-briefcase' },
    ]

    // Subtle GSAP entrance on mount
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(navRef.current, {
                y: -20,
                opacity: 0,
                duration: 0.7,
                ease: 'power3.out',
            })
        }, navRef)

        return () => ctx.revert()
    }, [])

    // Tighten border & elevation on scroll
    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 24)
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev)
    const closeMobileMenu = () => setIsMobileMenuOpen(false)

    return (
        <>
            <header
                ref={navRef}
                className='sticky top-3 z-50 w-full px-4 sm:px-6 lg:px-8 pointer-events-none'
            >
                <nav
                    className={`pointer-events-auto w-full max-w-[1180px] mx-auto px-4 sm:px-6 py-3 rounded-xl border backdrop-blur-md transition-all duration-300 flex items-center justify-between ${
                        isScrolled
                            ? 'bg-[#0a0a0a]/90 border-zinc-800 shadow-[0_8px_30px_rgba(0,0,0,0.6)]'
                            : 'bg-[#0a0a0a]/70 border-zinc-800/70'
                    }`}
                >
                    {/* Brand / Home Link */}
                    <Link
                        to='hero'
                        smooth={true}
                        duration={500}
                        onClick={closeMobileMenu}
                        className='group flex items-center gap-2 font-mono text-sm sm:text-base font-medium text-zinc-100 cursor-pointer select-none'
                    >
                        <span className='h-2 w-2 rounded-full bg-amber-500 group-hover:scale-125 transition-transform duration-200'></span>
                        <span>yash</span>
                        <span className='text-zinc-500'>.dev</span>
                    </Link>

                    {/* Desktop Navigation Links */}
                    <div className='hidden lg:flex items-center gap-1'>
                        {navItems.map((item, idx) => (
                            <Link
                                key={item.to}
                                to={item.to}
                                spy={true}
                                smooth={true}
                                offset={-80}
                                duration={500}
                                activeClass='!text-zinc-50 bg-zinc-800/70'
                                className='px-3.5 py-1.5 rounded-lg text-sm font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-colors duration-200 cursor-pointer flex items-center gap-1.5'
                            >
                                <span className='text-[11px] font-mono text-zinc-600'>
                                    0{idx + 1}.
                                </span>
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop Right Actions */}
                    <div className='hidden lg:flex items-center gap-3'>
                        <a
                            href={links.resume}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='px-3.5 py-2 rounded-lg bg-zinc-900/90 border border-zinc-800 text-zinc-300 font-mono text-xs hover:text-zinc-100 hover:border-zinc-600 transition-colors duration-200 flex items-center gap-2'
                        >
                            <i className='fa-regular fa-file-lines text-amber-500'></i>
                            resume.pdf
                        </a>

                        <Link
                            to='getintouch'
                            smooth={true}
                            offset={-60}
                            duration={500}
                            className='px-4 py-2 rounded-lg bg-zinc-100 text-zinc-950 font-medium text-xs sm:text-sm hover:bg-amber-400 transition-colors duration-200 cursor-pointer flex items-center gap-2'
                        >
                            Contact
                            <i className='fa-solid fa-arrow-up-right-from-square text-[10px]'></i>
                        </Link>
                    </div>

                    {/* Mobile Hamburger Button */}
                    <button
                        onClick={toggleMobileMenu}
                        className='lg:hidden p-2 rounded-lg text-zinc-300 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent hover:border-zinc-800 transition-colors'
                        aria-label='Toggle navigation menu'
                    >
                        <div className='w-5 flex flex-col gap-1.5'>
                            <span
                                className={`block h-0.5 w-full bg-current transition-transform duration-300 ${
                                    isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                                }`}
                            />
                            <span
                                className={`block h-0.5 w-full bg-current transition-opacity duration-200 ${
                                    isMobileMenuOpen ? 'opacity-0' : ''
                                }`}
                            />
                            <span
                                className={`block h-0.5 w-full bg-current transition-transform duration-300 ${
                                    isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                                }`}
                            />
                        </div>
                    </button>
                </nav>

                {/* Mobile Dropdown Panel */}
                <div
                    className={`lg:hidden pointer-events-auto w-full max-w-[1180px] mx-auto mt-2 rounded-xl bg-[#0e0e10]/95 border border-zinc-800 backdrop-blur-xl shadow-2xl overflow-hidden transition-all duration-300 ${
                        isMobileMenuOpen
                            ? 'max-h-[420px] opacity-100 translate-y-0'
                            : 'max-h-0 opacity-0 -translate-y-2 pointer-events-none border-transparent'
                    }`}
                >
                    <div className='p-3 space-y-1'>
                        {navItems.map((item, idx) => (
                            <Link
                                key={item.to}
                                to={item.to}
                                spy={true}
                                smooth={true}
                                offset={-70}
                                duration={500}
                                onClick={closeMobileMenu}
                                activeClass='!text-zinc-100 bg-zinc-800/80'
                                className='flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-colors cursor-pointer'
                            >
                                <span className='flex items-center gap-3'>
                                    <i className={`${item.icon} text-xs text-amber-500 w-4`}></i>
                                    {item.label}
                                </span>
                                <span className='text-[11px] font-mono text-zinc-600'>
                                    0{idx + 1}
                                </span>
                            </Link>
                        ))}

                        <div className='pt-2 mt-2 border-t border-zinc-800/80 grid grid-cols-2 gap-2'>
                            <a
                                href={links.resume}
                                target='_blank'
                                rel='noopener noreferrer'
                                onClick={closeMobileMenu}
                                className='px-3 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 font-mono text-xs flex items-center justify-center gap-2 hover:border-zinc-600 transition-colors'
                            >
                                <i className='fa-regular fa-file-lines text-amber-500'></i>
                                resume.pdf
                            </a>

                            <Link
                                to='getintouch'
                                smooth={true}
                                offset={-60}
                                duration={500}
                                onClick={closeMobileMenu}
                                className='px-3 py-2.5 rounded-lg bg-zinc-100 text-zinc-950 font-medium text-xs flex items-center justify-center gap-2 hover:bg-amber-400 transition-colors cursor-pointer'
                            >
                                Contact
                                <i className='fa-regular fa-envelope text-[11px]'></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Backdrop Overlay */}
            {isMobileMenuOpen && (
                <div
                    className='lg:hidden fixed inset-0 bg-black/50 backdrop-blur-xs z-40'
                    onClick={closeMobileMenu}
                />
            )}
        </>
    )
}

export default Navbar