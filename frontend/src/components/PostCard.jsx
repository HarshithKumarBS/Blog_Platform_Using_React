import { Link } from 'react-router-dom';
import { formatLongDate, getImageSource, getPostPreview, getReadingTime } from '../utils/postHelpers';

function PostCard({ post, onDelete, priority = false }) {
  const preview = getPostPreview(post.content, priority ? 220 : 150);

  return (
    <article className={`card post-card ${priority ? 'priority-card' : ''}`}>
      <img className="post-card-image" src={getImageSource(post)} alt={post.title} />

      <div className="post-card-top">
        <span className="mini-badge">{priority ? 'Popular read' : 'Fresh post'}</span>
        <p className="meta">{formatLongDate(post.createdAt)}</p>
      </div>

      <div>
        <h3>{post.title}</h3>
        <p className="meta">By {post.author} • {getReadingTime(post.content)} min read</p>
      </div>

      <p>{preview}</p>

      {post.tags?.length ? (
        <div className="tag-list">
          {post.tags.map((tag) => (
            <span key={tag} className="tag">
              #{tag}
            </span>
          ))}
        </div>
      ) : null}

      <div className="actions">
        <Link className="button" to={`/posts/${post._id}`}>
          Read More
        </Link>
        <Link className="button secondary" to={`/edit/${post._id}`}>
          Edit
        </Link>
        <button className="button danger" onClick={() => onDelete(post._id)}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default PostCard;
