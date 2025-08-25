import React from 'react'
import Layout from '../components/layout/Layout'
import Hero from '../components/ui/Hero'
import Image from 'next/image'
import Button from '../components/ui/Button'

const LaClinicPage = () => {
  return (
    <Layout>
      <Hero
        title="La Clinique"
        subtitle="Excellence et innovation au service de votre beauté"
        images={['/images/Photo-7789.jpg']}
        height="medium"
      />

      {/* Introduction */}
      <section className="section">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Une Référence en Médecine Esthétique
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Située au cœur de L'Isle-Adam, la Clinique La Marina est votre destination 
              privilégiée pour des soins esthétiques médicaux d'exception. Notre approche 
              allie expertise médicale, technologies de pointe et écoute attentive pour 
              vous offrir des résultats naturels et harmonieux.
            </p>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="section bg-gray-50">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Nos Valeurs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Sécurité</h3>
              <p className="text-gray-600">
                Protocoles stricts et équipements certifiés pour garantir votre sécurité 
                à chaque étape de votre parcours de soins.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Bienveillance</h3>
              <p className="text-gray-600">
                Une écoute attentive et un accompagnement personnalisé pour comprendre 
                vos besoins et réaliser vos objectifs esthétiques.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Innovation</h3>
              <p className="text-gray-600">
                Technologies de dernière génération et formations continues pour vous 
                offrir les traitements les plus avancés.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Dr. O. Limam
              </h2>
              <h3 className="text-xl text-accent mb-4">Médecin Esthétique</h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  Fort de plus de 15 années d'expérience en médecine esthétique, le Dr. Limam 
                  est reconnu pour son expertise et son approche artistique des soins esthétiques.
                </p>
                <p>
                  Diplômé en médecine esthétique et anti-âge, il se perfectionne continuellement 
                  aux dernières techniques pour offrir à ses patients des résultats naturels et 
                  durables.
                </p>
                <p>
                  Sa philosophie : sublimer la beauté naturelle de chaque patient tout en 
                  préservant l'harmonie et l'équilibre du visage et du corps.
                </p>
              </div>
              <div className="mt-6">
                <h4 className="font-semibold mb-2">Formations & Certifications :</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• Diplôme Universitaire de Médecine Esthétique</li>
                  <li>• Certification en techniques d'injection avancées</li>
                  <li>• Formation continue aux lasers médicaux</li>
                  <li>• Membre de la Société Française de Médecine Esthétique</li>
                </ul>
              </div>
            </div>
            <div className="relative h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/images/Photo-7792.jpg"
                alt="Dr. O. Limam"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Installations */}
      <section className="section bg-black text-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Nos Installations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { img: '/images/Photo-7795.jpg', title: 'Salle de consultation' },
              { img: '/images/Photo-7796.jpg', title: 'Espace de soins laser' },
              { img: '/images/Photo-7799.jpg', title: 'Salle de traitement' },
              { img: '/images/Photo-7802.jpg', title: 'Espace détente' },
              { img: '/images/Photo-7804.jpg', title: 'Accueil' },
              { img: '/images/Photo-7825.jpg', title: 'Cabinet médical' },
            ].map((item) => (
              <div key={item.title} className="relative h-64 rounded-lg overflow-hidden group">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white font-medium">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="bg-gradient-to-r from-accent/10 to-transparent rounded-2xl p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Commencez Votre Transformation
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Prenez rendez-vous pour une consultation personnalisée et découvrez 
              comment nous pouvons vous aider à atteindre vos objectifs esthétiques.
            </p>
            <Button href="/contact-centre-de-medecine-esthetique" size="lg" variant="primary">
              Prendre rendez-vous
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export default LaClinicPage