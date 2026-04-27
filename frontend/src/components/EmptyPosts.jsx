import { Link } from 'react-router-dom';

function EmptyPosts({ hasPosts }) {
  return (
    <div className="card empty-state enhanced-empty">
      <h3>{hasPosts ? 'No posts match your filters' : 'No posts yet'}</h3>
      <p>
        {hasPosts
          ? 'Try a different search term or switch the topic filter back to All.'
          : 'Create your first story to make the blog feel alive.'}
      </p>
      {!hasPosts ? (
        <Link className="button" to="/new">
          Create the first post
        </Link>
      ) : null}
    </div>
  );
}

export default EmptyPosts;
