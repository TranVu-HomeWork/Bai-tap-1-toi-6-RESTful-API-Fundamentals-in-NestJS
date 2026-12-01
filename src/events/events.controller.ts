import { Body, Controller, Post } from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto.js';

@Controller('events')
export class EventsController {
  @Post()
  create(@Body() dto: CreateEventDto) {
    return {
      message: 'Dữ liệu hợp lệ',
      data: dto,
    };
  }
}