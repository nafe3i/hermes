function Filter({ filters, active, onChange }) {
  return (
    <div className="filter-panel">
      <h2>Filtrer</h2>
      <div className="filter-buttons">
        {Object.values(filters).map((label) => (
          <button
            key={label}
            type="button"
            className={`filter-button ${active === label ? 'active' : ''}`}
            onClick={() => onChange(label)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Filter
