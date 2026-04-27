import { Link } from 'react-router-dom';
import { formatLongDate, getImageSource, getPostPreview, getReadingTime } from '../utils/postHelpers';

function FeaturedPost({ post }) {
  if (!post) return null;

  return (
    <section className="featured-post card">
      <div className="featured-copy">
        <span className="eyebrow">Featured story</span>
        <h2>{post.title}</h2>
        <p className="meta">
          By {post.author} • {formatLongDate(post.createdAt)} • {getReadingTime(post.content)} min read
        </p>
        <p>{getPostPreview(post.content, 230)}</p>

        <div className="tag-list">
          {post.tags?.slice(0, 4).map((tag) => (
            <span key={tag} className="tag">
              #{tag}
            </span>
          ))}
        </div>

        <div className="actions">
          <Link className="button" to={`/posts/${post._id}`}>
            Read article
          </Link>
          <Link className="button secondary" to={`/edit/${post._id}`}>
            Quick edit
          </Link>
        </div>
      </div>

      <div className="featured-visual image-visual">
        <div className="featured-badge">Editor&apos;s pick</div>
        <img className="featured-image" src={getImageSource(post)} alt={post.title} />
      </div>
    </section>
  );
}

export default FeaturedPost;
