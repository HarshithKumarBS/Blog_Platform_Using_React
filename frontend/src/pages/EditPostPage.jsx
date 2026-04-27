import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPostById } from '../api/postsApi';
import PostForm from '../components/PostForm';
import { usePostsContext } from '../context/PostsContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { normalizeFormValues } from '../utils/postHelpers';

function EditPostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { editPost } = usePostsContext();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  useDocumentTitle('Edit Post');

  useEffect(() => {
    const loadPost = async () => {
      try {
        setLoading(true);
        const data = await getPostById(id);
        setPost(normalizeFormValues(data));
      } catch (err) {
        setError(err.message || 'Unable to load post.');
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [id]);

  const handleSubmit = async (formData) => {
    setSaving(true);
    try {
      const updated = await editPost(id, formData);
      navigate(`/posts/${updated._id}`);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="status card">Loading post...</div>;
  }

  if (error) {
    return <div className="alert error">{error}</div>;
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <span className="eyebrow">Refine story</span>
          <h1>Edit blog post</h1>
          <p>Update the title, content, author, or tags and preview changes instantly.</p>
        </div>
      </div>
      <PostForm
        initialValues={post}
        submitLabel="Save Changes"
        onSubmit={handleSubmit}
        loading={saving}
      />
    </section>
  );
}

export default EditPostPage;
