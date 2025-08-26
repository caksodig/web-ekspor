import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (session) {
    return NextResponse.json({
      user: session.user,
      message: "Already authenticated",
    });
  }

  return NextResponse.json(
    {
      message: "Not authenticated",
    },
    { status: 401 }
  );
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    // If already logged in, return current session
    if (session) {
      return NextResponse.json({
        user: session.user,
        message: "Already authenticated",
      });
    }

    // Handle login attempt
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        {
          message: "Missing credentials",
        },
        { status: 400 }
      );
    }

    // Authentication will be handled by NextAuth.js
    // This endpoint is mainly for additional custom login logic if needed
    return NextResponse.json({
      message: "Use NextAuth signIn() from the client",
    });
  } catch (error) {
    console.error("[ADMIN_LOGIN]", error);
    return NextResponse.json(
      {
        message: "Internal error",
      },
      { status: 500 }
    );
  }
}
