import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#ff6347",
        padding: "15px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px"
      }}
    >
      <Link
        to="/"
        style={{
          color: "white",
          textDecoration: "none",
          fontSize: "28px",
          fontWeight: "bold"
        }}
      >
        🍽 WAFFOR
      </Link>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap"
        }}
      >
        <Link style={{ color: "white", textDecoration: "none" }} to="/">
          Home
        </Link>

        <Link
          style={{ color: "white", textDecoration: "none" }}
          to="/place-order"
        >
          Place Order
        </Link>

        <Link
          style={{ color: "white", textDecoration: "none" }}
          to="/track-order"
        >
          Track Order
        </Link>

        <Link
          style={{ color: "white", textDecoration: "none" }}
          to="/dashboard"
        >
          Dashboard
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;