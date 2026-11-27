import type { LobbyState } from './game.js';

export interface ClientToServerEvents {
  'game:create': (data: { playerName: string; map: 'USA' | 'GERMANY' }) => void;
}

export interface ServerToClientEvents {
  'game:created': (lobby: LobbyState) => void;
  'lobby:updated': (lobby: LobbyState) => void;
}