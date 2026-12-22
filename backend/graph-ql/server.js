
import express from "express";
import { buildSchema } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";

const app = express();
const PORT = 8000;

// Initial users
const users = [
  { id: "1", name: "Dravin", role: "Developer" },
  { id: "2", name: "Arnav", role: "Tester" },
];

// GraphQL Schema
const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    role: String!
  }

  type Query {
    users: [User!]!
    user(id: ID!): User
  }

  type Mutation {
    addUser(name: String!, role: String!): User!
  }
`);

// Root resolvers
const rootValue = {
  users: () => users,

  user: ({ id }) => {
    return users.find((u) => u.id === String(id)) || null;
  },

  addUser: ({ name, role }) => {
    const newUser = {
      id: String(
        Math.max(0, ...users.map((u) => Number(u.id))) + 1
      ),
      name,
      role,
    };

    users.push(newUser);
    return newUser;
  },
};

// GraphQL endpoint
app.all(
  "/graphql",
  createHandler({
    schema,
    rootValue,
  })
);

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/graphql`);
});
