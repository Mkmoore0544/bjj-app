function TechniqueCard({
  technique,
  favorites,
  completed,
  toggleFavorite,
  toggleCompleted,
  setSelectedTechnique,
}) {
  return (
    <div
      style={{
        background: '#ffffff',
        padding: '16px',
        borderRadius: '12px',
        marginBottom: '16px',
      }}
    >
      <h3>{technique.name}</h3>

      <p>
        <strong>Position:</strong> {technique.positionName}
      </p>

      <p>
        <strong>Category:</strong> {technique.category}
      </p>

      <p>
        <strong>Difficulty:</strong> {technique.difficulty}
      </p>

      <div style={{ display: 'flex', gap: '8px' }}>
        <button onClick={() => setSelectedTechnique(technique)}>
          View
        </button>

        <button onClick={() => toggleFavorite(technique.id)}>
          {favorites.includes(technique.id)
            ? '★ Favorited'
            : '☆ Favorite'}
        </button>

        <button onClick={() => toggleCompleted(technique.id)}>
          {completed.includes(technique.id)
            ? '✓ Completed'
            : 'Mark Done'}
        </button>
      </div>
    </div>
  );
}

export default TechniqueCard;