import React, { useState } from 'react'

const projects = [
    {
        title: 'Free Education',
        description: 'Providing free and quality education to underprivileged children.',
        tone: 'gold',
        image:
            'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80',
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3 1 8l11 5 9.5-4.32L12 3Zm0 7.28L4.83 7.5 12 4.23 19.17 7.5 12 10.28ZM4 11v4.5L12 19l8-3.5V11l-8 3.5L4 11Z" />
            </svg>
        ),
    },
    {
        title: 'Scholarship Program',
        description: 'Financial support for bright and deserving students.',
        tone: 'blue',
        image:
            'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=900&q=80',
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2 2 7l10 5 8.5-4.25V15h1.5V7L12 2Zm-5 9v3c0 2.5 2.24 4.5 5 4.5s5-2 5-4.5v-3l-5 2.5L7 11Z" />
            </svg>
        ),
    },
    {
        title: 'Skill Development',
        description: 'Vocational training and skill development for a better future.',
        tone: 'indigo',
        image:
            'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=900&q=80',
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13 3a1 1 0 0 0-2 0v1.1A7 7 0 0 0 5.1 11H4a1 1 0 0 0 0 2h1.1A7 7 0 0 0 11 18.9V20a1 1 0 0 0 2 0v-1.1A7 7 0 0 0 18.9 13H20a1 1 0 0 0 0-2h-1.1A7 7 0 0 0 13 4.1V3Zm-1 4a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
            </svg>
        ),
    },
    {
        title: 'Girls Education',
        description: 'Special focus on girls education and women empowerment.',
        tone: 'pink',
        image:
            'https://images.unsplash.com/photo-1544473244-f6895e69ad8b?auto=format&fit=crop&w=900&q=80',
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2a4 4 0 0 0-2.2 7.35V11H8v2h1.8l-.8 6h2l.3-2h1.4l.3 2h2l-.8-6H16v-2h-1.8V9.35A4 4 0 0 0 12 2Zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />
            </svg>
        ),
    },
    {
        title: 'Digital Literacy',
        description: 'Computer education and digital skills for modern world.',
        tone: 'cyan',
        image:
            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 5h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6v2h2v2H8v-2h2v-2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v8h16V7H4Z" />
            </svg>
        ),
    },
    {
        title: 'Library Project',
        description: 'Building libraries and promoting reading habits.',
        tone: 'green',
        image:
            'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80',
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 4h2v16H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm4 0h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8V4Zm2 4v2h8V8h-8Zm0 4v2h5v-2h-5Z" />
            </svg>
        ),
    },
]

export default function OurProjectSection() {
    const [slideIdx, setSlideIdx] = useState(0)

    return (
        <section className="projects-section" aria-label="Our programs">
            <div className="projects-shell">
                <div className='program'><p class="partners-kicker">OUR PROGRAM</p><p class="partners-subtitle">Together, we create a greater impact</p></div>

                <div className="projects-slider-wrap">
                    <button className="projects-slider-arrow projects-slider-arrow--left" type="button" aria-label="Previous" disabled={slideIdx === 0} onClick={() => setSlideIdx((i) => i - 1)}>
                        <svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7" /></svg>
                    </button>
                    <div className="projects-slider-track">
                        <div className="projects-slider-items" style={{ transform: `translateX(-${slideIdx * 25}%)` }}>
                            {projects.map((project) => (
                                <article className="project-card" key={project.title}>
                                    <div className="project-image-wrap">
                                        <img className="project-image" src={project.image} alt={project.title} />
                                        <span className={`project-icon project-icon-${project.tone}`}>{project.icon}</span>
                                    </div>
                                    <div className="project-card-body">
                                        <h3>{project.title}</h3>
                                        <p>{project.description}</p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                    <button className="projects-slider-arrow projects-slider-arrow--right" type="button" aria-label="Next" disabled={slideIdx >= Math.ceil(projects.length / 4) - 1} onClick={() => setSlideIdx((i) => i + 1)}>
                        <svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg>
                    </button>
                </div>

                <div className="projects-actions">
                    <a className="projects-btn" href="/">
                        View All Programs
                    </a>
                </div>
            </div>
        </section>
    )
}
