// store/socketStore.ts
import { create } from "zustand";
import { Socket, io } from "socket.io-client";
import { CryptoUpdateData } from "../src/schema";

interface SocketState {
  socket: Socket | null;
  cryptoData: CryptoUpdateData[];
  isConnected: boolean;
  error: string | null;
  setSocket: (socket: Socket) => void;
  setCryptoData: (data: CryptoUpdateData[]) => void;
  setConnected: (status: boolean) => void;
  setError: (msg: string | null) => void;
}

export const socketStore = create<SocketState>((set) => ({
  socket: null,
  cryptoData: [],
  isConnected: false,
  error: null,
  setSocket: (socket) => set({ socket }),
  setCryptoData: (data) => set({ cryptoData: data }),
  setConnected: (status) => set({ isConnected: status }),
  setError: (msg) => set({ error: msg }),
}));
