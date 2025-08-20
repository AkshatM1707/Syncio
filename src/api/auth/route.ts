import { NextResponse } from "next/server";


const handler = async (req: Request) => {
    const body = await req.json()
    console.log(body);

    return NextResponse.json({})

}



export {handler as POST}