
export enum ProductCategory {
  SOLAR_PANELS = 'Solar Panels',
  BATTERIES = 'Batteries',
  INVERTERS = 'Inverters',
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: ProductCategory;
  brand: string;
  powerOutput: number;
  voltage: string;
  specs: { [key: string]: string };
}

export interface Store {
  id: number;
  name: string;
  address: string;
  city: string;
  lat: number;
  lng: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  wishlist: number[];
  addToWishlist: (productId: number) => void;
  removeFromWishlist: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;
}

export type View =
  | 'home'
  | 'products'
  | 'productDetail'
  | 'cart'
  | 'checkout'
  | 'orderSuccess'
  | 'stores'
  | 'wishlist'
  | 'login'
  | 'profile'
  | 'addProduct'
  | 'sellerDashboard'
  | 'projectPlanner';

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  items: CartItem[];
}

export interface RecommendedKit {
  productId: number;
  quantity: number;
}

export interface ProjectRecommendation {
  summary: string;
  rationale: string;
  kit: RecommendedKit[];
  estimatedCost: number;
}

export type ToastType = 'success' | 'error' | 'info';

export interface ToastNotification {
  id: number;
  message: string;
  type: ToastType;
}

export interface AppContextType {
  onNavigate: (view: View, product?: Product) => void;
  showToast: (message: string, type?: ToastType) => void;
}
