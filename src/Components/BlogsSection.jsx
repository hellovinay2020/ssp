import React, { useCallback, useEffect, useRef, useState } from 'react'
import { IoChevronBack, IoChevronForward } from 'react-icons/io5'

const blogs = [
    {
        category: 'Education',
        date: '20 May, 2025',
        title: 'The Importance of Value Education in Child Development',
        image:
            'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80',
        tone: 'blue',
    },
    {
        category: 'Success Story',
        date: '18 May, 2025',
        title: "How a Scholarship Changed Rohit's Life",
        image:
            'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
        tone: 'green',
    },
    {
        category: 'Events',
        date: '15 May, 2025',
        title: 'Women Empowerment Workshop Empowering Communities',
        image:
            'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80',
        tone: 'violet',
    },
    {
        category: 'Health',
        date: '10 May, 2025',
        title: 'Health & Hygiene Awareness Program in Rural Areas',
        image:
            'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80',
        tone: 'orange',
    },
    {
        category: 'Community',
        date: '5 May, 2025',
        title: 'Building Stronger Communities Through Education',
        image:
            'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=900&q=80',
        tone: 'blue',
    },
    {
        category: 'Volunteer',
        date: '28 Apr, 2025',
        title: 'How Volunteers Are Making a Difference Every Day',
        image:
            'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80',
        tone: 'green',
    },
]

const VISIBLE = 4

export default function BlogsSection() {
    const [start, setStart] = useState(0)
    const timerRef = useRef(null)

    const maxStart = Math.max(0, blogs.length - VISIBLE)

    const goPrev = useCallback(() => {
        setStart((s) => Math.max(0, s - 1))
    }, [])

    const goNext = useCallback(() => {
        setStart((s) => Math.min(maxStart, s + 1))
    }, [maxStart])

    useEffect(() => {
        timerRef.current = setInterval(goNext, 4000)
        return () => clearInterval(timerRef.current)
    }, [goNext])

    const handleNav = (fn) => {
        clearInterval(timerRef.current)
        fn()
        timerRef.current = setInterval(goNext, 4000)
    }

    return (
        <section className="blogs-section" aria-label="Latest from our blog">
            <div className="blogs-shell">
                <div className="blogs-header">
                    <div className="blogs-title-wrap">
                        <span className="blogs-line" aria-hidden="true" />
                        <h2>LATEST FROM OUR BLOG</h2>
                    </div>

                    <div className="blogs-header-right">
                        <a className="blogs-view-all" href="/">
                            <span>View All Blogs</span>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M13.5 5 12.1 6.4 16.7 11H4v2h12.7l-4.6 4.6L13.5 19 20 12.5 13.5 5Z" />
                            </svg>
                        </a>

                        <div className="blogs-nav">
                            <button className="blogs-nav-btn" type="button" aria-label="Previous" onClick={() => handleNav(goPrev)} disabled={start === 0}>
                                <IoChevronBack />
                            </button>
                            <button className="blogs-nav-btn" type="button" aria-label="Next" onClick={() => handleNav(goNext)} disabled={start >= maxStart}>
                                <IoChevronForward />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="blogs-track-wrap">
                    <div className="blogs-track" style={{ transform: `translateX(-${start * (100 / VISIBLE)}%)` }}>
                        {blogs.map((blog) => (
                            <article className="blog-card" key={blog.title}>
                                <div className="blog-image-wrap">
                                    <img className="blog-image" src={blog.image} alt={blog.title} />
                                </div>

                                <div className="blog-card-body">
                                    <div className="blog-meta-row">
                                        <span className={`blog-category blog-category-${blog.tone}`}>{blog.category}</span>
                                        <span className="blog-date">{blog.date}</span>
                                    </div>

                                    <h3>{blog.title}</h3>

                                    <a className="blog-read-more" href="/">
                                        Read More
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="M13.5 5 12.1 6.4 16.7 11H4v2h12.7l-4.6 4.6L13.5 19 20 12.5 13.5 5Z" />
                                        </svg>
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
