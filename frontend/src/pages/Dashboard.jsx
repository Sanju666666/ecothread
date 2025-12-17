function Dashboard() {
  const items = [
    {
      id: 1,
      title: "Denim Jacket",
      status: "Approved",
      type: "Resale"
    },
    {
      id: 2,
      title: "Old Shirt",
      status: "Donated",
      type: "Donation"
    },
    {
      id: 3,
      title: "Kurti",
      status: "Pending",
      type: "Resale"
    }
  ];

  return (
    <div style={page}>
      <h1>Seller Dashboard</h1>
      <p>Your submitted clothes</p>

      <div style={table}>
        <div style={rowHeader}>
          <span>Item</span>
          <span>Type</span>
          <span>Status</span>
        </div>

        {items.map(item => (
          <div key={item.id} style={row}>
            <span>{item.title}</span>
            <span>{item.type}</span>
            <span style={status(item.status)}>{item.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const page = {
  padding: "60px 80px",
  minHeight: "100vh",
  background: "#f9fafb"
};

const table = {
  marginTop: 30,
  background: "#fff",
  borderRadius: 12,
  overflow: "hidden",
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
};

const rowHeader = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr",
  padding: 16,
  background: "#e5e7eb",
  fontWeight: "bold"
};

const row = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr",
  padding: 16,
  borderTop: "1px solid #e5e7eb"
};

const status = (value) => ({
  fontWeight: "bold",
  color:
    value === "Approved"
      ? "#2e7d32"
      : value === "Pending"
      ? "#ca8a04"
      : "#2563eb"
});

export default Dashboard;
