"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import { Flame } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="medium"
        sizing="mediumLargeSizeLargeTitles"
        background="blurBottom"
        cardStyle="layered-gradient"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Story",
          id: "#story",
        },
        {
          name: "Menu",
          id: "#menu",
        },
        {
          name: "Ingredients",
          id: "#ingredients",
        },
        {
          name: "Locations",
          id: "#locations",
        },
      ]}
      brandName="CRAV"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="THE ULTIMATE SMASH"
      description="Pressed hot on the flat top, our prime patties lock in ultimate juiciness under a caramelized crust. Crafted fresh since 1997."
      tag="Artisan Smashed Burgers"
      buttons={[
        {
          text: "Explore Menu",
          href: "#menu",
        },
        {
          text: "Our Story",
          href: "#story",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-classic-beef-burger-with-ketchup_23-2148290665.jpg",
          imageAlt: "smashed burger studio shot",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-holding-burger-her-hands_140725-3848.jpg",
          imageAlt: "smashed burger studio shot",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-fresh-bacon-burgers_23-2148784482.jpg",
          imageAlt: "smashed burger studio shot",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-person-holding-burger-with-fried-egg_23-2148784520.jpg",
          imageAlt: "smashed burger studio shot",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-enjoying-some-street-food_23-2149009618.jpg",
          imageAlt: "smashed burger studio shot",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-close-up-black-burger-fries-wooden-board_23-2148238519.jpg",
          imageAlt: "smashed burger studio shot",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Story"
      title="SIMPLE THINGS Done Right"
      description="Born in Navarra, España — CRAV started with a single flat-top grill and a fierce belief that a burger done right needs no shortcuts. No freezer. No compromises."
      subdescription="Smashed hot on cast iron, our patties develop a deep caramelized crust that seals in every drop of juiciness."
      imageSrc="http://img.b2bpic.net/free-photo/chef-preparing-burger-with-meat-cutletcheese-tomatoes-lettuce-onion_140725-8118.jpg"
      mediaAnimation="slide-up"
      icon={Flame}
      imageAlt="chef preparing burger"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      negativeCard={{
        items: [
          "No freezers",
          "No shortcuts",
          "No compromises",
          "No synthetic fillers",
          "No mass production",
        ],
      }}
      positiveCard={{
        items: [
          "Fresh daily",
          "100% Organic",
          "Farm to bite",
          "Hand-pressed",
          "Locally sourced",
        ],
      }}
      title="WHY WE ARE DIFFERENT"
      description="Obsessive craft, farm-to-bite ingredients, zero compromises."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Classic Burger",
          price: "$16",
          imageSrc: "http://img.b2bpic.net/free-photo/grilled-burger-with-melted-cheddar-fries-generated-by-ai_188544-15089.jpg",
        },
        {
          id: "2",
          name: "Spicy Jalapeño",
          price: "$18",
          imageSrc: "http://img.b2bpic.net/free-photo/bacon-cheeseburger-with-fresh-ingredients_84443-94425.jpg",
        },
        {
          id: "3",
          name: "Bacon Cheese",
          price: "$21",
          imageSrc: "http://img.b2bpic.net/free-photo/front-voew-sheeseburger-sweet-potato-fries_23-2148678819.jpg",
        },
        {
          id: "4",
          name: "Veggie Delight",
          price: "$15",
          imageSrc: "http://img.b2bpic.net/free-photo/home-made-chicken-burger-with-lettuce-tomato-onion-wooden-board_1150-1852.jpg",
        },
        {
          id: "5",
          name: "BBQ Ranch",
          price: "$19",
          imageSrc: "http://img.b2bpic.net/free-photo/veggie-quinoa-burger-with-sprouts-flax-seeds-white-plate_23-2148165557.jpg",
        },
        {
          id: "6",
          name: "Mushroom Swiss",
          price: "$20",
          imageSrc: "http://img.b2bpic.net/free-photo/hamburger-plate_1187-1733.jpg",
        },
      ]}
      title="OUR FINEST PICKS"
      description="Smashed for the bold, crafted for the hungry."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "single",
          badge: "Solo",
          price: "$16+",
          subtitle: "A single burger smash.",
          buttons: [
            {
              text: "Select",
              href: "#menu",
            },
          ],
          features: [
            "1 Smashed Patty",
            "Classic Bun",
            "Fresh Greens",
            "House Pickles",
            "Secret Sauce",
          ],
        },
        {
          id: "combo",
          badge: "Combo",
          price: "$22+",
          subtitle: "Add fries and drink.",
          buttons: [
            {
              text: "Select",
              href: "#menu",
            },
          ],
          features: [
            "1 Smashed Patty",
            "Fries Included",
            "Soft Drink",
            "Extra Crunch",
            "CRAV Dip",
          ],
        },
        {
          id: "double",
          badge: "Double",
          price: "$28+",
          subtitle: "Double the juiciness.",
          buttons: [
            {
              text: "Select",
              href: "#menu",
            },
          ],
          features: [
            "2 Smashed Patties",
            "Extra Cheese",
            "House Sauce",
            "Toasted Brioche",
            "Bacon Strips",
          ],
        },
      ]}
      title="CRAV EXPERIENCE"
      description="Choose your ideal indulgence."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "28+",
          title: "Years Crafting",
          items: [
            "Est 1997",
          ],
        },
        {
          id: "m2",
          value: "100%",
          title: "Organic",
          items: [
            "Farm to table",
          ],
        },
        {
          id: "m3",
          value: "0",
          title: "Guilt",
          items: [
            "Only flavor",
          ],
        },
        {
          id: "m4",
          value: "10k+",
          title: "Burgers",
          items: [
            "Served daily",
          ],
        },
        {
          id: "m5",
          value: "5",
          title: "Cities",
          items: [
            "Expanding soon",
          ],
        },
      ]}
      title="OBSESSIVE STATS"
      description="Our numbers tell the story."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Berlin Times",
        "London Foodies",
        "New York Daily",
        "Sydney Eats",
        "Tokyo Cuisine",
        "Madrid Herald",
        "Navarra Press",
      ]}
      title="AS SEEN IN"
      description="Where the world craves our smash."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "What makes it a smash burger?",
          content: "We press the patty onto a searing hot flat-top grill, locking in natural juices.",
        },
        {
          id: "f2",
          title: "Are your ingredients fresh?",
          content: "Always. We source daily from local farms for peak flavor.",
        },
        {
          id: "f3",
          title: "Do you have veggie options?",
          content: "Yes, our Veggie Delight offers the same smash-texture experience.",
        },
        {
          id: "f4",
          title: "Where did you start?",
          content: "Est. 1997 in Navarra, España.",
        },
        {
          id: "f5",
          title: "Do you offer delivery?",
          content: "Yes, through our primary partner apps.",
        },
      ]}
      title="COMMON CRAVINGS"
      description="Answers to your burger curiosities."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Feel It"
      title="FEEL THE CHANGE"
      description="Smashed for the bold, built for the hungry. Dive into a legendary craft experience."
      imageSrc="http://img.b2bpic.net/free-photo/burning-firewood-with-bright-flame-flickering-coals_23-2148253413.jpg"
      mediaAnimation="slide-up"
      imageAlt="burger grill fire"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="CRAV"
      copyrightText="© 2026 CRAV — All rights reserved"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
