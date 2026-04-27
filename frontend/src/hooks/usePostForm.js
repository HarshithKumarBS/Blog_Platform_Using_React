import { useEffect, useMemo, useRef, useState } from 'react';
import { buildPayload, emptyPostForm } from '../utils/postHelpers';

function usePostForm(initialValues = emptyPostForm) {
  const initialState = useMemo(() => ({ ...emptyPostForm, ...initialValues }), [initialValues]);
  const [formData, setFormData] = useState(initialState);
  const [error, setError] = useState('');
  const [previewUrl, setPreviewUrl] = useState(initialState.imageUrl || '');
  const titleInputRef = useRef(null);

  useEffect(() => {
    setFormData(initialState);
    setPreviewUrl(initialState.imageUrl || '');
  }, [initialState]);

  useEffect(() => () => {
    if (previewUrl?.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
  }, [previewUrl]);

  const wordCount = useMemo(
    () => formData.content.trim().split(/\s+/).filter(Boolean).length,
    [formData.content]
  );

  const handleChange = (event) => {
    const { name, value, files } = event.target;

    if (name === 'imageFile') {
      const file = files?.[0] || null;
      setFormData((current) => ({
        ...current,
        imageFile: file
      }));

      setPreviewUrl((currentPreview) => {
        if (currentPreview?.startsWith('blob:')) {
          URL.revokeObjectURL(currentPreview);
        }
        return file ? URL.createObjectURL(file) : initialState.imageUrl || '';
      });
      return;
    }

    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  const resetForm = () => {
    setFormData(initialState);
    setError('');
    setPreviewUrl(initialState.imageUrl || '');
    titleInputRef.current?.focus();
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      setError('Title is required.');
      titleInputRef.current?.focus();
      return false;
    }

    if (!formData.author.trim() || !formData.content.trim()) {
      setError('Author and content are required.');
      return false;
    }

    setError('');
    return true;
  };

  return {
    formData,
    error,
    setError,
    titleInputRef,
    handleChange,
    resetForm,
    validateForm,
    payload: buildPayload(formData),
    wordCount,
    previewUrl
  };
}

export default usePostForm;
