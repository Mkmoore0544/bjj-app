import { useState } from "react";
import Login from "./components/Login";
import Admin from "./pages/Admin";
import UserDashboard from "./pages/UserDashboard";

function App() {
  const [role, setRole] = useState(localStorage.getItem("role"));

  const logout = () => {
    localStorage.clear();
    setRole(null);
  };

  if (!role) {
    return <Login setRole={setRole} />;
  }

  return (
    <div style={appShellStyle}>
      <aside style={sidebarStyle}>
        <div>
          <div style={logoStyle}>🥋</div>
          <h2 style={brandStyle}>BJJ Training</h2>
          <p style={subtitleStyle}>Technique Tracker</p>

          <nav style={navStyle}>
            <div style={activeNavItemStyle}>Dashboard</div>
            <div style={navItemStyle}>Techniques</div>
            <div style={navItemStyle}>Progress</div>
            <div style={navItemStyle}>Notes</div>
            {role === "admin" && <div style={navItemStyle}>Admin</div>}
          </nav>
        </div>

        <div style={sidebarFooterStyle}>
          <p style={roleLabelStyle}>{role === "admin" ? "Admin" : "User"}</p>
          <button onClick={logout} style={logoutButtonStyle}>
            Logout
          </button>
        </div>
      </aside>

      <main style={mainStyle}>
        <div style={topBarStyle}>
          <div>
            <h1 style={pageTitleStyle}>
              {role === "admin" ? "Admin Dashboard" : "Training Dashboard"}
            </h1>
            <p style={pageSubtitleStyle}>
              Track your BJJ progress, notes, and favorite techniques.
            </p>
          </div>

          <div style={profilePillStyle}>
            <span>{role === "admin" ? "Admin" : "Student"}</span>
          </div>
        </div>

        {role === "admin" ? <Admin /> : <UserDashboard />}
      </main>
    </div>
  );
}

const appShellStyle = {
  minHeight: "100vh",
  display: "grid",
  gridTemplateColumns: "260px 1fr",
  background: "#eef2f7",
  fontFamily: "Arial, sans-serif",
};

const sidebarStyle = {
  background:
    "linear-gradient(180deg, #020617 0%, #0f172a 55%, #111827 100%)",
  color: "#ffffff",
  padding: "28px 22px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  position: "sticky",
  top: 0,
  height: "100vh",
  boxSizing: "border-box",
};

const logoStyle = {
  width: "54px",
  height: "54px",
  borderRadius: "18px",
  background: "#2563eb",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "28px",
  marginBottom: "16px",
};

const brandStyle = {
  margin: 0,
  fontSize: "24px",
};

const subtitleStyle = {
  margin: "6px 0 28px",
  color: "#94a3b8",
};

const navStyle = {
  display: "grid",
  gap: "10px",
};

const navItemStyle = {
  padding: "12px 14px",
  borderRadius: "14px",
  color: "#cbd5e1",
};

const activeNavItemStyle = {
  padding: "12px 14px",
  borderRadius: "14px",
  background: "rgba(37, 99, 235, 0.22)",
  color: "#ffffff",
  border: "1px solid rgba(96, 165, 250, 0.35)",
};

const sidebarFooterStyle = {
  borderTop: "1px solid rgba(148, 163, 184, 0.25)",
  paddingTop: "18px",
};

const roleLabelStyle = {
  color: "#93c5fd",
  fontWeight: "bold",
  marginBottom: "12px",
};

const logoutButtonStyle = {
  width: "100%",
  background: "#dc2626",
  color: "#ffffff",
  border: "none",
  padding: "12px",
  borderRadius: "14px",
  cursor: "pointer",
  fontWeight: "bold",
};

const mainStyle = {
  padding: "28px",
  minWidth: 0,
};

const topBarStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "24px",
};

const pageTitleStyle = {
  margin: 0,
  fontSize: "34px",
  color: "#0f172a",
};

const pageSubtitleStyle = {
  margin: "6px 0 0",
  color: "#64748b",
};

const profilePillStyle = {
  background: "#ffffff",
  padding: "12px 18px",
  borderRadius: "999px",
  boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
  fontWeight: "bold",
  color: "#0f172a",
};

export default App;