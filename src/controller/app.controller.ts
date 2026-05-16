import { Controller, Get } from '@nestjs/common';
import { AppService } from '../service/app.service';
import { HelloResponse } from './dto/hello.response';

@Controller('api/v1')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('hello')
  getHello(): HelloResponse {
    const helloContent = this.appService.getHello();

    return { result: helloContent };
  }
}
