import { Link } from "react-router-dom";
import Expansion from "../Components/Expansion";
import { Story } from "../Components/Story";
import CTASection from "../Components/CTASection";

function DrumGrid() {
  // Each drum represents one demo unit's daily intake, rounded to whole drums.
  const count = Math.round(400 / 2.4);
  return (
    <figure className="nhc-drums">
      <div role="img" aria-label="One gold drum shows the demo unit’s intake. All 167 drums represent the proposed plant.">
        {Array.from({length: count}, (_, i) => (
          <i key={i} className={i === 20 ? "running" : ""} style={{"--delay": (i % 17 + Math.floor(i / 17)) * 45 + "ms"}} />
        ))}
      </div>
      <figcaption>One gold drum is today’s demo. All {count} together show the planned plant’s daily plastic intake, rounded to the nearest drum.</figcaption>
    </figure>
  );
}

export default function Investors() {
  return (
    <>
      <section className="nhc-banner">
        <div className="container">
          <div>
            <p className="nhc-kicker">Investors · West Bengal</p>
            <h1>The small one is running. <em>The big one is next.</em></h1>
            <p>Our continuous pyrolysis demo in Moyna processes 2.4 tonnes of waste plastic a day. We’re planning a commercial plant for up to 400 tonnes of municipal waste a day.</p>
            <Link className="nhc-button" to="/contact/?topic=investing">Talk to the founders ↗</Link>
          </div>
          <DrumGrid />
        </div>
      </section>
      <Expansion detailed />
      <div className="nhc-mint">
        <Story label="The market" title="How much room is there to grow?" items={[
          ["7.3 million tonnes", "India used about 7.3 million tonnes of industrial fuel oil in FY 2024–25, according to PPAC figures cited by NHC. At 100 tonnes a day for a full year, one plant would supply about 0.5% of that volume."],
          ["From 2 to 19", "Kolkata and Baidyabati already supply plastic. We aim to work with 19 municipalities as processing capacity grows."],
          ["A test of scale", "We developed the reactor, catalyst and char removal system in-house. The next test is whether the design performs as consistently in a much larger vessel.", "/technology/", "Explore the reactor"],
        ]}>
          <details className="nhc-detail">
          <summary>How much fuel oil does Nataraj Hydrocarbons produce today?</summary>
          <p>Our three batch reactors produce about 7.5 tonnes of oil per day. The 100-tonne daily figure is the oil output target for a proposed commercial plant. The demo’s 2.4 tonnes per day measures plastic going in, not oil coming out.</p>
        </details>
        <details className="nhc-detail">
          <summary>What can investors ask the founders about?</summary>
          <p>Ask about current plant utilisation, contracted waste supply, buyer trials, capital requirements and the milestones for testing continuous production at commercial scale.</p>
          <Link to="/contact/?topic=investing">Send an investor enquiry →</Link>
        </details>
        <details className="nhc-detail"><summary>Why is scaling up difficult?</summary>
            <p>Heat must reach the plastic evenly as the reactor grows. Char buildup can interrupt production. Our design removes char during operation, but a larger plant still has to prove its uptime and yield.</p>
            <p>For context, see <a href="https://www.ccpe.fraunhofer.de/en/news/press-releases/2025/chemical-recycling-europe-map.html">Fraunhofer’s European recycling project map</a> and the <a href="https://kleanindustries.com/insights/market-analysis-reports/pryme-rotterdam-plastic-pyrolysis-closure/">Rotterdam plant case study</a>.</p>
          </details>
        </Story>
      </div>
      <section className="nhc-sand">
        <Story label="For ESG investors" title="What we measure and what we estimate" items={[
          ["Environment", "We process hard-to-recycle plastic in a closed reactor. A wet scrubber treats flue gas. Outside labs test the oil, including its reported 0.12% sulphur content.", "/superfuel/", "See fuel properties"],
          ["Communities", "Our municipal partnerships connect waste collection to local industry. Our work relates to UN goals 9, 11 and 12 on industry, sustainable cities and responsible production."],
          ["Governance", "A non-executive director sits on our board. We share progress with investors in a quarterly letter and publish fuel test results.", "/about/", "Meet the team"],
        ]}>
          <details className="nhc-detail"><summary>How much carbon stays in the char?</summary>
            <p>We produce about 100 tonnes of solid char a month. Based on its energy content of around 4,000 kcal/kg, we estimate roughly half its weight is carbon. We need a laboratory test to confirm that estimate.</p>
            <p>If burned, those 50 tonnes of carbon would form about 185 tonnes of CO₂. The carbon stays stored only while the char remains unburned. This comparison excludes emissions from using our oil and does not measure net emissions savings.</p>
          </details>
        </Story>
      </section>
      <Story label="The roadmap" title="Four steps from demo to more plants" items={[
        ["01 · Running today", "The demo reactor is operating at Moyna."],
        ["02 · Testing new uses", "A petrochemical buyer has given two oil samples conditional approval. Commercial supply still depends on meeting purity requirements."],
        ["03 · First plant", "We plan to test the design at 100 tonnes of oil a day in West Bengal."],
        ["04 · More plants", "If the economics and performance hold, we aim to repeat the design in India and explore markets abroad."],
      ]} />
      <div className="nhc-mint">
        <Story label="Longer term" title="Oil is the start. Where could it lead?" items={[
          ["Methanol", "We’re exploring gasification of waste, biomass and char to make methanol for shipping, transport and chemical plants."],
          ["Carbon credits", "We plan to explore registration under India’s carbon credit programme. We have yet to register a project. Any future income depends on approval and verified results."],
          ["Carbon removal", "Our long-term goal is to store more carbon than we emit by using biomass and keeping its carbon in solid form. We haven’t reached that goal or started making methanol."],
        ]}>
          <blockquote className="nhc-quote">“Not just a compelling business opportunity, but a critical environmental solution.”
            <footer>Sebastian Togelang · Rigel Capital, now Altirra Ventures · <Link to="/press/">Read the June 2025 announcement →</Link></footer>
          </blockquote>
          <p className="small">This information is not an offer or invitation to subscribe for securities. Future projects are plans, not forecasts or guarantees. Actual results may differ.</p>
        </Story>
      </div>
      <CTASection data={{ backgroundImage: "/assets/img/cta_bg.jpg", title: "Want to know more about the next plant?", buttonText: "Talk to the founders", buttonUrl: "/contact/?topic=investing" }} />
    </>
  );
}
