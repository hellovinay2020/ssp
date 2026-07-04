import React, { useState, useEffect, useRef } from 'react'

const counters = [
    {
        value: '50,000+',
        target: 50000,
        label: 'Students Educated',
        tone: 'amber',
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2 1 8l11 6 9-4.91V17h2V8L12 2Zm-6 9.27V14a6 6 0 0 0 12 0v-2.73l-6 3.27-6-3.27Z" />
            </svg>
        ),
    },
    {
        value: '5,000+',
        target: 5000,
        label: 'Volunteers',
        tone: 'blue',
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M16 11c1.66 0 3-1.57 3-3.5S17.66 4 16 4s-3 1.57-3 3.5S14.34 11 16 11Zm-8 0c1.66 0 3-1.57 3-3.5S9.66 4 8 4 5 5.57 5 7.5 6.34 11 8 11Zm0 2c-2.67 0-8 1.34-8 4v3h8v-3c0-.93.22-1.78.61-2.53C8.44 14.15 8.21 14 8 14Zm8 0c-.21 0-.44.15-.61.47.39.75.61 1.6.61 2.53v3h8v-3c0-2.66-5.33-4-8-4Z" />
            </svg>
        ),
    },
    {
        value: '75+',
        target: 75,
        label: 'Villages Reached',
        tone: 'coral',
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.25A2.25 2.25 0 1 1 12 6.75a2.25 2.25 0 0 1 0 4.5Z" />
            </svg>
        ),
    },
    {
        value: '120+',
        target: 120,
        label: 'Learning Centers',
        tone: 'green',
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm1 4v10h12V7H6Zm2 2h8v2H8V9Zm0 4h6v2H8v-2Z" />
            </svg>
        ),
    },
    {
        value: '28+',
        target: 28,
        label: 'Years of Service',
        tone: 'gold',
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7Zm0 3a4 4 0 1 0 4 4 4 4 0 0 0-4-4Zm-1 2h2v3.17l2.24 1.3-1 1.73L11 11.33V7Z" />
            </svg>
        ),
    },
    {
        value: '150+',
        target: 150,
        label: 'Ongoing Projects',
        tone: 'violet',
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 2h8v2h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3V2Zm6 4H10V4h4v2Zm-7 4h10v2H7v-2Zm0 4h7v2H7v-2Z" />
            </svg>
        ),
    },
]

function formatCounter(num) {
    if (num >= 1000) return num.toLocaleString('en-IN')
    return String(num)
}

function AnimatedCounter({ value, target }) {
    const [count, setCount] = useState(0)
    const [visible, setVisible] = useState(false)
    const ref = useRef(null)
    const suffix = value.replace(/[\d,]/g, '')
    const hasComma = value.includes(',')

    useEffect(() => {
        const el = ref.current
        if (!el) return
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.3 }
        )
        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        if (!visible) return
        let frame
        const duration = 2000
        const start = performance.now()

        function animate(now) {
            const elapsed = now - start
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.round(eased * target))
            if (progress < 1) frame = requestAnimationFrame(animate)
        }

        frame = requestAnimationFrame(animate)
        return () => cancelAnimationFrame(frame)
    }, [visible, target])

    const display = hasComma ? formatCounter(count) : String(count)

    return <span ref={ref}>{display}{suffix}</span>
}

export default function CounterSection() {
    return (
        <section className="counter-section" aria-label="Impact counters">
            <div className="counter-shell">
                {counters.map((counter) => (
                    <article className="counter-item" key={counter.label}>
                        <span className={`counter-icon counter-icon-${counter.tone}`}>{counter.icon}</span>
                        <div>
                            <p className="counter-value">
                                <AnimatedCounter value={counter.value} target={counter.target} />
                            </p>
                            <p className="counter-label">{counter.label}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}
