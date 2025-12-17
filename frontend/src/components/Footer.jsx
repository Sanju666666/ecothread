function Footer() {
  return (
    <footer style={footer}>
      <div style={container}>
        <div>
          <h3>RE-THREAD🌿</h3>
          <p style={text}>
            Sustainable thrift platform to buy, sell, donate, and recycle
            clothes.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <p>Home</p>
          <p>Marketplace</p>
          <p>Sell / Donate</p>
        </div>

        <div>
          <h4>Impact</h4>
          <p>Eco Score</p>
          <p>Donations</p>
          <p>Circular Fashion</p>
        </div>
      </div>

      <p style={copy}>
        © {new Date().getFullYear()} EcoThread. All rights reserved.
      </p>
    </footer>
  );
}

const footer = {
  background: "#0f172a",
  color: "#e5e7eb",
  padding: "50px 80px",
  marginTop: 80
};

const container = {
  display: "grid",
  gridTemplateColumns: "2fr 1fr 1fr",
  gap: 40
};

const text = {
  fontSize: 14,
  maxWidth: 300
};

const copy = {
  marginTop: 30,
  textAlign: "center",
  fontSize: 13,
  color: "#9ca3af"
};

export default Footer;
