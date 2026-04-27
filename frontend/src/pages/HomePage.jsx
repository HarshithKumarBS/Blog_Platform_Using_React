import EmptyPosts from '../components/EmptyPosts';
import FeaturedPost from '../components/FeaturedPost';
import FiltersBar from '../components/FiltersBar';
import HeroSection from '../components/HeroSection';
import PostCard from '../components/PostCard';
import { usePostsContext } from '../context/PostsContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import useFilteredPosts from '../hooks/useFilteredPosts';

function HomePage() {
  const { posts, loading, error, setError, deletePost } = usePostsContext();
  const { searchTerm, setSearchTerm, activeTag, setActiveTag, tags, filteredPosts } =
    useFilteredPosts(posts);

  useDocumentTitle('Home');

  const latestPost = posts[0];

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Delete this post?');
    if (!confirmed) return;

    try {
      await deletePost(id);
    } catch (err) {
      setError(err.message || 'Unable to delete the post.');
    }
  };

  if (loading) {
    return <div className="status card">Loading posts...</div>;
  }

  return (
    <section className="home-stack">
      <HeroSection
        totalPosts={posts.length}
        totalTags={Math.max(tags.length - 1, 0)}
        latestTitle={latestPost?.title}
      />

      <FeaturedPost post={latestPost} />

      <FiltersBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        tags={tags}
        activeTag={activeTag}
        onTagChange={setActiveTag}
        resultsCount={filteredPosts.length}
      />

      {error ? <div className="alert error">{error}</div> : null}

      {filteredPosts.length === 0 ? (
        <EmptyPosts hasPosts={posts.length > 0} />
      ) : (
        <div className="post-grid">
          {filteredPosts.map((post, index) => (
            <PostCard key={post._id} post={post} onDelete={handleDelete} priority={index < 2} />
          ))}
        </div>
      )}
    </section>
  );
}

export default HomePage;
