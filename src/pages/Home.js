import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.hero}>
      <div style={styles.overlay}>
        <h1 style={styles.title}>
          Rent Furniture & Appliances Easily
        </h1>

        <p style={styles.subtitle}>
          Affordable monthly rentals. No heavy investment.
        </p>

        <button
          style={styles.button}
          onClick={() => navigate("/products")}
        >
          Explore Products
        </button>
      </div>
    </div>
  );
}

const styles = {
  hero: {
    height: "80vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  overlay: {
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: "40px",
    borderRadius: "10px",
    textAlign: "center",
    color: "white",
  },
  title: {
    fontSize: "40px",
    marginBottom: "20px",
  },
  subtitle: {
    fontSize: "18px",
    marginBottom: "30px",
  },
  button: {
    padding: "12px 25px",
    fontSize: "16px",
    backgroundColor: "#ff4d4d",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Home;