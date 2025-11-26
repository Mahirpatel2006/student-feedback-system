import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req:Request) {
    
    try {
const data = await prisma.form.findMany(
    {
        include:{
            feedback:{
                select:{
                    formid:true,
                    studentid:true,
                    answer:true
                }
            },
            question:{



                select:{
                    text:true
                }
            }
        }
    }
)
        
        return NextResponse.json(data,{status:200})
    } catch (error) {
        
        return NextResponse.json({error},{status:500})
    }
}