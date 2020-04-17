import { SetMetadata } from '@nestjs/common';
import { EVENT_LISTENER_METADATA } from '../constants';

export const EventListener = (eventName: string) => SetMetadata(EVENT_LISTENER_METADATA, eventName);
