function StatsBar({ stats }) {
  return (
    <div style={statsGridStyle}>
      <div style={statCardStyle}>
        <h3>Total Techniques</h3>
        <p style={statNumberStyle}>{stats.total}</p>
      </div>

      <div style={statCardStyle}>
        <h3>Completed</h3>
        <p style={statNumberStyle}>{stats.completedCount}</p>
      </div>

      <div style={statCardStyle}>
        <h3>Favorites</h3>
        <p style={statNumberStyle}>{stats.favoritesCount}</p>
      </div>

      <div style={statCardStyle}>
        <h3>Progress</h3>
        <p style={statNumberStyle}>{stats.progress}%</p>
      </div>
    </div>
  );
}

const statsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: '16px',
  marginBottom: '20px',
};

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

export default StatsBar;