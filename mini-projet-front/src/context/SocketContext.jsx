import { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";
import { useAuth } from "../context/AuthContext";

const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const { user, token } = useAuth();
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    if (!token) return;

    const s = io("http://localhost:3340", {
      auth: { token },
      transports: ["websocket", "polling"],
      withCredentials: true,
    });

    s.on("connect", () => console.log("Connected to socket:", s.id));
    s.on("disconnect", () => console.log("Disconnected from socket"));

    setSocket(s);

    return () => s.disconnect();
  }, [token]);

  return <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>;
};

export const useSocket = () => useContext(SocketContext);
