import React, { useState } from 'react'

const faqs = [
    {
        question: 'What does Sanskriti Sanskar Pathshala do?',
        answer:
            'We provide quality education, value-based learning, and support programs for underprivileged children and communities.',
    },
    {
        question: 'How can I support the organization?',
        answer:
            'You can donate, volunteer, sponsor a child, or support our programs through partnerships and CSR initiatives.',
    },
    {
        question: 'Where do your programs operate?',
        answer:
            'Our work primarily supports rural and underserved communities where access to education and resources is limited.',
    },
    {
        question: 'Can I join as a volunteer?',
        answer:
            'Yes. We welcome volunteers with different skills who can contribute time, mentoring, teaching, outreach, or support work.',
    },
    {
        question: 'Do you issue donation receipts?',
        answer:
            'Yes, donation acknowledgements and receipts are issued according to the organization’s donation process and compliance policies.',
    },
]

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState(0)

    function handleToggle(index) {
        setOpenIndex(prev => (prev === index ? -1 : index))
    }

    return (
        <section className="faq-section" aria-label="Frequently asked questions">
            <div className="faq-shell">
                <div className="faq-image-wrap">
                    <img
                        className="faq-image"
                        src="https://images.unsplash.com/photo-1607453998774-d533f65dac99?auto=format&fit=crop&w=1200&q=80"
                        alt="Children studying in a classroom"
                    />
                </div>

                <div className="faq-content">
                    <p className="faq-kicker">FREQUENTLY ASKED QUESTIONS</p>
                    <h2>Quick Answers About Our Work</h2>
                    <p className="faq-intro">
                        Find simple answers about our mission, support options, volunteer opportunities, and program reach.
                    </p>

                    <div className="faq-list">
                        {faqs.map((item, index) => (
                            <details
                                className="faq-item"
                                key={item.question}
                                open={openIndex === index}
                            >
                                <summary onClick={e => { e.preventDefault(); handleToggle(index) }}>
                                    <span>{item.question}</span>
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="m12 15.5-6-6 1.4-1.4 4.6 4.6 4.6-4.6 1.4 1.4-6 6Z" />
                                    </svg>
                                </summary>
                                <p>{item.answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
