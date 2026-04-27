import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getPostById } from '../api/postsApi';
import { usePostsContext } from '../context/PostsContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { formatLongDate, getImageSource, getReadingTime } from '../utils/postHelpers';

function PostDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { deletePost } = usePostsContext();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useDocumentTitle(post?.title || 'Post Details');

  useEffect(() => {
    const loadPost = async () => {
      try {
        setLoading(true);
        const data = await getPostById(id);
        setPost(data);
      } catch (err) {
        setError(err.message || 'Unable to load post.');
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm('Delete this post?');
    if (!confirmed) return;

    try {
      await deletePost(id);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Unable to delete post.');
    }
  };

  if (loading) {
    return <div className="status card">Loading post...</div>;
  }

  if (error) {
    return <div className="alert error">{error}</div>;
  }

  if (!post) {
    return <div className="alert error">Post not found.</div>;
  }

  return (
    <article className="detail-layout">
      <section className="card detail-card detail-hero">
        <img className="detail-hero-image" src={getImageSource(post)} alt={post.title} />
        <span className="eyebrow">Article</span>
        <h1>{post.title}</h1>
        <p className="meta">
          By {post.author} • {formatLongDate(post.createdAt)} • {getReadingTime(post.content)} min read
        </p>

        {post.tags?.length ? (
          <div className="tag-list">
            {post.tags.map((tag) => (
              <span key={tag} className="tag">
                #{tag}
              </span>
            ))}
          </div>
        ) : null}
      </section>

      <section className="detail-body-grid">
        <div className="card detail-card">
          <div className="post-content">{post.content}</div>
        </div>

        <aside className="card detail-sidebar">
          <p className="panel-label">Manage post</p>
          <h3>Keep your content updated</h3>
          <p className="meta">Last updated: {new Date(post.updatedAt).toLocaleString()}</p>

          <div className="actions vertical-actions">
            <Link className="button" to={`/edit/${post._id}`}>
              Edit Post
            </Link>
            <button className="button danger" onClick={handleDelete}>
              Delete Post
            </button>
            <Link className="button secondary" to="/">
              Back to Home
            </Link>
          </div>
        </aside>
      </section>
    </article>
  );
}

export default PostDetailsPage;
