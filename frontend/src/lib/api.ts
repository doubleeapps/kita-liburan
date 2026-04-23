const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
const HF_TOKEN = process.env.HF_API_TOKEN;

export async function fetchApi(endpoint: string, options: RequestInit = {}) {
  const url = `${BASE_URL}${endpoint}`;
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };

  if (HF_TOKEN) {
    headers['Authorization'] = `Bearer ${HF_TOKEN}`;
  }
  
  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }

  return response.json();
}

export const api = {
  getStats: () => fetchApi('/api/stats/overview'),
  
  getPlaces: (params: Record<string, string | number | undefined> = {}) => {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.append(key, value.toString());
      }
    });
    const query = searchParams.toString();
    return fetchApi(`/api/places${query ? `?${query}` : ''}`);
  },

  getPlaceDetail: (id: string | number) => fetchApi(`/api/places/${id}`),
  
  getSimilarPlaces: (id: string | number, limit = 5) => 
    fetchApi(`/api/places/${id}/similar?limit=${limit}`),
    
  getCategories: () => fetchApi('/api/places/categories'),
  
  getCities: () => fetchApi('/api/places/cities'),
  
  getPackages: (city?: string) => 
    fetchApi(`/api/packages${city ? `?city=${city}` : ''}`),
};
