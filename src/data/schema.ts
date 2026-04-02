import { gql } from 'graphql-tag';

/**
 * GraphQL Schema — naming conventions:
 *  - Types:       PascalCase          (Car, Query, Mutation)
 *  - Input types: PascalCase + Input  (CreateCarInput, UpdateCarInput)
 *  - Queries:     camelCase verb+noun (cars, car)
 *  - Mutations:   camelCase action    (createCar, updateCar, deleteCar)
 */
const typeDefs = gql`
  type Car {
    id: ID!
    make: String!
    model: String!
    year: Int!
  }

  input CreateCarInput {
    make: String!
    model: String!
    year: Int!
  }

  input UpdateCarInput {
    make: String
    model: String
    year: Int
  }

  type Query {
    """Retrieve all cars."""
    cars: [Car!]!

    """Retrieve a single car by its ID."""
    car(id: ID!): Car
  }

  type Mutation {
    """Create a new car record."""
    createCar(input: CreateCarInput!): Car!

    """Update an existing car. Returns null when the car is not found."""
    updateCar(id: ID!, input: UpdateCarInput!): Car

    """Delete a car by ID. Returns true on success."""
    deleteCar(id: ID!): Boolean!
  }
`;

export default typeDefs;
