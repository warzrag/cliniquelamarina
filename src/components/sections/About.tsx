import React from 'react'
import Image from 'next/image'
import Button from '../ui/Button'

const About = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Votre Beauté, Notre Expertise
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Bienvenue à la Clinique La Marina, votre centre de référence en médecine 
                esthétique situé au cœur de L'Isle-Adam. Depuis notre création, nous nous 
                engageons à vous offrir des soins d'exception dans un cadre élégant et apaisant.
              </p>
              <p>
                Notre approche repose sur l'écoute attentive de vos besoins et la création 
                de protocoles sur-mesure. Nous utilisons les technologies les plus avancées 
                pour garantir des résultats naturels et harmonieux, tout en respectant votre 
                individualité.
              </p>
              <p>
                Dirigée par le Dr. O. Limam, notre équipe médicale hautement qualifiée met 
                son expertise à votre service pour sublimer votre beauté naturelle et vous 
                accompagner dans votre quête de bien-être.
              </p>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button href="/la-clinique" variant="primary">
                Découvrir la clinique
              </Button>
              <Button href="/contact-centre-de-medecine-esthetique" variant="secondary">
                Prendre rendez-vous
              </Button>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 relative">
            <div className="relative h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/images/Photo-7786.jpg"
                alt="Clinique La Marina"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-accent text-white p-6 rounded-lg shadow-lg max-w-xs">
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-sm">Années d'expérience en médecine esthétique</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About