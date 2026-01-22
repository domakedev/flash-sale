import { IsNotEmpty, IsString } from 'class-validator';

export class BookTicketDto {
    @IsString()
    @IsNotEmpty()
    userId: string;
}
