import { Injectable } from '@nestjs/common';
import { HelloResponse } from '../controller/dto/hello.response';

@Injectable()
export class AppService {
  getHello(id: String, quantity: Number): HelloResponse {
    const helloResponse = new HelloResponse();
    helloResponse.phrase = `Hello World! You sent id: ${id} and quantity: ${quantity}`;
    helloResponse.id = id;
    helloResponse.quantity = quantity;
    return helloResponse;
  }
}
