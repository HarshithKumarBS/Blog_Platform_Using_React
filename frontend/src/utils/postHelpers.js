const API_ORIGIN = 'http://localhost:5000';

export const emptyPostForm = {
  title: '',
  author: '',
  imageUrl: '',
  imageFile: null,
  content: '',
  tags: ''
};

export const normalizeFormValues = (post = {}) => ({
  ...emptyPostForm,
  ...post,
  imageFile: null,
  tags: Array.isArray(post.tags) ? post.tags.join(', ') : post.tags || ''
});

export const buildPayload = (formValues) => ({
  ...formValues,
  title: formValues.title.trim(),
  author: formValues.author.trim(),
  content: formValues.content.trim(),
  tags: formValues.tags
});

export const getPostPreview = (content = '', limit = 180) =>
  content.length > limit ? `${content.slice(0, limit)}...` : content;

export const getReadingTime = (content = '') => {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

export const formatLongDate = (value) =>
  new Date(value).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

export const getImageSource = (post = {}) => {
  if (post.imageFile instanceof File) {
    return URL.createObjectURL(post.imageFile);
  }

  if (post.imageUrl?.startsWith('/uploads/')) {
    return `${API_ORIGIN}${post.imageUrl}`;
  }

  if (post.imageUrl?.trim()) {
    return post.imageUrl;
  }

  return 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80';
};
