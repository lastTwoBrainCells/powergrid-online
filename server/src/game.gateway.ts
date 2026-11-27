import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import type { ClientToServerEvents, ServerToClientEvents, LobbyState } from '@powergrid-online/shared';
import { GameService } from './game.service.js';

type TypedServer = Server<ClientToServerEvents, ServerToClientEvents>;
type TypedSocket = Socket<ClientToServerEvents, ServerToClientEvents>;

@WebSocketGateway({
  cors: {
    origin: 'http://localhost:5173',
  },
})
export class GameGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: TypedServer;

  constructor(private readonly gameService: GameService) {}

  handleConnection(client: TypedSocket): void {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: TypedSocket): void {
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('game:create')
  handleCreateGame(
    client: TypedSocket,
    data: { playerName: string; map: 'USA' | 'GERMANY' },
  ): { event: string; data: LobbyState } {
    const lobby = this.gameService.createLobby(data.playerName, client.id, data.map);
    client.join(lobby.id);
    console.log(`Game ${lobby.id} created by ${data.playerName}`);
    return { event: 'game:created', data: lobby };
  }
}