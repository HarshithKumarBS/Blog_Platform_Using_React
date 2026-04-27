const API_BASE_URL = 'http://localhost:5000/api';

const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
};

const buildPostFormData = (postData) => {
  const formData = new FormData();
  formData.append('title', postData.title || '');
  formData.append('author', postData.author || '');
  formData.append('content', postData.content || '');
  formData.append('tags', postData.tags || '');

  if (postData.imageFile) {
    formData.append('image', postData.imageFile);
  }

  return formData;
};

export const getPosts = async () => {
  const response = await fetch(`${API_BASE_URL}/posts`);
  return handleResponse(response);
};

export const getPostById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/posts/${id}`);
  return handleResponse(response);
};

export const createPost = async (postData) => {
  const response = await fetch(`${API_BASE_URL}/posts`, {
    method: 'POST',
    body: buildPostFormData(postData)
  });
  return handleResponse(response);
};

export const updatePost = async (id, postData) => {
  const response = await fetch(`${API_BASE_URL}/posts/${id}`, {
    method: 'PUT',
    body: buildPostFormData(postData)
  });
  return handleResponse(response);
};

export const removePost = async (id) => {
  const response = await fetch(`${API_BASE_URL}/posts/${id}`, {
    method: 'DELETE'
  });
  return handleResponse(response);
};
