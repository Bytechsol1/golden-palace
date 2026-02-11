
export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  content: string;
  isFeatured?: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Burgers' | 'Appetizers' | 'Salads' | 'Drinks';
  image: string;
  popular?: boolean;
}

export interface OpeningHours {
  day: string;
  hours: string;
}
