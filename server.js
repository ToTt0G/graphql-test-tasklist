const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

// 1. Define the GraphQL Schema
const schema = buildSchema(`
  type Task {
    id: ID!
    title: String!
    completed: Boolean!
  }

  type Query {
    tasks: [Task]
    task(id: ID!): Task
  }

  type Mutation {
    addTask(title: String!): Task
    completeTask(id: ID!): Task
    deleteTask(id: ID!): Boolean
  }
`);

// 2. In-memory data store
let tasks = [
    { id: '1', title: 'Learn GraphQL', completed: false },
    { id: '2', title: 'Build an Express App', completed: true },
];

// 3. Define Resolvers
const root = {
    tasks: () => tasks,
    task: ({ id }) => tasks.find(task => task.id === id),
    addTask: ({ title }) => {
        const newTask = {
            id: String(Date.now()), // Simple unique ID
            title,
            completed: false,
        };
        tasks.push(newTask);
        return newTask;
    },
    completeTask: ({ id }) => {
        const task = tasks.find(task => task.id === id);
        if (task) {
            task.completed = true;
            return task;
        }
        return null;
    },
    deleteTask: ({ id }) => {
        const initialLength = tasks.length;
        tasks = tasks.filter(task => task.id !== id);
        return tasks.length !== initialLength;
    }
};

// 4. Create Express App
const app = express();

// Serve static files from 'public' directory
app.use(express.static('public'));

// 5. Setup GraphQL Endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true, // Enable GraphiQL interface
}));

const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/graphql`);
});
