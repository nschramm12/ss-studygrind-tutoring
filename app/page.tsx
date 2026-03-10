import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroFullBleed from "@/components/sections/HeroFullBleed";
import SocialProofBar from "@/components/sections/SocialProofBar";
import ProblemSolutionBlock from "@/components/sections/ProblemSolutionBlock";
import FeatureGrid from "@/components/sections/FeatureGrid";
import TestimonialsCarousel from "@/components/sections/TestimonialsCarousel";
import FAQAccordion from "@/components/sections/FAQAccordion";
import OrderCTA_Banner from "@/components/sections/OrderCTA_Banner";

export const metadata: Metadata = {
  title: "StudyGrind Tutoring | San Diego Math & Science Tutor",
  description:
    "StudyGrind Tutoring helps San Diego students improve grades in math, science, and test prep with personalized 1-on-1 sessions. Book a free first session today.",
  keywords: [
    "StudyGrind Tutoring",
    "math tutor San Diego",
    "science tutor San Diego",
    "tutoring near me San Diego",
    "high school tutor San Diego",
    "college tutor San Diego",
    "test prep tutor San Diego",
    "1-on-1 tutoring San Diego",
    "math tutoring Mission Valley",
    "SAT ACT prep San Diego",
    "algebra tutor San Diego",
    "chemistry tutor San Diego",
    "private tutor San Diego CA",
  ],
  openGraph: {
    title: "StudyGrind Tutoring | San Diego Math & Science Tutor",
    description:
      "StudyGrind Tutoring helps San Diego students improve grades in math, science, and test prep with personalized 1-on-1 sessions. Book a free first session today.",
    url: "https://studygrind.com",
    siteName: "StudyGrind Tutoring",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "StudyGrind Tutoring — San Diego Math & Science Tutor",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StudyGrind Tutoring | San Diego Math & Science Tutor",
    description:
      "Personalized 1-on-1 tutoring in math, science, and test prep. San Diego students see grade improvement in weeks.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://studygrind.com",
  },
};

const schemaData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "StudyGrind Tutoring",
  description:
    "StudyGrind Tutoring provides personalized 1-on-1 tutoring for high school and college students in San Diego. Alex specializes in math, science, and test prep, helping students go from falling behind to confident in 4–6 weeks.",
  telephone: "+1-512-555-0193",
  email: "alex@studygrind.com",
  url: "https://studygrind.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "San Diego",
    addressRegion: "CA",
    addressCountry: "US",
  },
  areaServed: [
    "San Diego",
    "Mission Valley",
    "Pacific Beach",
    "La Jolla",
    "North Park",
    "Hillcrest",
    "Chula Vista",
    "El Cajon",
  ],
  sameAs: [
    "https://instagram.com/studygrind.tutoring",
    "https://linkedin.com/in/alexchen-tutor",
    "https://tiktok.com/@studygrind",
  ],
  priceRange: "$$",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "08:00",
    closes: "21:00",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <Navbar />
      <main id="main-content">
        <HeroFullBleed />
        <SocialProofBar />
        <ProblemSolutionBlock />
        <FeatureGrid />
        <TestimonialsCarousel />
        <FAQAccordion />
        <OrderCTA_Banner />
      </main>
      <Footer />
    </>
  );
}
