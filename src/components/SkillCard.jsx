import React from 'react'

const SkillCard = ({ skill }) => {
    if (!skill) return null

    return (
        <a
            href={skill.link}
            target='_blank'
            rel='noopener noreferrer'
            className='group flex items-center gap-3 px-3.5 py-3 rounded-xl bg-zinc-950/80 border border-zinc-800/90 hover:border-amber-500/50 hover:bg-zinc-900/90 transition-all duration-200'
        >
            <div className='w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 p-1.5 group-hover:border-zinc-700 transition-colors'>
                <img
                    src={skill.icon}
                    alt={skill.skill}
                    className='w-full h-full object-contain'
                />
            </div>
            <span className='text-xs sm:text-sm font-medium text-zinc-300 group-hover:text-zinc-50 truncate transition-colors'>
                {skill.skill}
            </span>
        </a>
    )
}

export default SkillCard