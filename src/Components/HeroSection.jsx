import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'

const slides = [
    {
        titleTop: 'Educating Today,',
        titleHighlight: 'Empowering',
        titleBottom: 'Tomorrow',
        description: 'We are dedicated to providing quality education, values and skills to underprivileged children and empower them to build a better future.',
        image:
            'https://images.unsplash.com/photo-1607453998774-d533f65dac99?auto=format&fit=crop&w=1600&q=80',
    },
    {
        titleTop: 'Learning With',
        titleHighlight: 'Dignity',
        titleBottom: 'And Hope',
        description: 'Every classroom session creates confidence, curiosity and courage in children who deserve equal opportunities to thrive.',
        image:
            'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1600&q=80',
    },
    {
        titleTop: 'Building Strong',
        titleHighlight: 'Young',
        titleBottom: 'Leaders',
        description: 'From academics to life skills, we support each child with mentorship and resources for a brighter, independent tomorrow.',
        image:
            'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1600&q=80',
    },
]

export default function HeroSection() {
    const [activeIndex, setActiveIndex] = useState(0)
    const timerRef = useRef(null)

    const activeSlide = useMemo(() => slides[activeIndex], [activeIndex])

    const goTo = useCallback((index) => {
        setActiveIndex(index)
    }, [])

    const goPrevious = useCallback(() => {
        setActiveIndex((current) => (current === 0 ? slides.length - 1 : current - 1))
    }, [])

    const goNext = useCallback(() => {
        setActiveIndex((current) => (current === slides.length - 1 ? 0 : current + 1))
    }, [])

    useEffect(() => {
        timerRef.current = setInterval(goNext, 5000)
        return () => clearInterval(timerRef.current)
    }, [goNext])

    const handleInteraction = useCallback(() => {
        clearInterval(timerRef.current)
        timerRef.current = setInterval(goNext, 5000)
    }, [goNext])

    return (
        <section className="hero-section" aria-label="Hero slider">
            <div className="hero-shell">
                <div className="hero-slider">
                    {slides.map((slide, index) => (
                        <div
                            key={slide.titleTop}
                            className={`hero-slide${index === activeIndex ? ' is-active' : ''}`}
                            style={{ backgroundImage: `url(${slide.image})` }}
                        />
                    ))}
                    <div className="hero-overlay" />

                    <button className="hero-arrow hero-arrow-left" type="button" aria-label="Previous slide" onClick={() => { goPrevious(); handleInteraction() }}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M15.5 5.5 14 4l-8 8 8 8 1.5-1.5L9 12l6.5-6.5Z" />
                        </svg>
                    </button>

                    <div className="hero-content">
                        <h1>
                            <span>{activeSlide.titleTop}</span>
                            <span>
                                <span className="hero-highlight">{activeSlide.titleHighlight}</span>{' '}
                                {activeSlide.titleBottom}
                            </span>
                        </h1>
                        <p>{activeSlide.description}</p>

                        <div className="hero-actions">
                            <a className="hero-btn hero-btn-primary" href="/">
                                <span aria-hidden="true">♥</span>
                                <span>Donate Now</span>
                            </a>
                            <a className="hero-btn hero-btn-ghost" href="/">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-4.42 0-8 2.24-8 5v3h16v-3c0-2.76-3.58-5-8-5Z" />
                                </svg>
                                <span>Become a Volunteer</span>
                            </a>
                        </div>
                    </div>

                    <button className="hero-arrow hero-arrow-right" type="button" aria-label="Next slide" onClick={() => { goNext(); handleInteraction() }}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M8.5 4 7 5.5 13.5 12 7 18.5 8.5 20l8-8-8-8Z" />
                        </svg>
                    </button>

                    <div className="hero-dots" role="tablist" aria-label="Slider pagination">
                        {slides.map((slide, index) => (
                            <button
                                key={slide.titleTop}
                                className={`hero-dot${activeIndex === index ? ' is-active' : ''}`}
                                type="button"
                                onClick={() => { goTo(index); handleInteraction() }}
                                aria-label={`Go to slide ${index + 1}`}
                                aria-selected={activeIndex === index}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
