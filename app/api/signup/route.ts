import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";


export async function POST(req: Request) {

  try {

    await connectDB();


    const {
      name,
      email,
      password
    } = await req.json();



    if (!name || !email || !password) {

      return NextResponse.json(
        {
          error: "All fields are required",
        },
        {
          status: 400,
        }
      );

    }



    const existingUser =
      await User.findOne({
        email,
      });



    if (existingUser) {

      return NextResponse.json(
        {
          error: "User already exists",
        },
        {
          status: 400,
        }
      );

    }



    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );



    const user =
      await User.create({

        name,

        email,

        password: hashedPassword,

      });



    return NextResponse.json(
      {
        message: "User created successfully",
        user:{
          id:user._id,
          name:user.name,
          email:user.email,
        },
      },
      {
        status:201,
      }
    );



  } catch(error:any) {


    console.error(
      "SIGNUP ERROR:",
      error
    );


    return NextResponse.json(
      {
        error:error.message,
      },
      {
        status:500,
      }
    );

  }

}