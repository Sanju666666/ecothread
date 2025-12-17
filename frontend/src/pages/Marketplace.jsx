import ClothCard from "../components/ClothCard";

/* Dummy data – exactly aligned with your document */
const clothes = [
  {
    id: 1,
    title: "Denim Jacket",
    price: 399,
    condition: "Good",
    ecoScore: "Saved 1200L water",
    type: "resale",
    image: require("../assets/cloth1.jpg")
  },
  {
    id: 2,
    title: "Cotton Kurti",
    price: 299,
    condition: "Like New",
    ecoScore: "Saved 900L water",
    type: "resale",
    image: require("../assets/cloth2.jpg")
  },
  {
    id: 3,
    title: "Casual Shirt",
    price: 0,
    condition: "Used",
    ecoScore: "Donated to orphanage",
    type: "donation",
    image: require("../assets/cloth3.jpg")
  }
];

function Marketplace() {
  return (
    <div style={page}>
      {/* HEADER */}
      <div style={header}>
        <h1 style={title}>Marketplace</h1>
        <p style={subtitle}>
          Buy affordable thrifted clothes and reduce textile waste 🌱
        </p>
      </div>

      {/* GRID */}
      <div style={grid}>
        {clothes.map(item => (
          <ClothCard key={item.id} cloth={item} />
        ))}
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const page = {
  padding: "60px 80px",
  background: "#f9fafb",
  minHeight: "100vh"
};

const header = {
  marginBottom: 40
};

const title = {
  fontSize: 40,
  marginBottom: 10,
  color: "#0f172a"
};

const subtitle = {
  fontSize: 18,
  color: "#475569"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
  gap: 30
};

export default Marketplace;
