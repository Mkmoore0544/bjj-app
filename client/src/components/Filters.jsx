function Filters({
  positions,
  selectedPosition,
  setSelectedPosition,
  selectedCategory,
  setSelectedCategory,
  selectedDifficulty,
  setSelectedDifficulty,
  searchTerm,
  setSearchTerm,
  resetFilters,
}) {
  return (
    <div
      style={{
        background: '#ffffff',
        borderRadius: '16px',
        padding: '20px',
        marginBottom: '20px',
      }}
    >
      <h2 style={{ marginTop: 0 }}>Filters</h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px',
          marginBottom: '16px',
        }}
      >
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
        </select>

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

        <input
          type="text"
          placeholder="Search techniques..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={inputStyle}
        />
      </div>

      <button onClick={resetFilters} style={buttonStyle}>
        Reset Filters
      </button>
    </div>
  );
}

const inputStyle = {
  padding: '10px',
  borderRadius: '8px',
  border: '1px solid #d1d5db',
};

const buttonStyle = {
  background: '#111827',
  color: '#ffffff',
  border: 'none',
  borderRadius: '8px',
  padding: '10px 14px',
  cursor: 'pointer',
};

export default Filters;