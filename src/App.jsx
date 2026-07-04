import React from 'react'
import TopHeaderSection from './Components/TopHeaderSection'
import NavbarSection from './Components/NavbarSection'
import HeroSection from './Components/HeroSection'
import CounterSection from './Components/CounterSection'
import AboutSection from './Components/AboutSection'
import OurCoreValueSection from './Components/OurCoreValueSection'
import OurProjectSection from './Components/OurProjectSection'
import CTASection from './Components/CTASection'
import OurPartnersSection from './Components/OurPartnersSection'
import OurCertificateSection from './Components/OurCertificateSection'
import BlogsSection from './Components/BlogsSection'
import TestimonialsSection from './Components/TestimonialsSection'
import GallerySection from './Components/GallerySection'
import FaqSection from './Components/FaqSection'
import ContactUsSection from './Components/ContactUsSection'
import FooterSection from './Components/FooterSection'
import OrganizationValues from './Components/OrganizationValues'

export default function App() {
  return (
    <div style={{ width: '100%', maxWidth: '100vw', overflowX: 'hidden' }}>
      <TopHeaderSection />
      <NavbarSection />
      <HeroSection />
      <OurCertificateSection />
      <AboutSection />
      <OrganizationValues />
      <CounterSection />
      <OurCoreValueSection />
      <OurProjectSection />
      <CTASection />
      <OurPartnersSection />
      <BlogsSection />
      <TestimonialsSection />
      <GallerySection />
      <FaqSection />
      <ContactUsSection />
      <FooterSection />
    </div>
  )
}
