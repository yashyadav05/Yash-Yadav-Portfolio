import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import profileImage from '../assets/images/yash.jpeg'
import { Link } from 'react-scroll'
import { links } from '../assets/links'

const Hero = () => {
    const heroRef = useRef(null)
    const canvasRef = useRef(null)
    const cardRef = useRef(null)

    // 1. Three.js Minimal 3D Wireframe Terrain Grid (Monochrome + Amber Nodes)
    useEffect(() => {
        const container = canvasRef.current
        if (!container) return

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(
            55,
            container.clientWidth / container.clientHeight,
            0.1,
            1000
        )
        camera.position.set(0, 2.2, 6.5)
        camera.lookAt(0, 0, 0)

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
        renderer.setSize(container.clientWidth, container.clientHeight)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        container.appendChild(renderer.domElement)

        // Wireframe Plane (Architectural Data Grid)
        const planeGeo = new THREE.PlaneGeometry(24, 16, 36, 24)
        const planeMat = new THREE.MeshBasicMaterial({
            color: 0x3f3f46, // zinc-700
            wireframe: true,
            transparent: true,
            opacity: 0.22,
        })
        const mesh = new THREE.Mesh(planeGeo, planeMat)
        mesh.rotation.x = -Math.PI / 2.2
        mesh.position.y = -1.6
        scene.add(mesh)

        // Subtle Amber Data Nodes on the Grid Vertices
        const pointsMat = new THREE.PointsMaterial({
            color: 0xf59e0b, // amber-500
            size: 0.04,
            transparent: true,
            opacity: 0.55,
        })
        const points = new THREE.Points(planeGeo, pointsMat)
        points.rotation.x = mesh.rotation.x
        points.position.y = mesh.position.y
        scene.add(points)

        // Store base Z positions for wave animation
        const posAttr = planeGeo.attributes.position
        const baseZ = new Float32Array(posAttr.count)
        for (let i = 0; i < posAttr.count; i++) {
            baseZ[i] = posAttr.getZ(i)
        }

        // Mouse Parallax
        const mouse = { x: 0, y: 0 }
        const onMouseMove = (e) => {
            mouse.x = (e.clientX / window.innerWidth - 0.5) * 2
            mouse.y = (e.clientY / window.innerHeight - 0.5) * 2
        }
        window.addEventListener('mousemove', onMouseMove)

        const onResize = () => {
            if (!container) return
            camera.aspect = container.clientWidth / container.clientHeight
            camera.updateProjectionMatrix()
            renderer.setSize(container.clientWidth, container.clientHeight)
        }
        window.addEventListener('resize', onResize)

        let animationFrameId
        const clock = new THREE.Clock()

        const animate = () => {
            const t = clock.getElapsedTime()

            // Subtle wave ripple across the grid
            for (let i = 0; i < posAttr.count; i++) {
                const x = posAttr.getX(i)
                const y = posAttr.getY(i)
                const wave = Math.sin(x * 0.45 + t * 0.7) * Math.cos(y * 0.45 + t * 0.5) * 0.28
                posAttr.setZ(i, baseZ[i] + wave)
            }
            posAttr.needsUpdate = true

            // Smooth camera drift toward cursor
            camera.position.x += (mouse.x * 0.6 - camera.position.x) * 0.03
            camera.position.y += (2.2 - mouse.y * 0.35 - camera.position.y) * 0.03
            camera.lookAt(0, -0.4, 0)

            renderer.render(scene, camera)
            animationFrameId = requestAnimationFrame(animate)
        }
        animate()

        return () => {
            cancelAnimationFrame(animationFrameId)
            window.removeEventListener('mousemove', onMouseMove)
            window.removeEventListener('resize', onResize)
            planeGeo.dispose()
            planeMat.dispose()
            pointsMat.dispose()
            renderer.dispose()
            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement)
            }
        }
    }, [])

    // 2. GSAP Staggered Entrance
    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

            tl.from('.hero-reveal', {
                y: 28,
                opacity: 0,
                duration: 0.75,
                stagger: 0.09,
            })
                .from(
                    '.hero-card',
                    {
                        y: 24,
                        opacity: 0,
                        duration: 0.85,
                    },
                    '-=0.5'
                )
                .from(
                    '.hero-code-card',
                    {
                        x: -20,
                        opacity: 0,
                        duration: 0.7,
                    },
                    '-=0.4'
                )
        }, heroRef)

        return () => ctx.revert()
    }, [])

    // 3. Subtle 3D Tilt on Right Visual Group
    const handleCardMove = (e) => {
        const card = cardRef.current
        if (!card) return
        const rect = card.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5

        gsap.to(card, {
            rotateY: x * 10,
            rotateX: -y * 10,
            transformPerspective: 1000,
            duration: 0.4,
            ease: 'power2.out',
        })
    }

    const handleCardLeave = () => {
        gsap.to(cardRef.current, {
            rotateY: 0,
            rotateX: 0,
            duration: 0.6,
            ease: 'power3.out',
        })
    }

    return (
        <section
            id='hero'
            ref={heroRef}
            className='relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a] text-zinc-100 py-20 px-4 sm:px-6 lg:px-8'
        >
            {/* Three.js Wireframe Grid Canvas */}
            <div ref={canvasRef} className='pointer-events-none absolute inset-0 z-0' />

            {/* Top Vignette to keep text crisp */}
            <div className='pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a] z-0' />

            <div className='relative z-10 w-full max-w-[1180px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center'>
                
                {/* Left Column: Engineering Identity & CTAs */}
                <div className='lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 order-2 lg:order-1'>
                    
                    {/* Terminal Breadcrumb */}
                    <div className='hero-reveal inline-flex items-center gap-2.5 px-3 py-1.5 rounded-md bg-zinc-900/90 border border-zinc-800 text-xs font-mono text-zinc-400'>
                        <span className='h-2 w-2 rounded-full bg-amber-500'></span>
                        <span>~/yash-yadav</span>
                        <span className='text-zinc-600'>/</span>
                        <span className='text-zinc-200'>software-engineer</span>
                    </div>

                    {/* Display Headline */}
                    <div className='hero-reveal space-y-2'>
                        <h1 className='text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.08] text-zinc-50'>
                            Yash Yadav
                        </h1>
                        <p className='text-xl sm:text-2xl md:text-3xl font-normal text-zinc-400 tracking-tight'>
                            Full-Stack & React Native Developer<span className='text-amber-500'>.</span>
                        </p>
                    </div>

                    {/* Grounded Engineering Summary */}
                    <p className='hero-reveal text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl'>
                        I build end-to-end web platforms, cross-platform mobile apps, and real-time backend systems—from responsive UIs in React & React Native to scalable APIs with Node.js, SQL/NoSQL, Redis, and AWS.
                    </p>

                    {/* Action Buttons */}
                    <div className='hero-reveal flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto pt-1'>
                        <Link
                            to='projects'
                            smooth={true}
                            duration={500}
                            className='group w-full sm:w-auto px-6 py-3 rounded-lg bg-zinc-100 text-zinc-950 font-medium text-sm flex items-center justify-center gap-2.5 hover:bg-amber-400 transition-colors duration-200 cursor-pointer'
                        >
                            Explore Projects
                            <i className='fa-solid fa-arrow-right text-xs transition-transform duration-200 group-hover:translate-x-1'></i>
                        </Link>

                        <button
                            onClick={() => window.open(links.resume, '_blank')}
                            className='group w-full sm:w-auto px-6 py-3 rounded-lg bg-zinc-900/90 border border-zinc-800 text-zinc-200 font-mono text-sm flex items-center justify-center gap-2.5 hover:border-zinc-600 hover:bg-zinc-800/80 transition-colors duration-200 cursor-pointer'
                        >
                            <i className='fa-regular fa-file-lines text-amber-500'></i>
                            resume.pdf
                        </button>
                    </div>

                    {/* Engineering Credentials Strip */}
                    <div className='hero-reveal grid grid-cols-3 gap-4 pt-6 border-t border-zinc-800/80 w-full max-w-lg text-left'>
                        <div>
                            <p className='text-xs font-mono text-zinc-500 uppercase'>Experience</p>
                            <p className='text-sm sm:text-base font-medium text-zinc-200 mt-0.5'>1+ Yr Prod</p>
                        </div>
                        <div>
                            <p className='text-xs font-mono text-zinc-500 uppercase'>Core Stack</p>
                            <p className='text-sm sm:text-base font-medium text-zinc-200 mt-0.5'>MERN & RN</p>
                        </div>
                        <div>
                            <p className='text-xs font-mono text-zinc-500 uppercase'>Systems</p>
                            <p className='text-sm sm:text-base font-medium text-zinc-200 mt-0.5'>AWS · Redis</p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Portrait + IDE Config Card */}
                <div className='lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2'>
                    <div
                        ref={cardRef}
                        onMouseMove={handleCardMove}
                        onMouseLeave={handleCardLeave}
                        className='hero-card relative w-full max-w-[330px] sm:max-w-[380px] will-change-transform'
                    >
                        {/* Clean Monochrome Portrait Frame */}
                        <div className='rounded-2xl bg-zinc-900/80 border border-zinc-800 p-2 shadow-2xl backdrop-blur-md'>
                            <div className='relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-zinc-950'>
                                <img
                                    src={profileImage}
                                    alt='Yash Yadav'
                                    className='w-full h-full object-cover object-center contrast-[1.03] grayscale-[20%] hover:grayscale-0 transition-all duration-500'
                                />
                                <div className='absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80' />
                            </div>
                        </div>

                        {/* Overlapping IDE Code Card */}
                        <div className='hero-code-card mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-10 w-full sm:w-[290px] rounded-xl bg-[#111113]/95 border border-zinc-800 shadow-2xl backdrop-blur-xl overflow-hidden'>
                            {/* Editor Header */}
                            <div className='flex items-center justify-between px-3.5 py-2 border-b border-zinc-800/90 bg-zinc-900/60'>
                                <div className='flex items-center gap-1.5'>
                                    <span className='w-2.5 h-2.5 rounded-full bg-zinc-700'></span>
                                    <span className='w-2.5 h-2.5 rounded-full bg-zinc-700'></span>
                                    <span className='w-2.5 h-2.5 rounded-full bg-zinc-700'></span>
                                </div>
                                <span className='text-[11px] font-mono text-zinc-400'>engineer.ts</span>
                            </div>

                            {/* Code Body */}
                            <pre className='p-3.5 text-[11px] sm:text-xs font-mono leading-relaxed text-zinc-300 overflow-x-auto'>
                                <code>
                                    <span className='text-zinc-500'>const</span>{' '}
                                    <span className='text-amber-400'>dev</span> = {'{\n'}
                                    {'  '}stack: [<span className='text-zinc-100'>'TS'</span>, <span className='text-zinc-100'>'React'</span>, <span className='text-zinc-100'>'Node'</span>,<span className='text-zinc-100'>'C++'</span>],{'\n'}
                                    {'  '}mobile: <span className='text-zinc-100'>'React Native'</span>,{'\n'}
                                    {'  '}infra: [<span className='text-zinc-100'>'Docker'</span>, <span className='text-zinc-100'>'AWS'</span>, <span className='text-zinc-100'>'Redis'</span>],{'\n'}
                                    {'  '}focus: <span className='text-amber-400'>'Real-time & Scale'</span>{'\n'}
                                    {'}'}
                                </code>
                            </pre>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Hero