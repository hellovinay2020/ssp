import React, { useState } from 'react'

const navItems = [
    { label: 'Home', active: true, icon: true },
    {
        label: 'About Us', hasDropdown: true,
        children: ['Our Story', 'Vision & Mission', 'Founder Message', 'Team', 'Advisory Board', 'Partners', 'Annual Reports', 'Financial Transparency', 'FAQ']
    },
    {
        label: 'Programs', hasDropdown: true,
        children: ['Free Education', 'Women Education', 'Skill Development', 'Digital Literacy', 'Scholarship Program']
    },
    {
        label: 'Our Impact', hasDropdown: true,
        children: ['Students Educated', 'Villages Covered', 'Volunteers', 'Success Stories']
    },
    {
        label: 'Events & Media', hasDropdown: true,
        children: ['Upcoming Event', 'Complete Past Event', 'Gallery Photos', 'Gallery Videos', 'Blog']
    },
    {
        label: 'Get Involved', hasDropdown: true,
        children: ['Careers', 'Volunteer with Us', 'Become Volunteer', 'Internship']
    },
    { label: 'Certificates' },
    { label: 'Contact Us' },
]

export default function NavbarSection() {
    const [menuOpen, setMenuOpen] = useState(false)
    const [openDropdown, setOpenDropdown] = useState(null)

    function toggleMenu() {
        setMenuOpen((prev) => !prev)
        setOpenDropdown(null)
    }

    function toggleDropdown(label) {
        setOpenDropdown((prev) => (prev === label ? null : label))
    }

    function closeMenu() {
        setMenuOpen(false)
        setOpenDropdown(null)
    }

    return (
        <nav className={`main-navbar${menuOpen ? ' main-navbar--open' : ''}`} aria-label="Primary navigation">
            <div className="main-navbar-shell">
                <button className="main-navbar-toggle" type="button" aria-label="Toggle navigation menu" onClick={toggleMenu}>
                    <span className="main-navbar-toggle-bar" />
                    <span className="main-navbar-toggle-bar" />
                    <span className="main-navbar-toggle-bar" />
                </button>

                <ul className={`main-navbar-menu${menuOpen ? ' is-visible' : ''}`}>
                    {navItems.map((item) => (
                        <li key={item.label} className={`${item.children ? 'has-dropdown' : ''}${openDropdown === item.label ? ' dropdown-open' : ''}`}>
                            <a className={`main-navbar-link${item.active ? ' is-active' : ''}`} href="/" onClick={item.children ? (e) => { e.preventDefault(); toggleDropdown(item.label) } : closeMenu}>
                                {item.icon ? (
                                    <svg className="main-navbar-home-icon" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M12 3 2.5 11H5v9h5v-6h4v6h5v-9h2.5L12 3Z" />
                                    </svg>
                                ) : null}
                                <span>{item.label}</span>
                                {item.children ? (
                                    <svg className="main-navbar-chevron" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="m7 9 5 5 5-5Z" />
                                    </svg>
                                ) : null}
                            </a>
                            {item.children ? (
                                <ul className="main-navbar-dropdown">
                                    {item.children.map((child) => (
                                        <li key={child}>
                                            <a className="main-navbar-dropdown-link" href="/" onClick={closeMenu}>
                                                <span>{child}</span>
                                                <span className="dropdown-arrow">&gt;</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            ) : null}
                        </li>
                    ))}
                </ul>

                <div className="main-navbar-btns">
                    <a className="main-navbar-donate" href="/">
                        <span>Apply Now</span>
                    </a>
                    <a className="main-navbar-member" href="/">
                        <svg className="main-navbar-member-icon" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-4.42 0-8 2.24-8 5v3h16v-3c0-2.76-3.58-5-8-5Z" />
                        </svg>
                        <span>Join Us </span>
                    </a>
                </div>
            </div>
        </nav>
    )
}
