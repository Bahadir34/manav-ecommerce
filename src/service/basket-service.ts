import {
  CheckoutSingleItemResponse,
  GetCartResponse,
  GetOrderResponse,
  Product,
} from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
const USER_ID = process.env.NEXT_PUBLIC_USER_ID;

// sepete urun ekleme
export const addToBasket = async (groceryId: string, quantity: number) => {
  const response = await fetch(`${BASE_URL}/api/cart`, {
    method: "POST",
    body: JSON.stringify({ userId: USER_ID, groceryId, quantity }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  return response.json();
};

// sepetteki bir urun icin satin alma url i olusturalim

export const checkoutSingleItem = async (
  grocery: Product,
  quantity: number,
): CheckoutSingleItemResponse => {
  const body = {
    grocery: {
      _id: grocery._id,
      name: grocery.name,
      price: grocery.price,
      description: grocery.description,
    },
    quantity,
    customerInfo: {
      userId: USER_ID,
      name: "Bahadır Ahmet Ulaş",
      phone: "555 666 77 88",
      deliveryAddress: "Istanbul mah. 123.sok",
      isDelivery: true,
    },
  };

  const res = await fetch(`${BASE_URL}/api/checkout`, {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
    },
  });

  return res.json();
};

// sepeteki butun urunleri satin al
export const checkoutAllItems = async (): CheckoutSingleItemResponse => {
  const body = {
    userId: USER_ID,
    customerInfo: {
      userId: USER_ID,
      name: "Bahadır Ahmet Ulaş",
      phone: "555 666 77 88",
      deliveryAddress: "Istanbul mah. 123.sok",
      isDelivery: true,
    },
  };

  const res = await fetch(`${BASE_URL}/api/checkout`, {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
    },
  });

  return res.json();
};

export const getCart = async (): GetCartResponse => {
  const res = await fetch(`${BASE_URL}/api/cart?userId=${USER_ID}`, {});
  return res.json();
};

// urunun miktarini arttir veya azalt
export const updateCartItem = async (groceryId: string, quantity: number) => {
  const res = await fetch(`${BASE_URL}/api/cart/item`, {
    method: "PUT",
    body: JSON.stringify({ userId: USER_ID, groceryId, quantity }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  return res.json();
};

export const deleteCartItem = async (groceryId: string) => {
  const res = await fetch(
    `${BASE_URL}/api/cart/item?userId=${USER_ID}&groceryId=${groceryId}`,
    {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  return res.json();
};

export const clearBasket = async () => {
  const res = await fetch(`${BASE_URL}/api/cart?userId=${USER_ID}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });
};

// yapilan siparisleri alacagiz
export const getOrders = async (): GetOrderResponse => {
  const res = await fetch(`${BASE_URL}/api/orders?customer_id=${USER_ID}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  return res.json();
};
