import { socketStore } from "@/app/src/scketStore";
import { useEffect } from "react";
import { io } from "socket.io-client";

export function useCryptoSocket() {
  const {
    socket,
    setSocket,
    setCryptoData,
    setConnected,
    setError,
  } = socketStore();

  useEffect(() => {
    if (socket) return; // Ya está conectado

    const socketUrl = process.env.NEXT_PUBLIC_API_SOCKET_CRYPTO || "http://localhost:3001";
    const socketIo = io(socketUrl, {
      reconnectionAttempts: 3,
      reconnectionDelay: 3000,
    });

    socketIo.on("connect", () => {
      setConnected(true);
      setError(null);
      console.log("Conectado al servidor WebSocket");
    });

    socketIo.on("cryptoUpdate", (data) => {
      console.log("Datos recibidos:", data.length);
      setCryptoData(data);
    });

    socketIo.on("error", (err) => {
      console.error("Error en el socket:", err);
      setError(err.message);
    });

    socketIo.on("connect_error", (err) => {
      console.error("Error de conexión:", err);
      setError(err.message);
      setConnected(false);
    });

    socketIo.on("disconnect", () => {
      console.log("Desconectado del servidor");
      setConnected(false);
    });

    setSocket(socketIo);
  }, []);
}
