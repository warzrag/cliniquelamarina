import React from 'react'
import Layout from '../components/layout/Layout'
import Hero from '../components/ui/Hero'
import Image from 'next/image'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const LaserPage = () => {
  const treatments = [
    {
      title: 'Épilation Laser Définitive',
      description: 'Éliminez définitivement les poils indésirables avec notre laser de dernière génération.',
      benefits: ['Résultats permanents', 'Toutes zones du corps', 'Tous phototypes de peau'],
    },
    {
      title: 'Rajeunissement Cutané',
      description: 'Stimulez la production de collagène pour une peau plus ferme et éclatante.',
      benefits: ['Réduction des rides', 'Amélioration de la texture', 'Teint unifié'],
    },
    {
      title: 'Traitement des Taches',
      description: 'Éliminez les taches pigmentaires et retrouvez un teint uniforme.',
      benefits: ['Taches solaires', 'Mélasma', 'Hyperpigmentation'],
    },
    {
      title: 'Réjuvénation Vasculaire',
      description: 'Traitez efficacement les vaisseaux apparents et les rougeurs.',
      benefits: ['Couperose', 'Varicosités', 'Rosacée'],
    },
  ]

  return (
    <Layout>
      <Hero
        title="Laser Esthétique"
        subtitle="Technologies laser de pointe pour des résultats exceptionnels"
        images={['/images/Photo-7848.jpg']}
        height="medium"
      />

      {/* Introduction */}
      <section className="section">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
              L'Excellence du Laser Médical
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed text-center mb-8">
              Notre clinique dispose des lasers médicaux les plus avancés, permettant de traiter 
              efficacement et en toute sécurité une large gamme de conditions esthétiques. 
              Chaque traitement est personnalisé selon votre type de peau et vos objectifs.
            </p>
          </div>
        </div>
      </section>

      {/* Traitements */}
      <section className="section bg-gray-50">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Nos Traitements Laser
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {treatments.map((treatment) => (
              <div key={treatment.title} className="bg-white rounded-lg p-8 shadow-subtle">
                <h3 className="text-2xl font-semibold mb-4">{treatment.title}</h3>
                <p className="text-gray-600 mb-6">{treatment.description}</p>
                <div className="space-y-2">
                  <p className="font-semibold text-sm uppercase tracking-wider text-accent">
                    Bénéfices :
                  </p>
                  <ul className="space-y-2">
                    {treatment.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start">
                        <svg className="w-5 h-5 text-accent mt-0.5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-600">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Processus */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Votre Parcours de Traitement
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  step: '1',
                  title: 'Consultation Initiale',
                  description: 'Analyse de votre peau et définition de vos objectifs pour créer un plan de traitement personnalisé.',
                },
                {
                  step: '2',
                  title: 'Préparation',
                  description: 'Application d'une crème anesthésiante si nécessaire et préparation de la zone à traiter.',
                },
                {
                  step: '3',
                  title: 'Traitement',
                  description: 'Séance laser adaptée à vos besoins, réalisée avec précision et en toute sécurité.',
                },
                {
                  step: '4',
                  title: 'Suivi Post-Traitement',
                  description: 'Conseils personnalisés et suivi régulier pour optimiser vos résultats.',
                },
              ].map((item) => (
                <div key={item.step} className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center font-bold">
                    {item.step}
                  </div>
                  <div className="ml-6">
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="section bg-black text-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Technologies de Pointe
              </h2>
              <div className="space-y-4">
                <p>
                  Nous utilisons exclusivement des lasers médicaux certifiés CE, reconnus 
                  pour leur efficacité et leur sécurité. Nos équipements sont régulièrement 
                  mis à jour pour vous garantir les meilleurs résultats.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-accent mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Laser Alexandrite pour l'épilation définitive</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-accent mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Laser CO2 fractionné pour le rajeunissement</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-accent mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Laser Q-Switched pour les taches pigmentaires</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-accent mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>IPL pour les traitements vasculaires</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image
                src="/images/Photo-7855.jpg"
                alt="Technologie laser"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="bg-gradient-to-r from-accent/10 to-transparent rounded-2xl p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Prêt(e) pour une Transformation ?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Découvrez comment nos traitements laser peuvent vous aider à atteindre 
              vos objectifs esthétiques. Consultation gratuite et sans engagement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact-centre-de-medecine-esthetique" size="lg" variant="primary">
                Réserver une consultation
              </Button>
              <Button href="tel:0134555044" size="lg" variant="secondary">
                01 34 55 50 44
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export default LaserPage