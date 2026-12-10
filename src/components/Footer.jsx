import React from 'react'
import { Link } from 'react-scroll'

export const Footer = () => {
    const year = new Date().getFullYear()

    return (
        <footer className='w-full bg-[#0a0a0a] border-t border-zinc-900 text-zinc-400'>
            <div className='w-full max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono'>
                <div className='flex items-center gap-2 text-zinc-300'>
                    <span className='h-1.5 w-1.5 rounded-full bg-amber-500'></span>
                    <span>yash.dev</span>
                    <span className='text-zinc-600'>·</span>
                    <span className='text-zinc-500'>© {year} Yash Yadav</span>
                </div>

                <div className='text-zinc-500 text-center'>
                    Built with React, Three.js & GSAP
                </div>

                <Link
                    to='hero'
                    smooth={true}
                    duration={500}
                    className='inline-flex items-center gap-1.5 text-zinc-400 hover:text-amber-400 transition-colors cursor-pointer'
                >
                    <span>Back to top</span>
                    <i className='fa-solid fa-arrow-up text-[10px]'></i>
                </Link>
            </div>
        </footer>
    )
}