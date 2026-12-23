import { Link } from "react-router-dom";

export function FuelHero() {
  return <section className="nhc-banner nhc-fuel">
    <div className="container">
      <div>
        <p className="nhc-kicker">Super Fuel</p>
        <h1>Fuel oil made from waste plastic.</h1>
        <p>Factories use our pyrolysis oil, also called RDF oil, in place of furnace oil and light diesel oil.</p>
        <div className="nhc-actions">
          <Link className="nhc-button" to="/contact/?topic=fuel">Ask for a quote ↗</Link>
          <a href="/assets/Nataraj_Hydrocarbons_Brochure.pdf">Download brochure ↓</a>
        </div>
      </div>
      <svg viewBox="0 0 500 410" role="img" aria-label="Golden oil spilling down a green NHC drum">
        <defs>
          <linearGradient id="steel"><stop stopColor="#103b39"/><stop offset=".27" stopColor="#318881"/><stop offset=".8" stopColor="#10504c"/><stop offset="1" stopColor="#092e2e"/></linearGradient>
          <linearGradient id="oil"><stop stopColor="#ffe080"/><stop offset="1" stopColor="#f3862f"/></linearGradient>
        </defs>
        <ellipse cx="254" cy="360" rx="210" ry="32" fill="#ec902f"/>
        <ellipse cx="260" cy="354" rx="190" ry="24" fill="url(#oil)"/>
        <path fill="url(#steel)" d="M110 68h254v250c0 48-254 48-254 0Z"/>
        {[143,244,303].map(y=><path key={y} d={`M110 ${y}q127 35 254 0`} fill="none" stroke="#092e2e" strokeOpacity=".55" strokeWidth="13"/>)}
        <ellipse cx="237" cy="68" rx="127" ry="34" fill="#388b81"/>
        <ellipse cx="237" cy="68" rx="116" ry="26" fill="#102f2c"/>
        <ellipse cx="237" cy="73" rx="109" ry="21" fill="#ffe089"/>
        <text x="232" y="230" textAnchor="middle" fontSize="57" fontWeight="800" fill="#ffce60">NHC</text>
        <path d="M291 90Q319 91 319 116V199Q328 222 338 199V110Q338 88 353 76Z" fill="#ffda6e"/>
        <circle className="nhc-drop" cx="329" cy="202" r="9" fill="#ffbc46"/>
      </svg>
    </div>
  </section>;
}

export function TechnologyIntro() {
  return <>
    <section className="nhc-banner">
      <div className="container">
        <div><p className="nhc-kicker">Technology</p><h1>A reactor that <em>keeps running.</em></h1>
          <p>A batch reactor heats up, cools down and stops for cleaning. Our continuous demo takes in fresh plastic while oil and solid char come out.</p>
        </div>
        <svg viewBox="0 0 510 360" role="img" aria-label="Illustration of golden oil flowing through curved pipes">
          <defs>
            <linearGradient id="glass" x2="0" y2="1"><stop stopColor="#94c5ba"/><stop offset=".5" stopColor="#316661"/><stop offset="1" stopColor="#9ad7c9"/></linearGradient>
            <linearGradient id="amber"><stop stopColor="#eb7a24"/><stop offset=".5" stopColor="#ffd567"/><stop offset="1" stopColor="#f18a29"/></linearGradient>
            <path id="tube" d="M-20 80H270a62 62 0 0 1 0 124H162a53 53 0 0 0 0 106H540"/>
          </defs>
          <rect width="510" height="360" rx="20" fill="#103c3a"/>
          <g fill="none"><use href="#tube" stroke="url(#glass)" strokeWidth="76"/><use href="#tube" stroke="#0d4640" strokeWidth="64"/><use href="#tube" stroke="url(#amber)" strokeWidth="52"/><use href="#tube" className="nhc-flow" stroke="#ffefab" strokeWidth="6" strokeLinecap="round" strokeDasharray="20 72" transform="translate(0 -12)"/></g>
          {[35,60,402,427].map(x=><rect key={x} x={x} y={x<100?32:262} width="18" height="96" rx="4" fill="url(#glass)"/>)}
        </svg>
      </div>
    </section>
    <section className="container nhc-story">
      <p className="nhc-kicker">Batch vs continuous</p>
      <h2>What changes between loads?</h2>
      <p>Our three production reactors run in batches. Our in-house demo processes about 2.4 tonnes of plastic a day without stopping between loads.</p>
      <div className="nhc-cycle">
        <strong>Batch</strong><div><span>Oil</span><b>Stop</b><span>Oil</span><b>Stop</b><span>Oil</span></div>
        <strong>Continuous</strong><div><span>Oil</span></div>
      </div>
      <small>Illustration only. Stops allow for cooling, cleaning and reloading.</small>
    </section>
  </>;
}

export function Bengal() {
  return <section className="nhc-banner nhc-bengal">
    <div className="container"><div>
      <p className="nhc-kicker">About Nataraj Hydrocarbons</p>
      <h1>Named for the dancer who <em>destroys and creates.</em></h1>
      <p>What India throws away becomes fuel that India needs.</p>
    </div></div>
    <svg viewBox="0 0 1200 210" aria-hidden="true">
      <defs><g id="palm">
        <path d="M0 0Q-12-82 9-150Q-3-69 9 0Z"/>
        {[-86,-48,-9,29,70,115].map(angle=><path key={angle} transform={`translate(8 -144) rotate(${angle})`} d="M0 0Q-24-55 14-83Q9-65 12-51L3-54L12-45Q14-18 0 0"/>)}
      </g></defs>
      <circle className="nhc-sun" cx="823" cy="145" r="112" fill="#ffca54"/>
      <path fill="#ff903b" d="M0 154Q330 86 652 154T1200 88V210H0Z"/>
      <path fill="#167b6e" d="M0 109Q230 209 655 155T1200 162V210H0Z"/>
      <g fill="#0c403b"><use href="#palm" transform="translate(1020 185) scale(.78)"/><use href="#palm" transform="translate(1112 192) scale(.57)"/><use href="#palm" transform="translate(175 205) scale(.49)"/>
        <path d="M0 170Q160 139 415 186T920 178T1200 163V210H0Z"/></g>
    </svg>
  </section>;
}

export function ProcessLine() {
  return <div className="container">
    <svg className="nhc-conveyor" viewBox="0 0 860 195" role="img" aria-label="Plastic moves along a conveyor to a heated reactor. Oil travels through a pipe to a storage tank and tanker.">
      <rect width="860" height="195" rx="22" fill="#e1ece3"/>
      <g stroke="#125a51" strokeWidth="6" fill="none" strokeLinejoin="round">
        <path d="M34 137H140L261 76" strokeWidth="21" strokeLinecap="round"/>
        <path d="M34 137H140L261 76" className="nhc-belt" strokeDasharray="5 15" stroke="#ffca54"/>
        <path d="M398 68H503V96H550M596 133H686" strokeWidth="18"/>
        <path className="nhc-belt" d="M398 68H503V96H550M596 133H686" stroke="#ffac37" strokeDasharray="14 6" />
        <rect x="255" y="45" width="150" height="93" rx="28" fill="#34796d"/>
        <path d="M278 45v93M381 45v93"/>
        <path d="M280 154h101" stroke="#f4832b" strokeDasharray="10 8" strokeWidth="18"/>
        <rect x="524" y="35" width="82" height="126" rx="16" fill="#fff5d9"/>
        <path fill="#ffc352" stroke="none" d="M527 76q18-12 37 0t39 0v68q0 14-14 14h-48q-14 0-14-14Z"/>
        <rect x="664" y="64" width="112" height="72" rx="30" fill="#ffbe4e"/>
        <path fill="#31897b" d="M778 139V77h33l21 34v28H661Z"/>
        <path d="M790 89h15l10 15h-25Z" fill="#f8fff1"/>
        {[691,723,806].map(x=><circle key={x} cx={x} cy="149" r="13" fill="#113e39"/>)}
      </g>
      {Array.from({length:12},(_,i)=><rect key={i} x={26+i*10} y={i%2?101:88} width="15" height="27" rx="4" transform={`rotate(${i%2?23:-26} ${26+i*10} 104)`} fill={["#ff8731","#328780","#f4bd40"][i%3]}/>)}
      <text x="330" y="100" textAnchor="middle" fontWeight="800" fontSize="23" fill="white">NHC</text>
    </svg>
  </div>;
}
