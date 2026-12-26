import postgres, { type PostgresClient } from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from '@/generated/contract.d';
import contractJson from '@/generated/contract.json' with { type: 'json' };

const contract = contractFromJson<Contract>(contractJson);

const globalForPrisma = globalThis as unknown as {
  prisma: PostgresClient<Contract> | undefined;
};

const createPrismaClient = () => {
  const url = process.env['DATABASE_URL'];
  return postgres({
    contract,
    ...(url !== undefined && { url }),
  });
};

const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;
