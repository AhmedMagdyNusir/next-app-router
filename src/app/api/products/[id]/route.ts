import { NextRequest, NextResponse } from "next/server";

type Args = { params: { id: string } };

export async function GET(req: NextRequest, args: Args) {
  const id = args.params.id;
  return NextResponse.json({ message: `Product ID: ${id}` }, { status: 200 });
}

export async function PUT(req: NextRequest, args: Args) {
  const id = args.params.id;
  return NextResponse.json({ message: `Product ID: ${id} updated` }, { status: 200 });
}

export async function DELETE(req: NextRequest, args: Args) {
  const id = args.params.id;
  return NextResponse.json({ message: `Product ID: ${id} deleted` }, { status: 204 });
}
