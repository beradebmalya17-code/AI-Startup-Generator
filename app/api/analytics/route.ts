import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Startup from "@/models/Startup";

export async function GET() {
  try {
    await connectDB();

    // Total startups
    const total = await Startup.countDocuments();

    // Latest startup
    const latestStartup = await Startup.findOne().sort({
      createdAt: -1,
    });

    // Today's startups
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayCount = await Startup.countDocuments({
      createdAt: {
        $gte: today,
      },
    });

    return NextResponse.json({
      total,
      today: todayCount,
      latest: latestStartup
        ? latestStartup.prompt
        : "No Startup Yet",
      lastGenerated: latestStartup
        ? latestStartup.createdAt
        : null,
    });
  } catch (error: any) {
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