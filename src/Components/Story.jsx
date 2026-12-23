import { Link } from "react-router-dom";

export function Story({ label, title, items, children }) {
  return (
    <section className="container nhc-story">
      <p className="nhc-kicker">{label}</p>
      <h2>{title}</h2>
      <div className="nhc-columns">
        {items.map(([heading, text, url, action]) => (
          <article key={heading}>
            <h3>{heading}</h3>
            <p>{text}</p>
            {url && <Link to={url}>{action} →</Link>}
          </article>
        ))}
      </div>
      {children}
    </section>
  );
}

export function Plant() {
  return (
    <section className="container nhc-story">
      <div className="nhc-plant">
        <video controls playsInline preload="none" poster="/assets/img/video_block_bg.jpg" aria-label="Nataraj Hydrocarbons company film" src="/assets/videos/nhc_feature_video.mp4" />
        <div>
          <p className="nhc-kicker">Moyna, West Bengal</p>
          <h2>Inside the plant</h2>
          <p>Three batch reactors make oil for factories today. Alongside them, our team is testing a way to keep plastic moving through the reactor without stopping for each load.</p>
          <Link to="/technology">See how it works →</Link>
        </div>
      </div>
    </section>
  );
}

const results = [
  ["Calorific value", "11,030 kcal/kg"], ["Sulphur", "0.12%"], ["Ash", "0.0034%"],
  ["Water", "Nil"], ["Organic chloride", "138 mg/kg"],
  ["Flash point (typical)", "About 35 °C"], ["Appearance (typical)", "Dark brown to black"],
];

export function FuelReport() {
  return (
    <section className="container nhc-story">
      <div className="nhc-report">
        <div>
          <p className="nhc-kicker">Super Fuel · RDF oil</p>
          <h2>What’s in the oil?</h2>
          <p>R.V. Briggs tested our oil in April 2026 and SGS India in June 2026. Flash point and appearance are typical values. Ask for the full reports or a sample to test at your plant.</p>
          <Link className="nhc-button" to="/contact?topic=fuel">Request a sample ↗</Link>
        </div>
        <table aria-label="Reported fuel properties"><tbody>
          {results.map(([name, value]) => <tr key={name}><th scope="row">{name}</th><td>{value}</td></tr>)}
        </tbody></table>
      </div>
    </section>
  );
}
