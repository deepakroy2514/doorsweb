import { NextResponse } from "next/server";
import { isAuthenticatedAdmin } from "@/lib/admin-auth";
import { getSiteContentAsync, saveSiteContentAsync, getStorageStatus } from "@/lib/site-content";

export async function GET() {
  const content = await getSiteContentAsync();
  const storageStatus = getStorageStatus();
  return NextResponse.json({ success: true, data: content, storageStatus });
}

export async function POST(request: Request) {
  const isAuth = await isAuthenticatedAdmin();
  if (!isAuth) {
    return NextResponse.json(
      { success: false, message: "Unauthorized. Please log in as admin." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const res = await saveSiteContentAsync(body);

    if (!res.success) {
      return NextResponse.json(
        { success: false, message: res.error || "Failed to save content" },
        { status: 500 }
      );
    }

    const updated = await getSiteContentAsync();
    const storageStatus = getStorageStatus();

    return NextResponse.json({
      success: true,
      message: "Site content updated successfully",
      data: updated,
      storageStatus,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: err?.message || "Invalid request" },
      { status: 400 }
    );
  }
}
