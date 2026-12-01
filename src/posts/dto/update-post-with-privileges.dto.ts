import { IntersectionType } from '@nestjs/mapped-types';
import { AdditionalPrivilegesDto } from './additional-privileges.dto.js';
import { UpdatePostDto } from './update-post.dto.js';

export class UpdatePostWithPrivilegesDto extends IntersectionType(
  UpdatePostDto,
  AdditionalPrivilegesDto,
) {}