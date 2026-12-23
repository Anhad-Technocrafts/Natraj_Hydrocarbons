import { Story, Plant } from "../../Components/Story";
import Expansion from "../../Components/Expansion";
import React from "react";
import HeroSection from "../../Components/Hero";
import ValueSection from "../../Components/ValueSection";
import FeatureSection from "../../Components/FeatureSection";
import WorkingProcess from "../../Components/WorkingProcess";
import ServicesSection from "../../Components/ServicesSection";
import TestimonialSection from "../../Components/TestimonialSection";
import WorksSection from "../../Components/WorksSection";
import CTASection from "../../Components/CTASection";
import { pageTitle } from "../../helper";

import { useEffect } from "react";
import Aos from "aos";

const valueData = {
  sectionTitle: "Production at a glance",
  values: [
    { value: '7,280', text: "Tonnes of plastic waste processed" },
    { value: '7.5', text: "Tonnes of oil produced per day" },
    { value: '100', text: "Tonnes of oil per day planned" },
    // { value: '0*', text: "Sulphur in Every Litre" }
  ],
};

const featureData = {
  sectionTitle: "Why <br/><span>Super</span> Fuel?",
  buttonText: "See fuel specs",
  buttonUrl: "/superfuel",
  image: "/assets/img/oil_in_hand.png",
  features: [
    {
      icon: "fa6-solid:fire",
      title: "High Calorific Fuel",
      description:
        "Lab tests put the energy content at 11,030 kcal per kilogram.",
    },
    {
      icon: "fa6-solid:wind",
      title: "Tested by outside labs",
      description:
        "Ask for the reports from R.V. Briggs and SGS India.",
    },
    {
      icon: "fa6-solid:coins",
      title: "Compare your costs",
      description:
        "Run a trial to compare fuel use and cost per shift.",
    },
    {
      icon: "fa6-solid:recycle",
      title: "A use for leftover plastic",
      description:
        "We use waste that conventional recyclers leave behind.",
    },
  ],
};

const workingProcessData = {
  sectionTitle: "From <span>Trash to Tank</span> - How It Works",

  subtitle: "How It Works",
  logo: "/assets/img/nhc_logo_small_no_bg.png",
  steps: [
    {
      title: "01 | Collect Waste Plastic",
      description:
        "Sourced from post-consumer and industrial plastic waste that’s otherwise non-recyclable.",
    },
    {
      title: "02 | Convert with Proprietary Tech",
      description:
        "Using our in-house pyrolysis reactors, we convert waste into RDF Oil, ready for industrial use.",
    },
    {
      title: "03 | Checks for Assured Quality",
      description:
        "We check the oil before it leaves Moyna.",
    },
    {
      title: "04 | Deliver Fuel to Industry",
      description:
        "We deliver Super Fuel to factories that use industrial burners.",
    },
  ],
};

// const servicesData = {
//   title: "SERVICES",
//   btnText: " See More Services",
//   btnUrl: "/services",
//   service: [
//     {
//       title: "1,800+ tons",
//       subtitle:
//         "of plastic waste processed",
//       image: "/assets/img/service_thumb_1.jpg",
//       link: "services/home-garden",
//       tags: [
//         // { label: "Home", url: "/" },
//         // { label: "Garden", url: "/" },
//         // { label: "Landscape Design", url: "/" },
//         // { label: "Expert", url: "/" },
//       ],
//     },
//     {
//       title: "150,000+ litres/month",
//       subtitle:
//         "of clean fuel produced",
//       image: "/assets/img/service_thumb_2.jpg",
//       link: "services/plant-selection",
//       tags: [
//         // { label: "Home", url: "/" },
//         // { label: "Garden", url: "/" },
//         // { label: "Landscape Design", url: "/" },
//         // { label: "Expert", url: "/" },
//       ],
//     },
//     {
//       title: "100% repeat orders",
//       subtitle:
//         "from industrial clients",
//       image: "/assets/img/service_thumb_3.jpg",
//       link: "services/hard-scaping",
//       tags: [
//         // { label: "Home", url: "/" },
//         // { label: "Garden", url: "/" },
//         // { label: "Landscape Design", url: "/" },
//         // { label: "Expert", url: "/" },
//       ],
//     },
//     {
//       title: "Zero sulphur",
//       subtitle:
//         "in every litre we ship",
//       image: "/assets/img/service_thumb_4.jpg",
//       link: "services/public-garden",
//       tags: [
//         // { label: "Home", url: "/" },
//         // { label: "Garden", url: "/" },
//         // { label: "Landscape Design", url: "/" },
//         // { label: "Expert", url: "/" },
//       ],
//     },
//   ],
// };

const testimonialData = {
  sectionTitle: "Testimonial",
  testimonials: [
    {
      text: `We believe NHC offers not just a compelling business opportunity, but a critical environmental solution.`,
      name: "Sebastian Togelang",
      designation: "Founding Partner, Rigel Capital",
    },
    // {
    //   text: `We were blown away by the transformation NHC delivered. The entire process was smooth and the results were beyond our expectations.`,
    //   name: "RACHEL SMITH",
    //   designation: "Founder of GreenNest",
    // },
    // {
    //   text: `Working with NHC was a breeze. Their eco-friendly approach and stunning designs brought our space to life.`,
    //   name: "MARK LEE",
    //   designation: "Architect at EcoSpace",
    // },
  ],
};

// const worksData = {
//   title: "BLOGS AND PRESS <span>RELEASES</span>",
//   subtitle: "WORKS",
//   slides: [
//     {
//       image: "/assets/img/project_thumb_9.jpg",
//       name: "SERENE RETREAT",
//       location: "SUNNYVALE, CA",
//       description:
//         "A tranquil garden oasis perfect for your relaxation time with family or alone within your comfortable home.",
//     },
//     {
//       image: "/assets/img/project_thumb_10.jpg",
//       name: "ZEN HAVEN",
//       location: "PALO ALTO, CA",
//       description:
//         "This modern garden blends minimalist design with nature for a peaceful retreat.",
//     },
//     {
//       image: "/assets/img/project_thumb_11.jpg",
//       name: "URBAN EDEN",
//       location: "SAN FRANCISCO, CA",
//       description:
//         "An urban backyard transformed into a vibrant, green escape with blooming flowers and winding paths.",
//     },
//   ],
// };

const ctaData = {
  backgroundImage: "/assets/img/cta_bg.jpg",
  title: "Ready to talk about the next plant?",
  buttonText: "Talk to the founders",
  buttonUrl: "/contact?topic=investing",
};



export default function HomePage() {
  useEffect(() => {
    Aos.init({
      disable: 'mobile',
      duration: 1200,
      delay: 0.2,
      once: true
    });
    return () => Aos.refreshHard(); // Cleanup function
  }, []);

  pageTitle("Nataraj Hydrocarbons");
  return (
    <>
      <HeroSection />
      <ValueSection data={valueData} />
      <div className="nhc-home-sections">
        <div className="nhc-warm">
          <Expansion />
        </div>
        <Plant />
        <div className="nhc-audience">
          <Story label="Work with us" title="Where do you fit in?" items={[
            ["I invest for impact", "See what it takes to grow from 7.5 tonnes of oil a day to 100.", "/investors", "Meet the project"],
            ["I buy industrial fuel", "Compare the lab results with your current fuel and ask for a sample.", "/superfuel", "Explore Super Fuel"],
            ["I have waste plastic", "Tell us what your factory or municipality collects and how much you have each month.", "/contact?topic=plastic", "Offer us plastic"],
          ]} />
        </div>
        <FeatureSection data={featureData} />
      </div>
      <WorkingProcess data={workingProcessData} />
      {/* <ServicesSection data={servicesData} /> */}
      <TestimonialSection data={testimonialData} />
      {/* <WorksSection data={worksData} /> */}
      <CTASection data={ctaData} />
    </>
  );
}
