import React from 'react'
import { FaFileAlt, FaIdCard, FaCertificate, FaDonate, FaHandshake, FaLandmark, FaGlobeAsia } from 'react-icons/fa'

const certificates = [
    { title: 'NGO Registration', subtitle: 'Certificate', tone: 'green', icon: <FaFileAlt /> },
    { title: 'PAN Card', subtitle: 'AABTS1234E', tone: 'blue', icon: <FaIdCard /> },
    { title: '12A Certificate', subtitle: 'AAITS1234EE20221', tone: 'violet', icon: <FaCertificate /> },
    { title: '80G Certificate', subtitle: 'AAITS1234EF20221', tone: 'orange', icon: <FaDonate /> },
    { title: 'CSR Registration', subtitle: 'CSR00001456', tone: 'green-dark', icon: <FaHandshake /> },
    { title: 'NITI Aayog Darpan', subtitle: 'UP/2022/0312510', tone: 'blue-dark', icon: <FaLandmark /> },
    { title: 'FCRA Registration', subtitle: '231661023', tone: 'pink', icon: <FaGlobeAsia /> },
]

export default function OurCertificateSection() {
    return (
        <section className="certificates-section" aria-label="Our certificates and registrations">
            <div className="certificates-shell">
                <div className="certificates-heading">
                    <span className="certificates-heading-line" aria-hidden="true" />
                    <p className="certificates-kicker">OUR CERTIFICATES &amp; REGISTRATIONS</p>
                    <span className="certificates-heading-line" aria-hidden="true" />
                </div>

                <div className="certificates-grid">
                    {certificates.map((certificate) => (
                        <article className="certificate-card" key={certificate.title}>
                            <div className={`certificate-icon certificate-icon-${certificate.tone}`}>{certificate.icon}</div>
                            <div className="certificate-copy">
                                <h3>{certificate.title}</h3>
                                <p>{certificate.subtitle}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
