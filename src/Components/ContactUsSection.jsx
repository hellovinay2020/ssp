import React from 'react'
import { IoLocationOutline, IoCallOutline, IoMailOutline, IoTimeOutline } from 'react-icons/io5'

export default function ContactUsSection() {
    return (
        <section className="contact-section" aria-label="Contact us">
            <div className="contact-shell">
                <div className="contact-header">
                    <span className="contact-line" aria-hidden="true" />
                    <h2>GET IN TOUCH</h2>
                    <p className="contact-intro">Have questions? We&apos;d love to hear from you.</p>
                </div>

                <div className="contact-layout">
                    <div className="contact-info">
                        <div className="contact-info-item">
                            <span className="contact-info-icon"><IoLocationOutline /></span>
                            <div>
                                <h4>Our Address</h4>
                                <p>123, Sanskriti Nagar, Varanasi, Uttar Pradesh 221001, India</p>
                            </div>
                        </div>
                        <div className="contact-info-item">
                            <span className="contact-info-icon"><IoCallOutline /></span>
                            <div>
                                <h4>Phone</h4>
                                <p>+91 98765 43210</p>
                            </div>
                        </div>
                        <div className="contact-info-item">
                            <span className="contact-info-icon"><IoMailOutline /></span>
                            <div>
                                <h4>Email</h4>
                                <p>hello@sanskritisanskar.org</p>
                            </div>
                        </div>
                        <div className="contact-info-item">
                            <span className="contact-info-icon"><IoTimeOutline /></span>
                            <div>
                                <h4>Working Hours</h4>
                                <p>Mon – Sat, 9:00 AM – 6:00 PM</p>
                            </div>
                        </div>
                    </div>

                    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="contact-form-row">
                            <input className="contact-input" type="text" placeholder="Your Name" required />
                            <input className="contact-input" type="email" placeholder="Email Address" required />
                        </div>
                        <div className="contact-form-row">
                            <input className="contact-input" type="tel" placeholder="Phone Number" />
                            <input className="contact-input" type="text" placeholder="Subject" />
                        </div>
                        <textarea className="contact-textarea" rows={5} placeholder="Your Message..." required />
                        <button className="contact-submit" type="submit">Send Message</button>
                    </form>
                </div>
            </div>
        </section>
    )
}
