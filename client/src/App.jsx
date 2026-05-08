import { useEffect, useMemo, useState } from 'react';
import { getPositions } from './services/api';

function App() {
  const [error, setError] = useState('');
  const [positions, setPositions] = useState([]);

  const [selectedPosition, setSelectedPosition] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const [selectedTechnique, setSelectedTechnique] = useState(null);

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('bjj-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [completed, setCompleted] = useState(() => {
    const saved = localStorage.getItem('bjj-completed');
    return saved ? JSON.parse(saved) : [];
  });

  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('bjj-notes');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    async function loadData() {
      try {
        const positionsData = await getPositions();
        setPositions(positionsData);
      } catch (err) {
        console.error(err);
        setError('Could not connect to backend');
      }
    }

    loadData();
  }, []);

  useEffect(() => {
    localStorage.setItem('bjj-favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('bjj-completed', JSON.stringify(completed));
  }, [completed]);

  useEffect(() => {
    localStorage.setItem('bjj-notes', JSON.stringify(notes));
  }, [notes]);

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
    const progress = total > 0 ? Math.round((completedCount / total) * 100) : 0;

    return {
      total,
      completedCount,
      favoritesCount,
      progress,
    };
  }, [allTechniques, completed, favorites]);

  function isFavorite(id) {
    return favorites.includes(id);
  }

  function isCompleted(id) {
    return completed.includes(id);
  }

  function toggleFavorite(id) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function toggleCompleted(id) {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function updateNote(id, value) {
    setNotes((prev) => ({
      ...prev,
      [id]: value,
    }));
  }

  function resetFilters() {
    setSelectedPosition('');
    setSelectedCategory('');
    setSelectedDifficulty('');
    setSearchTerm('');
  }

  function openTechnique(technique) {
    setSelectedTechnique(technique);
  }

  const selectedTechniqueNote = selectedTechnique
    ? notes[selectedTechnique.id] || ''
    : '';

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f4f6f8',
        color: '#1f2937',
        fontFamily: 'Arial, sans-serif',
        padding: '24px',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div
          style={{
            background: '#ffffff',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
            marginBottom: '20px',
          }}
        >
          <h1 style={{ marginTop: 0, marginBottom: '8px' }}>BJJ Training App</h1>

          {error && <p style={{ color: 'crimson' }}>{error}</p>}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px',
            marginBottom: '20px',
          }}
        >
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

        <div
          style={{
            background: '#ffffff',
            borderRadius: '16px',
            padding: '20px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
            marginBottom: '20px',
          }}
        >
          <h2 style={{ marginTop: 0 }}>Filters</h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(180px, 1fr))',
              gap: '16px',
              marginBottom: '16px',
            }}
          >
            <div>
              <label style={labelStyle}>Position</label>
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
            </div>

            <div>
              <label style={labelStyle}>Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                style={inputStyle}
              >
                <option value="">All Categories</option>
                <option value="Submission">Submission</option>
                <option value="Sweep">Sweep</option>
                <option value="Escape">Escape</option>
              </select>
            </div>

            <div>
              <label style={labelStyle}>Difficulty</label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                style={inputStyle}
              >
                <option value="">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label style={labelStyle}>Search</label>
              <input
                type="text"
                placeholder="armbar, mount, escape..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={inputStyle}
              />
            </div>
          </div>

          <button onClick={resetFilters} style={buttonStyle}>
            Reset Filters
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gap: '20px',
            alignItems: 'start',
          }}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              padding: '20px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
            }}
          >
            <h2 style={{ marginTop: 0 }}>Techniques</h2>

            {Object.keys(groupedTechniques).length === 0 ? (
              <p>No matching techniques found.</p>
            ) : (
              Object.entries(groupedTechniques).map(([positionName, techniques]) => (
                <div key={positionName} style={{ marginBottom: '24px' }}>
                  <h3
                    style={{
                      marginBottom: '12px',
                      paddingBottom: '8px',
                      borderBottom: '2px solid #e5e7eb',
                    }}
                  >
                    {positionName}
                  </h3>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                      gap: '16px',
                    }}
                  >
                    {techniques.map((technique) => (
                      <div
                        key={technique.id}
                        style={{
                          border: '1px solid #e5e7eb',
                          borderRadius: '14px',
                          padding: '16px',
                          background: '#fafafa',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                        }}
                      >
                        <h4 style={{ marginTop: 0, marginBottom: '10px' }}>
                          {technique.name}
                        </h4>

                        <p style={smallTextStyle}>
                          <strong>Category:</strong> {technique.category}
                        </p>
                        <p style={smallTextStyle}>
                          <strong>Difficulty:</strong> {technique.difficulty}
                        </p>

                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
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
                            {isFavorite(technique.id) ? '★ Favorited' : '☆ Favorite'}
                          </button>

                          <button
                            onClick={() => toggleCompleted(technique.id)}
                            style={secondaryButtonStyle}
                          >
                            {isCompleted(technique.id) ? '✓ Completed' : 'Mark Done'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>

          <div
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              padding: '20px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
              position: 'sticky',
              top: '20px',
            }}
          >
            <h2 style={{ marginTop: 0 }}>Technique Details</h2>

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

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                  <button
                    onClick={() => toggleFavorite(selectedTechnique.id)}
                    style={secondaryButtonStyle}
                  >
                    {isFavorite(selectedTechnique.id) ? '★ Favorited' : '☆ Favorite'}
                  </button>

                  <button
                    onClick={() => toggleCompleted(selectedTechnique.id)}
                    style={secondaryButtonStyle}
                  >
                    {isCompleted(selectedTechnique.id) ? '✓ Completed' : 'Mark Done'}
                  </button>
                </div>

                <div>
                  <label style={labelStyle}>Personal Notes</label>
                  <textarea
                    rows="6"
                    value={selectedTechniqueNote}
                    onChange={(e) => updateNote(selectedTechnique.id, e.target.value)}
                    placeholder="Add training notes, setups, reminders, coaching cues..."
                    style={{
                      ...inputStyle,
                      resize: 'vertical',
                      minHeight: '120px',
                    }}
                  />
                </div>
              </>
            ) : (
              <p>Select a technique to view details and save notes.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const statCardStyle = {
  background: '#ffffff',
  borderRadius: '16px',
  padding: '20px',
  boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
};

const statTitleStyle = {
  marginTop: 0,
  marginBottom: '8px',
  fontSize: '1rem',
};

const statNumberStyle = {
  margin: 0,
  fontSize: '2rem',
  fontWeight: 'bold',
};

const labelStyle = {
  display: 'block',
  marginBottom: '8px',
  fontWeight: 'bold',
};

const inputStyle = {
  width: '100%',
  padding: '12px',
  borderRadius: '10px',
  border: '1px solid #d1d5db',
  boxSizing: 'border-box',
};

const buttonStyle = {
  background: '#111827',
  color: '#ffffff',
  border: 'none',
  borderRadius: '10px',
  padding: '10px 14px',
  cursor: 'pointer',
};

const secondaryButtonStyle = {
  background: '#f3f4f6',
  color: '#111827',
  border: '1px solid #d1d5db',
  borderRadius: '10px',
  padding: '10px 14px',
  cursor: 'pointer',
};

const smallTextStyle = {
  margin: '4px 0',
};

export default App;