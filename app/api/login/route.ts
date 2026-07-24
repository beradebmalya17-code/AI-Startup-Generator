import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import * as jwt from "jsonwebtoken";


export async function POST(req: Request) {

  try {

    console.log(
      "JWT SECRET:",
      process.env.JWT_SECRET
    );


    await connectDB();


    const {
      email,
      password
    } = await req.json();



    if (!email || !password) {

      return NextResponse.json(
        {
          error: "Email and password required"
        },
        {
          status: 400
        }
      );

    }



    const user = await User.findOne({
      email
    });



    if (!user) {

      return NextResponse.json(
        {
          error: "User not found"
        },
        {
          status: 404
        }
      );

    }



    const passwordMatch =
      await bcrypt.compare(
        password,
        user.password
      );



    if (!passwordMatch) {

      return NextResponse.json(
        {
          error: "Invalid password"
        },
        {
          status: 401
        }
      );

    }



    const secret = process.env.JWT_SECRET;


    if (!secret) {

      throw new Error(
        "JWT_SECRET is missing"
      );

    }



    const token = jwt.sign(

      {
        id: user._id.toString(),
        email: user.email,
      },

      secret,

      {
        expiresIn: "7d"
      }

    );



    const response = NextResponse.json(

      {
        message: "Login successful",

        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        }

      },

      {
        status: 200
      }

    );



    response.cookies.set(

      "token",

      token,

      {

        httpOnly: true,

        secure: false,

        sameSite: "lax",

        maxAge:
          60 * 60 * 24 * 7,

        path: "/"

      }

    );



    return response;



  } catch(error:any) {


    console.log(
      "LOGIN ERROR:",
      error
    );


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