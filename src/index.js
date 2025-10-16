const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@apollo/server/express4");
const {
  ApolloServerPluginDrainHttpServer,
} = require("@apollo/server/plugin/drainHttpServer");
const express = require("express");
const http = require("http");
const cors = require("cors");

const { ApolloServerPluginLandingPageDisabled } = require("@apollo/server/plugin/disabled"); 

const {
  DateTimeTypeDefinition,
  DateTypeDefinition,
} = require("graphql-scalars");
const typedefs = require("./graphql/typedefs");
const resolvers = require("./graphql/resolvers");
const { upload, handleUpload } = require("./lib/upload-handle");

const { VerifyToken } = require("./lib/server-guard");

// Required logic for intergrating with express
console.log("Create Express App");
const app = express();

// REST Route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Upload File Handle
app.post("/upload", upload.single("file"), (req, res) => {
  const jenis_file = req.body.jenis_file;
  handleUpload(req, res, jenis_file);
});

// Serve Static Files
app.use("/public", express.static("public"));

// Our httpServer handles incoming requests to our Express app.
// Below, we tell Apollo Server to "drain" this httpServer,
// enabling our servers to shut down gracefully
console.log("Create HTTP Server");
const httpServer = http.createServer(app);

// Same ApolloServer initialization as before, plus the drain plugin
// for our httpServer.
const server = new ApolloServer({
  typeDefs: [DateTimeTypeDefinition, DateTypeDefinition, typedefs],
  resolvers,
  plugins: [ApolloServerPluginDrainHttpServer({ httpServer }), ApolloServerPluginLandingPageDisabled()],
});

const ExpressApollo = async () => {
  // Ensure we wait for our server to start
  console.log("Starting GraphQL Server");
  await server.start();
  console.log("GraphQL Server Ready!");

  // Set up our Express middleware to handle CORS, body parsing,
  // and our expressMiddleware function.
  console.log("Set Up Express Middleware");
  app.use(
    "/graphql",
    cors(),
    express.json(),

    // expressMiddleware accepts the same arguments:
    // an Apollo Server instance and optional configuration options
    expressMiddleware(server, {
      context: async ({ req }) => {
        // Bypass Default GraphQL Routines
        if (req.body.operationName === "IntrospectionQuery") {
          return {};
        }

        // Get Token From Headers
        const HeaderToken = req.headers.authorization || "";

        // Return Verified Token
        return VerifyToken(HeaderToken);
      },
    })
  );

  // Modified server startup
  console.log("Expose Server Port");
  const ServerPort = process.env.PORT || 4000;
  await new Promise((resolve) =>
    httpServer.listen({ port: ServerPort }, resolve)
  );
  console.log(`🚀 Server ready at http://localhost:${ServerPort}/`);
};

ExpressApollo();
