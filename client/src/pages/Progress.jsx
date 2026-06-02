import { useEffect, useMemo, useState } from 'react';
import { getPositions } from '../services/api';
import TechniqueCard from '../components/TechniqueCard';

function Progress() {
  const [positions, setPositions] = useState([]);
  const [selectedTechnique, setSelectedTechnique] = useState(null);

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('bjj-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [completed, setCompleted] = useState(() => {
    const saved = localStorage.getItem('bjj-completed');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    async function loadData() {
      try {
        const positionsData = await getPositions();
        setPositions(positionsData);
      } catch (err) {
        console.error(err);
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

  const allTechniques = useMemo(() => {
    return positions.flatMap((position) =>
      position.techniques.map((technique) => ({
        ...technique,
        positionName: position.name,
      }))
    );
  }, [positions]);

  const completedTechniques = useMemo(() => {
    return allTechniques.filter((technique) =>
      completed.includes(technique.id)
    );
  }, [allTechniques, completed]);

  const stats = useMemo(() => {
    const total = allTechniques.length;
    const completedCount = completedTechniques.length;

    const progress =
      total > 0 ? Math.round((completedCount / total) * 100) : 0;

    return {
      total,
      completedCount,
      progress,
    };
  }, [allTechniques, completedTechniques]);

  function toggleFavorite(id) {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  }

  function toggleCompleted(id) {
    setCompleted((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  }

  return (
    <div style={{ padding: '24px' }}>
      <div
        style={{
          background: '#ffffff',
          borderRadius: '16px',
          padding: '24px',
          marginBottom: '20px',
        }}
      >
        <h1 style={{ marginTop: 0 }}>Training Progress</h1>

        <p>
          Track completed techniques and monitor your learning progress.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
          marginBottom: '20px',
        }}
      >
        <div style={statCardStyle}>
          <h3>Total Techniques</h3>
          <p style={statNumberStyle}>{stats.total}</p>
        </div>

        <div style={statCardStyle}>
          <h3>Completed</h3>
          <p style={statNumberStyle}>{stats.completedCount}</p>
        </div>

        <div style={statCardStyle}>
          <h3>Progress</h3>
          <p style={statNumberStyle}>{stats.progress}%</p>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '20px',
        }}
      >
        <div>
          <h2>Completed Techniques</h2>

          {completedTechniques.length === 0 ? (
            <p>No completed techniques yet.</p>
          ) : (
            completedTechniques.map((technique) => (
              <TechniqueCard
                key={technique.id}
                technique={technique}
                favorites={favorites}
                completed={completed}
                toggleFavorite={toggleFavorite}
                toggleCompleted={toggleCompleted}
                setSelectedTechnique={setSelectedTechnique}
              />
            ))
          )}
        </div>

        <div
          style={{
            background: '#ffffff',
            borderRadius: '16px',
            padding: '20px',
            position: 'sticky',
            top: '20px',
            height: 'fit-content',
          }}
        >
          <h2 style={{ marginTop: 0 }}>Technique Details</h2>

          {selectedTechnique ? (
            <>
              <h3>{selectedTechnique.name}</h3>

              <p>
                <strong>Position:</strong>{' '}
                {selectedTechnique.positionName}
              </p>

              <p>
                <strong>Category:</strong>{' '}
                {selectedTechnique.category}
              </p>

              <p>
                <strong>Difficulty:</strong>{' '}
                {selectedTechnique.difficulty}
              </p>

              <p>
                <strong>Details:</strong>{' '}
                {selectedTechnique.details}
              </p>
            </>
          ) : (
            <p>Select a technique to view details.</p>
          )}
        </div>
      </div>
    </div>
  );
}

const statCardStyle = {
  background: '#ffffff',
  borderRadius: '16px',
  padding: '20px',
};

const statNumberStyle = {
  fontSize: '2rem',
  fontWeight: 'bold',
  margin: 0,
};

export default Progress;