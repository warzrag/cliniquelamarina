import React from 'react'
import Layout from '../components/layout/Layout'
import Hero from '../components/ui/Hero'
import About from '../components/sections/About'
import Services from '../components/sections/Services'
import Testimonials from '../components/sections/Testimonials'
import CTA from '../components/sections/CTA'

const HomePage = () => {
  const heroImages = [
    '/images/Photo-7698.jpg',
    '/images/Photo-7701.jpg',
    '/images/Photo-7706.jpg',
    '/images/Photo-7707.jpg',
  ]

  return (
    <Layout>
      <Hero
        title="Centre de Médecine Esthétique L'Isle-Adam"
        subtitle="Révélez votre beauté naturelle avec nos soins d'exception"
        images={heroImages}
        height="full"
        ctaText="Découvrir nos soins"
        ctaHref="#services"
      />
      
      <About />
      
      <div id="services">
        <Services />
      </div>
      
      <Testimonials />
      
      <CTA />
    </Layout>
  )
}

export default HomePage