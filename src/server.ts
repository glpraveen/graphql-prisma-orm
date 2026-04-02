import dotenv from 'dotenv';
dotenv.config();

import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import typeDefs from './data/schema';
import resolvers from './resolvers/carResolvers';

const PORT = parseInt(process.env.SERVER_PORT || '4001', 10);

const server = new ApolloServer({ typeDefs, resolvers });

(async () => {
  try {
    const { url } = await startStandaloneServer(server, {
      listen: { port: PORT },
    });
    console.log(`Server is running at ${url}`);
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
})();
