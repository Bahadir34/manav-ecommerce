import EmptyOrders from "@/components/orders/empty-orders";
import { getOrders } from "@/service/basket-service";
import Image from "next/image";
import React, { FC } from "react";

const OrdersPage: FC = async () => {
  const { orders } = await getOrders();

  if (orders.length === 0) {
    return <EmptyOrders />;
  }
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Siparişlerim</h1>
      <div className="space-y-3">
        {orders.map((order) => (
          <div
            key={order._id}
            className="rounded-lg bg-white border border-gray-200 overflow-hidden"
          >
            <div className="flex flex-row-reverse max-md:flex-col max-md:items-start justify-between">
              <div className="md:p-3 max-md:m-3 max-md:pb-3 text-right max-md:text-left max-md:border-b max-md:w-full max-md:border-gray-300">
                <h2 className="text-xl font-semibold">Teslimat Bilgileri</h2>
                <p className="text-md  ">{order.customer_name}</p>
                <p className="text-md text-gray-500">{order.customer_phone}</p>
                <p>{order.delivery_address}</p>
                <p>{}</p>
              </div>
              <div>
                <h2 className="md:hidden p-3 text-xl font-semibold underline">
                  Sipariş Detayları
                </h2>
                {order.items.map((item, key) => (
                  <div key={key} className="flex items-start gap-2 p-3">
                    <div className="size-25 overflow-hidden relative">
                      <Image
                        src={
                          item?.product?.category === "Meyve"
                            ? "/images/meyveler.jpg"
                            : "/images/sebzeler.jpg"
                        }
                        fill
                        className="object-contain"
                        alt={item.name}
                      />
                    </div>
                    <div>
                      <div>
                        <p className="text-lg font-semibold">{item.name}</p>
                        <p className="text-sm text-gray-500">
                          {item.quantity} {item?.product?.unit}
                        </p>
                      </div>
                      <div className="mt-2">
                        <p className="font-semibold text-green-600">
                          {item.price} ₺
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 border-t border-gray-200 mx-3">
              <div className="flex gap-2 items-center justify-between md:justify-start">
                <h3 className="text-sm text-gray-500">Toplam Tutar</h3>
                <p className="font-semibold text-green-600">
                  {order.total_amount} ₺
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;
