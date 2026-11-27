import { Injectable } from '@nestjs/common';
import { LobbyState, PlayerColor } from '@powergrid-online/shared';
import { randomUUID } from 'node:crypto';

const COLORS: PlayerColor[] = [
  PlayerColor.Red,
  PlayerColor.Blue,
  PlayerColor.Green,
  PlayerColor.Yellow,
  PlayerColor.Purple,
  PlayerColor.Black,
];

@Injectable()
export class GameService {
  private lobbies = new Map<string, LobbyState>();

  createLobby(playerName: string, playerId: string, map: 'USA' | 'GERMANY'): LobbyState {
    const gameId = randomUUID().slice(0, 8);

    const lobby: LobbyState = {
      id: gameId,
      host: playerId,
      players: [
        {
          id: playerId,
          name: playerName,
          color: COLORS[0]!,
          isReady: false,
        },
      ],
      config: {
        maxPlayers: 6,
        map,
      },
      createdAt: new Date().toISOString(),
    };

    this.lobbies.set(gameId, lobby);
    return lobby;
  }

  getLobby(gameId: string): LobbyState | undefined {
    return this.lobbies.get(gameId);
  }
}