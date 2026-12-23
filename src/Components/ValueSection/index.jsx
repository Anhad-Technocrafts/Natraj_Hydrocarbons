export default function ValueSection({ data }) {
  return (
    <section className="nhc-metrics" aria-label={data.sectionTitle}>
      <ul className="container">
        {data.values.map(({ value, text }) => (
          <li key={text}>
            <strong>{value}</strong>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
