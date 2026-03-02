import { useParams } from "react-router-dom";
import products from "../data/products";

function ProductDetails({ addToCart }) {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === parseInt(id)
  );

  if (!product) {
    return <h2 style={{ padding: "40px" }}>Product Not Found</h2>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.imageSection}>
        <img
          src={product.image}
          alt={product.name}
          style={styles.image}
        />
      </div>

      <div style={styles.details}>
        <h1>{product.name}</h1>
        <p style={styles.price}>₹ {product.price} / month</p>
        <p>{product.description}</p>

        <button
          style={styles.button}
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "40px",
    padding: "40px",
    flexWrap: "wrap",
  },
  imageSection: {
    flex: "1",
  },
  image: {
    width: "100%",
    maxWidth: "400px",
    borderRadius: "10px",
  },
  details: {
    flex: "1",
  },
  price: {
    fontSize: "20px",
    fontWeight: "bold",
    margin: "15px 0",
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#ff4d4d",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default ProductDetails;