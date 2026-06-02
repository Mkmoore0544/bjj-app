import { useState } from "react";

function Login({ setRole }) {
  const [isRegistering, setIsRegistering] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    full_name: "",
    belt_rank: "",
    academy: "",
    favorite_position: "",
    bio: "",
  });

  function handleChange(e) {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  function resetForm() {
    setFormData({
      username: "",
      password: "",
      full_name: "",
      belt_rank: "",
      academy: "",
      favorite_position: "",
      bio: "",
    });
  }

  const handleLogin = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: formData.username,
        password: formData.password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.error);
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);
    localStorage.setItem("username", data.username);
    localStorage.setItem("user", JSON.stringify(data.user));

    setRole(data.role);
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.error);
      return;
    }

    alert("Account created successfully. You can now log in.");
    setIsRegistering(false);
    resetForm();
  };

  return (
    <div style={pageStyle}>
      <div style={leftPanelStyle}>
        <div>
          <div style={logoRowStyle}>
            <div style={logoIconStyle}>🥋</div>
            <div>
              <h1 style={brandTitleStyle}>BJJ Training</h1>
              <p style={brandSubtitleStyle}>Track. Learn. Improve.</p>
            </div>
          </div>

          <div style={heroTextStyle}>
            <p style={eyebrowStyle}>Train smarter</p>
            <h2 style={heroTitleStyle}>
              Build your game one technique at a time.
            </h2>
            <p style={heroParagraphStyle}>
              Save favorites, track completed techniques, keep notes, and build
              a personal BJJ study system.
            </p>
          </div>
        </div>

        <div style={quoteCardStyle}>
          <p style={quoteMarkStyle}>“</p>
          <p style={quoteTextStyle}>
            The more you sweat in training, the less you bleed in battle.
          </p>
          <p style={quoteAuthorStyle}>— BJJ Training App</p>
        </div>
      </div>

      <div style={rightPanelStyle}>
        <div style={formCardStyle}>
          <div style={formHeaderStyle}>
            <p style={smallLabelStyle}>
              {isRegistering ? "Create your account" : "Welcome back"}
            </p>

            <h2 style={formTitleStyle}>
              {isRegistering ? "Start Training" : "Login"}
            </h2>

            <p style={formSubtitleStyle}>
              {isRegistering
                ? "Set up your profile and begin tracking your progress."
                : "Sign in to continue your training dashboard."}
            </p>
          </div>

          <form
            onSubmit={isRegistering ? handleRegister : handleLogin}
            style={formStyle}
          >
            <input
              name="username"
              type="text"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              style={inputStyle}
            />

            {isRegistering && (
              <>
                <input
                  name="full_name"
                  type="text"
                  placeholder="Full Name"
                  value={formData.full_name}
                  onChange={handleChange}
                  style={inputStyle}
                />

                <select
                  name="belt_rank"
                  value={formData.belt_rank}
                  onChange={handleChange}
                  style={inputStyle}
                >
                  <option value="">Select Belt Rank</option>
                  <option value="White">White</option>
                  <option value="Blue">Blue</option>
                  <option value="Purple">Purple</option>
                  <option value="Brown">Brown</option>
                  <option value="Black">Black</option>
                </select>

                <input
                  name="academy"
                  type="text"
                  placeholder="Academy / Gym"
                  value={formData.academy}
                  onChange={handleChange}
                  style={inputStyle}
                />

                <input
                  name="favorite_position"
                  type="text"
                  placeholder="Favorite Position"
                  value={formData.favorite_position}
                  onChange={handleChange}
                  style={inputStyle}
                />

                <textarea
                  name="bio"
                  placeholder="Short Bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows="4"
                  style={{ ...inputStyle, resize: "vertical" }}
                />
              </>
            )}

            <button type="submit" style={primaryButtonStyle}>
              {isRegistering ? "Create Account" : "Login"}
            </button>
          </form>

          <button
            type="button"
            onClick={() => {
              setIsRegistering(!isRegistering);
              resetForm();
            }}
            style={switchButtonStyle}
          >
            {isRegistering
              ? "Already have an account? Login"
              : "Need an account? Register"}
          </button>
        </div>
      </div>
    </div>
  );
}

const pageStyle = {
  color: "#1f2937",
  fontFamily: "Arial, sans-serif",
};

const leftPanelStyle = {
  padding: "56px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  background:
    "radial-gradient(circle at top left, rgba(37,99,235,0.35), transparent 35%), linear-gradient(180deg, rgba(2,6,23,0.95), rgba(15,23,42,0.95))",
};

const logoRowStyle = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
};

const logoIconStyle = {
  width: "58px",
  height: "58px",
  borderRadius: "18px",
  background: "#2563eb",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "30px",
  boxShadow: "0 18px 40px rgba(37,99,235,0.35)",
};

const brandTitleStyle = {
  margin: 0,
  textTransform: "uppercase",
  letterSpacing: "1px",
  fontSize: "28px",
};

const brandSubtitleStyle = {
  margin: "4px 0 0",
  color: "#93c5fd",
  fontWeight: "bold",
};

const heroTextStyle = {
  maxWidth: "620px",
  marginTop: "100px",
};

const eyebrowStyle = {
  color: "#60a5fa",
  textTransform: "uppercase",
  letterSpacing: "2px",
  fontWeight: "bold",
  marginBottom: "12px",
};

const heroTitleStyle = {
  fontSize: "56px",
  lineHeight: "1.05",
  margin: "0 0 20px",
};

const heroParagraphStyle = {
  color: "#cbd5e1",
  fontSize: "18px",
  lineHeight: "1.7",
  maxWidth: "520px",
};

const quoteCardStyle = {
  border: "1px solid rgba(96,165,250,0.35)",
  background: "rgba(15,23,42,0.7)",
  borderRadius: "24px",
  padding: "28px",
  maxWidth: "460px",
};

const quoteMarkStyle = {
  margin: 0,
  color: "#2563eb",
  fontSize: "56px",
  lineHeight: "30px",
};

const quoteTextStyle = {
  color: "#e5e7eb",
  fontSize: "18px",
  lineHeight: "1.6",
};

const quoteAuthorStyle = {
  color: "#60a5fa",
  marginBottom: 0,
};

const rightPanelStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "40px",
  background: "#f8fafc",
};

const formCardStyle = {
  width: "100%",
  maxWidth: "480px",
  background: "#ffffff",
  color: "#111827",
  borderRadius: "28px",
  padding: "36px",
  boxShadow: "0 24px 80px rgba(15,23,42,0.25)",
};

const formHeaderStyle = {
  marginBottom: "24px",
};

const smallLabelStyle = {
  color: "#2563eb",
  textTransform: "uppercase",
  fontWeight: "bold",
  letterSpacing: "1.5px",
  margin: 0,
};

const formTitleStyle = {
  fontSize: "38px",
  margin: "8px 0",
};

const formSubtitleStyle = {
  color: "#64748b",
  margin: 0,
  lineHeight: "1.5",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

const inputStyle = {
  width: "100%",
  padding: "14px 16px",
  border: "1px solid #d1d5db",
  borderRadius: "14px",
  fontSize: "15px",
  boxSizing: "border-box",
  outline: "none",
  background: "#f8fafc",
};

const primaryButtonStyle = {
  width: "100%",
  marginTop: "8px",
  padding: "14px",
  border: "none",
  borderRadius: "14px",
  background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
  color: "#ffffff",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
  boxShadow: "0 14px 28px rgba(37,99,235,0.35)",
};

const switchButtonStyle = {
  width: "100%",
  marginTop: "18px",
  background: "transparent",
  border: "none",
  color: "#2563eb",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "15px",
};

export default Login;