import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import { PrismaClient } from 'src/generated/prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor() {
    // 1. Configura el pool de la base de datos
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    // 2. Crea el adaptador
    const adapter = new PrismaPg(pool);

    // 3. Pásalo al constructor de PrismaClient
    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
  }
}
