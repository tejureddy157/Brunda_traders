export interface Product {
  id: number;
  name: string;
  brand: string;
  variety: string;
  weight: string;
  price: number;
  originalPrice: number;
  image: string;
  badge?: string;
  description: string;
  features: string[];
  inStock: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}
