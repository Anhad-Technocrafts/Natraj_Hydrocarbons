import { Story } from "../../Components/Story";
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

const BreadcrumbsData = {
  backgroundImage: "/assets/img/about_heading_bg.jpg",
  title: "The people behind Trash to Tank.",
  breadcrumbs: [
    { label: "Home", link: "/" },
    { label: "About", active: true },
  ],
};

const aboutUsData = {
  title: "Why <span>Nataraj?</span>",
  introduction: "Nataraj is the dancer who destroys and creates. That idea gave us our name. What one industry throws away can become the fuel another needs.",
  introduction1: "In 2022, Rahul Bansal and Nitish Jain started with one batch reactor. Today our team makes industrial fuel at Moyna and runs a continuous demonstration unit alongside it.",
  video: {
    url: "/assets/videos/nhc_feature_video.mp4",
    backgroundImage: "/assets/img/video_block_bg.jpg",
  },
  cta: {
    backgroundImage: "/assets/img/cta_bg_3.jpg",
    buttonUrl: "/projects",
    // buttonText: "Explore Now",
  },
};

// const valueData = {
//   sectionTitle: "VALUES",
//   values: [{ text: "Landscape Design" }, { text: "Indoor Garden" }],
// };

// const featureData = {
//   sectionTitle: "OUR <span>TIMELINE </span> <br>AT A GLANCE</br> ",
//   buttonText: "Our Products",
//   buttonUrl: "/services",
//   image: "/assets/img/feature_thumb.jpg",
//   features: [
//     {
//       icon: "fa6-regular:heart",
//       title: "Founding And Origins",
//       description:
//         "2022 – Founded in Kolkata by Rahul Bansal & Nitish Jain",
//     },
//     {
//       icon: "fa6-solid:link",
//       title: "Technology Development",
//       description:
//         "In-house pyrolysis reactors developed & tested",
//     },
//     {
//       icon: "fa6-solid:layer-group",
//       title: "Initial Production Capacity",
//       description:
//         "Initial production capacity: 50,000 litres/month",
//     },
//     {
//       icon: "fa6-brands:ubuntu",
//       title: "Client Retention",
//       description:
//         "100% repeat client orders from industrial buyers",
//     },

//     {
//       icon: "fa6-brands:ubuntu",
//       title: "Scaling And Growth Projection",
//       description:
//         "Now scaled to 150,000+ litres/month, expanding to 350,000 litres/month in FY26",
//     },
//   ],
// };

const teamMembersData = {
  title: `The founders`,
  subtitle: "FOUNDERS",
  teamMembers: [
    {
      img: "/assets/img/team_member_1.jpg",
      name: "Rahul Bansal",
      role: "Co-founder and Director",
      description: "Rahul leads research and production. He designed and built the continuous reactor, drawing on his work in energy and hydrocarbon research and his MSc from Cranfield University.",
    },
    {
      img: "/assets/img/team_member_2.jpg",
      name: "Nitish Jain",
      role: "Co-founder and Director",
      description: "A Chartered Accountant with over 13 years in plastics manufacturing, Nitish leads sales, purchasing and finance.",
    },
    // {
    //   img: "/assets/img/team_member_3.jpg",
    //   name: "Emily Parker",
    //   role: "Horticulture Expert",
    //   description: "Experienced in 10 years of Garden Landscape design.",
    // },
    // {
    //   img: "/assets/img/team_member_4.jpg",
    //   name: "David Anderson",
    //   role: "Team Project Manager",
    //   description: "Experienced in 10 years of Garden Landscape design.",
    // },
    // {
    //   img: "/assets/img/team_member_2.jpg",
    //   name: "John Mason",
    //   role: "Landscape Architect",
    //   description: "Experienced in 10 years of Garden Landscape design.",
    // },
  ],
};

// const brandLogos = [
//   "/assets/img/brand_logo_1.svg",
//   "/assets/img/brand_logo_2.svg",
//   "/assets/img/brand_logo_3.svg",
//   "/assets/img/brand_logo_4.svg",
//   "/assets/img/brand_logo_5.svg",
//   "/assets/img/brand_logo_6.svg",
//   "/assets/img/brand_logo_3.svg",
// ];

const WorkingData = {
  title: "OUR <span>WORK</span>",
  subtitle: "GALLERY",
  galleryItems: [
    {
      imgSrc: "/assets/img/work_thumb_1.jpg",
      title: "Gallery A",
      year: "2024",
      height: "694px",
    },
    {
      imgSrc: "/assets/img/work_thumb_2.jpg",
      title: "Gallery B",
      year: "2024",
      height: "287px",
    },
    {
      imgSrc: "/assets/img/work_thumb_2.jpg",
      title: "Gallery B",
      year: "2024",
      height: "383px",
    },
    {
      imgSrc: "/assets/img/work_thumb_4.jpg",
      title: "Gallery D",
      year: "2024",
      height: "480px",
    },
    {
      imgSrc: "/assets/img/work_thumb_5.jpg",
      title: "Gallery E",
      year: "2024",
      height: "190px",
    },
  ],
};

// const cardData = {
//   backgroundImage: "/assets/img/card_bg.jpg",
//   tags: ["Home", "Garden", "Landscape Design", "Expert"],
//   title: "MAKE YOUR DREAM <br /> GARDEN INTO REALITY",
//   buttonLink: "/projects",
// };

const VisionUsData = {
  title: "Our vision",
  introduction: "Give hard-to-recycle plastic a use close to where it’s collected.",
  introduction1: "Start in West Bengal, then take what works to more plants.",
};
const MissionUsData = {
  title: "Our mission",
  introduction: "Make industrial fuel from the plastic that recyclers leave behind.",
  introduction1: "Build a continuous process that can handle more waste every day.",
};
const ctaData = {
  backgroundImage: "/assets/img/cta_bg.jpg",
  title: "Work with us.",
  buttonText: "Contact Us",
  buttonUrl: "/contact",
};

export default function AboutPage() {

  useEffect(() => {
    Aos.init({
      disable: 'mobile',
      duration: 1200,
      delay: 0.2,
      once: true
    });
    return () => Aos.refreshHard(); // Cleanup function
  }, []);

  pageTitle("About Us | NHC");
  return (
    <>
      <PageHeading data={BreadcrumbsData} />
      <AboutUs data={aboutUsData} />
      {/* <div className="cs_heading_bg cs_white_color">
        <ValueSection data={valueData} />
        <FeatureSection data={featureData} />
      </div> */}
      {/* <hr className="conditional_pageflow_hr" /> */}
      <section>
        <div className="cs_height_100 cs_height_lg_70" />
        <div className="container">
          <div className="cs_slider cs_style_1 cs_slider_gap_24">
            <div className="cs_section_heading cs_style_2 cs_color_1">
              <h2
                className="cs_section_title cs_fs_80 mb-0"
                data-aos="fade-down"
                dangerouslySetInnerHTML={{ __html: "Our Purpose" }}
              />

              <div className="cs_section_right">
                <h3
                  className="cs_brackets_title cs_normal cs_fs_16 mb-0"
                  dangerouslySetInnerHTML={{ __html: "Vision and Mission" }}
                ></h3>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Vission data={VisionUsData} />
      <Vission data={MissionUsData} />
      <CoreValuesSection />
      {/* <hr className="conditional_pageflow_hr" /> */}

      {/* Our Story Stuff/ Timeline */}
      <section>
        <div className="cs_height_100 cs_height_lg_70" />
        <div className="container">
          <div className="cs_slider cs_style_1 cs_slider_gap_24">
            <div className="cs_section_heading cs_style_2 cs_color_1">
              <h2
                className="cs_section_title cs_fs_80 mb-0"
                data-aos="fade-down"
                dangerouslySetInnerHTML={{ __html: "Our Story" }}
              />

              <div className="cs_section_right">
                <h3
                  className="cs_brackets_title cs_normal cs_fs_16 mb-0"
                  dangerouslySetInnerHTML={{ __html: "Story" }}
                ></h3>
              </div>
            </div>
            <div className="cs_height_50 cs_height_lg_50" />
            <div className="row">
              <div className="col-lg-10">
                <AnimatedTimeline />
              </div>
              <div className="col-lg-2">
                <div className="w-100 h-100 cus_story_side" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <TeamMember data={teamMembersData} />
      <Story label="How we work" title="From the plant to the boardroom" items={[
        ["Governance", "Nirmal Rajaram, Managing Partner of Altirra Ventures, serves as a non-executive director and supports business development."],
        ["Independent testing", "We share measured fuel properties so buyers can judge the oil against their own requirements.", "/superfuel", "See the results"],
        ["Moyna", "Our ISCC PLUS certificate covered collection and pyrolysis from 27 October 2025 to 26 October 2026. Renewal is underway.", "/investors", "Explore the next plant"],
      ]} />
      {/* <BrandSection data={brandLogos} /> */}
      {/* <WorkSection1 data={WorkingData} /> */}
      {/* <CardSection data={cardData} /> */}
      <CTASection data={ctaData} />
    </>
  );
}
