import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken"

export async function GET(req: Request) {

    try {
        const data = await prisma.form.findMany({
            select: {
                semister: true,
                id: true,
                feedback: {
                    select: {
                        formid: true,
                        student: {
                            select: {
                                semister: true,
                                prn: true,
                                user: {
                                    select: {
                                        name: true,
                                        email: true
                                    }
                                }
                            }
                        }
                    }
                }


            }
        })
        return NextResponse.json(data, { status: 200 })

    } catch (error) {
        return NextResponse.json({ error }, { status: 500 })
    }
}