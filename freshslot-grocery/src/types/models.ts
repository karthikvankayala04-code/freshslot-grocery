export interface Product {
  id: string;
  name: string;
  category: 'Fruits' | 'Vegetables' | 'Dairy' | 'Bakery' | 'Beverages';
  price: number;
  unit: string;
  stock: number;
  imageUrl: string;
}

export interface DeliverySlot {
  id: string;
  date: string;
  timeRange: string;
  capacity: number;
  booked: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderFormData {
  customerName: string;
  phone: string;
  address: string;
  notes?: string;
} 