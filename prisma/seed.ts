import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.user.createMany({ data: require('./seed/users') });
  await prisma.property.createMany({ data: require('./seed/properties') });
  await prisma.lead.createMany({ data: require('./seed/leads') });
}

main().catch(e => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});