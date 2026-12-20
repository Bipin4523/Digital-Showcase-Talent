import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    const base = 'Digital Showcase';
    document.title = title ? `${title} | ${base}` : `${base} — One Platform. Every Achievement. Your Digital Identity.`;
  }, [title]);
}
