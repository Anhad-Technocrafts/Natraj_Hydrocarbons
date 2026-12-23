import { Link } from "react-router-dom";
import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";

export default function HeroSection() {
  return (
    <section className="nhc-home">
      <div className="container">
        <div className="nhc-intro">
          <div>
            <p className="nhc-kicker">Nataraj Hydrocarbons</p>
            <h1>Waste plastic in.<br /><em>Fuel oil out.</em></h1>
          </div>
          <div>
            <p>We turn plastic that recyclers can’t use into oil that runs factories. Next up, a plant designed to produce 13 times as much oil.</p>
            <div className="nhc-actions">
              <Link className="nhc-button" to="/investors">See what’s next <span aria-hidden="true">↗</span></Link>
              <a href="/assets/Nataraj_Hydrocarbons_Brochure.pdf" target="_blank" rel="noreferrer">Download brochure ↓</a>
            </div>
          </div>
        </div>
        <ReactCompareSlider
          className="nhc-compare" position={18}
          itemOne={<ReactCompareSliderImage src="/assets/img/waste_plastic_hero.png" alt="Waste plastic" />}
          itemTwo={<ReactCompareSliderImage src="/assets/img/nhc_fuel_to_factory_hero.png" alt="Super Fuel tanker delivering oil to a factory" />}
        />
        <p className="nhc-hint">↔ &nbsp; Slide to turn waste into fuel · Illustration</p>
      </div>
    </section>
  );
}
