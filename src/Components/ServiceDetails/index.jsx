import { Icon } from "@iconify/react/dist/iconify.js";

export default function ServiceDetailsSection({ data }) {
  return (
    <section className="container nhc-band nhc-fuel-overview">
      <div>
        <h2>Super Fuel For Industry</h2>
        <div dangerouslySetInnerHTML={{ __html: data.description }} />
        <a className="nhc-button" href={data.brochureButtonUrl} target="_blank" rel="noopener noreferrer">
          {data.brochureButtonText} ↓
        </a>
      </div>
      <ul aria-label="Industrial applications">
        {data.iconBoxes.map(({ title, iconClass }) => (
          <li key={title}>
            <Icon icon={iconClass} width={24} aria-hidden="true" />
            {title}
          </li>
        ))}
      </ul>
    </section>
  );
}
