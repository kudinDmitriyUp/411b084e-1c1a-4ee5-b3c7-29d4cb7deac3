"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import SplitAboutMetric from '@/components/sections/about/SplitAboutMetric';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { CheckCircle, Shield, Sparkles, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="large"
      sizing="large"
      background="radialGradient"
      cardStyle="solid-bordered"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="glass"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="LuxeMotors"
          navItems={[
            { name: "Home", id: "home" },
            { name: "Inventory", id: "inventory" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Book Test Drive",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Experience Automotive Excellence"
          description="Discover our curated collection of the world's most prestigious luxury vehicles. Where sophistication meets performance."
          tag="Luxury Collection"
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764061435475-kf69q8up.jpg",
              imageAlt: "Premium luxury sports car"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764061436177-n6hcptwu.jpg",
              imageAlt: "Luxury dealership showroom"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764061437098-qpqhqda9.jpg",
              imageAlt: "Exclusive high-end automobile"
            }
          ]}
          buttons={[
            {
              text: "View Inventory",
              href: "inventory"
            },
            {
              text: "Schedule Appointment",
              href: "contact"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <SplitAboutMetric
          title="Pinnacle of Luxury Automotive"
          description={[
            "LuxeMotors stands as the premier destination for discerning collectors and enthusiasts seeking the world's finest automobiles. With over two decades of excellence in luxury vehicle sales, we have cultivated an unparalleled reputation for authenticity, service, and exclusivity. Each vehicle in our collection is meticulously selected and verified to meet our exacting standards of quality and provenance."
          ]}
          metrics={[
            {
              label: "Luxury Vehicles Sold",
              value: "500+"
            },
            {
              label: "Years of Excellence",
              value: "25+"
            }
          ]}
          showBorder={false}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwo
          title="Why Choose LuxeMotors"
          description="Our commitment to excellence ensures you receive the finest service and vehicles in the industry"
          tag="Premium Service"
          features={[
            {
              title: "Authenticated Provenance",
              description: "Every vehicle includes complete service records and certification of authenticity",
              icon: CheckCircle
            },
            {
              title: "White Glove Service",
              description: "Personalized concierge service tailored to your exact specifications and preferences",
              icon: Sparkles
            },
            {
              title: "Extended Warranty",
              description: "Comprehensive coverage options protecting your investment for years to come",
              icon: Shield
            },
            {
              title: "Exclusive Financing",
              description: "Bespoke financial solutions designed for high-net-worth individuals and collectors",
              icon: Zap
            }
          ]}
          textboxLayout="default"
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
        />
      </div>

      <div id="inventory" data-section="inventory">
        <ProductCardThree
          title="Current Inventory"
          description="Browse our exclusive selection of available luxury vehicles"
          tag="Featured Selection"
          products={[
            {
              id: "1",
              name: "2024 Ferrari F8 Tributo",
              price: "$450,000",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764061438136-ot4nrsd7.jpg",
              imageAlt: "Ferrari F8 Tributo premium sports car"
            },
            {
              id: "2",
              name: "2023 Lamborghini Revuelto",
              price: "$645,000",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764061438853-04v9qe90.jpg",
              imageAlt: "Lamborghini Revuelto luxury hybrid"
            },
            {
              id: "3",
              name: "2024 Porsche 911 Turbo S",
              price: "$210,000",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764061439371-g9qpyjuy.jpg",
              imageAlt: "Porsche 911 Turbo performance vehicle"
            },
            {
              id: "4",
              name: "2023 Bentley Continental GT",
              price: "$230,000",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764061440102-03ow29l0.png",
              imageAlt: "Bentley Continental GT luxury automobile"
            }
          ]}
          textboxLayout="default"
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="Client Testimonials"
          description="Hear from our satisfied collectors and automotive enthusiasts"
          tag="Client Stories"
          testimonials={[
            {
              id: "1",
              name: "Alexander Sterling",
              role: "CEO",
              company: "Sterling Ventures",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764061440905-tnb1pjwn.jpg",
              imageAlt: "Alexander Sterling"
            },
            {
              id: "2",
              name: "Victoria Ashford",
              role: "Luxury Collector",
              company: "Ashford Estate",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764061441715-0m9x5lac.jpg",
              imageAlt: "Victoria Ashford"
            },
            {
              id: "3",
              name: "James Mitchell",
              role: "Automotive Enthusiast",
              company: "Mitchell Motors",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764061442229-5utx5osb.png",
              imageAlt: "James Mitchell"
            },
            {
              id: "4",
              name: "Catherine Reynolds",
              role: "Investment Professional",
              company: "Reynolds Capital",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764061443294-rzbjvmj1.jpg",
              imageAlt: "Catherine Reynolds"
            },
            {
              id: "5",
              name: "Michael Rothschild",
              role: "Private Collector",
              company: "Rothschild Collection",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764061443928-h7to86fc.jpg",
              imageAlt: "Michael Rothschild"
            },
            {
              id: "6",
              name: "Elizabeth Huntington",
              role: "Connoisseur",
              company: "Huntington Holdings",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764061444559-7qape83m.jpg",
              imageAlt: "Elizabeth Huntington"
            }
          ]}
          textboxLayout="default"
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Get in Touch"
          title="Schedule Your Private Viewing"
          description="Experience our vehicles firsthand with a personalized appointment. Our concierge team is ready to assist you."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764061445212-hkmru4e4.jpg"
          imageAlt="Luxury car dealership showroom"
          mediaPosition="right"
          inputPlaceholder="Your email address"
          buttonText="Request Appointment"
          termsText="We respect your privacy. Your information will only be used to contact you regarding your vehicle inquiry."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="LuxeMotors"
          copyrightText="© 2025 LuxeMotors. All rights reserved. Luxury redefined."
          columns={[
            {
              title: "Inventory",
              items: [
                {
                  label: "Featured Vehicles",
                  href: "inventory"
                },
                {
                  label: "New Arrivals",
                  href: "inventory"
                },
                {
                  label: "Sold Archive",
                  href: "#"
                }
              ]
            },
            {
              title: "Service",
              items: [
                {
                  label: "Book Appointment",
                  href: "contact"
                },
                {
                  label: "Maintenance Plans",
                  href: "#"
                },
                {
                  label: "Concierge Services",
                  href: "#"
                }
              ]
            },
            {
              title: "Company",
              items: [
                {
                  label: "About Us",
                  href: "about"
                },
                {
                  label: "Contact",
                  href: "contact"
                },
                {
                  label: "Privacy Policy",
                  href: "#"
                }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}