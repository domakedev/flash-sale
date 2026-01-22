import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty({ message: 'Nombre obligatorio' })
  name: string;

  @IsInt({ message: 'El valor debe ser entero' })
  @Min(1, { message: 'Mínimo debe haber 1 entrada' })
  totalTickets: number;
}
