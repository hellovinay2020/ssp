import React from 'react'
export default function AboutSection() {
    return (
        <section className="about-section" aria-label="About us">
            <div className="about-shell">
                <div className="about-image-wrap">
                    <img
                        className="about-image"
                        src="https://images.unsplash.com/photo-1607453998774-d533f65dac99?auto=format&fit=crop&w=1400&q=80"
                        alt="School girl in classroom"
                    />
                </div>

                <div className="about-content">
                    <p className="about-kicker">ABOUT US</p>
                    <h2>
                        <span>Empowering Children Through</span>
                        <span className="about-heading-highlight">Education & Sanskar</span>
                    </h2>

                    <p>
                        Sanskriti Sanskar Pathshala is a non-profit educational NGO dedicated to holistic development of
                        underprivileged children through quality education, moral values, and life skills.
                    </p>
                    <p>
                        Since our inception in 1997, we have been working in rural and underserved communities to create an
                        environment where every child gets equal opportunities to learn, grow, and become responsible citizens.
                    </p>

                    

                    <div className="about-actions">
                        <a className="about-btn about-btn-primary" href="/">
                            <span>Read More About Us</span>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M5 11h11.17l-3.58-3.59L14 6l6 6-6 6-1.41-1.41L16.17 13H5z" />
                            </svg>
                        </a>

                        <a className="about-btn about-btn-watch" href="/">
                            <span className="about-play-icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24">
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                            </span>
                            <span>Watch Our Story</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
