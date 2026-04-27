import usePostForm from '../hooks/usePostForm';

function PostForm({ initialValues, submitLabel, onSubmit, loading }) {
  const {
    formData,
    error,
    setError,
    titleInputRef,
    handleChange,
    resetForm,
    validateForm,
    payload,
    wordCount,
    previewUrl
  } = usePostForm(initialValues);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await onSubmit(payload);
    } catch (submitError) {
      setError(submitError.message || 'Unable to save post.');
    }
  };

  return (
    <div className="editor-layout">
      <form className="post-form card" onSubmit={handleSubmit}>
        <div className="form-heading-row">
          <div>
            <p className="panel-label">Editor</p>
            <h2>{submitLabel}</h2>
          </div>
          <div className="results-pill">{wordCount} words</div>
        </div>

        {error ? <div className="alert error">{error}</div> : null}

        <label>
          Title
          <input
            ref={titleInputRef}
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Write a compelling title"
          />
        </label>

        <div className="form-two-col">
          <label>
            Author
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Enter author name"
            />
          </label>

          <label>
            Tags
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="react, nodejs, mongodb"
            />
          </label>
        </div>

        <label>
          Upload Blog Image
          <input type="file" name="imageFile" accept="image/*" onChange={handleChange} />
          <span className="field-hint">Choose an image from your computer. JPG, PNG, WEBP, etc.</span>
        </label>

        <label>
          Content
          <textarea
            name="content"
            rows="14"
            value={formData.content}
            onChange={handleChange}
            placeholder="Share your blog content here..."
          />
        </label>

        <div className="actions">
          <button type="submit" className="button" disabled={loading}>
            {loading ? 'Saving...' : submitLabel}
          </button>
          <button type="button" className="button secondary" onClick={resetForm}>
            Reset
          </button>
        </div>
      </form>

      <aside className="card preview-card">
        <p className="panel-label">Live preview</p>
        <div className="preview-image-wrap">
          <img
            className="preview-image"
            src={previewUrl || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80'}
            alt={formData.title || 'Blog preview'}
          />
        </div>
        <h2>{formData.title || 'Your title will appear here'}</h2>
        <p className="meta">By {formData.author || 'Author name'} • Draft preview</p>
        <p className="preview-tags">
          {formData.tags
            ? formData.tags
                .split(',')
                .map((tag) => tag.trim())
                .filter(Boolean)
                .map((tag) => `#${tag}`)
                .join('  ')
            : '#react  #nodejs  #mongodb'}
        </p>
        <div className="post-content preview-content">
          {formData.content || 'Start typing and your article preview will update here in real time.'}
        </div>
      </aside>
    </div>
  );
}

export default PostForm;
