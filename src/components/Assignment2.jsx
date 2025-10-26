import "./Assignments.css";

const ProductsData = () => {
  const products = [
    { id: 1, name: "Asus Laptop", price: 80000 },
    { id: 2, name: "HP Laptop", price: 60000 },
    { id: 3, name: "Acer Monitor", price: 40000 },
    { id: 4, name: "Apple iPhone", price: 150000 },
    { id: 5, name: "Dell Laptop", price: 50000 },
    { id: 6, name: "AirPods", price: 35000 },
  ];

  const average =
    products.reduce((sum, p) => sum + p.price, 0) / products.length;

  return (
    <div className="assignments-container">
      <h2>Product Operations</h2>

      <h3>Sorted by Price (Low → High)</h3>
      <div className="results-grid">
        {products
          .slice()
          .sort((a, b) => a.price - b.price)
          .map((p) => (
            <div key={p.id} className="result-card">
              {p.name} — Rs.{p.price}
            </div>
          ))}
      </div>

      <hr />

      <h3>Price &gt; 45000 (High → Low)</h3>
      <div className="results-grid">
        {products
          .filter((p) => p.price > 45000)
          .sort((a, b) => b.price - a.price)
          .map((p) => (
            <div key={p.id} className="result-card">
              {p.name} — Rs.{p.price}
            </div>
          ))}
      </div>

      <hr />

      <h3>After 10% Price Increase</h3>
      <div className="results-grid">
        {products.map((p) => (
          <div key={p.id} className="result-card">
            {p.name} — Rs.{(p.price * 1.1).toFixed(0)}
          </div>
        ))}
      </div>

      <hr />

      <h3>Names Starting with 'A'</h3>
      <div className="results-grid">
        {products
          .filter((p) => p.name.toLowerCase().startsWith("a"))
          .map((p) => (
            <div key={p.id} className="result-card">
              {p.name} — Rs.{p.price}
            </div>
          ))}
      </div>

      <hr />

      <h3>Top 3 Most Expensive</h3>
      <div className="results-grid">
        {products
          .slice()
          .sort((a, b) => b.price - a.price)
          .slice(0, 3)
          .map((p) => (
            <div key={p.id} className="result-card">
              {p.name} — Rs.{p.price}
            </div>
          ))}
      </div>

      <hr />

      <h3>Above or Below Average</h3>
      <div className="results-grid">
        {products.map((p) => (
          <div
            key={p.id}
            className={`result-card ${
              p.price >= average ? "above" : "below"
            }`}
          >
            {p.name} — Rs.{p.price} (
            {p.price >= average ? "Above Average" : "Below Average"})
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsData;