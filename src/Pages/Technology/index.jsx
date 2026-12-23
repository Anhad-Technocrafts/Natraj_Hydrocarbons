import { FuelReport, Story } from "../../Components/Story";
import React from "react";
import PageHeading from "../../Components/PageHeading";
import AboutUs from "../../Components/Aboutus";
import Vission from "../../Components/Vission/Vission";
import ValueSection from "../../Components/ValueSection";
import FeatureSection from "../../Components/FeatureSection";
import TeamMember from "../../Components/Team";
import BrandSection from "../../Components/BrandSection";
import WorkSection1 from "../../Components/WorksSection/WorkSection1";
import CardSection from "../../Components/CardSection";
import { pageTitle } from "../../helper";
import CTASection from "../../Components/CTASection";
import AnimatedTimeline from "../../Components/Aboutus/AnimatedTimeline";
import CoreValuesSection from "../../Components/Aboutus/CoreValuesSection";


import { useEffect } from "react";
import Aos from "aos";
import OurProcess from "../../Components/OurProcess";
import OurTechApart from "../../Components/OurTechApart";
import IndustrialApplicationComponent from "../../Components/IndustrialApplication";
import TechSpecsSnapshot from "../../Components/TechSpecsSnapshot";
import TechnologyHeroSection from "../../Components/TechnologyHeroSection";

const BreadcrumbsData = {
  backgroundImage: "/assets/img/technology-banner.jpg",
  title: "A reactor that keeps running.",
  breadcrumbs: [
    { label: "Home", link: "/" },
    { label: "Technology", active: true },
  ],
};


const technologyHeroSectionData = {
  introduction: "A batch reactor heats plastic, cools down and stops for cleaning before the next load. That’s how our three production reactors work today.",
  introduction1: "Our continuous demo takes in fresh plastic while oil and solid char come out. We designed and built it at Moyna.",
  introduction2: "It processes about 2.4 tonnes of plastic a day. The next test is keeping that rhythm in a much larger vessel.",
  video: {
    videoUrl: "/assets/videos/nhc_feature_video.mp4",
    backgroundImage: "/assets/img/technology_image1.jpg",
  },
  cta: {
    backgroundImage: "/assets/img/technology_image1.jpg",
  },
};

const ourProcessData = [
  {
    step: 1,
    title: 'Collect',
    desc: 'We source post-consumer and industrial plastic waste that’s non-recyclable and destined for landfills or incineration.'
  },
  {
    step: 2,
    title: 'Heat',
    desc: 'Inside our in-house designed reactors, the plastic is heated without oxygen. The plastic breaks down into hydrocarbon vapours.'
  },
  {
    step: 3,
    title: 'Condense',
    desc: 'The vapour cools into oil. We can reuse the remaining gas for heat.'
  },
  {
    step: 4,
    title: 'Clean',
    desc: 'A wet scrubber cleans the flue gas. We check the oil before it leaves the plant.'
  }
];

const ourTechApartData = [
  {
    id: 1,
    icon: '/assets/img/reactor_design_img.png',
    title: 'Reactor fouling',
    desc: 'Our system clears char from the reactor walls as it runs so heat can reach the plastic.'
  },
  {
    id: 2,
    icon: '/assets/img/sulphur_refinement_img.png',
    title: 'Waxy oil',
    desc: 'Our catalyst helps reduce wax and chlorine while the oil forms.'
  },
  {
    id: 3,
    icon: '/assets/img/kcal_img.png',
    title: 'Mixed plastic',
    desc: 'We designed the reactor to process municipal plastic alongside industrial waste.'
  },
  {
    id: 4,
    icon: '/assets/img/high_calorific_img.png',
    title: 'The demo line',
    desc: 'Our continuous demo reactor processes about 2.4 tonnes of plastic a day. We plan to scale this design for commercial production.'
  }
]


const industrialApplicationData = {
  title: "Our RDF Oil is used by",
  list: ["Textile & Garment Units","Steel & Metal Processing Plants","Food Manufacturing Industries","Chemical Plants","Any industrial furnace relying on LDO or furnace oil"],
  image: '/assets/img/industrial_application_img.jpg'
};

const ctaData = {
  backgroundImage: "/assets/img/cta_bg.jpg",
  title: "Have a technical question?",
  buttonText: "Contact Us",
  buttonUrl: "/contact?topic=technology",
};


export default function TechnologyPage() {

  useEffect(() => {
    Aos.init({
      disable: 'mobile',
      duration: 1200,
      delay: 0.2,
      once: true
    });
    return () => Aos.refreshHard(); // Cleanup function
  }, []);

  pageTitle("Technology | NHC");
  return (
    <>
      <PageHeading data={BreadcrumbsData} />
      <TechnologyHeroSection data={technologyHeroSectionData} />
      <section>
        <div className="container">
          <div className="cs_slider cs_style_1 cs_slider_gap_24">
            <div className="cs_section_heading cs_style_2 cs_color_1">
              <h2
                className="cs_section_title cs_fs_80 mb-0"
                data-aos="fade-down"
                dangerouslySetInnerHTML={{ __html: "From plastic to oil in four steps" }}
              />
            </div>
            {/* <p className="cs_section_title cs_fs_32 mb-0 stepNumberText" data-aos="fade-down">In 4 Steps</p> */}
          </div>
        </div>
      </section>
      <OurProcess data={ourProcessData} />
      <section>
        <div className="container">
          <div className="cs_height_100 cs_height_lg_70" />
          <div className="cs_slider cs_style_1 cs_slider_gap_24">
            <div className="cs_section_heading cs_style_2 cs_color_1">
              <h2
                className="cs_section_title cs_fs_80 mb-0"
                data-aos="fade-down"
                dangerouslySetInnerHTML={{ __html: `What keeps the oil flowing?` }}
              />
            </div>
          </div>
        </div>
      </section>
      <OurTechApart data={ourTechApartData} />
      <FuelReport />
      <section>
        <div className="container">          
            <div className="cs_height_100 cs_height_lg_70" />
             <div className="cs_height_100 cs_height_lg_70" />
          <div className="cs_slider cs_style_1 cs_slider_gap_24">
            <div className="cs_section_heading cs_style_2 cs_color_1">
              <h2
                className="cs_section_title cs_fs_80 mb-0"
                data-aos="fade-down"
                dangerouslySetInnerHTML={{ __html: `Industrial  <br /><span>Application</span>` }}
              />
            </div>
          </div>
        </div>
      </section>
      <IndustrialApplicationComponent data={industrialApplicationData} />
      <Story label="After purification" title="One oil, several possible destinations" items={[
        ["Today", "Factories use our oil in industrial heating applications.", "/superfuel", "Explore Super Fuel"],
        ["Next", "We’re evaluating ways to reduce chlorine, silicon and metals for petrochemical buyers."],
        ["Further ahead", "Export markets and methanol production are possibilities we’re exploring.", "/investors", "See the expansion plan"],
      ]} />
      <CTASection data={ctaData} />
    </>
  );
}
