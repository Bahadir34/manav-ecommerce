"use client";

import { addToBasket, checkoutSingleItem } from "@/service/basket-service";
import { Product } from "@/types";
import { useRouter } from "next/navigation";
import { FC, useState } from "react";
import { FaMinus, FaPlus, FaShoppingCart } from "react-icons/fa";
import { toast } from "react-toastify";

interface Prop {
  grocery: Product;
}

const OrderButtons: FC<Prop> = ({ grocery }) => {
  const [loading, setLoading] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const router = useRouter();

  const handleByNow = async () => {
    if (quantity < 1 || grocery.stock < quantity) return;

    setLoading(true);
    checkoutSingleItem(grocery, quantity)
      .then((data) => {
         window.open(data.url);
        setQuantity(0);
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  };

  const handleAddToBasket = async () => {
    if (quantity < 1 || quantity > grocery.stock) return;
    setLoading(true);

    await addToBasket(grocery._id, quantity)
      .then(() => {
        setQuantity(0);
        toast.success(
          `${quantity} ${grocery.unit.substring(3)} ${grocery.name} sepete eklendi.`,
        );
        router.refresh();
      })
      .catch(() => toast.error("Sepete eklerken bir hata oldu."))
      .finally(() => setLoading(false));
  };

  return (
    <div>
      {/* Miktar Secim Alani */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex items-stretch justify-center   border border-gray-400 rounded-lg overflow-hidden">
          <button
            disabled={quantity === 1}
            onClick={() => setQuantity(quantity - 1)}
            className="counter-btn"
          >
            <FaMinus />
          </button>
          <span className=" p-3 text-center w-[50px] border-x border-gray-300 ">
            {quantity}
          </span>
          <button
            disabled={grocery.stock === quantity}
            onClick={() => setQuantity(quantity + 1)}
            className="counter-btn"
          >
            <FaPlus />
          </button>
        </div>
      </div>

      {/* butonlar */}
      <div className="flex items-center gap-3 mt-4">
        <button onClick={handleAddToBasket} className="order-button ">
          <FaShoppingCart />
          Sepete Ekle
        </button>
        <button
          onClick={handleByNow}
          className="order-button bg-green-600 text-white hover:bg-green-700 "
        >
          Hemen Satın Al
        </button>
      </div>
    </div>
  );
};

export default OrderButtons;
