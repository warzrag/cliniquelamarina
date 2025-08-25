'use client'

import React, { useState } from 'react'

const testimonials = [
  {
    id: 1,
    name: 'Marie L.',
    treatment: 'Injections d'acide hyaluronique',
    rating: 5,
    text: "Une expérience exceptionnelle ! Le Dr. Limam a su comprendre exactement ce que je recherchais. Les résultats sont naturels et sublimes. Je me sens rajeunie tout en restant moi-même.",
  },
  {
    id: 2,
    name: 'Sophie D.',
    treatment: 'Laser et peeling',
    rating: 5,
    text: "Après plusieurs séances de laser, ma peau n'a jamais été aussi belle. L'équipe est professionnelle et bienveillante. Les conseils post-traitement sont précieux.",
  },
  {
    id: 3,
    name: 'Isabelle M.',
    treatment: 'Remodelage corporel',
    rating: 5,
    text: "Les résultats dépassent mes attentes ! La technologie utilisée est vraiment efficace. Je recommande vivement la Clinique La Marina pour leur expertise et leur écoute.",
  },
  {
    id: 4,
    name: 'Caroline B.',
    treatment: 'Soins anti-âge',
    rating: 5,
    text: "Un suivi personnalisé du début à la fin. Les protocoles sont adaptés à mes besoins spécifiques. Je suis ravie des résultats obtenus, visibles dès les premières séances.",
  },
]

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="section bg-black text-white">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Témoignages de nos Patients
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Découvrez les expériences de nos patients et leurs transformations
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Quote Icon */}
            <div className="absolute -top-8 left-0 text-accent opacity-20">
              <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>

            {/* Testimonial Content */}
            <div className="relative z-10 text-center px-8 py-12">
              <div className="mb-6">
                {/* Stars */}
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Text */}
                <p className="text-xl leading-relaxed mb-6 italic">
                  "{testimonials[currentIndex].text}"
                </p>

                {/* Author */}
                <div>
                  <p className="font-semibold text-lg">{testimonials[currentIndex].name}</p>
                  <p className="text-accent text-sm">{testimonials[currentIndex].treatment}</p>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center items-center space-x-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="p-2 rounded-full border border-gray-600 hover:border-accent transition-colors"
                aria-label="Témoignage précédent"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Indicators */}
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-accent w-8'
                        : 'bg-gray-600 hover:bg-gray-500'
                    }`}
                    aria-label={`Aller au témoignage ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-2 rounded-full border border-gray-600 hover:border-accent transition-colors"
                aria-label="Témoignage suivant"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials