"use client";

import { deleteCartItem, updateCartItem } from "@/service/basket-service";
import { Product } from "@/types";
import { useRouter } from "next/navigation";
import { FC, useState } from "react";
import { BiMinus, BiPlus } from "react-icons/bi";
import { FaTrash } from "react-icons/fa";

interface Prop {
  item: {
    grocery: Product;
    name: string;
    price: number;
    quantity: number;
    _id: string;
  };
}

const ItemActions: FC<Prop> = ({ item }) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [quantity, setQuantity] = useState(item.quantity);
  const handleQuantityChange = async (quantity: number) => {
    setQuantity(quantity);
    try {
      setIsLoading(true);
      await updateCartItem(item.grocery._id, quantity);
      router.refresh();
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    setIsLoading(true);
    try {
      await deleteCartItem(item.grocery._id);
      router.refresh();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  

  return (
    <div className="flex items-center  ">
      <div className="flex items-center    border border-gray-300 rounded-md  mr-4">
        <button
          disabled={quantity <= 1}
          onClick={() => handleQuantityChange(quantity - 1)}
          className="counter-btn"
        >
          <BiMinus />
        </button>
        <span className="px-3 py-1 border-x border-gray-300 min-w-[36px] text-center">
          {item.quantity}
        </span>
        <button
          disabled={quantity >= item.grocery.stock}
          onClick={() => handleQuantityChange(quantity + 1)}
          className="counter-btn"
        >
          <BiPlus />
        </button>
      </div>
      <button
        disabled={isLoading}
        onClick={handleDelete}
        className="text-red-600 hover:text-red-700   transition cursor-pointer"
      >
        <FaTrash />
      </button>
    </div>
  );
};

export default ItemActions;
