import { NextResponse } from "next/server";
import { 
  verifyAdminPassword, 
  createSessionToken, 
  COOKIE_NAME, 
  SESSION_MAX_AGE_SECONDS 
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { password } = body;

    if (!password || !verifyAdminPassword(password)) {
      // Artificial delay to prevent brute-force
      await new Promise((res) => setTimeout(res, 400));
      return NextResponse.json(
        { success: false, message: "Invalid administrative password" },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    const response = NextResponse.json({
      success: true,
      message: "Authentication successful",
    });

    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: SESSION_MAX_AGE_SECONDS,
      path: "/",
    });

    return response;
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: err?.message || "Internal server error" },
      { status: 500 }
    );
  }
}
