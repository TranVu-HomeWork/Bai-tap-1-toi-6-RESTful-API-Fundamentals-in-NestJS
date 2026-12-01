import { Body, Controller, Param, Patch } from '@nestjs/common';
import { UpdatePostWithPrivilegesDto } from './dto/update-post-with-privileges.dto.js';
import { PostsService } from './posts.service.js';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePostDto: UpdatePostWithPrivilegesDto,
  ) {
    console.log('id:', id);
    console.log('payload:', updatePostDto);
    return this.postsService.update(+id, updatePostDto);
  }
}