import { TimeWindowInterface } from './time-window.interface';
import { GeoLineInterface } from './geo-line.interface';

export interface JourneyInterface extends GeoLineInterface, TimeWindowInterface {
  loadTime: number;
  unloadTime: number;
  journeyTime: number;
  travelToPickUpTime?: number;
}
