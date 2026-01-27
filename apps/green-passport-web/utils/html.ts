export const highlightSearch = (content: string, keyword: string = ''): string => {
  if (!keyword.trim()) return content;

  const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escapedKeyword})`, 'gi');
  const parts = content.split(/(<[^>]+>)/g);

  const highlighted = parts
    .map((part) => {
      if (part.startsWith('<') && part.endsWith('>')) return part;
      return part.replace(regex, '<mark>$1</mark>');
    })
    .join('');

  return highlighted;
};
