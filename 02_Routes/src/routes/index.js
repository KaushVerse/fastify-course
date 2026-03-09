import userRoutes from "./user.js";

async function routes(fastify, options) {
  // Root route
  fastify.get("/", async () => {
    return { message: "Welcome to Fastify Routes 🚀" };
  });

  // Register user routes with prefix `/users`
  fastify.register(userRoutes, { prefix: "/users" });
}

export default routes;
