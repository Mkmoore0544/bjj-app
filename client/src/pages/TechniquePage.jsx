function TechniqueDetails({
  selectedTechnique,
  notes,
  updateNote,
}) {
  return (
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

          {notes && updateNote && (
            <textarea
              rows="8"
              placeholder="Add training notes..."
              value={notes[selectedTechnique.id] || ''}
              onChange={(e) =>
                updateNote(selectedTechnique.id, e.target.value)
              }
              style={{
                width: '100%',
                minHeight: '120px',
                padding: '10px',
                borderRadius: '8px',
                border: '1px solid #d1d5db',
                boxSizing: 'border-box',
              }}
            />
          )}
        </>
      ) : (
        <p>Select a technique to view details.</p>
      )}
    </div>
  );
}

export default TechniqueDetails;