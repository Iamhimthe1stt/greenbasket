import { query } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const stores = await query(
      "SELECT * FROM stores WHERE is_active = TRUE ORDER BY name ASC"
    );
    return NextResponse.json({ stores });
  } catch (error) {
    console.error("Stores API error:", error);
    return NextResponse.json({ error: "Failed to fetch stores" }, { status: 500 });
  }
}
