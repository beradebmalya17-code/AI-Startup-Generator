import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Startup from "@/models/Startup";


// GET ALL STARTUPS
export async function GET() {
  try {
    await connectDB();

    const startups = await Startup.find().sort({
      createdAt: -1,
    });

    return NextResponse.json(startups);

  } catch (error: any) {

    console.error("GET ERROR:", error);

    return NextResponse.json(
      {
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}



// DELETE STARTUP
export async function DELETE(req: Request) {
  try {

    await connectDB();

    const { id } = await req.json();


    const deletedStartup =
      await Startup.findByIdAndDelete(id);


    if (!deletedStartup) {

      return NextResponse.json(
        {
          error: "Startup not found",
        },
        {
          status: 404,
        }
      );

    }


    return NextResponse.json(
      {
        success: true,
        message: "Startup deleted successfully",
      }
    );


  } catch (error: any) {

    console.error("DELETE ERROR:", error);


    return NextResponse.json(
      {
        error: error.message,
      },
      {
        status: 500,
      }
    );

  }
}



// UPDATE FAVORITE
export async function PATCH(req: Request) {

  try {

    await connectDB();


    const { id, favorite } = await req.json();



    const updatedStartup =
      await Startup.findByIdAndUpdate(
        id,
        {
          favorite,
        },
        {
          new: true,
        }
      );



    if (!updatedStartup) {

      return NextResponse.json(
        {
          error: "Startup not found",
        },
        {
          status: 404,
        }
      );

    }



    return NextResponse.json(
      updatedStartup
    );



  } catch (error: any) {


    console.error("PATCH ERROR:", error);


    return NextResponse.json(
      {
        error: error.message,
      },
      {
        status: 500,
      }
    );

  }

}