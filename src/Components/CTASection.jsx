import React from 'react'

const donationOptions = [
    { amount: '₹501', label: 'Support Education' },
    { amount: '₹1001', label: 'Brighten Futures' },
    { amount: '₹2100', label: 'Empower a Child' },
    { amount: 'Other Amount', label: 'Custom Donation', accent: true },
]

export default function CTASection() {
    return (
        <section className="cta-section" aria-label="Calls to action">
            <div className="cta-shell">
                <article className="cta-card cta-card-volunteer">
                    <div className="cta-card-copy">
                        <p className="cta-eyebrow">BECOME A VOLUNTEER</p>
                        <h2>Be the Reason for Someone&apos;s Smile</h2>
                        <p className="cta-description">
                            Your time and skills can bring real change in a child&apos;s life and build a better tomorrow.
                        </p>

                        <a className="cta-button cta-button-dark" href="/">
                            Join Us as a Volunteer
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M13.5 5 12.1 6.4 16.7 11H4v2h12.7l-4.6 4.6L13.5 19 20 12.5 13.5 5Z" />
                            </svg>
                        </a>
                    </div>

                    <div className="cta-card-visual cta-card-visual-volunteer" aria-hidden="true">
                        <img
                            className="cta-card-img"
                            src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=800&q=80"
                            alt=""
                        />
                    </div>
                </article>

                <article className="cta-card cta-card-donate">
                    <div className="cta-card-copy">
                        <p className="cta-eyebrow">SUPPORT OUR MISSION</p>
                        <h2>Your Donation Can Transform Lives</h2>
                        <p className="cta-description">
                            Help us provide quality education, values, and opportunities to every child in need.
                        </p>

                        <div className="cta-donation-options">
                            {donationOptions.map((option) => (
                                <button
                                    className={`cta-amount${option.accent ? ' is-accent' : ''}`}
                                    type="button"
                                    key={option.amount}
                                >
                                    <span>{option.amount}</span>
                                    <small>{option.label}</small>
                                </button>
                            ))}
                        </div>

                        <a className="cta-button cta-button-light" href="/">
                            Donate Now
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M13.5 5 12.1 6.4 16.7 11H4v2h12.7l-4.6 4.6L13.5 19 20 12.5 13.5 5Z" />
                            </svg>
                        </a>
                    </div>

                    <div className="cta-card-visual cta-card-visual-donate" aria-hidden="true">
                        <img
                            className="cta-card-img"
                            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80"
                            alt=""
                        />
                    </div>
                </article>
            </div>
        </section>
    )
}
