import { Link } from 'react-router-dom';

function HeroSection({ totalPosts, totalTags, latestTitle }) {
  return (
    <section className="hero-section">
      <div className="hero-copy card hero-card">
        <span className="eyebrow">Modern publishing</span>
        <h1>Share stories that look as good as they read.</h1>
        <p>
          A dynamic blog app built with reusable React components, hooks, routing, shared state,
          and Node + MongoDB CRUD APIs.
        </p>

        <div className="hero-actions">
          <Link className="button" to="/new">
            Write a Post
          </Link>
          <Link className="button secondary" to="/about">
            Explore Features
          </Link>
        </div>
      </div>

      <aside className="hero-panel card">
        <div className="stat-grid">
          <div>
            <strong>{totalPosts}</strong>
            <span>Published posts</span>
          </div>
          <div>
            <strong>{totalTags}</strong>
            <span>Topics covered</span>
          </div>
          <div>
            <strong>Live</strong>
            <span>MongoDB storage</span>
          </div>
          <div>
            <strong>Fast</strong>
            <span>React Router pages</span>
          </div>
        </div>

        <div className="hero-panel-divider" />

        <div>
          <p className="panel-label">Latest article</p>
          <h3>{latestTitle || 'Start by creating your first article'}</h3>
          <p className="panel-note">
            Keep content fresh with a real create, edit, delete, and read workflow.
          </p>
        </div>
      </aside>
    </section>
  );
}

export default HeroSection;
