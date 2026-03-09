import fp from "fastify-plugin";

// Fake database (learning purpose)
const fakeDB = {
  users: ["Alice", "Bob", "Charlie"],
  getUsers() {
    return this.users;
  },
  addUser(name) {
    this.users.push(name);
    return name;
  },
};

// Fastify plugin
async function dbPlugin(fastify, options) {
  fastify.decorate("db", fakeDB); // Attach db to fastify instance
}

export default fp(dbPlugin);
