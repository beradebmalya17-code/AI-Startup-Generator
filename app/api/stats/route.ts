import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Startup from "@/models/Startup";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";


async function getUserId() {

  const cookieStore = await cookies();

  const token =
    cookieStore.get("token")?.value;


  if (!token) {

    throw new Error(
      "Unauthorized"
    );

  }


  const verified =
    await jwtVerify(

      token,

      new TextEncoder().encode(
        process.env.JWT_SECRET
      )

    );


  return verified.payload.id;

}



export async function GET() {


  try {


    await connectDB();



    const userId =
      await getUserId();



    const total =
      await Startup.countDocuments({
        userId
      });



    const favorites =
      await Startup.countDocuments({

        userId,

        favorite:true

      });



    const latest =
      await Startup.findOne({

        userId

      })
      .sort({

        createdAt:-1

      });



    return NextResponse.json({

      total,

      favorites,

      latest:
      latest?.prompt || "No startup yet"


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