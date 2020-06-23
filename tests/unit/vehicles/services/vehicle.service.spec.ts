import { EventDispatcher } from '../../../../lib';
import { VehicleService, VehicleModel, PriceByDistanceUnitEnum } from '../../../../src/vehicles';
import 'mocha';
import chai from 'chai';
import chaiAsPromised from 'chai-as-promised';
import sinon from 'sinon';
import sinonChai from 'sinon-chai';
import { Model } from 'mongoose';
import { MediaService } from '../../../../src/media/services';

chai.use(sinonChai);
chai.use(chaiAsPromised);
const expect: Chai.ExpectStatic = chai.expect;

describe('Vehicle Service', () => {
  let sandbox: sinon.SinonSandbox;
  let testService: VehicleService;
  let vehicleModel: Model<VehicleModel>;
  let eventDispatcher: EventDispatcher;
  let mediaService: MediaService;

  before(() => {
    vehicleModel = {
      findById: (): any => {},
    } as any;
    testService = new VehicleService(vehicleModel, eventDispatcher, mediaService);
  });

  beforeEach(() => {
    sandbox = sinon.createSandbox();
  });

  afterEach(() => {
    sandbox.restore();
    sandbox = undefined;
  });

  describe('getFare()', async () => {
    it('should calculate fare for flat rate', async () => {
      const vehicle: VehicleModel = {
        _id: '9ff87351-9b94-419a-857a-2417929bb6f7',
        pricing: {
          distance: [[0, 400, PriceByDistanceUnitEnum.Flat]],
        },
      } as VehicleModel;
      sandbox.stub(vehicleModel, 'findById').resolves(vehicle);

      const calculatedFare: number = await testService.getFare(vehicle._id, 5.5);
      expect(calculatedFare).to.equal(400);
    });

    it('should calculate fare for per/km with single rate', async () => {
      const vehicle: VehicleModel = {
        _id: '9ff87351-9b94-419a-857a-2417929bb6f7',
        pricing: {
          distance: [[0, 100, PriceByDistanceUnitEnum.PerKm]],
        },
      } as VehicleModel;
      sandbox.stub(vehicleModel, 'findById').resolves(vehicle);

      const calculatedFare: number = await testService.getFare(vehicle._id, 5500);
      expect(calculatedFare).to.equal(550);
    });

    it('should calculate fare for per/km with multiple rates', async () => {
      const vehicle: VehicleModel = {
        _id: '9ff87351-9b94-419a-857a-2417929bb6f7',
        pricing: {
          distance: [
            [0, 100, PriceByDistanceUnitEnum.PerKm],
            [3, 80, PriceByDistanceUnitEnum.PerKm],
            [10, 50, PriceByDistanceUnitEnum.PerKm],
          ],
        },
      } as VehicleModel;
      sandbox.stub(vehicleModel, 'findById').resolves(vehicle);

      const calculatedFare: number = await testService.getFare(vehicle._id, 11000);
      expect(calculatedFare).to.equal(3 * 100 + 7 * 80 + 1 * 50);
    });

    it('should calculate fare for per/km with mixed rates', async () => {
      const vehicle: VehicleModel = {
        _id: '9ff87351-9b94-419a-857a-2417929bb6f7',
        pricing: {
          distance: [
            [0, 500, PriceByDistanceUnitEnum.Flat],
            [3, 80, PriceByDistanceUnitEnum.PerKm],
            [10, 50, PriceByDistanceUnitEnum.PerKm],
            [50, 20, PriceByDistanceUnitEnum.PerKm],
          ],
        },
      } as VehicleModel;
      sandbox.stub(vehicleModel, 'findById').resolves(vehicle);

      const calculatedFare: number = await testService.getFare(vehicle._id, 11000);
      expect(calculatedFare).to.equal(500 + 7 * 80 + 1 * 50);
    });
  });
});
