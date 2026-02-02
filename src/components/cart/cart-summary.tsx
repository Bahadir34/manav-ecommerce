import { Cart, Product } from "@/types";
import Link from "next/link";
import React, { FC } from "react";
import CheckoutBtn from "./checkout-btn";

interface Prop {
  cart: Cart;
}
const CartSummary: FC<Prop> = ({ cart }) => {
  console.log(cart);
  const totalPrice = cart.items.reduce((total, item) => {
    total += item.price * item.quantity;
    return total;
  }, 0);
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden p-6 sticky top-4">
      <h2 className="font-semibold ">Sipariş Özeti</h2>

      <div className="space-y-3 mt-3 mb-6">
        <div className="flex justify-between text-gray-600">
          <span>Ürünler Toplamı</span>
          <span className="font-semibold">{totalPrice} ₺</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Kargo</span>
          <span className="font-semibold">Kargo Ücretsiz</span>
        </div>

        <div className="border-t border-gray-200 pt-3 mt-3">
          <div className="flex justify-between text-gray-600">
            <span>Toplam</span>
            <span className="font-semibold text-lg text-green-600">
              {totalPrice} ₺
            </span>
          </div>
        </div>
      </div>
      <div>
        <CheckoutBtn />
        <Link
          href={"/"}
          className="block text-center mt-4 text-green-600 hover:underline"
        >
          Alışverişe Devam Et
        </Link>
      </div>
    </div>
  );
};

export default CartSummary;
