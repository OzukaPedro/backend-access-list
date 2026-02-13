import { IsString } from 'class-validator';
export class CreateProductDto {
  @IsString()
  productName: string;
}
