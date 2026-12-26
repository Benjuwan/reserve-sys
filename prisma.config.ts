import 'dotenv/config';
import { definePrismaConfig } from 'prisma/config';
import {
    defineConfig as ormConfig,
    postgres18,
    postgresDriver,
    prisma7Schema,
} from '@prisma/orm-postgres/config';

export default definePrismaConfig({
    orm: ormConfig({
        contract: prisma7Schema('prisma/schema.prisma', {
            requiredCapabilities: [...postgres18, ...postgresDriver],
        }),
        output: 'src/generated',
        db: {
            connection: process.env['DATABASE_URL']!,
        },
    }),
});

