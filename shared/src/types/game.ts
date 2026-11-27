import { PlayerColor } from '../constants/index.js';

export interface GameConfig {
  maxPlayers: number;
  map: 'USA' | 'GERMANY';
}

export interface Player {
  id: string;
  name: string;
  color: PlayerColor;
  isReady: boolean;
}

export interface LobbyState {
  id: string;
  host: string;
  players: Player[];
  config: GameConfig;
  createdAt: string;
}
