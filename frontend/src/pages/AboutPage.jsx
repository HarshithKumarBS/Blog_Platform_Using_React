import useDocumentTitle from '../hooks/useDocumentTitle';

function AboutPage() {
  useDocumentTitle('About');

  return (
    <section className="about-grid about-simple">
      <article className="card about-card">
        <span className="eyebrow">Features</span>
        <h1>Blog app features</h1>
        <p>
          This blog platform allows users to create, view, edit, delete, and search blog posts in a
          clean and responsive interface.
        </p>

        <ul className="concept-list">
          <li><strong>Create Post:</strong> Add a new blog post using a form.</li>
          <li><strong>Add Blog Image:</strong> Include an image URL while creating or editing a post.</li>
          <li><strong>View Posts:</strong> See all posts on the home page in card format.</li>
          <li><strong>Post Details:</strong> Open a full page to read one blog post.</li>
          <li><strong>Edit Post:</strong> Update an existing post anytime.</li>
          <li><strong>Delete Post:</strong> Remove a post with one click.</li>
          <li><strong>Search and Filter:</strong> Find posts by title, author, content, or tag.</li>
          <li><strong>Responsive UI:</strong> Works well on desktop and mobile screens.</li>
          <li><strong>Dynamic Data:</strong> Posts are stored in MongoDB and loaded through APIs.</li>
        </ul>
      </article>
    </section>
  );
}

export default AboutPage;
