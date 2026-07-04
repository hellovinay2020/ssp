import React, { useCallback, useEffect, useRef, useState } from 'react'
import { IoChevronBack, IoChevronForward } from 'react-icons/io5'

const partners = [
    { name: 'Reliance Foundation', tone: 'gold', icon: 'R' },
    { name: 'TATA TRUSTS', tone: 'navy', icon: 'T' },
    { name: 'HDFC BANK', tone: 'red', icon: 'H' },
    { name: 'Vedanta', tone: 'green', icon: 'V', subtitle: 'transforming for good' },
    { name: 'Adani Foundation', tone: 'blue', icon: 'A' },
    { name: 'भारत सरकार', tone: 'gray', icon: 'S', subtitle: 'Government of India' },
    { name: 'SBI', tone: 'blue-dark', icon: 'S', subtitle: 'State Bank of India' },
    { name: 'Infosys', tone: 'blue-light', icon: 'I', subtitle: 'Navigate your next' },
    { name: 'Microsoft', tone: 'blue', icon: 'M' },
    { name: 'Google.org', tone: 'green', icon: 'G' },
    { name: 'Amazon Smile', tone: 'gold', icon: 'A' },
    { name: 'Wipro', tone: 'green', icon: 'W' },
]

const VISIBLE = 4

export default function OurPartnersSection() {
    const [start, setStart] = useState(0)
    const timerRef = useRef(null)

    const maxStart = Math.max(0, partners.length - VISIBLE)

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
        <section className="partners-section" aria-label="Our partners and supporters">
            <div className="partners-shell">
                <div className="partners-content">
                    <div className="partners-header">
                        <div>
                            <p className="partners-kicker">OUR PARTNERS &amp; SUPPORTERS</p>
                            <p className="partners-subtitle">Together, we create a greater impact</p>
                        </div>
                        <div className="partners-nav-btns">
                            <button className="partners-arrow partners-arrow-left" type="button" aria-label="Previous partners" onClick={() => handleNav(goPrev)} disabled={start === 0}>
                                <IoChevronBack />
                            </button>
                            <button className="partners-arrow partners-arrow-right" type="button" aria-label="Next partners" onClick={() => handleNav(goNext)} disabled={start >= maxStart}>
                                <IoChevronForward />
                            </button>
                        </div>
                    </div>

                    <div className="partners-track-wrap">
                        <div className="partners-track" style={{ transform: `translateX(-${start * (100 / VISIBLE)}%)` }}>
                            {partners.map((partner) => (
                                <article className="partner-card" key={partner.name}>
                                    <div className={`partner-mark partner-mark-${partner.tone}`}>{partner.icon}</div>
                                    <div className="partner-copy">
                                        <h3>{partner.name}</h3>
                                        {partner.subtitle ? <p>{partner.subtitle}</p> : null}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
