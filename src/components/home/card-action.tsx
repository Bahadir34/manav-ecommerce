"use client";

import { addToBasket } from "@/service/basket-service";
import { useRouter } from "next/navigation";
import { FC, useState } from "react";
import { FaPlus, FaSpinner } from "react-icons/fa";
import { toast } from "react-toastify";

interface Prop {
  groceryId: string;
}
const CardAction: FC<Prop> = ({ groceryId }) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();

  const handleBasket = async () => {
    setIsLoading(true);
    addToBasket(groceryId, 1)
      .then(() => {
        router.refresh(); // veri sepete ekledikten sonra sepetteki sayi degisecek bu yuzden yeniden render et dedik
        toast.success("Ürün sepete eklendi.");
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setIsLoading(false));
  };
  return (
    <button
      onClick={handleBasket}
      type="button"
      className="bg-green-500 text-white shadow-sm rounded-full p-2 cursor-pointer transition hover:bg-green-600 hover:shadow-md disabled:brightness-75"
    >
      {isLoading ? <FaSpinner className="animate-spin" /> : <FaPlus />}
    </button>
  );
};

export default CardAction;
