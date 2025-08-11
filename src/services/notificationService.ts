import { Logger } from '../utils/logger';

export class NotificationService {
  private clients: Set<any> = new Set();

  addClient(client: any) {
    this.clients.add(client);
  }

  removeClient(client: any) {
    this.clients.delete(client);
  }

  sendNotification(message: string) {
    this.clients.forEach(client => {
      client.send(message);
    });
    Logger.info(`Notification sent to ${this.clients.size} clients.`);
  }
}
