import { useState, useEffect } from 'react'

const faqs = [
  {
    question: 'Which is the best tour and travels in Ranchi for tour packages and cabs?',
    answer:
      'Shri Krishna Tour and Travels is widely recognized as one of the best tour and travels in Ranchi, rated 4.9/5 by over 120+ travelers. We provide all-inclusive holiday tour packages, verified hotel accommodations, and 24/7 outstation taxi services with clean AC vehicles (Dzire, Ertiga, Innova Crysta) and courteous, vetted drivers.',
  },
  {
    question: 'How do I book tour and travels in Ranchi with Shri Krishna Tour and Travels?',
    answer:
      'Booking is quick and seamless. You can call our 24/7 dispatch directly at +91 9563526445 or WhatsApp us with your travel dates, passenger count, and preferred vehicle. Our team provides instant quotes with 100% transparent pricing and zero hidden fees.',
  },
  {
    question: 'Which popular tour and travel destinations do you cover from Ranchi?',
    answer:
      'Our curated tour and travels packages cover Netarhat (Queen of Chotanagpur), Patratu Valley & Dam, Baba Baidyanath Dham (Deoghar), Parasnath (Shikharji), Betla National Park, Rajrappa Temple, and Jharkhand waterfalls (Hundru, Dassam, Jonha), plus custom interstate outstation routes.',
  },
  {
    question: 'Do you provide airport and railway station pickup in Ranchi?',
    answer:
      'Yes, we provide 24/7 punctual pickup and drop services for Birsa Munda Airport (IXR), Ranchi Junction Railway Station (RNC), and Hatia Station, as well as doorstep pickup across all Ranchi neighborhoods including Lalpur, Morabadi, Doranda, Harmu, Hinoo, and Ratu Road.',
  },
  {
    question: 'Is 24/7 outstation taxi service available from Ranchi?',
    answer:
      'Yes, Shri Krishna Tour and Travels operates round-the-clock, 365 days a year. Whether you require an early morning airport transfer, late-night emergency pickup, or multi-day outstation road trip across Jharkhand, Bihar, Bengal, or Odisha, our sanitized cabs and professional drivers are always on standby.',
  },
  {
    question: 'Can you customize tour packages for families, elders, and corporate groups?',
    answer:
      'Absolutely. We specialize in personalized itineraries that cater to your pace and preferences. For spiritual pilgrimages, we ensure comfortable travel with minimal walking for senior citizens. For corporate or family groups, we coordinate multi-vehicle convoys and spacious seating.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  // Inject FAQPage Schema for Google Rich Results
  useEffect(() => {
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    }

    const script = document.createElement('script')
    script.id = 'faq-jsonld-schema'
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(faqSchema)
    document.head.appendChild(script)

    return () => {
      const existing = document.getElementById('faq-jsonld-schema')
      if (existing) existing.remove()
    }
  }, [])

  return (
    <section className="content-section faq-section" id="faq">
      <div className="section-heading">
        <p className="section-kicker">Frequently Asked Questions</p>
        <h2>Tour and Travels in Ranchi — Helpful Answers & Booking Info</h2>
        <p className="supporting-text">
          Have questions about our Ranchi tour and travels packages, outstation taxi fares, or customized routes? Here are answers to common questions travelers ask us.
        </p>
      </div>

      <div className="faq-list">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index
          return (
            <div
              key={faq.question}
              className={`faq-item ${isOpen ? 'open' : ''}`}
            >
              <button
                type="button"
                className="faq-question"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <span className="faq-icon" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              {isOpen && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
