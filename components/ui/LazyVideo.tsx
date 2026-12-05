'use client'

import { useEffect, useRef, type VideoHTMLAttributes } from 'react'

// Replaces <video autoPlay>: nothing is downloaded until the video is near the viewport, and it pauses when it leaves.
export default function LazyVideo(props: VideoHTMLAttributes<HTMLVideoElement>) {
    const ref = useRef<HTMLVideoElement>(null)

    useEffect(() => {
        const el = ref.current
        if (!el) return
        const io = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) el.play().catch(() => {}); else el.pause() },
            { rootMargin: '200px' },
        )
        io.observe(el)
        return () => io.disconnect()
    }, [])

    return <video ref={ref} muted loop playsInline preload="none" {...props} />
}
