// Using Next.js, you can create API routes like the following example.

import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Products list" }, { status: 200 });
}

export async function POST() {
  return NextResponse.json({ message: "Product created" }, { status: 201 });
}
