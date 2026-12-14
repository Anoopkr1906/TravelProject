export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://www.srikrishnatour.in').replace(/\/$/, '')

export const BUSINESS_INFO = {
  name: 'Shri Krishna Tour and Travels',
  legalName: 'Shri Krishna Tour and Travels',
  alternateName: [
    'Tour and Travels in Ranchi',
    'Tour and Travels Ranchi',
    'Tour and Travels',
    'Shri Krishna Tour and Adventures',
    'Sri Krishna Tour and Travels',
    'Shree Krishna Tour and Travels',
    'Sri Krishna Tour and Adventures',
    'Shri Krishna Travels Ranchi',
    'Sri Krishna Tours Ranchi',
  ],
  phone: '+91 9563526445',
  phoneRaw: '+919563526445',
  phoneDisplay: '9563526445',
  email: 'srikrishnatoursranchi@gmail.com',
  address: {
    streetAddress: 'Ghat Road, Ketari bagan, Near Sureshwar Dham',
    addressLocality: 'Ranchi',
    addressRegion: 'Jharkhand',
    postalCode: '834001',
    addressCountry: 'IN',
  },
  geo: {
    latitude: 23.3441,
    longitude: 85.3096,
  },
  priceRange: '₹₹',
  rating: {
    ratingValue: '4.9',
    reviewCount: '120',
  },
  areaServed: [
    'Ranchi',
    'Jharkhand',
    'Netarhat',
    'Patratu Valley',
    'Baidyanath Dham (Deoghar)',
    'Parasnath',
    'Dassam Falls',
    'Hundru Falls',
    'Jonha Falls',
    'Betla National Park',
  ],
  openingHours: 'Mo-Su 00:00-23:59',
}

export const SEO_PAGES = {
  home: {
    path: '/',
    title: 'Tour and Travels in Ranchi | Shri Krishna Tour and Travels | Best Cabs & Tour Packages',
    description:
      'Looking for the best Tour and Travels in Ranchi? Shri Krishna Tour and Travels offers affordable holiday tour packages, 24/7 outstation taxi services, Netarhat & Patratu tours, and reliable cab booking across Ranchi & Jharkhand. Call +91 9563526445.',
    keywords:
      'Tour and travels, Tour and travels in Ranchi, Tour and travels Ranchi, Tour and Travels, Shri Krishna Tour and Travels, Shree Krishna Tour and Travels, Sri Krishna Tour and Travels, Shri Krishna Tour and Adventures, tour and travels agency Ranchi, best tour and travels Ranchi, taxi service in Ranchi, car rental Ranchi, cab hire Ranchi, outstation cab Ranchi, Netarhat tour package, Patratu valley taxi, Jharkhand tourism, Baidyanath dham tour, Ranchi tour and travels',
    breadcrumbName: 'Home',
  },
  services: {
    path: '/services',
    title: 'Tour and Travels Services & Taxi Hire in Ranchi | Shri Krishna Tour and Travels',
    description:
      'Explore premier tour and travels services in Ranchi with Shri Krishna Tour and Travels: 24/7 outstation taxi hire, customized holiday tour packages, hotel bookings, airport transfers, and weekend trips.',
    keywords:
      'Tour and travels services Ranchi, tour and travels in Ranchi, tour and travels Ranchi, taxi services Ranchi, car hire Ranchi, outstation cab Ranchi, hotel booking Jharkhand, tour packages Ranchi, group tour travel agency, Shri Krishna tour and travels',
    breadcrumbName: 'Services',
  },
  reviews: {
    path: '/reviews',
    title: 'Customer Reviews & Ratings | Shri Krishna Tour and Travels Ranchi',
    description:
      'Read authentic customer reviews for Shri Krishna Tour and Travels. Rated 4.9/5 by travelers in Ranchi for polite drivers, clean cabs, punctual service, and unforgettable tour packages.',
    keywords:
      'Shri Krishna Tour and Travels reviews, tour and travels in Ranchi reviews, Shri Krishna Tour reviews, Ranchi travel agency ratings, best taxi service Ranchi feedback, trusted tour operator Jharkhand',
    breadcrumbName: 'Reviews',
  },
  experiences: {
    path: '/experiences',
    title: 'Tour and Travel Experiences & Itineraries | Shri Krishna Tour and Travels',
    description:
      'Discover memorable tour and travel stories from guests of Shri Krishna Tour and Travels: spiritual pilgrimages, scenic Netarhat hill trips, and outstation cab tours planned seamlessly from Ranchi.',
    keywords:
      'Shri Krishna Tour and Travels experiences, tour and travels in Ranchi itineraries, Netarhat trip experience, spiritual tour Baidyanath dham, corporate travel Ranchi, Jharkhand tour stories',
    breadcrumbName: 'Experiences',
  },
  contact: {
    path: '/contact',
    title: 'Contact Tour and Travels in Ranchi | Shri Krishna Tour and Travels - Call 9563526445',
    description:
      'Contact Shri Krishna Tour and Travels in Ranchi, Jharkhand. Call +91 9563526445 for immediate taxi booking, holiday tour packages, 24/7 outstation cabs, and custom trip planning.',
    keywords:
      'contact Shri Krishna Tour and Travels, tour and travels in Ranchi contact number, tour and travels phone Ranchi, cab booking number Ranchi, travel agency phone Ranchi, book taxi Jharkhand',
    breadcrumbName: 'Contact Us',
  },
}
