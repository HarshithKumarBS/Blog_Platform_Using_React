import { Link, NavLink } from 'react-router-dom';
import { usePostsContext } from '../context/PostsContext';

function Navbar() {
  const { posts } = usePostsContext();
  const latestPost = posts[0];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="brand-wrap">
          <Link to="/" className="brand">
            InkFlow
          </Link>
          <span className="brand-subtitle">Dynamic Blog Platform</span>
        </div>

        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/new">Write</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>

        <div className="post-counter">
          <strong>{posts.length}</strong> posts
          <span>{latestPost ? `Latest: ${latestPost.title}` : 'Start publishing today'}</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
