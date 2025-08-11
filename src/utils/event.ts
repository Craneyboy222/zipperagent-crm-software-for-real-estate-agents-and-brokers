import { EventEmitter } from 'events';

const eventEmitter = new EventEmitter();

export const emitEvent = (eventName: string, data: any) => {
  eventEmitter.emit(eventName, data);
};

export const subscribeEvent = (eventName: string, callback: (data: any) => void) => {
  eventEmitter.on(eventName, callback);
};