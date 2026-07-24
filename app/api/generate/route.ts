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
      "User not logged in"
    );

  }


  const verified =
    await jwtVerify(

      token,

      new TextEncoder().encode(
        process.env.JWT_SECRET!
      )

    );


  return verified.payload.id;

}



export async function POST(
  req: Request
) {


  try {


    console.log(
      "GENERATE START"
    );


    await connectDB();



    const userId =
      await getUserId();



    console.log(
      "USER ID:",
      userId
    );



    const {
      prompt
    } = await req.json();



    if(!prompt){

      return NextResponse.json(

        {
          error:"Prompt is required"
        },

        {
          status:400
        }

      );

    }



    const groqResponse =
      await fetch(

        "https://api.groq.com/openai/v1/chat/completions",

        {

          method:"POST",

          headers:{

            "Content-Type":
            "application/json",

            "Authorization":
            `Bearer ${process.env.GROQ_API_KEY}`

          },


          body:JSON.stringify({

            model:
            "llama-3.3-70b-versatile",


            messages:[

              {

                role:"user",

                content:`

Generate a detailed startup plan.

Idea:
${prompt}


Include:

1. Problem
2. Solution
3. Target Audience
4. Business Model
5. Competitors
6. MVP Features
7. Future Scope

`

              }

            ]

          })

        }

      );





    const groqData =
      await groqResponse.json();



    console.log(
      "GROQ DATA:",
      groqData
    );





    if(!groqResponse.ok){

      return NextResponse.json(

        {

          error:
          groqData?.error?.message ||
          "Groq API failed"

        },

        {
          status:500
        }

      );

    }





    const result =
      groqData
      ?.choices?.[0]
      ?.message
      ?.content;



    if(!result){

      throw new Error(
        "No AI response received"
      );

    }





    const startup =
      await Startup.create({

        prompt,

        result,

        userId

      });





    console.log(
      "SAVED:",
      startup._id
    );





    return NextResponse.json(

      {

        message:
        "Generated successfully",

        result,

        startup

      },

      {
        status:200
      }

    );




  }

  catch(error:any){


    console.error(
      "GENERATE ERROR:",
      error
    );



    return NextResponse.json(

      {

        error:
        error.message ||
        "Something went wrong"

      },

      {

        status:500

      }

    );


  }


}