import prisma from "../lib/database";

export async function getPropertyById(id: number) {
  return prisma.property.findUnique({
    where: { id },
  });
}

export async function createProperty(address: string, price: number, realtorId: number, status: string) {
  return prisma.property.create({
    data: { address, price, realtor: { connect: { id: realtorId } }, status },
  });
}
