import BlogDetailsSection from "../../Components/BlogsDetails";
import PageHeading from "../../Components/PageHeading";
import { pageTitle } from "../../helper";


const BreadcrumbsData = {
  backgroundImage: "/assets/img/about_heading_bg.jpg",
  breadcrumbs: [
    { label: "Home", link: "/" },
    { label: "Press", active: true },
  ],
  title: "Press",
};

const blogData = {
  postThumb: "/assets/img/Social-Media-PostWebsite-Article-for-Nataraj-Hydrocarbons-Private-Limited.png",
  date: "24 June 2025",
  category: { title: "Press", url: "/press" },

  title: "Rigel Capital Invests in Nataraj Hydrocarbons Private Limited to Tackle Plastic Waste Through Clean Fuel Innovation",
  content: [
    {
      type: "p",
      text: `Singapore — Rigel Capital is deepening its focus on climate innovation with its latest investment in Nataraj Hydrocarbons Private Limited (“NHC”), a pioneering clean-tech company founded by Rahul Bansal and Nitish Jain. Rigel has invested in NHC’s first external round to support its mission of converting plastic waste into clean fuel—a scalable and environmentally sustainable alternative to traditional fossil fuels.`,
    },
    {
      type: "p",
      text: `NHC stands at the forefront of sustainable innovation. By leveraging proprietary pyrolysis solutions, the company transforms waste plastic into usable clean fuels, offering a scalable alternative to traditional fossil-based energy sources. NHC has developed in-house technology to address known limitations in the process, such as reactor descaling and fuel refinement, demonstrating both technical expertise and operational excellence.`,
    },
    {
      type: "p",
      text: `With an existing monthly capacity of 150,000 liters of clean fuel and 100% repeat orders from industrial clients, NHC is now building a new production line that will increase capacity to 350,000 liters/month. The demand for substitutes to Light Diesel Oil and Furnace Oil in India and other global markets is surging, and NHC is strategically positioned to capture this momentum.`,
    },
    {
      type: "p",
      text: `“We believe NHC offers not just a compelling business opportunity, but a critical environmental solution,” said Sebastian Togelang, Founding Partner of Rigel Capital. “Their proven technology, repeat customer traction, and clear roadmap to scale make them a standout in the clean energy space.”`,
    },
    {
      type: "p",
      text: `The two Directors and Co-Founders of Nataraj shared their thoughts: “We are grateful that Rigel Capital has believed in our vision of making India a benchmark in waste plastic recycling and processing clean fuels”, said Rahul Bansal, “We believe that we will meet the expectations of our investors in creating value in a sustainable and scalable manner “, said Nitish Jain.`,
    },
    {
      type: "p",
      text: `With plans for a Series A round underway, NHC aims to expand across new geographies, scale production further, and explore future innovations such as Methanol production. This investment aligns with Rigel Capital’s commitment to backing transformative ventures at the intersection of sustainability, technology, and impact.`,
    },
  ],

  property: {
    title: "About Rigel Capital:",
    description: `Rigel Capital is an investor and ecosystem builder focused on connecting the West and East to foster a global innovation ecosystem. We back hyper-growth companies across supply chain, logistics, green mobility, e-commerce enablement, health, sustainability and other transformative technology sectors. `
  },

};

export default function Press() {
  pageTitle("Press | NHC");
  return (
    <>
      <PageHeading data={BreadcrumbsData} />
      <article>
        <div className="nhc-warm">
          <div className="container nhc-band">
            <p className="nhc-kicker">Investment news</p>
            <p className="mb-0">Altirra Ventures invested in 2025 under its former name, Rigel Capital. Figures and plans in this announcement reflect the original publication date.</p>
          </div>
        </div>
        <div className="container nhc-story">
          <div className="row"><BlogDetailsSection data={blogData} /></div>
        </div>
      </article>
    </>
  );
}
