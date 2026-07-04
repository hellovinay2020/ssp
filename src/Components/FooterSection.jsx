import React from 'react'
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from 'react-icons/fa'
import { IoLocationOutline, IoCallOutline, IoMailOutline, IoTimeOutline } from 'react-icons/io5'

const quickLinks = ['Home', 'About Us', 'Our Programs', 'Our Impact', 'Events', 'Blog']
const programs = ['Free Education', 'Scholarship', 'Skill Development', 'Girls Education', 'Digital Literacy', 'Library Project']
const contactInfo = [
    { icon: IoLocationOutline, text: 'Adarsh Nagar, Village Dharmapur, Uttar Pradesh, 221001' },
    { icon: IoCallOutline, text: '+91 98765 43210' },
    { icon: IoMailOutline, text: 'info@sanskritisanskarpathshala.org' },
    { icon: IoTimeOutline, text: 'Mon - Sat: 9:00 AM - 6:00 PM' },
]
const usefulLinks = ['Certificates', 'Annual Reports', 'Financial Transparency', 'Donate', 'FAQ', 'Privacy Policy', 'Terms & Conditions']

const socialLinks = [
    { label: 'Facebook', icon: FaFacebookF, href: '#' },
    { label: 'Instagram', icon: FaInstagram, href: '#' },
    { label: 'YouTube', icon: FaYoutube, href: '#' },
    { label: 'LinkedIn', icon: FaLinkedinIn, href: '#' },
]

export default function FooterSection() {
    return (
        <footer className="footer-section" aria-label="Footer">
            <div className="footer-shell">
                <div className="footer-main">
                    <div className="footer-brand">
                        <div className="footer-brand-top">
                            <img src="/logo/logo.jpeg" alt="Sanskriti Sanskar Pathshala logo" className="footer-logo" />
                            <div>
                                <h2>SANSKRITI</h2>
                                <p>SANSKAR PATHSHALA</p>
                            </div>
                        </div>
                        <p className="footer-about">
                            We are committed to transforming lives through education, values, and community support.
                        </p>
                        <div className="footer-socials" aria-label="Social media links">
                            {socialLinks.map(({ label, icon: Icon, href }) => (
                                <a key={label} className="footer-social" href={href} aria-label={label}>
                                    <Icon />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="footer-column">
                        <h3>QUICK LINKS</h3>
                        <ul className="footer-links">
                            {quickLinks.map((item) => (
                                <li key={item}><a href="#">{item}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h3>OUR PROGRAMS</h3>
                        <ul className="footer-links">
                            {programs.map((item) => (
                                <li key={item}><a href="#">{item}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h3>USEFUL LINKS</h3>
                        <ul className="footer-links">
                            {usefulLinks.map((item) => (
                                <li key={item}><a href="#">{item}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-column footer-contact-column">
                        <h3>CONTACT INFO</h3>
                        <ul className="footer-contact-list">
                            {contactInfo.map(({ icon: Icon, text }) => (
                                <li key={text}><span className="footer-contact-icon"><Icon /></span>{text}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>Copyright © 2026 Reserved By Sanskriti Sanskar Pathshala | Design &amp; Developed By Team Axsem Softwares</p>
                </div>
            </div>
        </footer>
    )
}
