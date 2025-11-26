import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const createUser = await prisma.user.create({
      data: {
        name: body.name,
        email: body.email,
        password: body.password,
        role: body.role,
        student: body.role === "STUDENT" ? {
          create: {
            semister: Number(body.semister),
            prn: Number(body.prn)
          }
        } : undefined
      }
    });

    return NextResponse.json({ success: true, user: createUser });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error });
  }
}
