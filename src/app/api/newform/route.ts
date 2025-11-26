import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        console.log(body);
        
        const craeteform = await prisma.form.create({
            data:{
                semister:Number(body.semister),
                creatby:Number(body.creatby),
                  question:{
                    createMany:{
                    data:body.questions.map((q:string)=>({text:q}))    
                    }
                }
            }
        })
        return NextResponse.json({ success: true, form: craeteform });
    } catch (error) {
        return NextResponse.json({ error }, { status: 500 });
    }
}