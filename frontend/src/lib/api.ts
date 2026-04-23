const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
const HF_TOKEN = process.env.HF_API_TOKEN;

export async function fetchApi(endpoint: string, options: RequestInit = {}) {
  const isBrowser = typeof window !== 'undefined';
  
  if (isBrowser) {
    // Construct proxy URL
    const baseUrl = window.location.origin;
    const proxyUrl = new URL('/api/proxy', baseUrl);
    proxyUrl.searchParams.append('endpoint', endpoint);
    
    // Add other query params if any (from method GET or similar)
    // Note: for simple MVP we handle common cases
    
    const response = await fetch(proxyUrl.toString(), {
      ...options,
      // Headers will be handled by the server-side proxy
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    return response.json();
  }

  // Server-side fetching logic (remains the same but cleaned)
  const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
  const HF_TOKEN = process.env.HF_API_TOKEN;
  
  const cleanBaseUrl = BASE_URL.endsWith('/') ? BASE_URL.slice(0, -1) : BASE_URL;
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${cleanBaseUrl}${cleanEndpoint}`;
  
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
