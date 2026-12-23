import { Link } from "react-router-dom";
import { FuelHero } from "../../Components/Illustrations";
import { FuelReport, Story } from "../../Components/Story";
import ServiceDetailsSection from "../../Components/ServiceDetails";
const serviceDetailsData = {
  description: `
    Our flagship product, RDF Oil (Refuse-Derived Fuel Oil), turns non-recyclable plastic into high-calorific industrial fuel for steel plants, textile units and chemical processors. We sell Super Fuel as industrial fuel oil, not certified LDO.
    <br /><br />Considering a switch from furnace oil, LDO or LSHS? Ask us for the R.V. Briggs and SGS India test results and a trial to assess burner compatibility and fuel costs at your plant.

  `,
  brochureButtonText: "Download Brochure",
  brochureButtonUrl: "/assets/Nataraj_Hydrocarbons_Brochure.pdf",
  iconBoxes: [
    {
      iconClass: "fa6-solid:hand-holding-droplet",
      title: "Industrial Boilers",
    },
    {
      iconClass: "fa6-solid:industry",
      title: "Manufacturing & Heavy Industries",
    },
    {
      iconClass: "fa6-solid:shirt",
      title: "Textiles & Garments"
    },
    {
      iconClass: "fa6-solid:hammer",
      title: "Metal & Forging Plants",
    },
    {
      iconClass: "fa6-solid:flask",
      title: "Chemical Processing Units",
    },
    // {
    //   iconClass: "fa6-solid:handshake",
    //   title: "Sustainable Eco-Friendly Options",
    // },
  ],
};

export default function ServiceDetailsPage() {
  return (
    <>
      <FuelHero />
      <ServiceDetailsSection data={serviceDetailsData} />
      <FuelReport warm />
      <Story label="Applications" title="Where factories use Super Fuel" items={[
        ["Steel and metal", "Reheating metal, forging and starting furnaces."],
        ["Textiles", "Boilers and process heat in textile and garment units."],
        ["Chemicals", "Industrial burners in plants that currently use furnace oil or LDO."],
      ]} />
      <div className="nhc-mint">
        <Story label="Before you switch" title="Try it in your plant" items={[
          ["Check your burner", "Share your burner model, current fuel and monthly consumption and location so we can discuss viscosity and pricing."],
          ["Review storage", "With a typical flash point around 35 °C, Super Fuel is flammable. Ask for the safety data sheet and have your safety team review the fuel’s flash point and your storage arrangements."],
          ["Start with a trial", "Compare heat output and operating cost over a shift before placing a larger order.", "/contact/?topic=fuel", "Ask for a quote"],
        ]}>
          <details className="nhc-detail" open>
            <summary>Is pyrolysis oil cheaper than furnace oil or light diesel oil (LDO)?</summary>
            <p>It depends on the delivered price and how much fuel your plant needs for the same output. A lower price per litre can still cost more if the burner uses more fuel.</p>
            <p>For a boiler, compare the cost per tonne of steam. Multiply the fuel consumed during a trial by its delivered unit price, add any extra operating costs and divide by the tonnes of steam produced. Compare both fuels at the same load and steam conditions.</p>
          </details>
          <details className="nhc-detail">
            <summary>How do I get a delivered industrial fuel oil price?</summary>
            <p>Send your delivery PIN code, monthly volume, current fuel and burner model. Ask for the price per litre or kilogram, freight, taxes and minimum delivery quantity so you can compare quotes on the same basis.</p>
            <Link to="/contact/?topic=fuel">Request a delivered fuel quote →</Link>
          </details>
          <details className="nhc-detail">
            <summary>Can I replace LDO with Super Fuel in my existing burner?</summary>
            <p>Super Fuel is an industrial pyrolysis oil, not certified LDO. Ask your equipment supplier to review the laboratory report and safety data sheet for your installation before arranging a trial.</p>
            <Link to="/technology/">How our pyrolysis process works →</Link>
          </details>
        </Story>
      </div>
    </>
  );
}
