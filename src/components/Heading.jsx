import React from 'react'

const Heading = ({ title, index, subtitle }) => {
    return (
        <div className='w-full mb-10 sm:mb-14 space-y-3'>
            {/* Top label row with subtle horizontal rule */}
            <div className='flex items-center gap-3'>
                {index && (
                    <span className='text-xs font-mono text-amber-500 uppercase tracking-wider shrink-0'>
                        {index}
                    </span>
                )}
                <span className='h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0'></span>
                <div className='flex-1 h-px bg-gradient-to-r from-zinc-800 via-zinc-800/60 to-transparent'></div>
            </div>

            {/* Main Section Title */}
            <h2 className='text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-50'>
                {title}
                <span className='text-amber-500'>.</span>
            </h2>

            {/* Optional Subtitle */}
            {subtitle && (
                <p className='text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed'>
                    {subtitle}
                </p>
            )}
        </div>
    )
}

export default Heading