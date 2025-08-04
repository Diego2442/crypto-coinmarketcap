import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { Crypto, CryptoUpdateData } from './schema'
import { getLocalStorage, setLocalStorage } from './utils'

interface Store {
  cryptoList: CryptoUpdateData[]
  cryptoMyList: number[]
  cryptoSelect: CryptoUpdateData
  addCryptoList: (cryptoUpdate: CryptoUpdateData[]) => void
  addMyCryptoList: (cryptoId: number) => void
  selectCrypto: (crypto: CryptoUpdateData) => void
  removeMyCryptList: (cryptoId: number) => void
}

/* const savedMyCrypto = getLocalStorage('CRYPTOSID')
const parsedCryptoId: number[] = savedMyCrypto ? JSON.parse(savedMyCrypto) : [] */

let parsedCryptoId: number[] = []
if (typeof window !== "undefined") {
  const savedMyCrypto = getLocalStorage("CRYPTOSID")
  parsedCryptoId = savedMyCrypto ? JSON.parse(savedMyCrypto) : []
}


const initialState = {
  cryptoList: [],
  cryptoMyList: parsedCryptoId,
  cryptoSelect: {} as CryptoUpdateData
}

export const useStore = create<Store>()(
  devtools(
    persist(
      (set, get) => ({
        ...initialState,

        addCryptoList: (cryptoUpdate) => {
          set(() => ({
            cryptoList: cryptoUpdate
          }))
        },

        addMyCryptoList: (cryptoId) => {
          const currentMyList = get().cryptoMyList
          const exists = currentMyList.includes(cryptoId)

          const updatedList = exists
            ? currentMyList.filter(id => id !== cryptoId)
            : [...currentMyList, cryptoId]

          set({ cryptoMyList: updatedList })
          setLocalStorage('CRYPTOSID', updatedList)
        },
        selectCrypto: (crypto) => {
            set({ cryptoSelect: crypto})
        },
        removeMyCryptList: (cryptoId) => {
          const updated = get().cryptoMyList.filter(id => id !== cryptoId)
          set({ cryptoMyList: updated })
          setLocalStorage('CRYPTOSID', updated)
        }
      }),
      {
        name: 'crypto-storage',
        partialize: (state) => ({
          cryptoList: state.cryptoList
        })
      }
    )
  )
)
