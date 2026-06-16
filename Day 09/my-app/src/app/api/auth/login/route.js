import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { authSchema } from "@/lib/validations";

export async function POST(request) {
  try {
    const body = await request.json();
    const validation = authSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.errors[0].message },
        { status: 400 },
      );
    }
    const { email, password } = validation.data;
    const [users] = await pool.query(
      "SELECT * FROM users WHERE email = ? AND password = ?",
      [email, password],
    );
    if (users.length === 0) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 },
      );
    }
    const user = users[0];
    const response = NextResponse.json({ message: "Login successful" });
    response.cookies.set(
      "user_session",
      JSON.stringify({ id: user.id, email: user.email }),
      {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 24,
        path: "/",
      },
    );
    return response;
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
