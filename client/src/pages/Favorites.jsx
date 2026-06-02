import { useEffect, useMemo, useState } from 'react';
import { getPositions } from '../services/api';
import TechniqueCard from '../components/TechniqueCard';

function Favorites() {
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

  const favoriteTechniques = useMemo(() => {
    const allTechniques = positions.flatMap((position) =>
      position.techniques.map((technique) => ({
        ...technique,
        positionName: position.name,
      }))
    );

    return allTechniques.filter((technique) =>
      favorites.includes(technique.id)
    );
  }, [positions, favorites]);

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
        <h1 style={{ marginTop: 0 }}>Favorite Techniques</h1>

        <p>
          Your saved BJJ techniques and study list.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '20px',
        }}
      >
        <div>
          {favoriteTechniques.length === 0 ? (
            <p>No favorite techniques yet.</p>
          ) : (
            favoriteTechniques.map((technique) => (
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

export default Favorites;