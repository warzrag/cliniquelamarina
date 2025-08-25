import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface CardProps {
  title: string
  description?: string
  image?: string
  href?: string
  className?: string
  children?: React.ReactNode
}

const Card: React.FC<CardProps> = ({
  title,
  description,
  image,
  href,
  className = '',
  children,
}) => {
  const cardContent = (
    <>
      {image && (
        <div className="relative h-64 w-full overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      )}
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
          {title}
        </h3>
        {description && (
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            {description}
          </p>
        )}
        {children}
        {href && (
          <div className="mt-4">
            <span className="text-sm font-medium uppercase tracking-wider text-black group-hover:text-accent transition-colors inline-flex items-center">
              En savoir plus
              <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        )}
      </div>
    </>
  )

  if (href) {
    return (
      <Link href={href} className={`group block bg-white rounded-lg shadow-subtle hover:shadow-medium transition-all duration-300 overflow-hidden ${className}`}>
        {cardContent}
      </Link>
    )
  }

  return (
    <div className={`bg-white rounded-lg shadow-subtle hover:shadow-medium transition-all duration-300 overflow-hidden ${className}`}>
      {cardContent}
    </div>
  )
}

export default Card