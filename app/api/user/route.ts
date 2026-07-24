import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";


export async function GET(){

  try{

    const cookieStore = await cookies();

    const token =
      cookieStore.get("token")?.value;


    if(!token){

      return NextResponse.json(
        {
          error:"Unauthorized"
        },
        {
          status:401
        }
      );

    }


    const verified =
      await jwtVerify(
        token,
        new TextEncoder().encode(
          process.env.JWT_SECRET
        )
      );


    return NextResponse.json({

      user:{
        id:verified.payload.id,
        email:verified.payload.email
      }

    });


  }
  catch(error:any){

    return NextResponse.json(
      {
        error:error.message
      },
      {
        status:500
      }
    );

  }

}