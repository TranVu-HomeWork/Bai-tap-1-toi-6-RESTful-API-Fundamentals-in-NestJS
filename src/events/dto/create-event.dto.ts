import { IsDateString, IsNotEmpty } from 'class-validator';
import { IsAfterDate } from '../../common/decorators/is-after-date.decorator.js';

export class CreateEventDto {
  @IsNotEmpty({ message: 'startDate không được để trống' })
  @IsDateString({}, { message: 'startDate phải là định dạng ngày hợp lệ (ISO)' })
  startDate!: string;

  @IsNotEmpty({ message: 'endDate không được để trống' })
  @IsDateString({}, { message: 'endDate phải là định dạng ngày hợp lệ (ISO)' })
  @IsAfterDate('startDate', {
    message: 'Ngày kết thúc (endDate) phải lớn hơn ngày bắt đầu (startDate)',
  })
  endDate!: string;
}