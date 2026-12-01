import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class PaginationDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'page phải là số nguyên' })
  @Min(1, { message: 'page phải lớn hơn hoặc bằng 1' })
  page: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'limit phải là số nguyên' })
  @Min(1, { message: 'limit phải lớn hơn hoặc bằng 1' })
  limit: number = 10;

  @IsOptional()
  @IsString({ message: 'sortBy phải là chuỗi' })
  sortBy: string = 'id';

  @IsOptional()
  @IsIn(['asc', 'desc'], { message: 'sortOrder chỉ nhận asc hoặc desc' })
  sortOrder: 'asc' | 'desc' = 'asc';
}