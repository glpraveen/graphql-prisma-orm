// Resolvers are intentionally kept thin — they only extract arguments
// from the GraphQL call and forward them to the service layer.
// No business logic or DB calls live here.

import {
  getAllCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  CreateCarInput,
  UpdateCarInput,
} from '../services/carService';

// ─── Query Resolvers ──────────────────────────────────────────────────────────

const QueryResolvers = {
  cars: () => getAllCars(),

  car: (_: unknown, args: { id: string }) => getCarById(args.id),
};

// ─── Mutation Resolvers ───────────────────────────────────────────────────────

const MutationResolvers = {
  createCar: (_: unknown, args: { input: CreateCarInput }) =>
    createCar(args.input),

  updateCar: (_: unknown, args: { id: string; input: UpdateCarInput }) =>
    updateCar(args.id, args.input),

  deleteCar: (_: unknown, args: { id: string }) => deleteCar(args.id),
};

// ─── Resolver Map ─────────────────────────────────────────────────────────────

const carResolvers = {
  Query:    QueryResolvers,
  Mutation: MutationResolvers,
};

export default carResolvers;
