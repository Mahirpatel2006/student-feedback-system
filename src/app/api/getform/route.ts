import { NextResponse } from "next/server";
import jwt from "jsonwebtoken"
import prisma from "@/lib/prisma";


export async function GET(req:Request){
    try {
       const url = new URL(req.url)
       console.log(url);
       
// console.log(url);
const semister = url.searchParams.get("semister");

if (!semister) {
  return NextResponse.json({ error: "semister is required" }, { status: 400 });
}

const semesterNumber = Number(semister);

const forms = await prisma.form.findMany({
  where: { semister: semesterNumber },
  include: { question: true },
});

return NextResponse.json(forms, { status: 200 });

   
    
    } catch (error) {
       return NextResponse.json({error},{status:500}) 
    }
}