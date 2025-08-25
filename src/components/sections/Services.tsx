import React from 'react'
import Card from '../ui/Card'

const services = [
  {
    title: 'Laser Esthétique',
    description: 'Traitements laser de pointe pour rajeunir et embellir votre peau en toute sécurité.',
    image: '/images/Photo-7700.jpg',
    href: '/laser-esthetique',
  },
  {
    title: 'Injections & Fils Tenseurs',
    description: 'Solutions injectables pour combler les rides et redonner du volume à votre visage.',
    image: '/images/Photo-7705.jpg',
    href: '/injection-esthetique',
  },
  {
    title: 'Remodelage Corporel',
    description: 'Techniques avancées pour sculpter et raffermir votre silhouette.',
    image: '/images/Photo-7709.jpg',
    href: '/remodelage',
  },
  {
    title: 'Peeling',
    description: 'Peelings chimiques adaptés pour révéler l'éclat naturel de votre peau.',
    image: '/images/Photo-7766.jpg',
    href: '/peeling-l-isle-adam',
  },
  {
    title: 'Luminothérapie',
    description: 'Thérapie par la lumière LED pour traiter divers problèmes de peau.',
    image: '/images/Photo-7769.jpg',
    href: '/luminotherapie-l-isle-adam',
  },
  {
    title: 'Soins Avancés',
    description: 'Protocoles personnalisés combinant plusieurs technologies pour des résultats optimaux.',
    image: '/images/Photo-7777.jpg',
    href: '/soins-avances',
  },
]

const Services = () => {
  return (
    <section className="section bg-gray-50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Nos Spécialités
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez notre gamme complète de soins esthétiques médicaux, 
            conçus pour sublimer votre beauté naturelle
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card
              key={service.title}
              title={service.title}
              description={service.description}
              image={service.image}
              href={service.href}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services