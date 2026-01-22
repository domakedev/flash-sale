import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class EventsService {
  constructor(private prisma: PrismaService) { }

  create(createEventDto: CreateEventDto) {
    return this.prisma.event.create({
      data: {
        name: createEventDto.name,
        totalTickets: createEventDto.totalTickets,
        availableTickets: createEventDto.totalTickets,
      },
    });
  }

  findAll() {
    return `This action returns all events`;
  }

  findOne(id: number) {
    return `This action returns a #${id} event`;
  }

  update(id: number, updateEventDto: UpdateEventDto) {
    return `This action updates a #${id} event`;
  }

  remove(id: number) {
    return `This action removes a #${id} event`;
  }

  async bookTicket(userId: string, eventId: string) {
    return await this.prisma.$transaction(async (tx) => {
      const updateResult = await tx.event.updateMany({
        where: {
          id: eventId,
          availableTickets: { gt: 0 },
        },
        data: {
          availableTickets: { decrement: 1 },
        },
      });

      if (updateResult.count === 0) {
        const eventExists = await tx.event.findUnique({
          where: {
            id: eventId,
          },
        });

        if (!eventExists) {
          throw new NotFoundException('Evento no encontrado');
        } else {
          throw new BadRequestException('Ya no hay tickets disponibles');
        }
      }

      const booking = await tx.booking.create({
        data: {
          userId,
          eventId,
        },
      });

      const availableTickets = await tx.event.findUnique({
        where: {
          id: eventId,
        },
      });

      return {
        status: 'success',
        message: 'Ticket reservado exitosamente',
        bookingId: booking.id,
        availableTickets: availableTickets?.availableTickets,
      };
    });
  }
}
