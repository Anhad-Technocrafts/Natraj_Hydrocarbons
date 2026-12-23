import { TechnologyIntro, ProcessLine } from "../../Components/Illustrations";
import { FuelReport, Story } from "../../Components/Story";
import { pageTitle } from "../../helper";
import CTASection from "../../Components/CTASection";


import { useEffect } from "react";
import Aos from "aos";
import OurProcess from "../../Components/OurProcess";
import OurTechApart from "../../Components/OurTechApart";
import IndustrialApplicationComponent from "../../Components/IndustrialApplication";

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
      <TechnologyIntro />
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
      <ProcessLine />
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
        ["Next", "Purified oil could replace some crude-derived naphtha in new plastics. SGS measured 138 mg/kg of organic chloride in June 2026. We’re testing how to reduce chlorine, silicon and metals further."],
        ["Further ahead", "Export markets and methanol production are possibilities we’re exploring.", "/investors", "See the expansion plan"],
      ]} />
      <CTASection data={ctaData} />
    </>
  );
}
