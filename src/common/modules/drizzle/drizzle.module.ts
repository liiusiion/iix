import { Global, Logger, Module, OnApplicationShutdown } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from '../../../db/schema/index.js';
import { dbConfig } from '../../../configs/db.config.js';
import { injectionToken } from '../../helpers/injection-token.helper.js';
import { InjectDb } from '../../decorators/inject-db.decorator.js';
import { defineRelationsPart, sql } from 'drizzle-orm';
import { bookingsRelations } from '../../../db/schema/index.js';

const logger = new Logger('Drizzle');

/** One pool per app: the shutdown hook ends it, and an ended pool can't be reused */
export const createDb = () => {
  const db = drizzle({
    connection: {
      connectionString: dbConfig.DB_URL,
    },
    logger: true,
    relations: { ...defineRelationsPart(schema), ...bookingsRelations },
  });

  // Without a listener, Node exits when Postgres closes an idle connection
  db.$client.on('error', (error) => {
    logger.error(`Idle database connection failed: ${error.message}`);
  });

  return db;
};

export type DrizzleDb = ReturnType<typeof createDb>;

@Global()
@Module({
  providers: [
    {
      provide: injectionToken.drizzle,
      useFactory: async (): Promise<DrizzleDb> => {
        const db = createDb();
        await db.execute(sql`select 'Drizzle ORM connected successfully!'`);
        return db;
      },
    },
  ],
  exports: [injectionToken.drizzle],
})
export class DrizzleModule implements OnApplicationShutdown {
  constructor(@InjectDb() private readonly db: DrizzleDb) {}

  /** Runs after the HTTP server is closed, so no request uses the pool */
  async onApplicationShutdown() {
    await this.db.$client.end();
  }
}
