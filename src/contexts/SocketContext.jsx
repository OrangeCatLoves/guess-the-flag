import { createContext, useContext, useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';
import { useUser } from './UserContext';

const SocketContext = createContext({ socket: null });

export const useSocket = () => useContext(SocketContext);

export default function SocketProvider({ children }) {
  const [socket, setSocket] = useState(null);
  const { user } = useUser();
  const prevTokenRef = useRef(null);

  useEffect(() => {
    const token = user.token || localStorage.getItem('token');

    // Only reconnect if token changed (login/logout)
    if (socket && prevTokenRef.current === token) {
      return;
    }

    // Disconnect existing socket if token changed
    if (socket && prevTokenRef.current !== token) {
      socket.disconnect();
    }

    prevTokenRef.current = token;

    const s = io(import.meta.env.VITE_API_URL, {
      auth: {
        token: token || null
      }
    });
    setSocket(s);

    return () => {
      s.disconnect();
    };
  }, [user.token]);

  return (
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
}
