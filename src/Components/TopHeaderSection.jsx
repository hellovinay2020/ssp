import React from 'react'
import { FaFacebookF, FaInstagram, FaYoutube, FaTwitter, FaLinkedinIn } from 'react-icons/fa'

const contactItems = [
    {
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm8 7L4.5 7.5V8l7.5 5 7.5-5v-.5L12 12Z" />
            </svg>
        ),
        text: 'infosspoffice@gmail.com',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.62 10.79a15.53 15.53 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.36 11.36 0 0 0 3.56.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A16 16 0 0 1 3 5a1 1 0 0 1 1-1h3.49a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.56 1 1 0 0 1-.24 1.02l-1.2 1.21Z" />
            </svg>
        ),
        text: '+91 94679 09265',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2c3.86 0 7 3.14 7 7 0 4.88-5.62 10.15-6.15 10.64a1.3 1.3 0 0 1-1.7 0C10.62 19.15 5 13.88 5 9c0-3.86 3.14-7 7-7Zm0 9.25A2.25 2.25 0 1 0 12 6.75a2.25 2.25 0 0 0 0 4.5Z" />
            </svg>
        ),
        text: 'Adarsh Gram, India',
    },
]

const stats = [
    {
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2 1 8l11 6 9-4.91V17h2V8L12 2Zm-6 9.27V14a6 6 0 0 0 12 0v-2.73l-6 3.27-6-3.27Z" />
            </svg>
        ),
        title: 'Educating Children',
        subtitle: 'Since 1997',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M16 11c1.66 0 3-1.57 3-3.5S17.66 4 16 4s-3 1.57-3 3.5S14.34 11 16 11Zm-8 0c1.66 0 3-1.57 3-3.5S9.66 4 8 4 5 5.57 5 7.5 6.34 11 8 11Zm0 2c-2.67 0-8 1.34-8 4v3h8v-3c0-.93.22-1.78.61-2.53C8.44 14.15 8.21 14 8 14Zm8 0c-.21 0-.44.15-.61.47.39.75.61 1.6.61 2.53v3h8v-3c0-2.66-5.33-4-8-4Zm0-2c.51 0 1.07.03 1.67.1A4.6 4.6 0 0 1 16 11c-.86 0-1.65-.24-2.34-.66.45-.53.74-1.2.74-1.91 0-.17-.02-.34-.05-.5.55.08 1.1.07 1.65.07Z" />
            </svg>
        ),
        title: '50,000+ Students',
        subtitle: 'Empowered',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.25A2.25 2.25 0 1 1 12 6.75a2.25 2.25 0 0 1 0 4.5Z" />
            </svg>
        ),
        title: '75+ Villages',
        subtitle: 'Reached',
    },
]

const socialLinks = [
    { label: 'Facebook', icon: FaFacebookF, className: 'facebook' },
    { label: 'Instagram', icon: FaInstagram, className: 'instagram' },
    { label: 'YouTube', icon: FaYoutube, className: 'youtube' },
    { label: 'Twitter', icon: FaTwitter, className: 'twitter' },
    { label: 'LinkedIn', icon: FaLinkedinIn, className: 'linkedin' },
]

function ContactIcon({ children }) {
    return <span className="th-icon">{children}</span>
}

export default function TopHeaderSection() {
    return (
        <header className="top-header-section">
            <div className="top-header-strip">
                <div className="top-header-shell top-header-strip-inner">
                    <div className="top-header-contact">
                        {contactItems.slice(0, 2).map((item) => (
                            <div className="top-header-contact-item" key={item.text}>
                                <ContactIcon>{item.icon}</ContactIcon>
                                <span>{item.text}</span>
                            </div>
                        ))}
                    </div>

                    <div className="top-header-actions">
                        <div className="top-header-contact-item top-header-addr-item">
                            <ContactIcon>{contactItems[2].icon}</ContactIcon>
                            <span>{contactItems[2].text}</span>
                        </div>
                        <button className="top-header-language" type="button">
                            <span>हिंदी</span>
                            <span className="top-header-divider">|</span>
                            <span>English</span>
                        </button>
                        <button className="top-header-volunteer" type="button">
                            <span className="top-header-user-icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24">
                                    <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-4.42 0-8 2.24-8 5v3h16v-3c0-2.76-3.58-5-8-5Z" />
                                </svg>
                            </span>
                            <span>Admin Login</span>
                        </button>
                        <div className="top-header-socials" aria-label="Social links">
                            {socialLinks.map(({ label, icon: Icon, className }) => (
                                <a className={`top-header-social ${className}`} href="/" key={label} aria-label={label}>
                                    <Icon />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="top-header-main">
                <div className="top-header-shell top-header-main-inner">
                    <div className="top-header-brand">
                        <img className="top-header-logo" src="/logo/logo.jpeg" alt="Sanskriti Sanskar Pathshala logo" />
                        <div className="top-header-brand-text">
                            <div className="top-header-brand-line top-header-brand-line-1">SANSKRITI</div>
                            <div className="top-header-brand-line top-header-brand-line-2">
                                <span>SANSKAR</span>
                                <span className="top-header-brand-highlight">PATHSHALA</span>
                            </div>
                        </div>
                    </div>

                    <div className="top-header-stats">
                        {stats.map((stat) => (
                            <div className="top-header-stat" key={stat.title}>
                                <span className="top-header-stat-icon">{stat.icon}</span>
                                <div>
                                    <div className="top-header-stat-title">{stat.title}</div>
                                    <div className="top-header-stat-subtitle">{stat.subtitle}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="top-header-donate-wrap">
                        <button className="top-header-donate" type="button">
                            <span className="top-header-donate-heart" aria-hidden="true">♥</span>
                            Donate Now
                        </button>
                        <p>Your support changes lives</p>
                    </div>
                </div>
            </div>
        </header>
    )
}
