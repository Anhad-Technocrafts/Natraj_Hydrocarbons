import { Certificate } from "../Story";
import { useState } from "react";
import { Link } from "react-router-dom";
import "./expansion.scss";

const milestones = [
  ["At Moyna", "Three batch reactors produce about 7.5 tonnes of oil a day. Kolkata and Baidyabati supply around 250 tonnes of plastic a month, alongside waste from industrial suppliers."],
  ["Continuous production", "Our team designed and built a demonstration reactor that processes about 2.4 tonnes of plastic a day. It can accept fresh material while the reactor runs."],
  ["The first commercial line", "We aim to produce 100 tonnes of oil a day. Depending on the feedstock, that could take up to 400 tonnes of municipal waste or about 200 tonnes of industrial plastic daily."],
  ["Further expansion", "Before building more plants, we need to show that a larger reactor can sustain the demo’s performance. We are also evaluating whether further purification could make our oil suitable for producing new plastic."],
];

const comparisons = {
  oil: ["Daily fuel oil output", "Batch plant", "≈ 7.5 tonnes", "100 tonnes", 7.5, "Our target is roughly 13 times today’s output."],
  plastic: ["Daily plastic intake", "Continuous demo", "2.4 tonnes", "Up to 400 tonnes", 0.6, "The target assumes municipal waste. With industrial plastic, the planned intake is about 200 tonnes a day."],
};

function CapacityChart({ interactive }) {
  const [metric, setMetric] = useState("oil");
  const [heading, source, current, planned, percent, note] = comparisons[metric];
  return (
    <figure className="col-lg-6 mb-0">
      <div className="nhc-output">
        {interactive && (
          <div className="nhc-switch" role="group" aria-label="Compare daily capacity">
            {Object.keys(comparisons).map(key => (
              <button key={key} type="button" aria-pressed={metric === key} onClick={() => setMetric(key)}>
                {key === "oil" ? "Oil output" : "Plastic intake"}
              </button>
            ))}
          </div>
        )}
        <div aria-live="polite" aria-atomic="true">
          <div className="nhc-caption">{heading}</div>
          <div className="nhc-legend">{source}<strong>{current}</strong></div>
          <div className="nhc-track" aria-hidden="true"><span style={{ width: percent + "%" }} /></div>
          <div className="nhc-legend">Planned plant<strong>{planned}</strong></div>
          <div className="nhc-track nhc-target" aria-hidden="true" />
          <small>{note}</small>
        </div>
      </div>
    </figure>
  );
}

export default function Expansion({ detailed = false }) {
  return (
    <>
      <section className="nhc-expansion container" aria-labelledby="expansion-title">
        <div className="row gy-4 align-items-center">
          <div className="col-lg-6 pe-lg-5">
            <p className="nhc-label">Investor overview</p>
            <h2 id="expansion-title">
              {detailed ? "Buyers want more than we can make" : "From 7.5 tonnes of oil a day to 100"}
            </h2>
            <p>
              {detailed
                ? "One industrial customer has asked for more oil each month than our entire plant produces. To serve larger orders, we plan to move from processing one batch at a time to feeding plastic into a running reactor."
                : "Our three reactors at Moyna run at capacity between maintenance stops. With buyers asking for more Super Fuel, we’ve built a continuous demonstration reactor and are planning our first commercial line."}
            </p>
            <Link className="nhc-link" to={detailed ? "/technology/" : "/investors/"}>
              {detailed ? "Explore our technology" : "Explore the expansion plan"} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <CapacityChart interactive={detailed} />
        </div>
      </section>
      {detailed && (
        <>
          <section className="nhc-warm nhc-band">
            <div className="container nhc-expansion">
              <h2>Inside the production plan</h2>
              <ol className="row gy-4 list-unstyled">
                {milestones.map(([title, copy], index) => (
                  <li key={title} className="col-md-6 col-xl-3">
                    <h3><span>0{index + 1}</span>{title}</h3>
                    <p>{copy}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
          <section className="container nhc-expansion">
            <div className="row gy-4 nhc-impact">
              <div className="col-lg-5">
                <p className="nhc-label">Environmental impact</p>
                <h2>7,280 tonnes of waste plastic processed</h2>
                <Link className="nhc-link" to="/superfuel/">See how factories use Super Fuel →</Link>
              </div>
              <div className="col-lg-7">
                <p>We turn plastic that conventional recyclers cannot use into industrial fuel. We track the waste we process separately from carbon savings. Assessing our climate impact also means accounting for the emissions when customers burn the oil.</p>
                <p>We’re evaluating approved uses for the solid char left after pyrolysis.</p>
                <Certificate />
                <Link className="nhc-link" to="/contact/?topic=investing">Talk to the founders →</Link>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
