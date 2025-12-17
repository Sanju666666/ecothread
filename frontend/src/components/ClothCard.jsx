function ClothCard({ cloth }) {
  return (
    <div style={card}>
      {/* IMAGE */}
      <img src={cloth.image} alt={cloth.title} style={image} />

      {/* CONTENT */}
      <div style={content}>
        <h3 style={name}>{cloth.title}</h3>

        <p style={condition}>
          Condition: <strong>{cloth.condition}</strong>
        </p>

        {/* PRICE / DONATION */}
        {cloth.type === "resale" ? (
          <p style={price}>₹{cloth.price}</p>
        ) : (
          <span style={donation}>♻️ Donated</span>
        )}

        {/* ECO SCORE */}
        <span style={eco}>🌱 {cloth.ecoScore}</span>

        {/* ACTION */}
        {cloth.type === "resale" && (
          <button style={buyBtn}>Buy Now</button>
        )}
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const card = {
  background: "#ffffff",
  borderRadius: 18,
  overflow: "hidden",
  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  transition: "transform 0.3s ease"
};

const image = {
  width: "100%",
  height: 240,
  objectFit: "cover"
};

const content = {
  padding: 20
};

const name = {
  fontSize: 20,
  marginBottom: 8,
  color: "#0f172a"
};

const condition = {
  fontSize: 14,
  marginBottom: 10,
  color: "#475569"
};

const price = {
  fontSize: 22,
  fontWeight: "bold",
  color: "#2e7d32",
  marginBottom: 10
};

const donation = {
  fontSize: 16,
  fontWeight: "bold",
  color: "#2e7d32",
  display: "block",
  marginBottom: 10
};

const eco = {
  display: "block",
  fontSize: 13,
  color: "#16a34a",
  marginBottom: 14
};

const buyBtn = {
  width: "100%",
  padding: "12px 0",
  background: "#2e7d32",
  color: "#ffffff",
  border: "none",
  borderRadius: 8,
  fontSize: 15,
  cursor: "pointer"
};

export default ClothCard;
