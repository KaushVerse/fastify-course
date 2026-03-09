async function userRoutes(fastify, options) {
  // GET /users
  fastify.get("/", async () => {
    return { users: ["Alice", "Bob", "Charlie"] };
  });

  // GET /users/:id
  fastify.get("/:id", async (request) => {
    const { id } = request.params;
    return { user: { id, name: `User-${id}` } };
  });
}

export default userRoutes;
