import { Global, Logger, Module } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from '../../../db/schema/index.js';
import { dbConfig } from '../../../configs/db.config.js';
import { injectionToken } from '../../helpers/injection-token.helper.js';
import { defineRelationsPart, sql } from 'drizzle-orm';
import { bookingsRelations } from '../../../db/schema/index.js';

export const db = drizzle({
  connection: {
    connectionString: dbConfig.DB_URL,
  },
  logger: true,
  relations: { ...defineRelationsPart(schema), ...bookingsRelations },
});

const logger = new Logger('Drizzle');

// When Postgres closes an idle connection (restart, idle timeout), the pool emits 'error', and
// with no listener Node exits. The pool replaces the connection on the next query by itself.
db.$client.on('error', (error) => {
  logger.error(`Idle database connection failed: ${error.message}`);
});

export type DrizzleDb = typeof db;

@Global()
@Module({
  providers: [
    {
      provide: injectionToken.drizzle,
      useFactory: async (): Promise<DrizzleDb> => {
        await db.execute(sql`select 'Drizzle ORM connected successfully!'`);
        return db;
      },
    },
  ],
  exports: [injectionToken.drizzle],
})
export class DrizzleModule {}
