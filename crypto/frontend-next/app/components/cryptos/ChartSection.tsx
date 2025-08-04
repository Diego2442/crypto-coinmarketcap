import { useEffect, useState } from "react";
import Chart from "./Chart";
import { CryptoUpdateData } from "@/app/src/schema";

interface PricePoint {
  price: number;
  timestamp: string;
}

export default function ChartSection({ id }: { id: CryptoUpdateData["id"] }) {
  const [data, setData] = useState<PricePoint[]>([]);

  useEffect(() => {
    if (!!id) {
      const obtainPrices = async () => {
        try {
          const url = `${process.env.NEXT_PUBLIC_API_URL}/crypto/${id}`;
          const res = await fetch(url);
          const json = await res.json();
          setData(json);
        } catch (error) {
          console.error("Error fetching prices:", error);
        }
      };

      obtainPrices();
    }
  }, [id]);

  return  <div className="flex flex-col items-center w-full gap-4 px-12">
    <h2 className="text-2xl font-bold text-gray-800 dark:text-orange-400 lg:mt-0 mt-12">
      History Price
    </h2>
    <div className="w-full h-[500px]">
      <Chart data={data} />
    </div>
  </div>
}
