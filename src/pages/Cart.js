import { Link } from "react-router-dom";

function Cart({ cart, removeFromCart }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "40px" }}>
      <h1>Cart</h1>

      {cart.length === 0 ? (
        <div style={{ marginTop: "30px" }}>
          <h3>Your cart is empty 🛒</h3>
          <Link to="/products">
            <button style={styles.button}>Go to Products</button>
          </Link>
        </div>
      ) : (
        <>
          {cart.map((item) => (
  <div key={item.id} style={styles.card}>

    <img 
      src={item.image}
      alt={item.name}
      style={styles.image}
    />

    <div style={styles.info}>
      <h3>{item.name}</h3>
      <p>₹ {item.price}</p>
      <p>Quantity: {item.quantity}</p>

      <button
        style={styles.removeBtn}
        onClick={() => removeFromCart(item.id)}
      >
        Remove
      </button>
    </div>

  </div>
))}

          <h2 style={{ marginTop: "20px" }}>
            Total: ₹ {total}
          </h2>
        </>
      )}
    </div>
  );
}

const styles = {
  card: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "20px",
    background: "#fff",
    padding: "15px",
    marginTop: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },

  image: {
    width: "120px",
    height: "120px",
    objectFit: "cover",
    borderRadius: "8px",
  },

  info: {
    marginLeft: "20px",
  },

  button: {
    marginTop: "15px",
    padding: "10px 20px",
    backgroundColor: "#ff4d4d",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  removeBtn: {
    marginTop: "10px",
    padding: "6px 12px",
    backgroundColor: "black",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Cart;