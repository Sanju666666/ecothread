import { useState } from "react";

function Login() {
  const [isRegister, setIsRegister] = useState(false);

  return (
    <div style={page}>
      <div style={card}>
        <h2 style={title}>
          {isRegister ? "Create Account" : "Login to EcoThread"}
        </h2>

        {isRegister && (
          <input style={input} placeholder="Full Name" />
        )}

        <input style={input} placeholder="Email" />
        <input style={input} type="password" placeholder="Password" />

        <button style={btn}>
          {isRegister ? "Register" : "Login"}
        </button>

        <p style={switchText}>
          {isRegister ? "Already have an account?" : "New user?"}{" "}
          <span
            style={switchBtn}
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? "Login" : "Register"}
          </span>
        </p>
      </div>
    </div>
  );
}

const page = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #0f172a, #1e293b)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const card = {
  background: "#ffffff",
  padding: 40,
  borderRadius: 16,
  width: 380,
  boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
};

const title = {
  marginBottom: 25,
  textAlign: "center"
};

const input = {
  width: "100%",
  padding: 12,
  marginBottom: 15,
  borderRadius: 8,
  border: "1px solid #cbd5e1"
};

const btn = {
  width: "100%",
  padding: 12,
  background: "#2e7d32",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  fontSize: 16,
  cursor: "pointer"
};

const switchText = {
  marginTop: 15,
  textAlign: "center",
  fontSize: 14
};

const switchBtn = {
  color: "#2e7d32",
  cursor: "pointer",
  fontWeight: "bold"
};

export default Login;
