import { FuelReport, Story } from "../../Components/Story";
import ServiceDetailsSection from "../../Components/ServiceDetails";
import { pageTitle } from "../../helper";
const serviceDetailsData = {
  breadcrumb: [
    { label: "Home", url: "/" },
    // { label: "Services", url: "/services" },
    { label: "Super Fuel" },
  ],
  // text:"TRASH TRANSFORMED. ENERGY DELIVERED.<br> (The science behind our sulphur-free RDF Oil.)",
  titleHighlight: "Fuel oil made from waste plastic",
  video: {
    url: "/assets/videos/nhc_feature_video.mp4", //https://www.youtube.com/embed/rRid6GCJtgc
    bgImage: "/assets/img/video_block_bg_2.jpg",
  },
  cta: {
    buttonUrl: "/contact?topic=fuel",
    buttonText: "Ask for a quote",
    bgImage: "/assets/img/cta_bg_4.jpg",
  },
  description: `
    Our flagship product, RDF Oil (Refuse-Derived Fuel Oil), turns non-recyclable plastic into high-calorific industrial fuel for steel plants, textile units and chemical processors. We sell Super Fuel as industrial fuel oil, not certified LDO.
    <br /><br />Considering a switch from furnace oil, LDO or LSHS? Ask us for the R.V. Briggs and SGS India test results and a trial to assess burner compatibility and fuel costs at your plant.

  `,
  brochureButtonText: "Download Brochure",
  brochureButtonUrl: "/assets/Nataraj_Hydrocarbons_Brochure.pdf",
  iconBoxes: [
    {
      iconClass: "fa6-solid:hand-holding-droplet",
      title: "Industrial boilers",
    },
    {
      iconClass: "fa6-solid:utensils",
      title: "Manufacturing & Heavy Industries",
    },
    {
      iconClass: "fa6-solid:vials",
      title: "Textiles & Garments"
    },
    {
      iconClass: "fa6-solid:feather",
      title: " Metal & Forging Plants",
    },
    {
      iconClass: "fa6-solid:seedling",
      title: "Chemical Processing Units",
    },
    // {
    //   iconClass: "fa6-solid:handshake",
    //   title: "Sustainable Eco-Friendly Options",
    // },
  ],
};

export default function ServiceDetailsPage() {
  pageTitle("Superfuel (RDF) | NHC");
  return (
    <>
      <ServiceDetailsSection data={serviceDetailsData} />
      <FuelReport />
      <Story label="Before you switch" title="Try it in your plant" items={[
        ["Check your burner", "Share your burner model, current fuel and monthly consumption with our team."],
        ["Review storage", "Ask for the safety data sheet and have your safety team review the fuel’s flash point and your storage arrangements."],
        ["Start with a trial", "Compare heat output and operating cost over a shift before placing a larger order.", "/contact?topic=fuel", "Ask for a quote"],
      ]} />
    </>
  );
}
