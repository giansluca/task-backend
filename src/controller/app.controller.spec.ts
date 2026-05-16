import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from '../service/app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return a HelloResponse with id and quantity', () => {
      const result = appController.getHello('1', 5);
      expect(result.id).toBe('1');
      expect(result.quantity).toBe(5);
      expect(result.phrase).toBe('Hello World! You sent id: 1 and quantity: 5');
    });
  });
});
