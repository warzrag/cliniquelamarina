'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Button from './Button'

interface HeroProps {
  title: string
  subtitle?: string
  images?: string[]
  height?: 'full' | 'large' | 'medium'
  overlay?: boolean
  ctaText?: string
  ctaHref?: string
}

const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  images = [],
  height = 'full',
  overlay = true,
  ctaText,
  ctaHref,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    if (images.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [images.length])

  const heightStyles = {
    full: 'h-screen',
    large: 'h-[80vh]',
    medium: 'h-[60vh]',
  }

  return (
    <div className={`relative ${heightStyles[height]} flex items-center justify-center overflow-hidden`}>
      {/* Background Images */}
      {images.length > 0 ? (
        images.map((image, index) => (
          <div
            key={image}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={image}
              alt={`Hero ${index + 1}`}
              fill
              className="object-cover"
              priority={index === 0}
            />
          </div>
        ))
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200" />
      )}

      {/* Overlay */}
      {overlay && (
        <div className="absolute inset-0 bg-black/40" />
      )}

      {/* Content */}
      <div className="relative z-10 container text-center text-white">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg md:text-xl lg:text-2xl mb-8 font-light">
              {subtitle}
            </p>
          )}
          {ctaText && ctaHref && (
            <Button href={ctaHref} size="lg" variant="primary">
              {ctaText}
            </Button>
          )}
        </div>
      </div>

      {/* Image Indicators */}
      {images.length > 1 && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentImageIndex
                  ? 'bg-white w-8'
                  : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Hero