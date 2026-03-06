import { query } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const storeId = searchParams.get("store_id");

    let sql = `SELECT i.*, p.name as product_name, p.category, p.price, s.name as store_name
               FROM inventory i
               JOIN products p ON i.product_id = p.id
               JOIN stores s ON i.store_id = s.id WHERE 1=1`;
    const params = [];

    if (storeId) { sql += " AND i.store_id = ?"; params.push(storeId); }
    sql += " ORDER BY i.quantity ASC";

    const inventory = await query(sql, params);
    const lowStock = inventory.filter((item) => item.quantity <= item.low_stock_threshold);

    return NextResponse.json({ inventory, low_stock_alerts: lowStock });
  } catch (error) {
    console.error("Inventory API error:", error);
    return NextResponse.json({ error: "Failed to fetch inventory" }, { status: 500 });
  }
}
