import { query } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const totalRevenue = await query(
      "SELECT COALESCE(SUM(total_amount), 0) as total FROM orders WHERE DATE(created_at) = CURDATE()"
    );
    const orderCount = await query(
      "SELECT COUNT(*) as count FROM orders WHERE DATE(created_at) = CURDATE()"
    );
    const lowStockCount = await query(
      "SELECT COUNT(*) as count FROM inventory WHERE quantity <= low_stock_threshold"
    );
    const topProducts = await query(`
      SELECT p.name, SUM(oi.quantity) as total_sold, SUM(oi.quantity * oi.unit_price) as revenue
      FROM order_items oi JOIN products p ON oi.product_id = p.id
      JOIN orders o ON oi.order_id = o.id
      WHERE o.created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
      GROUP BY p.id ORDER BY total_sold DESC LIMIT 10
    `);
    const storePerformance = await query(`
      SELECT s.name, COUNT(o.id) as order_count, COALESCE(SUM(o.total_amount), 0) as revenue
      FROM stores s LEFT JOIN orders o ON s.id = o.store_id AND DATE(o.created_at) = CURDATE()
      GROUP BY s.id ORDER BY revenue DESC
    `);

    return NextResponse.json({
      today: {
        revenue: totalRevenue[0]?.total || 0,
        orders: orderCount[0]?.count || 0,
        low_stock_alerts: lowStockCount[0]?.count || 0,
      },
      top_products: topProducts,
      store_performance: storePerformance,
    });
  } catch (error) {
    console.error("Analytics API error:", error);
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 });
  }
}
