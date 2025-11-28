import cors = require("cors")
import express = require("express")
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import { json } from "body-parser";
import { schema } from "./graphql";

async function startServer() {
  const app = express();
  
  const server = new ApolloServer({
    schema,
    introspection: true,
  });

  await server.start();

  app.use(
    '/graphql',
    cors(),           
    json(),           
    expressMiddleware(server) 
  );
  app.listen(4000, () => {
    console.log(`🚀 Server ready at http://localhost:4000/graphql`);
  });
}

startServer();