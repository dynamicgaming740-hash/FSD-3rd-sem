const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

// Clean schema definition
const schemaText = `
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Query {
    hello: String!
    user(id: ID!): User
  }
`.replace(/\u00a0/g, " ");

const schema = buildSchema(schemaText);

const users = [
  { id: "7", name: "ayz", email: "ayz@example.com" },
  { id: "8", name: "abc", email: "abc@example.com" },
];

const root = {
  hello: () => "Hello, GraphQL!",
  user: ({ id }) => users.find((user) => user.id === id),
};

const app = express();

app.use(
  "/graphql",
  graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true,
  }),
);

app.listen(4000, () => {
  console.log("Server running on http://localhost:4000/graphql");
});
