import { IsBoolean, IsIn, IsOptional } from 'class-validator';

export class AdditionalPrivilegesDto {
  @IsOptional()
  @IsBoolean({ message: 'isPinned phải là kiểu boolean' })
  isPinned?: boolean;

  @IsOptional()
  @IsIn(['draft', 'published', 'archived'], {
    message: 'Trạng thái chỉ nhận draft, published hoặc archived',
  })
  status?: 'draft' | 'published' | 'archived';
}