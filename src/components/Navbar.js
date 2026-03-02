import { Link } from "react-router-dom";

function Navbar({ cart }) {

  // 🔥 Total quantity calculate kar rahe hain
  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>RentEase</h2>

      <div>
        <Link to="/" style={styles.link}>
          Home
        </Link>

        <Link to="/products" style={styles.link}>
          Products
        </Link>

        <Link to="/cart" style={styles.link}>
          Cart ({totalItems})
        </Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "#222",
  },
  logo: {
    color: "white",
  },
  link: {
    color: "white",
    marginLeft: "20px",
    textDecoration: "none",
  },
};

export default Navbar;