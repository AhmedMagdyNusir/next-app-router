import { revalidatePath } from "next/cache";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get("path");
  const type = request.nextUrl.searchParams.get("type");

  if (path) {
    if (type === "page") revalidatePath(path, "page");
    else if (type === "layout") revalidatePath(path, "layout");
    else revalidatePath(path);
    return Response.json({ revalidated: true, message: `Revalidated path: ${path}` });
  }

  return Response.json(
    {
      revalidated: false,
      message: "Missing path to revalidate",
    },
    { status: 400 }
  );
}

// https://nextjs.org/docs/app/api-reference/functions/revalidatePath#route-handler
