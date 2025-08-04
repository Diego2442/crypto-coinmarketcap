"use client";

import ChartSection from "@/app/components/cryptos/ChartSection";
import CryptoSection from "@/app/components/cryptos/CryptoSection";
import { useStore } from "@/app/src/store";
import { formatCurrency, formatPercentage } from "@/app/src/utils";
import { redirect, useParams, useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";

export default function page() {
  const router = useRouter()
  const { slug } = useParams();

  const cryptoList = useStore((state) => state.cryptoList);
  const selectCrypto = useStore((state) => state.selectCrypto);
  const cryptoSelect = useStore((state) => state.cryptoSelect);

  const selectedCrypto = useMemo(() => {
    return cryptoList.find((crypto) => crypto.slug === slug);
  }, [cryptoList, slug]);

  useEffect(() => {
    if (selectedCrypto) {
      selectCrypto(selectedCrypto);
    }
  }, [selectedCrypto]);

  useEffect(() => {
    if (cryptoSelect === undefined) {
      router.push('/');
    }
  }, [cryptoSelect]);

  if (!cryptoSelect) {
    return <p className="text-center">Cargando información...</p>;
  }


  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <CryptoSection cryptoSelect={cryptoSelect}/>
      <ChartSection id={cryptoSelect.id}/>
    </div>
  );
}
