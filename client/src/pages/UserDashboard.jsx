import { useEffect, useMemo, useState } from "react";
import { getPositions } from "../services/api";

function UserDashboard() {
  const [error, setError] = useState("");
  const [positions, setPositions] = useState([]);
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  const [profile, setProfile] = useState({
    full_name: "",
    belt_rank: "",
    academy: "",
    favorite_position: "",
    bio: "",
  });

  const [selectedPosition, setSelectedPosition] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTechnique, setSelectedTechnique] = useState(null);

  const [favorites, setFavorites] = useState([]);
  const [completed, setCompleted] = useState([]);
  const [notes, setNotes] = useState({});

  useEffect(() => {
    async function loadData() {
      try {
        const positionsData = await getPositions();
        setPositions(positionsData);

        const username = localStorage.getItem("username");

        if (username) {
          const profileResponse = await fetch(
            `http://localhost:5000/api/users/profile/${username}`
          );

          const profileData = await profileResponse.json();

          if (profileResponse.ok) {
            setProfile({
              full_name: profileData.full_name || "",
              belt_rank: profileData.belt_rank || "",
              academy: profileData.academy || "",
              favorite_position: profileData.favorite_position || "",
              bio: profileData.bio || "",
            });
          }
        }

        const savedUser = JSON.parse(localStorage.getItem("user"));

        if (savedUser) {
          const progressResponse = await fetch(
            `http://localhost:5000/api/progress/${savedUser.id}`,
            {
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
              },
            }
          );

          const progressData = await progressResponse.json();

          if (progressResponse.ok) {
            const favoriteIds = progressData
              .filter((item) => item.is_favorite)
              .map((item) => item.technique_id);

            const completedIds = progressData
              .filter((item) => item.is_completed)
              .map((item) => item.technique_id);

            const notesObject = {};

            progressData.forEach((item) => {
              notesObject[item.technique_id] = item.notes || "";
            });

            setFavorites(favoriteIds);
            setCompleted(completedIds);
            setNotes(notesObject);
          }
        }
      } catch (err) {
        console.error(err);
        setError("Could not connect to backend");
      }
    }

    loadData();
  }, []);

  const allTechniques = useMemo(() => {
    return positions.flatMap((position) =>
      position.techniques.map((technique) => ({
        ...technique,
        positionName: position.name,
        positionDescription: position.description,
      }))
    );
  }, [positions]);

  const filteredTechniques = useMemo(() => {
    return allTechniques.filter((technique) => {
      const matchesPosition =
        !selectedPosition || technique.positionName === selectedPosition;

      const matchesCategory =
        !selectedCategory || technique.category === selectedCategory;

      const matchesDifficulty =
        !selectedDifficulty || technique.difficulty === selectedDifficulty;

      const term = searchTerm.trim().toLowerCase();

      const matchesSearch =
        !term ||
        technique.name.toLowerCase().includes(term) ||
        technique.category.toLowerCase().includes(term) ||
        technique.difficulty.toLowerCase().includes(term) ||
        technique.positionName.toLowerCase().includes(term) ||
        technique.details.toLowerCase().includes(term);

      return (
        matchesPosition &&
        matchesCategory &&
        matchesDifficulty &&
        matchesSearch
      );
    });
  }, [
    allTechniques,
    selectedPosition,
    selectedCategory,
    selectedDifficulty,
    searchTerm,
  ]);

  const groupedTechniques = useMemo(() => {
    const groups = {};

    filteredTechniques.forEach((technique) => {
      if (!groups[technique.positionName]) {
        groups[technique.positionName] = [];
      }

      groups[technique.positionName].push(technique);
    });

    return groups;
  }, [filteredTechniques]);

  const stats = useMemo(() => {
    const total = allTechniques.length;
    const completedCount = completed.length;
    const favoritesCount = favorites.length;

    const progress =
      total > 0 ? Math.round((completedCount / total) * 100) : 0;

    return {
      total,
      completedCount,
      favoritesCount,
      progress,
    };
  }, [allTechniques, completed, favorites]);

  function handleProfileChange(e) {
    setProfile((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSaveProfile() {
    const username = localStorage.getItem("username");

    const response = await fetch(
      `http://localhost:5000/api/users/profile/${username}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(profile),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.error || "Profile update failed");
      return;
    }

    alert("Profile saved successfully");
    setIsEditingProfile(false);
  }

  function isFavorite(id) {
    return favorites.includes(id);
  }

  function isCompleted(id) {
    return completed.includes(id);
  }

  async function toggleFavorite(id) {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      alert("User not found. Please log in again.");
      return;
    }

    const newFavoriteValue = !favorites.includes(id);

    const updatedFavorites = newFavoriteValue
      ? [...favorites, id]
      : favorites.filter((item) => item !== id);

    setFavorites(updatedFavorites);

    await fetch("http://localhost:5000/api/progress", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        user_id: savedUser.id,
        technique_id: id,
        is_favorite: newFavoriteValue,
        is_completed: completed.includes(id),
        notes: notes[id] || "",
      }),
    });
  }

  async function toggleCompleted(id) {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      alert("User not found. Please log in again.");
      return;
    }

    const newCompletedValue = !completed.includes(id);

    const updatedCompleted = newCompletedValue
      ? [...completed, id]
      : completed.filter((item) => item !== id);

    setCompleted(updatedCompleted);

    await fetch("http://localhost:5000/api/progress", {
      method: "POST",
      headers: {
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
},
      body: JSON.stringify({
        user_id: savedUser.id,
        technique_id: id,
        is_favorite: favorites.includes(id),
        is_completed: newCompletedValue,
        notes: notes[id] || "",
      }),
    });
  }

  async function updateNote(id, value) {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      alert("User not found. Please log in again.");
      return;
    }

    setNotes((prev) => ({
      ...prev,
      [id]: value,
    }));

    await fetch("http://localhost:5000/api/progress", {
      method: "POST",
      headers: {
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
},
      body: JSON.stringify({
        user_id: savedUser.id,
        technique_id: id,
        is_favorite: favorites.includes(id),
        is_completed: completed.includes(id),
        notes: value,
      }),
    });
  }

  function resetFilters() {
    setSelectedPosition("");
    setSelectedCategory("");
    setSelectedDifficulty("");
    setSearchTerm("");
  }

  function openTechnique(technique) {
    setSelectedTechnique(technique);
  }

  const selectedTechniqueNote = selectedTechnique
    ? notes[selectedTechnique.id] || ""
    : "";

  return (
    <div style={pageStyle}>
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        <div style={headerCardStyle}>
          <h1 style={{ marginTop: 0, marginBottom: "8px" }}>
            BJJ Training Dashboard
          </h1>

          <p style={{ margin: 0 }}>
            Welcome back
            {profile.full_name ? `, ${profile.full_name}` : ""}.
          </p>

          {error && <p style={{ color: "crimson" }}>{error}</p>}
        </div>

        {isEditingProfile ? (
          <div style={profileCardStyle}>
            <h2>Edit Profile</h2>

            <label style={labelStyle}>Full Name</label>
            <input
              name="full_name"
              value={profile.full_name}
              onChange={handleProfileChange}
              style={inputStyle}
            />

            <label style={labelStyle}>Belt Rank</label>
            <select
              name="belt_rank"
              value={profile.belt_rank}
              onChange={handleProfileChange}
              style={inputStyle}
            >
              <option value="">Select Belt</option>
              <option value="White">White</option>
              <option value="Blue">Blue</option>
              <option value="Purple">Purple</option>
              <option value="Brown">Brown</option>
              <option value="Black">Black</option>
            </select>

            <label style={labelStyle}>Academy</label>
            <input
              name="academy"
              value={profile.academy}
              onChange={handleProfileChange}
              style={inputStyle}
            />

            <label style={labelStyle}>Favorite Position</label>
            <input
              name="favorite_position"
              value={profile.favorite_position}
              onChange={handleProfileChange}
              style={inputStyle}
            />

            <label style={labelStyle}>Bio</label>
            <textarea
              name="bio"
              value={profile.bio}
              onChange={handleProfileChange}
              rows="4"
              style={{ ...inputStyle, resize: "vertical" }}
            />

            <button onClick={handleSaveProfile} style={buttonStyle}>
              Save Profile
            </button>

            <button
              onClick={() => setIsEditingProfile(false)}
              style={{ ...secondaryButtonStyle, marginLeft: "10px" }}
            >
              Cancel
            </button>
          </div>
        ) : (
          <div style={profileCardStyle}>
            <h2>My Profile</h2>

            <p>
              <strong>Name:</strong> {profile.full_name || "Not set"}
            </p>

            <p>
              <strong>Belt:</strong> {profile.belt_rank || "Not set"}
            </p>

            <p>
              <strong>Academy:</strong> {profile.academy || "Not set"}
            </p>

            <p>
              <strong>Favorite Position:</strong>{" "}
              {profile.favorite_position || "Not set"}
            </p>

            <p>
              <strong>Bio:</strong> {profile.bio || "Not set"}
            </p>

            <button
              onClick={() => setIsEditingProfile(true)}
              style={buttonStyle}
            >
              Edit Profile
            </button>
          </div>
        )}

        <div style={filterCardStyle}>
          <h2>Find Techniques</h2>

          <div style={filterGridStyle}>
            <select
              value={selectedPosition}
              onChange={(e) => setSelectedPosition(e.target.value)}
              style={inputStyle}
            >
              <option value="">All Positions</option>

              {positions.map((position) => (
                <option key={position.id} value={position.name}>
                  {position.name}
                </option>
              ))}
            </select>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={inputStyle}
            >
              <option value="">All Categories</option>
              <option value="Submission">Submission</option>
              <option value="Sweep">Sweep</option>
              <option value="Escape">Escape</option>
              <option value="Pass">Pass</option>
              <option value="Transition">Transition</option>
            </select>

            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              style={inputStyle}
            >
              <option value="">All Difficulties</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search techniques..."
              style={inputStyle}
            />
          </div>

          <button onClick={resetFilters} style={secondaryButtonStyle}>
            Reset Filters
          </button>
        </div>

        <div style={statsGridStyle}>
          <div style={statCardStyle}>
            <h3 style={statTitleStyle}>Total Techniques</h3>
            <p style={statNumberStyle}>{stats.total}</p>
          </div>

          <div style={statCardStyle}>
            <h3 style={statTitleStyle}>Completed</h3>
            <p style={statNumberStyle}>{stats.completedCount}</p>
          </div>

          <div style={statCardStyle}>
            <h3 style={statTitleStyle}>Favorites</h3>
            <p style={statNumberStyle}>{stats.favoritesCount}</p>
          </div>

          <div style={statCardStyle}>
            <h3 style={statTitleStyle}>Progress</h3>
            <p style={statNumberStyle}>{stats.progress}%</p>
          </div>
        </div>

        <div style={mainGridStyle}>
          <div>
            {Object.entries(groupedTechniques).map(
              ([positionName, techniques]) => (
                <div key={positionName} style={sectionCardStyle}>
                  <h2>{positionName}</h2>

                  <div style={techniqueGridStyle}>
                    {techniques.map((technique) => (
                      <div key={technique.id} style={techniqueCardStyle}>
                        <h4>{technique.name}</h4>

                        <p style={smallTextStyle}>
                          <strong>Category:</strong> {technique.category}
                        </p>

                        <p style={smallTextStyle}>
                          <strong>Difficulty:</strong> {technique.difficulty}
                        </p>

                        <div style={buttonRowStyle}>
                          <button
                            onClick={() => openTechnique(technique)}
                            style={buttonStyle}
                          >
                            View
                          </button>

                          <button
                            onClick={() => toggleFavorite(technique.id)}
                            style={secondaryButtonStyle}
                          >
                            {isFavorite(technique.id)
                              ? "★ Favorited"
                              : "☆ Favorite"}
                          </button>

                          <button
                            onClick={() => toggleCompleted(technique.id)}
                            style={secondaryButtonStyle}
                          >
                            {isCompleted(technique.id)
                              ? "✓ Completed"
                              : "Mark Done"}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>

          <div style={detailsCardStyle}>
            <h2>Technique Details</h2>

            {selectedTechnique ? (
              <>
                <h3>{selectedTechnique.name}</h3>

                <p style={smallTextStyle}>
                  <strong>Position:</strong> {selectedTechnique.positionName}
                </p>

                <p style={smallTextStyle}>
                  <strong>Category:</strong> {selectedTechnique.category}
                </p>

                <p style={smallTextStyle}>
                  <strong>Difficulty:</strong> {selectedTechnique.difficulty}
                </p>

                <p>
                  <strong>Details:</strong> {selectedTechnique.details}
                </p>

                <label style={labelStyle}>Personal Notes</label>

                <textarea
                  rows="6"
                  value={selectedTechniqueNote}
                  onChange={(e) =>
                    updateNote(selectedTechnique.id, e.target.value)
                  }
                  style={{ ...inputStyle, resize: "vertical" }}
                />
              </>
            ) : (
              <p>Select a technique to view details.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const pageStyle = {
  color: "#1f2937",
  fontFamily: "Arial, sans-serif",
};

const headerCardStyle = {
  background: "linear-gradient(135deg, #0f172a, #1e3a8a)",
  color: "#ffffff",
  borderRadius: "28px",
  padding: "32px",
  boxShadow: "0 18px 40px rgba(15,23,42,0.18)",
  marginBottom: "22px",
};

const profileCardStyle = {
  background: "#ffffff",
  borderRadius: "24px",
  padding: "24px",
  boxShadow: "0 12px 30px rgba(15,23,42,0.08)",
  border: "1px solid #e5e7eb",
  marginBottom: "22px",
};

const filterCardStyle = {
  background: "#ffffff",
  borderRadius: "24px",
  padding: "24px",
  boxShadow: "0 12px 30px rgba(15,23,42,0.08)",
  border: "1px solid #e5e7eb",
  marginBottom: "22px",
};

const statsGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: "16px",
  marginBottom: "22px",
};

const statCardStyle = {
  background: "#ffffff",
  borderRadius: "22px",
  padding: "22px",
  boxShadow: "0 12px 30px rgba(15,23,42,0.08)",
  border: "1px solid #e5e7eb",
};

const statTitleStyle = {
  margin: 0,
  marginBottom: "10px",
};

const statNumberStyle = {
  fontSize: "28px",
  fontWeight: "bold",
  margin: 0,
};

const mainGridStyle = {
  display: "grid",
  gridTemplateColumns: "minmax(0, 2fr) 380px",
  gap: "22px",
  alignItems: "start",
};

const sectionCardStyle = {
  background: "#ffffff",
  borderRadius: "24px",
  padding: "24px",
  marginBottom: "22px",
  boxShadow: "0 12px 30px rgba(15,23,42,0.08)",
  border: "1px solid #e5e7eb",
};

const techniqueGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
  gap: "16px",
};

const techniqueCardStyle = {
  border: "1px solid #e5e7eb",
  borderRadius: "20px",
  padding: "18px",
  background: "#f8fafc",
  boxShadow: "0 8px 18px rgba(15,23,42,0.05)",
};

const detailsCardStyle = {
  background: "#ffffff",
  borderRadius: "24px",
  padding: "24px",
  height: "fit-content",
  position: "sticky",
  top: "28px",
  boxShadow: "0 14px 35px rgba(15,23,42,0.1)",
  border: "1px solid #e5e7eb",
};

const filterGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "12px",
};

const buttonRowStyle = {
  display: "flex",
  gap: "8px",
  flexWrap: "wrap",
  marginTop: "12px",
};

const labelStyle = {
  display: "block",
  marginBottom: "8px",
  fontWeight: "bold",
};

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: "14px",
  border: "1px solid #d1d5db",
  boxSizing: "border-box",
  marginBottom: "16px",
  background: "#f8fafc",
  fontSize: "14px",
};

const buttonStyle = {
  background: "#2563eb",
  color: "#ffffff",
  border: "none",
  borderRadius: "12px",
  padding: "9px 13px",
  cursor: "pointer",
  fontWeight: "bold",
};


const secondaryButtonStyle = {
  background: "#e0ecff",
  color: "#1d4ed8",
  border: "none",
  borderRadius: "12px",
  padding: "9px 13px",
  cursor: "pointer",
  fontWeight: "bold",
};

const smallTextStyle = {
  fontSize: "14px",
  margin: "6px 0",
};

export default UserDashboard;