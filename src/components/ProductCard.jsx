export default function ProductCard({ title }) {
  return (
    <div className="card">
      <div className="card-img"></div>
      <h4>{title}</h4>
      <a
        href="https://wa.me/918368519672?text=Hello%20I%20want%20details%20about%20furniture"
        target="_blank"
        rel="noreferrer"
      >
        Enquire on WhatsApp
      </a>
    </div>
  );
}
