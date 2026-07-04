import React, { useCallback, useEffect, useRef, useState } from 'react'
import { IoChevronBack, IoChevronForward } from 'react-icons/io5'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'

const testimonials = [
    {
        name: 'Neha Sharma',
        role: 'Parent',
        quote:
            'Sanskriti Sanskar Pathshala is doing a fantastic job in providing quality education in rural areas. Proud to be associated with them.',
        image:
            'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
    },
    {
        name: 'Rajesh Kumar',
        role: 'Teacher',
        quote:
            "I have seen incredible change in my students' confidence and values. Thank you for making such efforts!",
        image:
            'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    },
    {
        name: 'Amit Verma',
        role: 'Donor',
        quote:
            'Their transparency and dedication in social work inspire us to support their mission for children\'s future.',
        image:
            'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    },
    {
        name: 'Suman Devi',
        role: 'Community Leader',
        quote:
            'The impact of this organisation in our village is remarkable. Children who never dreamed of school are now thriving.',
        image:
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    },
    {
        name: 'Vikram Singh',
        role: 'Alumni',
        quote:
            'I am a product of this pathshala. Today I stand as an engineer because someone believed in educating the underprivileged.',
        image:
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    },
]

const VISIBLE = 3

export default function TestimonialsSection() {
    const [start, setStart] = useState(0)
    const timerRef = useRef(null)

    const maxStart = Math.max(0, testimonials.length - VISIBLE)

    const goPrev = useCallback(() => {
        setStart((s) => Math.max(0, s - 1))
    }, [])

    const goNext = useCallback(() => {
        setStart((s) => Math.min(maxStart, s + 1))
    }, [maxStart])

    useEffect(() => {
        timerRef.current = setInterval(goNext, 4500)
        return () => clearInterval(timerRef.current)
    }, [goNext])

    const handleNav = (fn) => {
        clearInterval(timerRef.current)
        fn()
        timerRef.current = setInterval(goNext, 4500)
    }

    return (
        <section className="testimonials-section" aria-label="What people say about us">
            <div className="testimonials-shell">
                <div className="testimonials-header">
                    <div className="testimonials-title-wrap" style={{ justifyContent: 'center' }}>
                        <div class="certificates-heading"><span class="certificates-heading-line" aria-hidden="true"></span><p class="certificates-kicker">OUR CERTIFICATES &amp; REGISTRATIONS</p><span class="certificates-heading-line" aria-hidden="true"></span></div>
                    </div>

                    <div className="testimonials-header-right">
                        <a className="testimonials-view-all" href="/">
                            <span>View All</span>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M13.5 5 12.1 6.4 16.7 11H4v2h12.7l-4.6 4.6L13.5 19 20 12.5 13.5 5Z" />
                            </svg>
                        </a>

                        <div className="testimonials-nav">
                            <button className="testimonials-nav-btn" type="button" aria-label="Previous" onClick={() => handleNav(goPrev)} disabled={start === 0}>
                                <IoChevronBack />
                            </button>
                            <button className="testimonials-nav-btn" type="button" aria-label="Next" onClick={() => handleNav(goNext)} disabled={start >= maxStart}>
                                <IoChevronForward />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="testimonials-track-wrap">
                    <div className="testimonials-track" style={{ transform: `translateX(-${start * (100 / VISIBLE)}%)` }}>
                        {testimonials.map((testimonial) => (
                            <article className="testimonial-card" key={testimonial.name}>
                                <FaQuoteLeft className="testimonial-quote-icon" />
                                <div className="testimonial-avatar-wrap">
                                    <img className="testimonial-avatar" src={testimonial.image} alt={testimonial.name} />
                                </div>

                                <p className="testimonial-quote">{testimonial.quote}</p>

                                <div className="testimonial-author">
                                    <h3>{testimonial.name}</h3>
                                    <p>{testimonial.role}</p>
                                </div>

                                <div className="testimonial-stars" aria-label="5 star rating">
                                    <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
