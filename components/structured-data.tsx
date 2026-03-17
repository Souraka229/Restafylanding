export function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Restafy",
    "alternateName": "Restafy Bénin",
    "url": "https://restafy.shop",
    "logo": "https://restafy.shop/logo.svg",
    "description": "Restafy est la super-app qui digitalise les restaurants au Bénin. Commandes en ligne, paiements MTN & Moov Mobile Money, billetterie événements, programme fidélité.",
    "foundingDate": "2024",
    "foundingLocation": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Cotonou",
        "addressCountry": "BJ"
      }
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Cotonou"
      },
      {
        "@type": "City", 
        "name": "Abomey-Calavi"
      },
      {
        "@type": "Country",
        "name": "Bénin"
      }
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "availableLanguage": ["French"],
      "url": "https://wa.me/22990000000"
    },
    "sameAs": [
      "https://www.instagram.com/restafy_bj",
      "https://www.facebook.com/restafybj",
      "https://twitter.com/restafy_bj"
    ]
  }

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Restafy",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "XOF",
      "description": "0% commission les 3 premiers mois - Bêta gratuite"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "ratingCount": "50",
      "bestRating": "5"
    },
    "featureList": [
      "Commandes en ligne",
      "Paiements MTN Mobile Money",
      "Paiements Moov Money", 
      "Billetterie événements",
      "Programme fidélité",
      "Menu digital",
      "Tableau de bord analytics"
    ]
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Combien coûte Restafy ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Restafy propose une bêta gratuite avec 0% de commission les 3 premiers mois. Ensuite, le plan Pro coûte 15 000 FCFA/mois avec seulement 2% de commission sur les transactions."
        }
      },
      {
        "@type": "Question",
        "name": "Comment fonctionne le paiement Mobile Money ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Restafy est intégré avec MTN Mobile Money et Moov Money. Vos clients peuvent payer directement depuis leur téléphone, et vous recevez l'argent instantanément sur votre compte."
        }
      },
      {
        "@type": "Question",
        "name": "Combien de temps pour mettre en ligne mon restaurant ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Seulement 48 heures ! Notre équipe vous accompagne pour créer votre menu digital, configurer vos moyens de paiement et former votre staff."
        }
      },
      {
        "@type": "Question",
        "name": "Est-ce que Restafy fonctionne à Cotonou ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Oui ! Restafy est disponible à Cotonou, Abomey-Calavi et dans tout le Bénin. Nous ciblons principalement les restaurants, bars et maquis de la région."
        }
      }
    ]
  }

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Restafy",
    "@id": "https://restafy.shop",
    "url": "https://restafy.shop",
    "telephone": "+229-90-00-00-00",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Cotonou",
      "addressLocality": "Cotonou",
      "addressCountry": "BJ"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 6.3703,
      "longitude": 2.3912
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "08:00",
      "closes": "18:00"
    },
    "priceRange": "$$"
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
    </>
  )
}
