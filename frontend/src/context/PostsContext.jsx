import { createContext, useContext } from 'react';
import usePosts from '../hooks/usePosts';

const PostsContext = createContext(null);

export function PostsProvider({ children }) {
  const postsState = usePosts();
  return <PostsContext.Provider value={postsState}>{children}</PostsContext.Provider>;
}

export function usePostsContext() {
  const context = useContext(PostsContext);

  if (!context) {
    throw new Error('usePostsContext must be used within PostsProvider');
  }

  return context;
}
