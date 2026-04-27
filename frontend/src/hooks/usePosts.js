import { useCallback, useEffect, useState } from 'react';
import { createPost, getPosts, removePost, updatePost } from '../api/postsApi';

function usePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPosts = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getPosts();
      setPosts(data);
    } catch (err) {
      setError(err.message || 'Unable to load posts.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const addPost = async (payload) => {
    const createdPost = await createPost(payload);
    setPosts((current) => [createdPost, ...current]);
    return createdPost;
  };

  const editPost = async (id, payload) => {
    const updatedPost = await updatePost(id, payload);
    setPosts((current) => current.map((post) => (post._id === id ? updatedPost : post)));
    return updatedPost;
  };

  const deletePost = async (id) => {
    await removePost(id);
    setPosts((current) => current.filter((post) => post._id !== id));
  };

  return {
    posts,
    loading,
    error,
    setError,
    loadPosts,
    addPost,
    editPost,
    deletePost
  };
}

export default usePosts;
