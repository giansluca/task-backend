import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { AppService } from '../service/app.service';
import { HelloResponse } from './dto/hello.response';

@Controller('api/v1')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('hello/:id')
  getHello(
    @Param('id') id: String, 
    @Query('quantity', ParseIntPipe) quantity: Number): HelloResponse {
    
    const response = this.appService.getHello(id, quantity);
    return response;
  }
}
