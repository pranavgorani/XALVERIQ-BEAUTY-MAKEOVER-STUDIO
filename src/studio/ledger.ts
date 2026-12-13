import type { DatabaseSync } from "node:sqlite";
import { z } from "zod";

// Call only after the checkout or webhook signature has been authenticated.
const capture = z.object({
  id: z.string().min(1),
  order_id: z.string().min(1),
  amount: z.coerce.number().int().positive(),
  currency: z.literal("INR"),
  status: z.literal("captured"),
});
export function reconcileCapture(db: DatabaseSync, input: unknown) {
  const parsed = capture.safeParse(input);
  if (!parsed.success) return false;
  const p = parsed.data;
  db.exec("BEGIN IMMEDIATE");
  try {
    const order = db.prepare("SELECT * FROM orders WHERE id=?").get(p.order_id);
    if (
      !order ||
      order.amount !== p.amount ||
      (order.payment && order.payment !== p.id)
    ) {
      db.exec("ROLLBACK");
      return false;
    }
    if (!order.payment) {
      const changed = db
        .prepare(
          "UPDATE bookings SET paid=paid+? WHERE id=? AND paid+?<=total AND status!='Cancelled'",
        )
        .run(p.amount, order.booking, p.amount);
      if (!changed.changes) {
        db.exec("ROLLBACK");
        return false;
      }
      db.prepare("UPDATE orders SET payment=? WHERE id=?").run(
        p.id,
        p.order_id,
      );
    }
    db.exec("COMMIT");
    return true;
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}
