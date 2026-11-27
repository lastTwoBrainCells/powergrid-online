import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

export function App(): React.JSX.Element {
  const [connected, setConnected] = useState(false);
  const [socketId, setSocketId] = useState<string>('');

  useEffect(() => {
    const socket: Socket = io('http://localhost:3000');

    socket.on('connect', () => {
      setConnected(true);
      setSocketId(socket.id ?? '');
    });

    socket.on('disconnect', () => {
      setConnected(false);
      setSocketId('');
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <div>
      <h1>⚡ Power Grid Online</h1>
      <p>
        Status: {connected ? '🟢 Connected' : '🔴 Disconnected'}
      </p>
      {socketId && <p>Socket ID: {socketId}</p>}
    </div>
  );
}