import { Injectable } from '@nestjs/common';
import { HelloResponse, Hook } from '../controller/dto/hello.response';

@Injectable()
export class AppService {
  getHello(id: string, quantity: number): HelloResponse {
    const helloResponse = new HelloResponse();
    helloResponse.phrase = `Hello World! You sent id: ${id} and quantity: ${quantity}`;
    helloResponse.id = id;
    helloResponse.quantity = quantity;

    for (let i = 0; i < quantity; i++) {
      const hook = new Hook();
      hook.size = 16 + i;
      helloResponse.hooks.push(hook);
    }

    return helloResponse;
  }
}
