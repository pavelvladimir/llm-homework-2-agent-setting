import type {
  CreateOrderBody,
  CreateOrderReply,
} from "./orders.schema";

export type CreateOrderInput = CreateOrderBody & {
  idempotencyKey: string;
};

export async function createOrder(
  input: CreateOrderInput,
): Promise<CreateOrderReply> {
  void input;

  return {
    orderId: "ord_2026_demo",
    acceptedAt: new Date().toISOString(),
    status: "accepted",
  };
}
