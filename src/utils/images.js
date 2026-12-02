// Unsplash serves the original (often 4000+ px, several MB) unless asked otherwise.
// auto=format -> WebP/AVIF where supported; w/q -> right-sized, compressed.
export const unsplash = (id, width = 480) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=70`;
