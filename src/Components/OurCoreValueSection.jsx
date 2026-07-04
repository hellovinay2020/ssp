import { IoSchool, IoInformationCircle, IoHeart, IoPeople, IoShieldCheckmark, IoBulb } from 'react-icons/io5'

const values = [
    {
        title: 'Education For All',
        description: 'We believe every child has the right to quality education and equal opportunities to succeed in life.',
        tone: 'orange',
        icon: <IoSchool />,
    },
    {
        title: 'Character & Sanskar',
        description: 'We focus on building strong character, moral values, and discipline to create responsible citizens.',
        tone: 'blue',
        icon: <IoInformationCircle />,
    },
    {
        title: 'Compassion & Respect',
        description: 'We treat everyone with kindness, empathy, and respect, fostering a safe and inclusive environment.',
        tone: 'green',
        icon: <IoHeart />,
    },
    {
        title: 'Community & Collaboration',
        description: 'We work together with communities, parents, volunteers, and partners to create a lasting impact.',
        tone: 'violet',
        icon: <IoPeople />,
    },
    {
        title: 'Integrity & Transparency',
        description: 'We are committed to honesty, accountability, and transparency in everything we do.',
        tone: 'amber',
        icon: <IoShieldCheckmark />,
    },
    {
        title: 'Innovation & Excellence',
        description: 'We embrace new ideas and best practices to continuously improve our programs and outcomes.',
        tone: 'pink',
        icon: <IoBulb />,
    },
]

export default function OurCoreValueSection() {
    return (
        <section className="core-values-section" aria-label="Our core values">
            <div className="core-values-shell">
                <p className="core-values-kicker">OUR CORE VALUES</p>
                <h2>Values That Guide Everything We Do</h2>
                <p className="core-values-subtitle">
                    At Sanskriti Sanskar Pathshala, our core values are the foundation of our mission.
                    <br />
                    They inspire our actions, shape our programs, and define our commitment to every child and community we serve.
                </p>

                <div className="core-values-grid">
                    {values.map((value) => (
                        <article className="core-value-card" key={value.title}>
                            <div className={`core-value-icon core-value-icon-${value.tone}`}>
                                {value.icon}
                            </div>
                            <h3>{value.title}</h3>
                            <p>{value.description}</p>
                        </article>
                    ))}
                </div>

                <div className="core-values-banner">
                    <div className="core-values-banner-left">
                        <span className="core-values-banner-mark" aria-hidden="true">
                            <svg viewBox="0 0 24 24">
                                <path d="M12 21.35 10.55 20C5.4 15.36 2 12.28 2 8.5A5.5 5.5 0 0 1 7.5 3 6.17 6.17 0 0 1 12 5.09 6.17 6.17 0 0 1 16.5 3 5.5 5.5 0 0 1 22 8.5c0 3.78-3.4 6.86-8.55 11.5L12 21.35Z" />
                            </svg>
                        </span>
                        <p>
                            These values are not just words — they are the promise we keep every day for the children, families,
                            and communities we serve.
                        </p>
                    </div>

                    <div className="core-values-banner-illustration" aria-hidden="true">
                        <svg viewBox="0 0 260 90">
                            <g fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M10 72c16-18 28-25 40-25 10 0 15 6 20 12 5-6 10-12 20-12 12 0 24 7 40 25" />
                                <circle cx="35" cy="35" r="10" />
                                <circle cx="70" cy="30" r="10" />
                                <circle cx="105" cy="35" r="10" />
                                <circle cx="140" cy="30" r="10" />
                                <circle cx="175" cy="35" r="10" />
                                <circle cx="210" cy="30" r="10" />
                                <path d="M25 42v18M60 40v20M95 42v18M130 40v20M165 42v18M200 40v20" />
                                <path d="M22 70c4-8 8-10 13-10s9 2 13 10M57 70c4-8 8-10 13-10s9 2 13 10M92 70c4-8 8-10 13-10s9 2 13 10M127 70c4-8 8-10 13-10s9 2 13 10M162 70c4-8 8-10 13-10s9 2 13 10M197 70c4-8 8-10 13-10s9 2 13 10" />
                            </g>
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    )
}
