import { useState } from "react";

function SellClothes() {
  const [type, setType] = useState("resale");

  return (
    <div style={page}>
      <h1>Sell / Donate on EcoThread</h1>
      <p>Give your clothes a second life ♻️</p>

      <div style={form}>
        <input placeholder="Clothing title" style={input} />

        <select style={input}>
          <option>New</option>
          <option>Good</option>
          <option>Used</option>
        </select>

        <div style={toggle}>
          <button onClick={() => setType("resale")} style={btn}>
            Sell
          </button>
          <button onClick={() => setType("donation")} style={btn}>
            Donate
          </button>
        </div>

        <input type="file" multiple style={input} />

        <button style={submit}>
          {type === "resale" ? "Submit for Resale" : "Submit for Donation"}
        </button>
      </div>
    </div>
  );
}

const page = {
  padding: "60px 80px",
  minHeight: "100vh",
  background: "linear-gradient(135deg, #0f172a, #1e293b)",
  color: "#fff"
};

const form = {
  background: "#fff",
  color: "#000",
  padding: 30,
  borderRadius: 16,
  maxWidth: 500,
  marginTop: 30
};

const input = {
  width: "100%",
  padding: 12,
  marginBottom: 15,
  borderRadius: 8
};

const toggle = { display: "flex", gap: 10 };
const btn = { flex: 1, padding: 10 };
const submit = {
  width: "100%",
  padding: 12,
  background: "#2e7d32",
  color: "#fff",
  border: "none",
  borderRadius: 8
};

export default SellClothes;
