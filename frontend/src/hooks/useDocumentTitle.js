import { useEffect } from 'react';

function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Blog Platform` : 'Blog Platform';
  }, [title]);
}

export default useDocumentTitle;
