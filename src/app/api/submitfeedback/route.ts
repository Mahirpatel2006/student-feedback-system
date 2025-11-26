import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken"
export async function POST(req:Request) {
    
    try {
        const body = await req.json()
        const header = req.headers.get("cookie");
        const cookies = Object.fromEntries(
            header!.split("; ").map(c => c.split("="))
        )
        // console.log(cookies);
        const token = cookies["mylogintoken"];
        const decoded = jwt.verify(token,"iamlazzzzy");
        const student = await prisma.student.findFirst({
      where: { userid: decoded.id },
    });
        // console.log(header);
        console.log(body,"hgh");
        
        const newfeeedback = await prisma.feedback.create({
            data:{
                answer:body.answers,
                formid:Number(body.formid),
                studentid :Number(student?.id)
            }
        })
        return NextResponse.json({success:true},{status:200})

    } catch (error) {
        return NextResponse.json({error},{status:500})
    }
}