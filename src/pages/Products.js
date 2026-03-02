import { useNavigate } from "react-router-dom";
import products from "../data/products";
import { useState } from "react";

function Products() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");

  // 🔥 Filter Logic (RETURN ke upar likhna hai)
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (item) => item.category === selectedCategory
        );

  return (
    <div style={{ padding: "40px" }}>
      <h1>Products</h1>

      {/* 🔥 Category Buttons */}
      <div style={{ marginBottom: "20px" }}>
       <button
  style={{
    backgroundColor: selectedCategory === "All" ? "#ff4d4d" : "#eee",
    color: selectedCategory === "All" ? "white" : "black",
    marginRight: "10px",
    padding: "6px 12px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  }}
  onClick={() => setSelectedCategory("All")}
>
  All
</button>

        <button
  style={{
    backgroundColor: selectedCategory === "All" ? "#ff4d4d" : "#eee",
    color: selectedCategory === "All" ? "white" : "black",
    marginRight: "10px",
    padding: "6px 12px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  }}
  onClick={() => setSelectedCategory("Furniture")}
>
  Furniture
</button>

       <button
  style={{
    backgroundColor: selectedCategory === "All" ? "#ff4d4d" : "#eee",
    color: selectedCategory === "All" ? "white" : "black",
    marginRight: "10px",
    padding: "6px 12px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  }}
  onClick={() => setSelectedCategory("Appliances")}
>
  Appliances
</button>
      </div>

      <div style={styles.grid}>
        {filteredProducts.map((item) => (
          <div key={item.id} style={styles.card}>
            <img 
  src={item.image}
  alt={item.name}
  style={styles.image}
/>
            <h3>{item.name}</h3>
            <p>₹ {item.price} / month</p>

            <button
              style={styles.button}
              onClick={() => navigate(`/product/${item.id}`)}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginTop: "30px",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  image: {
  width: "100%",
  height: "180px",
  objectFit: "cover",
  borderRadius: "8px",
  marginBottom: "10px",
},
  button: {
    marginTop: "10px",
    padding: "8px 15px",
    backgroundColor: "#ff4d4d",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Products;