import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import prisma from "@/lib/prisma";
import { Jwt } from "jsonwebtoken";

export async function GET(req: Request) {
  try {
    
    const header = req.headers.get("cookie");
    if (!header) {
      return NextResponse.json({ error: "No cookies found" }, { status: 401 });
    }

  
    const cookies = Object.fromEntries(
      header.split("; ").map((c) => c.split("="))
    );

    const raw = cookies["mylogintoken"];
    if (!raw) {
      return NextResponse.json({ error: " missing" }, { status: 401 });
    }

    let parsed;
    try {
      const decoded = decodeURIComponent(raw);
      
      parsed = JSON.parse(decoded);
    } catch {
      return NextResponse.json({ error: "nvalid token " }, { status: 401 });
    }

    const realtoken = parsed.token;

   
    const decoded: any = jwt.verify(realtoken, "iamlazzzzy");

    const email = decoded.email;

    const user = await prisma.user.findUnique({
      where: { email },
      include: { student: true },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    console.log("API Error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
