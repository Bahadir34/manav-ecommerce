export type Product = {
  _id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  stock: number;
  origin: string;
  isOrganic: boolean;
  description: string;
  nutritionalValue: string;
  expiryDays: 14;
  photo: string;
  __v: number;
};

export type Cart = {
  _id: string;
  userId: string;
  items: {
    grocery: Product;
    quantity: number;
    price: number;
    name: string;
    _id: string;
  }[];

  totalAmount: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export type GetCartResponse = Promise<{ cart: Cart }>;

// api den gelen cevap tipleri
export type GetAllProductsResponse = Promise<{ groceries: Product[] }>;

export type GetProductResponse = Promise<{ grocery: Product }>;

export type CheckoutSingleItemResponse = Promise<{
  url: string;
}>;
// siparis tipi
export type Order = {
  _id: string;
  __v: number;
  total_amount: number;
  items: {
    name: string;
    price: number;
    product: Product;
    quantity: number;
  }[];
  is_delivery: boolean;
  delivery_address: string;
  customer_phone: string;
  customer_name: string;
  customer_id: string;
  currency: string;
};

export type GetOrderResponse = Promise<{ orders: Order[] }>;
