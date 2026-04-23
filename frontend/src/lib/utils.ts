export const getPlaceImage = (place: { Category: string; Place_Name: string; image_url?: string | null }, width: number = 800) => {
  if (place.image_url) return place.image_url;

  const category = place.Category.toLowerCase().trim();
  const name = place.Place_Name.toLowerCase();

  // Keyword-based overrides
  if (name.includes('library') || name.includes('perpustakaan')) {
    return `https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=${width}&q=80`;
  }
  if (name.includes('museum')) {
    return `https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=${width}&q=80`;
  }
  if (name.includes('beach') || name.includes('pantai') || name.includes('pulau')) {
    return `https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=${width}&q=80`;
  }
  if (name.includes('park') || name.includes('taman')) {
    return `https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=${width}&q=80`;
  }
  if (name.includes('mall') || name.includes('pasar') || name.includes('pusat perbelanjaan')) {
    return `https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=${width}&q=80`;
  }

  // Category fallbacks
  switch (category) {
    case 'budaya':
      return `https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=${width}&q=80`;
    case 'taman hiburan':
      return `https://images.unsplash.com/photo-1513889959040-673d47643039?auto=format&fit=crop&w=${width}&q=80`;
    case 'cagar alam':
      return `https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=${width}&q=80`;
    case 'bahari':
      return `https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=${width}&q=80`;
    case 'pusat perbelanjaan':
      return `https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=${width}&q=80`;
    case 'tempat ibadah':
      return `https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&w=${width}&q=80`;
    default:
      return `https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=${width}&q=80`;
  }
};
