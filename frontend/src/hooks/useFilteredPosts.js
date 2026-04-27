import { useMemo, useState } from 'react';

function useFilteredPosts(posts = []) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTag, setActiveTag] = useState('All');

  const tags = useMemo(() => {
    const uniqueTags = new Set();
    posts.forEach((post) => {
      post.tags?.forEach((tag) => uniqueTags.add(tag));
    });
    return ['All', ...Array.from(uniqueTags).sort((a, b) => a.localeCompare(b))];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesTag = activeTag === 'All' || post.tags?.includes(activeTag);
      const haystack = [post.title, post.author, post.content, ...(post.tags || [])]
        .join(' ')
        .toLowerCase();
      const matchesSearch = !query || haystack.includes(query);
      return matchesTag && matchesSearch;
    });
  }, [activeTag, posts, searchTerm]);

  return {
    searchTerm,
    setSearchTerm,
    activeTag,
    setActiveTag,
    tags,
    filteredPosts
  };
}

export default useFilteredPosts;
