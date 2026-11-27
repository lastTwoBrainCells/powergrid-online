import { useEffect, useState, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import type { ClientToServerEvents, ServerToClientEvents, LobbyState } from '@powergrid-online/shared';

type TypedSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

export function App(): React.JSX.Element {
  const socketRef = useRef<TypedSocket | null>(null);
  const [connected, setConnected] = useState(false);
  const [playerName, setPlayerName] = useState('');
  const [lobby, setLobby] = useState<LobbyState | null>(null);

  useEffect(() => {
    const socket: TypedSocket = io('http://localhost:3000');
    socketRef.current = socket;

    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));
    socket.on('game:created', (data) => setLobby(data));
    socket.on('lobby:updated', (data) => setLobby(data));

    return () => {
      socket.disconnect();
    };
  }, []);

  const handleCreateGame = (): void => {
    const socket = socketRef.current;
    if (!socket || !playerName.trim()) return;

    socket.emit('game:create', { playerName: playerName.trim(), map: 'USA' });
  };

  if (lobby) {
    return (
      <div>
        <h1>⚡ Power Grid Online</h1>
        <h2>Game Lobby</h2>
        <p>Game ID: <strong>{lobby.id}</strong></p>
        <p>Map: {lobby.config.map}</p>
        <h3>Players:</h3>
        <ul>
          {lobby.players.map((p) => (
            <li key={p.id}>{p.name} ({p.color})</li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div>
      <h1>⚡ Power Grid Online</h1>
      <p>Status: {connected ? '🟢 Connected' : '🔴 Disconnected'}</p>
      <div>
        <input
          type="text"
          placeholder="Enter your name"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
        />
        <button onClick={handleCreateGame} disabled={!connected || !playerName.trim()}>
          Create Game
        </button>
      </div>
    </div>
  );
}