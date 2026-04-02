import prisma from '../lib/prisma';
import { Car } from '@prisma/client';

// Re-export Prisma's generated Car type for use in resolvers.
export type { Car };

// ─── Input Types ──────────────────────────────────────────────────────────────
// Typescripted versions of the GraphQL input types, used for type safety in service functions.
export interface CreateCarInput {
  make: string;
  model: string;
  year: number;
}

export interface UpdateCarInput {
  make?: string;
  model?: string;
  year?: number;
}

// ─── Queries ──────────────────────────────────────────────────────────────────

export const getAllCars = (): Promise<Car[]> =>
  prisma.car.findMany({ orderBy: { id: 'asc' } });

export const getCarById = (id: string): Promise<Car | null> =>
  //This converts a string variable id into an integer (base 10).
  prisma.car.findUnique({ where: { id: parseInt(id, 10) } });

// ─── Mutations ────────────────────────────────────────────────────────────────

export const createCar = (input: CreateCarInput): Promise<Car> =>
  prisma.car.create({ data: input });

export const updateCar = async (
  id: string,
  input: UpdateCarInput
): Promise<Car | null> => {
  // If no fields were provided, return the existing record unchanged.
  if (Object.keys(input).length === 0) {
    return getCarById(id);
  }

  try {
    return await prisma.car.update({
      where: { id: parseInt(id, 10) },
      data: input,
    });
  } catch {
    // Prisma throws P2025 when the record is not found.
    return null;
  }
};

export const deleteCar = async (id: string): Promise<boolean> => {
  try {
    await prisma.car.delete({ where: { id: parseInt(id, 10) } });
    return true;
  } catch {
    // Prisma throws P2025 when the record is not found.
    return false;
  }
};
