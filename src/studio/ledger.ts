import type { Client } from "@libsql/client";
import { z } from "zod";

// Call only after the checkout or webhook signature has been authenticated.
const capture = z.object({
  id: z.string().min(1),
  order_id: z.string().min(1),
  amount: z.coerce.number().int().positive(),
  currency: z.literal("INR"),
  status: z.literal("captured"),
});
export async function reconcileCapture(db: Client, input: unknown) {
  const parsed = capture.safeParse(input);
  if (!parsed.success) return false;
  const p = parsed.data;
  const tx = await db.transaction("write");
  try {
    const order = (
      await tx.execute({
        sql: "SELECT * FROM orders WHERE id=?",
        args: [p.order_id],
      })
    ).rows.at(0);
    if (
      !order ||
      order.amount !== p.amount ||
      (order.payment && order.payment !== p.id)
    ) {
      await tx.rollback();
      return false;
    }
    if (!order.payment) {
      const changed = await tx.execute({
        sql: "UPDATE bookings SET paid=paid+? WHERE id=? AND paid+?<=total AND status!='Cancelled'",
        args: [p.amount, order.booking, p.amount],
      });
      if (!changed.rowsAffected) {
        await tx.rollback();
        return false;
      }
      await tx.execute({
        sql: "UPDATE orders SET payment=? WHERE id=?",
        args: [p.id, p.order_id],
      });
    }
    await tx.commit();
    return true;
  } catch (e) {
    if (!tx.closed) await tx.rollback();
    throw e;
  } finally {
    tx.close();
  }
}
