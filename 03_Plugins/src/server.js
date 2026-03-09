import Fastify from "fastify";
import dbPlugin from "./plugins/db.js";

const fastify = Fastify({ logger: true });

// Register custom DB plugin
fastify.register(dbPlugin);

// Example route using the DB

fastify.get("/", (req, reply) => {
  reply.send({ message: "Fastify working" });
});

fastify.get("/health", (req, reply) => {
  reply.send({
    status: "Ok",
  });
});

fastify.get("/users", async (request, reply) => {
  const users = fastify.db.getUsers();
  return { users };
});

const start = async () => {
  try {
    await fastify.listen({ port: 3000 });
    console.log("Server running at http://localhost:3000");
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
