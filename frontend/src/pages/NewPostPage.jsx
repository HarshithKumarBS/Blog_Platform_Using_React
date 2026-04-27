import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PostForm from '../components/PostForm';
import { usePostsContext } from '../context/PostsContext';
import useDocumentTitle from '../hooks/useDocumentTitle';

function NewPostPage() {
  const navigate = useNavigate();
  const { addPost } = usePostsContext();
  const [loading, setLoading] = useState(false);
  useDocumentTitle('Create Post');

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      const createdPost = await addPost(formData);
      navigate(`/posts/${createdPost._id}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <span className="eyebrow">New story</span>
          <h1>Create a new blog post</h1>
          <p>Write, preview, and publish content with a clean editor experience.</p>
        </div>
      </div>
      <PostForm submitLabel="Publish Post" onSubmit={handleSubmit} loading={loading} />
    </section>
  );
}

export default NewPostPage;
