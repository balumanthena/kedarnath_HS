import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/home/HeroSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { GhaniProcessSection } from "@/components/home/GhaniProcessSection";
import { PurityQualitySection } from "@/components/home/PurityQualitySection";
import { GiftingBulkSection } from "@/components/home/GiftingBulkSection";
import { OurStorySection } from "@/components/home/OurStorySection";
import { FaqSection } from "@/components/home/FaqSection";
import { FooterLandscape } from "@/components/layout/FooterLandscape";
import { Footer } from "@/components/layout/Footer";

function getBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

const BASE_URL = getBaseUrl();

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Kedarnath HS",
      url: `${BASE_URL}/`,
      description:
        "Traditional cold-pressed oils, handpicked dry fruits, millets, and traditional pantry essentials from Karimnagar, Telangana, India.",
      logo: `${BASE_URL}/images/kedarnath-logo.png`,
      areaServed: {
        "@type": "Place",
        name: "Karimnagar, Telangana, India",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How do I enquire about product availability and pack sizes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Select 'Enquire About This Product' on any item in our catalogue or use the enquiry form below. Your chosen product is preselected automatically so you can share preferred quantities and receive direct assistance.",
          },
        },
        {
          "@type": "Question",
          name: "What packaging formats are used across the Kedarnath HS range?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Cold-pressed oils are packed in glass bottles, dry fruits, ghee, honey, and select condiments in glass jars, and millets, flours, rice varieties, and spice powders in resealable pouches.",
          },
        },
        {
          "@type": "Question",
          name: "Do you support festive gifting or bulk household orders?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You can select 'Bulk / Gifting Enquiry' in the enquiry form or from the Gifting & Bulk Orders section to coordinate dry-fruit assortments or bulk pantry quantities.",
          },
        },
        {
          "@type": "Question",
          name: "Do the product photographs match the exact supplied packaging?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Product images on the website are for illustrative purposes only. Actual product packaging, appearance, and presentation may vary depending on batch and pack size.",
          },
        },
        {
          "@type": "Question",
          name: "Where is Kedarnath HS located?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Kedarnath HS operates from Karimnagar, Telangana, India. Reach out via the enquiry section below for current local availability and store details.",
          },
        },
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <Navbar />
      <main className="min-h-screen bg-forest-deep text-ivory">
        <HeroSection />
        <GhaniProcessSection />
        <WhyChooseSection />
        <FeaturedProductsSection />
        <PurityQualitySection />
        <GiftingBulkSection />
        <OurStorySection />
        <FaqSection />
      </main>
      <FooterLandscape />
      <Footer />
    </>
  );
}
