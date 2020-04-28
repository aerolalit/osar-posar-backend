import { MapsService } from './services/maps.service';
import { Client } from '@googlemaps/google-maps-services-js';
import { MapsController } from './maps.controller';
import { Module } from '@nestjs/common';

@Module({
  controllers: [MapsController],
  exports: [MapsService],
  providers: [Client, MapsService],
})
export class MapsModule {}
