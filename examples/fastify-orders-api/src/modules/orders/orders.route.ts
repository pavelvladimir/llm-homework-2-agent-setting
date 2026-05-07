import type { FastifyPluginAsync } from "fastify";

import {
  createOrderSchema,
  type CreateOrderBody,
  type CreateOrderReply,
} from "./orders.schema";
import { createOrder } from "./orders.service";

type CreateOrderHeaders = {
  "idempotency-key": string;
};

export const ordersRoutes: FastifyPluginAsync = async (app) => {
  app.post<{
    Body: CreateOrderBody;
    Headers: CreateOrderHeaders;
    Reply: CreateOrderReply;
  }>(
    "/orders",
    {
      schema: createOrderSchema,
      // Example only: replace with your real auth preHandler.
      preHandler: [],
    },
    async (request, reply) => {
      const result = await createOrder({
        customerId: request.body.customerId,
        items: request.body.items,
        note: request.body.note,
        idempotencyKey: request.headers["idempotency-key"],
      });

      return reply.code(201).send(result);
    },
  );
};
