import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import AboutPage from './pages/AboutPage';
import EditPostPage from './pages/EditPostPage';
import HomePage from './pages/HomePage';
import NewPostPage from './pages/NewPostPage';
import PostDetailsPage from './pages/PostDetailsPage';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/new" element={<NewPostPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/posts/:id" element={<PostDetailsPage />} />
        <Route path="/edit/:id" element={<EditPostPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
