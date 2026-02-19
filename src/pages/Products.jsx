import ProductCard from "../components/ProductCard";

export default function Products() {
  return (
    <section className="section">
      <h2>Our Products</h2>

      <h3>Custom Furniture (On Order)</h3>
      <div className="grid">
        <ProductCard title="Modular Kitchen" />
        <ProductCard title="Wardrobe" />
        <ProductCard title="Mandir Unit" />
        <ProductCard title="Office Furniture" />
      </div>

      <h3>Ready-Made Furniture</h3>
      <div className="grid">
        <ProductCard title="Beds" />
        <ProductCard title="Sofas" />
        <ProductCard title="Bookshelf" />
        <ProductCard title="Dining Table" />
      </div>
    </section>
  );
}
