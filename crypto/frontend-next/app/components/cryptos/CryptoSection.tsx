import { CryptoUpdateData } from "@/app/src/schema";
import { formatCurrency, formatPercentage } from "@/app/src/utils";

export default function CryptoSection({cryptoSelect}: {cryptoSelect: CryptoUpdateData}) {
  return (
    <div className="p-2 border border-gray-100 px-4">
        {cryptoSelect?.logoUrl && <img src={cryptoSelect.logoUrl} alt={`Imagen ${cryptoSelect.name}`} className="mx-auto w-24 h-24 object-contain mb-4"/>}
        <h2 className="text-2xl font-bold mb-1 text-center">
          {cryptoSelect?.name}
        </h2>
        <p className="text-gray-700 mb-4 text-center text-white">
          {formatCurrency(cryptoSelect.priceHistory?.priceUsd)}
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="border p-3 rounded text-center">
            <div className="text-lg text-gray-500 mb-1">Volumen 24h</div>
            <div className="font-medium text-gray-700 text-green-600">
              {formatCurrency(cryptoSelect.priceHistory?.volume_24h)}
            </div>
          </div>

          <div className="border p-3 rounded text-center">
            <div className="text-lg text-gray-500 mb-1">Cambio 1h</div>
            <div
              className={`font-medium ${
                cryptoSelect.priceHistory?.percent_change_1h < 0
                  ? "text-red-600"
                  : "text-green-600"
              }`}
            >
              {formatPercentage(cryptoSelect.priceHistory?.percent_change_1h)}
            </div>
          </div>

          <div className="border p-3 rounded text-center">
            <div className="text-lg text-gray-500 mb-1">Cambio 24h</div>
            <div
              className={`font-medium ${
                cryptoSelect.priceHistory?.percent_change_24h < 0
                  ? "text-red-600"
                  : "text-green-600"
              }`}
            >
              {formatPercentage(cryptoSelect.priceHistory?.percent_change_24h)}
            </div>
          </div>

          <div className="border p-3 rounded text-center">
            <div className="text-lg text-gray-500 mb-1">Cambio 30d</div>
            <div
              className={`font-medium ${
                cryptoSelect.priceHistory?.percent_change_30d < 0
                  ? "text-red-600"
                  : "text-green-600"
              }`}
            >
              {formatPercentage(cryptoSelect.priceHistory?.percent_change_30d)}
            </div>
          </div>

          <div className="border p-3 rounded text-center">
            <div className="text-lg text-gray-500 mb-1">Cambio 60d</div>
            <div
              className={`font-medium ${
                cryptoSelect.priceHistory?.percent_change_60d < 0
                  ? "text-red-600"
                  : "text-green-600"
              }`}
            >
              {formatPercentage(cryptoSelect.priceHistory?.percent_change_60d)}
            </div>
          </div>

          <div className="border p-3 rounded text-center">
            <div className="text-lg text-gray-500 mb-1">Cambio 90d</div>
            <div
              className={`font-medium ${
                cryptoSelect.priceHistory?.percent_change_90d < 0
                  ? "text-red-600"
                  : "text-green-600"
              }`}
            >
              {formatPercentage(cryptoSelect.priceHistory?.percent_change_90d)}
            </div>
          </div>
        </div>
      </div>
  )
}
