export interface Product {
  _id?: string;
  name: string;
  category: string;
  price: number | null;
  halfPrice?: number | null;
  priceLabel?: string;
  description?: string;
  image?: string;
  available: boolean;
  featured?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Category {
  _id?: string;
  id: string;
  name: string;
  icon: string;
  color: string;
  order: number;
}

export interface CartItem extends Product {
  quantity: number;
  size: 'full' | 'half';
}

export interface AdminUser {
  email: string;
  password: string;
}
