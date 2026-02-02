"use client";

import { checkoutAllItems } from "@/service/basket-service";
import { useRouter } from "next/navigation";
import React, { FC, useState } from "react";
import { MdOutlineShoppingCartCheckout } from "react-icons/md";

const CheckoutBtn: FC = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleChenckout = async () => {
    try {
      setIsLoading(true);
      const checkoutLink = await checkoutAllItems();
      window.open(checkoutLink.url);
      router.refresh();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleChenckout}
      className="flex items-center cursor-pointer justify-center gap-2 w-full bg-green-600 text-white px-4 h-10 rounded-md hover:bg-green-700 transition disabled:brightness-75 disabled:cursor-not-allowed"
    >
      <MdOutlineShoppingCartCheckout className=" text-xl " />
      <span>Ödeme Yap</span>
    </button>
  );
};

export default CheckoutBtn;
