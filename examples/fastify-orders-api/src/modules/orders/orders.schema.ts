import type { FastifySchema } from "fastify";

export type CreateOrderBody = {
  customerId: string;
  items: Array<{
    sku: string;
    quantity: number;
  }>;
  note?: string;
};

export type CreateOrderReply = {
  orderId: string;
  acceptedAt: string;
  status: "accepted";
};

export const createOrderSchema = {
  headers: {
    type: "object",
    required: ["idempotency-key"],
    properties: {
      "idempotency-key": { type: "string", minLength: 8 },
    },
  },
  body: {
    type: "object",
    required: ["customerId", "items"],
    properties: {
      customerId: { type: "string", minLength: 1 },
      note: { type: "string", maxLength: 500 },
      items: {
        type: "array",
        minItems: 1,
        items: {
          type: "object",
          required: ["sku", "quantity"],
          properties: {
            sku: { type: "string", minLength: 1 },
            quantity: { type: "integer", minimum: 1 },
          },
        },
      },
    },
  },
  response: {
    201: {
      type: "object",
      required: ["orderId", "acceptedAt", "status"],
      properties: {
        orderId: { type: "string" },
        acceptedAt: { type: "string" },
        status: { type: "string", enum: ["accepted"] },
      },
    },
  },
} satisfies FastifySchema;
