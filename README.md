# GraphQL Task List

A simple task list application built with Express.js and GraphQL. It features a vanilla JavaScript frontend and an in-memory data store.

## Features

- **GraphQL API**: Query and mutate tasks using GraphQL.
- **Simple UI**: A clean interface to add, view, complete, and delete tasks.
- **GraphiQL Interface**: Explore the API schema and test queries interactively.
- **In-Memory Storage**: Data persists only while the server is running (great for testing/learning).

## Prerequisites

- [Node.js](https://nodejs.org/) (v12 or higher recommended)

## Installation

1.  Clone the repository (or download the source code).
2.  Navigate to the project directory:
    ```bash
    cd graphql_tasklist
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```

## Usage

### Running the Server

Start the application server:

```bash
node server.js
```

The server will start at `http://localhost:4000`.

### Using the Application

- **Web UI**: Open [http://localhost:4000](http://localhost:4000) in your browser to manage tasks via the graphical interface.
- **GraphiQL**: Open [http://localhost:4000/graphql](http://localhost:4000/graphql) to interact directly with the GraphQL API.

### Example GraphQL Queries

**Get all tasks:**
```graphql
query {
  tasks {
    id
    title
    completed
  }
}
```

**Add a task:**
```graphql
mutation {
  addTask(title: "New Task") {
    id
    title
  }
}
```

## Tech Stack

- **Runtime**: Node.js
- **Server**: Express.js
- **API**: GraphQL (`express-graphql`)
- **Frontend**: HTML, CSS, Vanilla JavaScript
