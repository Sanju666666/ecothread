import heroImage from "../assets/hero.jpg";

function Home() {
  return (
    <div>
      {/* HERO SECTION */}
      <section style={heroSection}>
        {/* LEFT */}
        <div>
          <h1 style={heading}>
            Re-Thread  <br />
            <span style={{ color: "#2e7d32" }}>Give Clothes a Second Life ♻️</span>
          </h1>

          <p style={description}>
            RE-THREAD is an online thrifting platform where you can buy, sell,
            donate, and recycle clothes — reducing textile waste and helping
            communities in need.
          </p>

          <div style={buttonGroup}>
            <a href="/marketplace">
              <button style={primaryBtn}>Explore Marketplace</button>
            </a>
            <a href="/sell">
              <button style={secondaryBtn}>Sell / Donate Clothes</button>
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div style={imageWrapper}>
          <img
            src={heroImage}
            alt="EcoThread platform"
            style={heroImageStyle}
          />
        </div>
      </section>

      {/* FEATURES */}
      <section style={featuresSection}>
        <FeatureCard
          title="♻️ Circular Fashion"
          text="Resell, donate, or recycle clothes instead of throwing them away."
        />
        <FeatureCard
          title="🌍 Eco Impact"
          text="Every purchase saves water, CO₂, and reduces textile waste."
        />
        <FeatureCard
          title="🤝 Social Good"
          text="Unsold clothes are donated to orphanages and disaster relief camps."
        />
      </section>
    </div>
  );
}

/* ---------- Feature Card ---------- */
function FeatureCard({ title, text }) {
  return (
    <div style={featureCard}>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

/* ---------- STYLES ---------- */

const heroSection = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 60,
  padding: "90px 80px",
  alignItems: "center",

  /* 🔥 IMAGE-INSPIRED BACKGROUND */
  background: "linear-gradient(135deg, #0f172a, #1e293b)",
  color: "#f8fafc"
};

const heading = {
  fontSize: 52,
  marginBottom: 20,
  lineHeight: 1.2
};

const description = {
  fontSize: 18,
  lineHeight: 1.7,
  marginBottom: 35,
  maxWidth: 600,
  color: "#e5e7eb"
};

const buttonGroup = {
  display: "flex",
  gap: 20
};

const primaryBtn = {
  padding: "14px 28px",
  backgroundColor: "#2e7d32",
  color: "#ffffff",
  border: "none",
  borderRadius: 8,
  fontSize: 16,
  cursor: "pointer"
};

const secondaryBtn = {
  padding: "12px 26px",
  backgroundColor: "transparent",
  color: "#2e7d32",
  border: "2px solid #2e7d32",
  borderRadius: 8,
  fontSize: 16,
  cursor: "pointer"
};

const imageWrapper = {
  display: "flex",
  justifyContent: "center"
};

const heroImageStyle = {
  width: "100%",
  maxWidth: 460,
  borderRadius: 18,
  boxShadow: "0 20px 50px rgba(0,0,0,0.45)"
};

const featuresSection = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: 30,
  padding: "70px 80px",
  background: "#f9fafb"
};

const featureCard = {
  backgroundColor: "#ffffff",
  padding: 30,
  borderRadius: 16,
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
};

export default Home;
