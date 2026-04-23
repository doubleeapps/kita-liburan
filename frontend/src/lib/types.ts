export interface Place {
  Place_Id: number;
  Place_Name: string;
  Description: string;
  Category: string;
  City: string;
  Price: number;
  Rating: number;
  Time_Minutes: number | null;
  Lat: number;
  Long: number;
  image_url: string | null;
}

export interface Package {
  id: number;
  city: string;
  places: Place[];
  total_price: number;
}

export interface StatsOverview {
  total_places: number;
  total_cities: number;
  total_categories: number;
  cities: string[];
  categories: string[];
  avg_rating: number;
}

export interface PlacesResponse {
  data: Place[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}
