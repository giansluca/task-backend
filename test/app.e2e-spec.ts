import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/api/v1/hello/:id (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/v1/hello/1?quantity=5')
      .expect(200)
      .expect({
        phrase: 'Hello World! You sent id: 1 and quantity: 5',
        id: '1',
        quantity: 5,
        hooks: [
          { size: 16 },
          { size: 17 },
          { size: 18 },
          { size: 19 },
          { size: 20 },
        ],
      });
  });

  afterEach(async () => {
    await app.close();
  });
});
