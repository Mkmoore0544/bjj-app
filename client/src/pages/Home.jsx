import { useEffect, useMemo, useState } from 'react';
import { getPositions } from '../services/api';
import TechniqueCard from '../components/TechniqueCard';
import TechniqueDetails from '../components/TechniqueDetails';
import Filters from '../components/Filters';
import StatsBar from '../components/StatsBar';

function Home() {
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

  return (
    <div style={{ padding: '24px' }}>
      <div style={headerStyle}>
        <h1 style={{ marginTop: 0, marginBottom: '8px' }}>BJJ Training App</h1>
        <p style={{ margin: 0 }}>
          Browse techniques, save favorites, track progress, and keep notes.
        </p>

        {error && <p style={{ color: 'crimson' }}>{error}</p>}
      </div>

      <StatsBar stats={stats} />

      <Filters
        positions={positions}
        selectedPosition={selectedPosition}
        setSelectedPosition={setSelectedPosition}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedDifficulty={selectedDifficulty}
        setSelectedDifficulty={setSelectedDifficulty}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        resetFilters={resetFilters}
      />

      <div style={mainGridStyle}>
        <div>
          <h2>Techniques</h2>

          {filteredTechniques.length === 0 ? (
            <p>No matching techniques found.</p>
          ) : (
            filteredTechniques.map((technique) => (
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

        <TechniqueDetails
          selectedTechnique={selectedTechnique}
          notes={notes}
          updateNote={updateNote}
        />
      </div>
    </div>
  );
}

const headerStyle = {
  background: '#ffffff',
  borderRadius: '16px',
  padding: '24px',
  marginBottom: '20px',
};

const mainGridStyle = {
  display: 'grid',
  gridTemplateColumns: '2fr 1fr',
  gap: '20px',
};

export default Home;