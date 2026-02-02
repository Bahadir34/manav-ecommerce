"use client";

import { clearBasket } from "@/service/basket-service";
import { useRouter } from "next/navigation";
import React, { FC, useState } from "react";

const ClearBtn: FC = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const handleClear = async () => {
    try {
      setIsLoading(true);
      await clearBasket();
      router.refresh();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <button
      onClick={handleClear}
      className="bg-red-500 text-white px-4 py-2 rounded-md cursor-pointer"
    >
      Temizle
    </button>
  );
};

export default ClearBtn;
