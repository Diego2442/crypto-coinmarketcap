import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { CryptoService } from './crypto.service';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class CryptoGateway {
  @WebSocketServer()
  server: Server;
  private readonly logger = new Logger(CryptoGateway.name);

  constructor(private readonly cryptoService: CryptoService) {}

  async handleConnection(client: Socket) {
    this.logger.log(`Cliente conectado: ${client.id}`);
    
    try {
      // Obtener y enviar datos iniciales
      const data = await this.cryptoService.emitLatestCryptoData();
      client.emit('cryptoUpdate', data);
      this.logger.log(`Datos iniciales enviados a ${client.id}`);
    } catch (error) {
      this.logger.error(`Error en conexión: ${error.message}`);
      client.emit('error', { message: 'Error al obtener datos iniciales' });
    }
  }

  sendCryptoUpdate(data: any[]) {
    if (!data || data.length === 0) {
      this.logger.warn('Intento de enviar datos vacíos');
      return;
    }
    this.server.emit('cryptoUpdate', data);
    this.logger.log(`Actualización enviada a todos los clientes`);
  }
}