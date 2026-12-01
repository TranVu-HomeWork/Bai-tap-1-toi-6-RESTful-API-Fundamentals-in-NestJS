import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { PostsModule } from './posts/posts.module.js';
import { EventsModule } from './events/events.module.js';
import { ProductsModule } from './products/products.module.js';

@Module({
  imports: [UsersModule, PostsModule, EventsModule, ProductsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
