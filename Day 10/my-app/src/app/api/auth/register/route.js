import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { authSchema } from "@/lib/validations/auth";

export async function POST(request) {
  try {
    const body = await request.json();
    const validation = authSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        {
          error: validation.error.errors[0].message,
        },
        {
          status: 400,
        },
      );
    }
    const { email, password } = validation.data;
    const [existingUser] = await pool.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
    );
    if (existingUser.length > 0) {
      return NextResponse.json(
        {
          error: "User already exists",
        },
        {
          status: 400,
        },
      );
    }
    await pool.query("INSERT INTO users (email, password) VALUES (?, ?)", [
      email,
      password,
    ]);
    return NextResponse.json(
      {
        message: "User registered successfully",
      },
      {
        status: 201,
      },
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: error.message,
      },
      {
        status: 500,
      },
    );
  }
}
