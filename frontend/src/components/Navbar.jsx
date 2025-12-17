import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      {/* Logo */}
      <div style={styles.logo}>
        RE-THREAD
      </div>

      {/* Links */}
      <div style={styles.links}>
        <NavLink to="/" style={navLinkStyle}>
          Home
        </NavLink>

        <NavLink to="/marketplace" style={navLinkStyle}>
          Marketplace
        </NavLink>

        <NavLink to="/sell" style={navLinkStyle}>
          Sell / Donate
        </NavLink>

        <NavLink to="/login" style={styles.loginBtn}>
          Login
        </NavLink>
      </div>
    </nav>
  );
}

/* ---------- Styles ---------- */

const styles = {
  nav: {
    height: 70,
    padding: "0 40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#ffffff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    position: "sticky",
    top: 0,
    zIndex: 1000
  },
  logo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2e7d32"
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: 25
  },
  loginBtn: {
    padding: "8px 18px",
    backgroundColor: "#2e7d32",
    color: "#ffffff",
    borderRadius: 6,
    textDecoration: "none",
    fontWeight: 500
  }
};

const navLinkStyle = ({ isActive }) => ({
  textDecoration: "none",
  fontWeight: 500,
  color: isActive ? "#2e7d32" : "#333"
});

export default Navbar;
