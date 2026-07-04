import React from 'react'
import { IoRocket, IoEye, IoFlag, IoHeartCircle } from 'react-icons/io5'

const items = [
    {
        title: 'Our Mission',
        text: 'To provide free and holistic education to every child.',
        tone: 'orange',
        icon: <IoRocket />,
    },
    {
        title: 'Our Vision',
        text: 'A society where every child is educated, empowered and equal.',
        tone: 'blue',
        icon: <IoEye />,
    },
    {
        title: 'Our Goal',
        text: 'To build a better tomorrow through education and values.',
        tone: 'green',
        icon: <IoFlag />,
    },
    {
        title: 'Our Belief',
        text: 'Every child has potential, they just need the right guidance and support.',
        tone: 'violet',
        icon: <IoHeartCircle />,
    },
]

export default function OrganizationValues() {
    return (
        <section className="org-values-section" aria-label="Our mission, vision, goal and belief">
            <div className="org-values-shell">
                <div className="org-values-grid">
                    {items.map((item) => (
                        <article className="org-value-card" key={item.title}>
                            <div className={`org-value-icon org-value-icon-${item.tone}`}>
                                {item.icon}
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
