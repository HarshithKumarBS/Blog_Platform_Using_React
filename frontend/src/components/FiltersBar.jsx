function FiltersBar({ searchTerm, onSearchChange, tags, activeTag, onTagChange, resultsCount }) {
  return (
    <section className="filters-wrap card">
      <div className="filters-top-row">
        <div>
          <p className="panel-label">Discover</p>
          <h2>Browse blog posts</h2>
        </div>
        <div className="results-pill">{resultsCount} result{resultsCount === 1 ? '' : 's'}</div>
      </div>

      <div className="filters-grid">
        <label className="field-group">
          Search posts
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search by title, author, content, or tag"
          />
        </label>

        <label className="field-group">
          Filter by topic
          <select value={activeTag} onChange={(event) => onTagChange(event.target.value)}>
            {tags.map((tag) => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
}

export default FiltersBar;
