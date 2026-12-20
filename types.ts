export interface Billboard {
  id: string;
  label: string;
  imageUrl: string;
  labelColor: string;
}

export interface Category {
  id: string;
  name: string;
  billboard: Billboard;
}

export interface Product {
  storeId?: string;
  id: string;
  name: string;
  category: Category;
  color: Color;
  size: Size;
  price: string;
  isFeatured: boolean;
  createdAt?: string;
  images: Image[];
  /** Empty or missing: the product sells as one item using `size` and `color`. */
  variants?: ProductVariant[];
}

export interface ProductVariant {
  id: string;
  productId: string;
  sizeId: string;
  colorId: string;
  stock: number;
  size: Size;
  color: Color;
}

export interface Image {
  id: string;
  url: string;
}

export interface Size {
  id: string;
  name: string;
  value: string;
}

export interface Color {
  id: string;
  name: string;
  value: string;
}

export interface Order {
  id: string;
  orderItems: OrderItem[];
  isPaid: boolean;
  phone?: string;
  address?: string;
  createdAt: string;
}

export interface OrderItem {
  id: string;
  product: Product;
  quantity: number;
  variant?: { size: { name: string }; color: { name: string; value?: string } } | null;
}
