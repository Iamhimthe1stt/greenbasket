import { query } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const storeId = searchParams.get("store_id");
    const status = searchParams.get("status");

    let sql = `SELECT o.*, s.name as store_name FROM orders o JOIN stores s ON o.store_id = s.id WHERE 1=1`;
    const params = [];

    if (storeId) { sql += " AND o.store_id = ?"; params.push(storeId); }
    if (status) { sql += " AND o.status = ?"; params.push(status); }

    sql += " ORDER BY o.created_at DESC LIMIT 50";
    const orders = await query(sql, params);
    return NextResponse.json({ orders });
  } catch (error) {
    console.error("Orders GET error:", error);
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { store_id, customer_name, customer_email, items, delivery_type } = body;
    const orderRef = "GB-" + Date.now().toString().slice(-5);
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const result = await query(
      "INSERT INTO orders (order_ref, store_id, customer_name, customer_email, total_amount, delivery_type) VALUES (?, ?, ?, ?, ?, ?)",
      [orderRef, store_id, customer_name, customer_email, total, delivery_type || "delivery"]
    );

    for (const item of items) {
      await query(
        "INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)",
        [result.insertId, item.product_id, item.quantity, item.price]
      );
    }

    return NextResponse.json({ order_ref: orderRef, order_id: result.insertId }, { status: 201 });
  } catch (error) {
    console.error("Orders POST error:", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
